(function () {
  const isBrowserRuntime =
    typeof window !== 'undefined' &&
    typeof Image !== 'undefined' &&
    typeof HTMLCanvasElement !== 'undefined' &&
    typeof fetch === 'function' &&
    !window.__HEADLESS_TEST__;

  const DEFAULT_MANIFEST = {
    vehicles: {
      sport: 'assets/models/vehicles/sport.glb',
    },
    landmarks: {},
  };

  let manifestPromise = null;
  let gltfLoader = null;
  const photoTexCache = {};
  const hdrEnvCache = { day: null, sunset: null, night: null };
  const hdrBgCache = { day: null, sunset: null, night: null };
  let hdrLoadStarted = false;
  const glbVehicleCache = {};
  const glbLandmarkCache = {};

  function getManifest() {
    if (!isBrowserRuntime) return Promise.resolve(DEFAULT_MANIFEST);
    if (manifestPromise) return manifestPromise;
    manifestPromise = fetch('assets/models/manifest.json')
      .then((res) => (res.ok ? res.json() : DEFAULT_MANIFEST))
      .then((data) => ({
        vehicles: { ...DEFAULT_MANIFEST.vehicles, ...((data && data.vehicles) || {}) },
        landmarks: { ...((data && data.landmarks) || {}) },
      }))
      .catch(() => DEFAULT_MANIFEST);
    return manifestPromise;
  }

  function getGLTFLoader() {
    if (!isBrowserRuntime || typeof THREE === 'undefined' || !THREE.GLTFLoader) return null;
    if (gltfLoader) return gltfLoader;
    const loader = new THREE.GLTFLoader();
    if (THREE.DRACOLoader) {
      const draco = new THREE.DRACOLoader();
      draco.setDecoderPath('vendor/draco/gltf/');
      loader.setDRACOLoader(draco);
    }
    if (typeof window.MeshoptDecoder !== 'undefined' && loader.setMeshoptDecoder) {
      loader.setMeshoptDecoder(window.MeshoptDecoder);
    }
    gltfLoader = loader;
    return gltfLoader;
  }

  function loadPhotoTexture(relPath, isColor = true, repX = 1, repY = 1, onLoad) {
    if (!isBrowserRuntime || typeof THREE === 'undefined' || !relPath) return null;
    const key = `${relPath}|${isColor ? 1 : 0}|${repX}|${repY}`;
    if (photoTexCache[key]) {
      if (onLoad && photoTexCache[key].image) onLoad(photoTexCache[key]);
      return photoTexCache[key];
    }
    const loader = new THREE.TextureLoader();
    const tex = loader.load(relPath, (loaded) => {
      if (onLoad) onLoad(loaded);
    });
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repX, repY);
    tex.anisotropy = 8;
    tex.encoding = isColor ? THREE.sRGBEncoding : THREE.LinearEncoding;
    photoTexCache[key] = tex;
    return tex;
  }

  function loadRealHDRIs(pmremGen, onLoaded) {
    if (!isBrowserRuntime || hdrLoadStarted || !pmremGen || typeof THREE === 'undefined' || !THREE.RGBELoader) {
      return;
    }
    hdrLoadStarted = true;
    const rgbe = new THREE.RGBELoader();
    const entries = [
      ['day', 'assets/hdri/day.hdr'],
      ['sunset', 'assets/hdri/sunset.hdr'],
      ['night', 'assets/hdri/night.hdr'],
    ];
    entries.forEach(([stageKey, url]) => {
      rgbe.load(
        url,
        (hdrTex) => {
          try {
            hdrTex.mapping = THREE.EquirectangularReflectionMapping;
            const rt = pmremGen.fromEquirectangular(hdrTex);
            hdrEnvCache[stageKey] = rt.texture;
            hdrBgCache[stageKey] = hdrTex;
            if (onLoaded) onLoaded(stageKey, rt.texture, hdrTex);
          } catch (e) {
            console.warn('HDRI PMREM error for ' + stageKey, e);
          }
        },
        undefined,
        () => {}
      );
    });
  }

  function pickHDRIForStage(cache, stageId) {
    if (stageId === 'night' || stageId === 'midnight') {
      return cache.night || cache.sunset || cache.day;
    }
    if (stageId === 'dawn' || stageId === 'sunrise' || stageId === 'sunset' || stageId === 'dusk') {
      return cache.sunset || cache.day;
    }
    return cache.day;
  }

  function getHDRIForStage(stageId) {
    return pickHDRIForStage(hdrEnvCache, stageId);
  }

  function getHDRIBackgroundForStage(stageId) {
    return pickHDRIForStage(hdrBgCache, stageId);
  }

  function prepareVehicleGLBScene(type, sourceScene, sharedMats) {
    const cloned = sourceScene.clone(true);
    const box0 = new THREE.Box3().setFromObject(cloned);
    const size0 = new THREE.Vector3();
    box0.getSize(size0);
    const targetWidths = { sport: 2.04, hypercar: 2.14, suv: 2.18, classic: 1.98, moto: 0.78 };
    const targetW = targetWidths[type] || 2.04;
    const uniformScale = size0.x > 0.1 ? targetW / size0.x : 1.0;

    const root = new THREE.Group();
    cloned.scale.setScalar(uniformScale);
    cloned.updateMatrixWorld(true);

    const box1 = new THREE.Box3().setFromObject(cloned);
    const center1 = new THREE.Vector3();
    box1.getCenter(center1);
    cloned.position.set(-center1.x, -box1.min.y, -center1.z);
    cloned.updateMatrixWorld(true);
    root.add(cloned);

    // Rebind live player paint, emissive lights, and hot brake rotors cleanly
    cloned.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      const mat = obj.material;
      if (!mat) return;
      const mName = String(mat.name || obj.name || '').toLowerCase();
      if (sharedMats.bodyMat && (mName.includes('body_color') || mName === 'body')) {
        obj.material = sharedMats.bodyMat;
        sharedMats.bodyMat.envMapIntensity = Math.max(sharedMats.bodyMat.envMapIntensity || 1.25, 1.35);
      } else if (sharedMats.tailMat && (mName.includes('taillight') || mName.includes('lights_red'))) {
        obj.material = sharedMats.tailMat;
      } else if (sharedMats.headEmissiveMat && (mName.includes('projector') || mName === 'lights')) {
        obj.material = sharedMats.headEmissiveMat;
      } else if (sharedMats.brakeDiscMat && (mName === 'brake' || mName.includes('brake_disc'))) {
        obj.material = sharedMats.brakeDiscMat;
      } else if (mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial) {
        mat.envMapIntensity = Math.max(mat.envMapIntensity || 0.8, 1.1);
      }
    });

    // Extract & wrap wheel nodes into (steerPivot -> spinGroup -> wheelNode) without touching internal GLTF rotation!
    const wheelNodes = [];
    cloned.traverse((obj) => {
      const nm = String(obj.name || '').toLowerCase();
      if (/^wheel_(fl|fr|rl|rr)$/.test(nm)) {
        wheelNodes.push({ node: obj, front: nm.endsWith('fl') || nm.endsWith('fr') });
      }
    });
    const wheels = [];
    wheelNodes.forEach(({ node, front }) => {
      const parent = node.parent;
      if (!parent) return;
      const steerPivot = new THREE.Group();
      steerPivot.position.copy(node.position);
      const spinPivot = new THREE.Group();
      node.position.set(0, 0, 0);
      parent.add(steerPivot);
      steerPivot.add(spinPivot);
      spinPivot.add(node);
      steerPivot.userData.spinGroup = spinPivot;
      wheels.push({ pivot: steerPivot, front });
    });

    const finalBox = new THREE.Box3().setFromObject(root);
    const halfW = Math.max(0.45, (finalBox.max.x - finalBox.min.x) * 0.5);
    const frontZ = Math.min(-1.2, finalBox.min.z);
    const rearZ = Math.max(1.2, finalBox.max.z);
    const height = Math.max(1.0, finalBox.max.y - finalBox.min.y);

    return {
      root,
      wheels,
      halfW,
      frontZ,
      rearZ,
      headY: Math.min(0.85, height * 0.46),
      tailY: Math.min(0.95, height * 0.56),
    };
  }

  function loadVehicleGLB(type, sharedMats, onReady) {
    if (!isBrowserRuntime || !onReady) return;
    getManifest().then((manifest) => {
      const relUrl = manifest && manifest.vehicles && manifest.vehicles[type];
      if (!relUrl) return;
      if (glbVehicleCache[type]) {
        onReady(prepareVehicleGLBScene(type, glbVehicleCache[type], sharedMats));
        return;
      }
      const loader = getGLTFLoader();
      if (!loader) return;
      loader.load(
        relUrl,
        (gltf) => {
          if (gltf && gltf.scene) {
            glbVehicleCache[type] = gltf.scene;
            onReady(prepareVehicleGLBScene(type, gltf.scene, sharedMats));
          }
        },
        undefined,
        () => {}
      );
    });
  }

  function attachLandmarkGLBIfConfigured(visual, outerGroup, proceduralSubgroup) {
    if (!isBrowserRuntime || !visual || !outerGroup) return;
    getManifest().then((manifest) => {
      const relUrl = manifest && manifest.landmarks && manifest.landmarks[visual];
      if (!relUrl) return;
      const mount = (sourceScene) => {
        const cloned = sourceScene.clone(true);
        const box = new THREE.Box3().setFromObject(cloned);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxSpan = Math.max(size.x, size.z, 0.1);
        const sc = 16.5 / maxSpan;
        cloned.scale.setScalar(sc);
        cloned.updateMatrixWorld(true);
        const box2 = new THREE.Box3().setFromObject(cloned);
        const center2 = new THREE.Vector3();
        box2.getCenter(center2);
        cloned.position.set(-center2.x, 0.28 - box2.min.y, -center2.z);
        cloned.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        if (proceduralSubgroup) proceduralSubgroup.visible = false;
        outerGroup.add(cloned);
      };
      if (glbLandmarkCache[visual]) {
        mount(glbLandmarkCache[visual]);
        return;
      }
      const loader = getGLTFLoader();
      if (!loader) return;
      loader.load(
        relUrl,
        (gltf) => {
          if (gltf && gltf.scene) {
            glbLandmarkCache[visual] = gltf.scene;
            mount(gltf.scene);
          }
        },
        undefined,
        () => {}
      );
    });
  }

  window.GameAssets3D = {
    isBrowserRuntime,
    getManifest,
    loadPhotoTexture,
    loadRealHDRIs,
    getHDRIForStage,
    getHDRIBackgroundForStage,
    loadVehicleGLB,
    attachLandmarkGLBIfConfigured,
  };
})();
