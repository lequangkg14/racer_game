(function () {
  const THREE = window.THREE;

  const X_SCALE = 8.4;    // 1 game-X unit = 8.4m (4-lane highway = 16.8m wide)
  const Z_SCALE = 0.145;  // 1 game-Z unit = 0.145m
  const ROAD_WIDTH = 16.8;
  const ROAD_LENGTH = 360;

  function curveOffsetAtZ(z3d, roadCurve) {
    if (!roadCurve) return 0;
    const dist = Math.max(0, -z3d);
    return roadCurve * (dist * dist) * 0.00115;
  }

  function curveHeadingAtZ(z3d, roadCurve) {
    if (!roadCurve) return 0;
    const dist = Math.max(0, -z3d);
    return -Math.atan(roadCurve * 2 * dist * 0.00115);
  }

  function createEngine(webglCanvas) {
    const W = 900, H = 640;
    // Cap DPR at 1.5x for locked 60 FPS on 4K/HiDPI screens while preserving razor-sharp MSAA edges!
    const DPR = Math.min(1.5, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);

    let renderer = null;
    let pmremGen = null;
    const PBR = window.GamePBR;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x60a5fa, 0.00085);

    const camera = new THREE.PerspectiveCamera(58, W / H, 0.2, 1800);
    camera.position.set(0, 3.0, 6.6);
    scene.add(camera);

    try {
      if (webglCanvas && typeof WebGLRenderingContext !== 'undefined') {
        renderer = new THREE.WebGLRenderer({
          canvas: webglCanvas,
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
        });
        renderer.setPixelRatio(DPR);
        renderer.setSize(W, H, false);
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.88;
        renderer.physicallyCorrectLights = false;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        pmremGen = new THREE.PMREMGenerator(renderer);
        pmremGen.compileEquirectangularShader();
      }
    } catch (e) {
      console.warn('WebGL init fallback:', e);
    }

    let composer = null;
    let ssaoPass = null;
    let outputPass = null;
    try {
      if (renderer && typeof THREE.EffectComposer === 'function' && typeof THREE.SSAOPass === 'function' && typeof THREE.ShaderPass === 'function') {
        composer = new THREE.EffectComposer(renderer);
        ssaoPass = new THREE.SSAOPass(scene, camera, W * DPR, H * DPR);
        ssaoPass.kernelRadius = 10;
        ssaoPass.minDistance = 0.0015;
        ssaoPass.maxDistance = 0.095;
        ssaoPass.output = THREE.SSAOPass.OUTPUT.Default;
        if (renderer.capabilities && renderer.capabilities.isWebGL2 && ssaoPass.beautyRenderTarget) {
          ssaoPass.beautyRenderTarget.texture.type = THREE.HalfFloatType;
        }
        outputPass = new THREE.ShaderPass({
          uniforms: { tDiffuse: { value: null }, uExposure: { value: 0.90 } },
          vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform sampler2D tDiffuse; uniform float uExposure; varying vec2 vUv; vec3 aces(vec3 x){ float a=2.51,b=0.03,c=2.43,d=0.59,e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e),0.0,1.0); } void main(){ vec4 t=texture2D(tDiffuse,vUv); gl_FragColor=vec4(pow(max(aces(t.rgb*uExposure),vec3(0.0001)),vec3(1.0/2.2)),t.a); }',
        });
        composer.addPass(ssaoPass);
        composer.addPass(outputPass);
      }
    } catch (e) {
      composer = null;
      ssaoPass = null;
      outputPass = null;
    }

    // ========================================================================
    // 1. CONSTANT LIGHT RIG (Never adds/removes lights -> ZERO Shader Stutters!)
    // ========================================================================
    const skyDome = PBR.createSkyDome();
    scene.add(skyDome);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x223026, 0.56);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.06);
    dirLight.position.set(48, 64, 26);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.radius = 3.5;
    dirLight.shadow.camera.near = 4;
    dirLight.shadow.camera.far = 145;
    dirLight.shadow.camera.left = -26;
    dirLight.shadow.camera.right = 26;
    dirLight.shadow.camera.top = 68;
    dirLight.shadow.camera.bottom = -14;
    dirLight.shadow.bias = -0.0004;
    dirLight.shadow.normalBias = 0.025;
    scene.add(dirLight);
    scene.add(dirLight.target);
    dirLight.target.position.set(0, 0, -28);

    // ========================================================================
    // 2. GPU-CURVED & HILL-ELEVATED 3D PBR HIGHWAY + VERGES + GUARDRAILS (0 CPU Vertex Loops!)
    // ========================================================================
    const uRoadCurve = { value: 0.0 };
    const uRoadHill = { value: 0.0 };
    let currentTwoWay = false;
    let roadTexSet = PBR.createAsphaltTextures(false);
    const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, ROAD_LENGTH, 8, 72);
    roadGeo.rotateX(-Math.PI * 0.5);
    roadGeo.translate(0, 0, -ROAD_LENGTH * 0.5 + 30);

    const roadMat = PBR.attachRoadCurveShader(new THREE.MeshStandardMaterial({
      map: roadTexSet.map,
      bumpMap: roadTexSet.bumpMap,
      bumpScale: 0.032,
      normalMap: roadTexSet.normalMap || null,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughnessMap: roadTexSet.roughnessMap,
      roughness: 0.80,
      metalness: 0.08,
      envMapIntensity: 0.62,
    }), uRoadCurve, uRoadHill);
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true;
    roadMesh.frustumCulled = false;
    scene.add(roadMesh);

    // Helper: sweeps a 2D [x, y, vTex] cross-section along Z (+30 down to +30-ROAD_LENGTH) for beveled GPU-curved Jersey barriers!
    function buildSweptProfileGeometry(profilePts, zStart, length, zSegs) {
      const pCount = profilePts.length;
      const ringCount = zSegs + 1;
      const positions = new Float32Array(ringCount * pCount * 3);
      const uvs = new Float32Array(ringCount * pCount * 2);
      const indices = [];
      for (let iz = 0; iz <= zSegs; iz++) {
        const tz = iz / zSegs;
        const zVal = zStart - tz * length;
        for (let k = 0; k < pCount; k++) {
          const idx = iz * pCount + k;
          positions[idx * 3] = profilePts[k][0];
          positions[idx * 3 + 1] = profilePts[k][1];
          positions[idx * 3 + 2] = zVal;
          uvs[idx * 2] = tz;
          uvs[idx * 2 + 1] = profilePts[k][2];
        }
      }
      for (let iz = 0; iz < zSegs; iz++) {
        for (let k = 0; k < pCount - 1; k++) {
          const a = iz * pCount + k;
          const b = (iz + 1) * pCount + k;
          const c = (iz + 1) * pCount + (k + 1);
          const d = iz * pCount + (k + 1);
          indices.push(a, b, d, b, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    }

    const barrierTex = PBR.getWeatheredBarrierTexture ? PBR.getWeatheredBarrierTexture() : null;
    const vergeMat = PBR.attachRoadCurveShader(new THREE.MeshStandardMaterial({
      color: 0xd8d5cc,
      map: barrierTex || (PBR.getSurfaceTexture ? PBR.getSurfaceTexture('concrete', 24, 1) : null),
      normalMap: PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture('concrete', 24, 1) : null,
      roughnessMap: PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture('concrete', 24, 1) : null,
      normalScale: new THREE.Vector2(0.68, 0.68),
      roughness: 0.90,
      metalness: 0.04,
      envMapIntensity: 0.28,
    }), uRoadCurve, uRoadHill);

    const zStartBarrier = 30;
    const hwRoad = ROAD_WIDTH * 0.5;
    const leftBarrierProfile = [
      [-hwRoad - 0.02, -0.02, 0.00],
      [-hwRoad - 0.16,  0.14, 0.16],
      [-hwRoad - 0.28,  0.54, 0.68],
      [-hwRoad - 0.38,  0.64, 0.85],
      [-hwRoad - 0.68,  0.64, 0.92],
      [-hwRoad - 0.80,  0.52, 0.72],
      [-hwRoad - 0.96,  0.12, 0.18],
      [-hwRoad - 1.45, -0.07, 0.00],
    ];
    const rightBarrierProfile = [
      [hwRoad + 1.45, -0.07, 0.00],
      [hwRoad + 0.96,  0.12, 0.18],
      [hwRoad + 0.80,  0.52, 0.72],
      [hwRoad + 0.68,  0.64, 0.92],
      [hwRoad + 0.38,  0.64, 0.85],
      [hwRoad + 0.28,  0.54, 0.68],
      [hwRoad + 0.16,  0.14, 0.16],
      [hwRoad + 0.02, -0.02, 0.00],
    ];

    const vergeGroupTmp = new THREE.Group();
    const vL = new THREE.Mesh(buildSweptProfileGeometry(leftBarrierProfile, zStartBarrier, ROAD_LENGTH, 64), vergeMat);
    const vR = new THREE.Mesh(buildSweptProfileGeometry(rightBarrierProfile, zStartBarrier, ROAD_LENGTH, 64), vergeMat);
    vergeGroupTmp.add(vL, vR);
    PBR.optimizeStaticGroup(vergeGroupTmp, true);
    vergeGroupTmp.traverse((c) => { if (c.isMesh) c.frustumCulled = false; });
    scene.add(vergeGroupTmp);

    // Subtle grounded AO contact crease along left & right curb-to-asphalt seams
    const seamAoMat = PBR.attachRoadCurveShader(new THREE.MeshBasicMaterial({
      color: 0x090d14,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    }), uRoadCurve, uRoadHill);
    const seamGeoL = new THREE.PlaneGeometry(0.62, ROAD_LENGTH, 1, 64);
    seamGeoL.rotateX(-Math.PI * 0.5);
    seamGeoL.translate(-hwRoad + 0.22, 0.009, -ROAD_LENGTH * 0.5 + 30);
    const seamGeoR = new THREE.PlaneGeometry(0.62, ROAD_LENGTH, 1, 64);
    seamGeoR.rotateX(-Math.PI * 0.5);
    seamGeoR.translate(hwRoad - 0.22, 0.009, -ROAD_LENGTH * 0.5 + 30);
    const seamAoL = new THREE.Mesh(seamGeoL, seamAoMat);
    const seamAoR = new THREE.Mesh(seamGeoR, seamAoMat);
    seamAoL.frustumCulled = false;
    seamAoR.frustumCulled = false;
    scene.add(seamAoL, seamAoR);

    // Sleek low-profile chamfered metal capping strip along the concrete barrier ridge (replaces blocky hovering boxes!)
    const railMat = PBR.attachRoadCurveShader(new THREE.MeshStandardMaterial({
      color: 0x94a3b8, roughness: 0.44, metalness: 0.68, envMapIntensity: 0.45,
    }), uRoadCurve, uRoadHill);
    const railGroupTmp = new THREE.Group();
    const rL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, ROAD_LENGTH, 1, 1, 64), railMat);
    rL.position.set(-hwRoad - 0.52, 0.66, -ROAD_LENGTH * 0.5 + 30);
    const rR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, ROAD_LENGTH, 1, 1, 64), railMat);
    rR.position.set(hwRoad + 0.52, 0.66, -ROAD_LENGTH * 0.5 + 30);
    railGroupTmp.add(rL, rR);
    PBR.optimizeStaticGroup(railGroupTmp, true);
    railGroupTmp.traverse((c) => { if (c.isMesh) c.frustumCulled = false; });
    scene.add(railGroupTmp);

    // Merged Delineator Posts + Organic Alpha-Cutout Wild Grass Tufts
    const delineatorPairs = [];
    const delinGroup = new THREE.Group();
    const postWhiteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
    const postRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42 });
    const tuftMat = PBR.attachWindSwayShader(new THREE.MeshStandardMaterial({
      color: 0xeef7e4,
      map: PBR.getGrassTuftAlphaTexture ? PBR.getGrassTuftAlphaTexture() : null,
      alphaTest: 0.38,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.86,
      envMapIntensity: 0.25,
    }), 0.05, false);
    for (let i = 0; i < 28; i++) {
      const pair = new THREE.Group();
      [-1, 1].forEach((side) => {
        const px = side * (ROAD_WIDTH * 0.5 + 0.52);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.62, 6), postWhiteMat);
        post.position.set(px, 0.86, 0);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.16, 6), postRedMat);
        band.position.set(px, 1.06, 0);
        const tx = side * (ROAD_WIDTH * 0.5 + 1.25);
        for (let k = 0; k < 2; k++) {
          const tuft = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.82), tuftMat);
          tuft.position.set(tx, 0.34, 1.4);
          tuft.rotation.y = k * Math.PI * 0.5 + (i % 3) * 0.4;
          pair.add(tuft);
        }
        pair.add(post, band);
      });
      PBR.optimizeStaticGroup(pair, false);
      delinGroup.add(pair);
      delineatorPairs.push({ group: pair, baseIdx: i });
    }
    scene.add(delinGroup);

    // Left & Right 3D Ground Terrain Planes + Sparkling 3D Animated Ocean (3-Map PBR: Albedo+Normal+Roughness!)
    const terrainMatL = new THREE.MeshStandardMaterial({
      map: PBR.getGroundTexture('grass'),
      normalMap: PBR.getGroundNormalTexture ? PBR.getGroundNormalTexture('grass') : null,
      roughnessMap: PBR.getGroundRoughnessTexture ? PBR.getGroundRoughnessTexture('grass') : null,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.92,
      metalness: 0.02,
      envMapIntensity: 0.30,
    });
    const terrainMatR = new THREE.MeshStandardMaterial({
      map: PBR.getGroundTexture('grass'),
      normalMap: PBR.getGroundNormalTexture ? PBR.getGroundNormalTexture('grass') : null,
      roughnessMap: PBR.getGroundRoughnessTexture ? PBR.getGroundRoughnessTexture('grass') : null,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.92,
      metalness: 0.02,
      envMapIntensity: 0.30,
    });
    const terrainL = new THREE.Mesh(new THREE.PlaneGeometry(420, 460), terrainMatL);
    terrainL.rotation.x = -Math.PI * 0.5;
    terrainL.position.set(-210 - ROAD_WIDTH * 0.5, -0.06, -155);
    terrainL.receiveShadow = true;

    const terrainR = new THREE.Mesh(new THREE.PlaneGeometry(420, 460), terrainMatR);
    terrainR.rotation.x = -Math.PI * 0.5;
    terrainR.position.set(210 + ROAD_WIDTH * 0.5, -0.06, -155);
    terrainR.receiveShadow = true;
    scene.add(terrainL, terrainR);

    const waterNormal = PBR.createWaterNormalTexture();
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x0369a1,
      normalMap: waterNormal,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.14,
      metalness: 0.12,
      clearcoat: 0.82,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.55,
    });
    const oceanMesh = new THREE.Mesh(new THREE.PlaneGeometry(950, 520), oceanMat);
    oceanMesh.rotation.x = -Math.PI * 0.5;
    oceanMesh.position.set(0, -0.35, -165);
    oceanMesh.visible = false;
    scene.add(oceanMesh);

    const surfStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 420),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.58 })
    );
    surfStrip.rotation.x = -Math.PI * 0.5;
    surfStrip.position.set(ROAD_WIDTH * 0.5 + 3.0, -0.03, -155);
    surfStrip.visible = false;
    scene.add(surfStrip);

    // Scrolling Highway Streetlamp Poles (Urban / Old Town / Japan — Zero dynamic lights!)
    const streetlampPairs = [];
    const streetlampGroup = new THREE.Group();
    const lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.72 });
    const lampBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde047,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    });
    for (let i = 0; i < 10; i++) {
      const lPair = new THREE.Group();
      [-1, 1].forEach((side) => {
        const lx = side * (ROAD_WIDTH * 0.5 + 1.15);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 7.6, 6), lampPoleMat);
        mast.position.set(lx, 3.8, 0);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.12), lampPoleMat);
        arm.position.set(lx - side * 0.85, 7.55, 0);
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.24), lampBulbMat);
        bulb.position.set(lx - side * 1.55, 7.45, 0);
        lPair.add(mast, arm, bulb);
      });
      PBR.optimizeStaticGroup(lPair, false);
      streetlampGroup.add(lPair);
      streetlampPairs.push({ group: lPair, baseIdx: i });
    }
    streetlampGroup.visible = false;
    scene.add(streetlampGroup);

    // ========================================================================
    // 3. 5 GEOGRAPHICALLY ACCURATE 3D HORIZONS + SEA OF CLOUDS + GOD-RAYS!
    // ========================================================================
    const folTex = PBR.getSurfaceTexture ? PBR.getSurfaceTexture('foliage_green', 8, 4) : null;
    const rockTex = PBR.getSurfaceTexture ? PBR.getSurfaceTexture('karst_rock', 6, 4) : null;
    const mtNearMat = new THREE.MeshStandardMaterial({ color: 0x1d522c, map: folTex, roughness: 0.90, envMapIntensity: 0.22 });
    const mtFarMat = new THREE.MeshStandardMaterial({ color: 0x3b6978, map: rockTex, roughness: 0.94, envMapIntensity: 0.20 });
    const highlandNearMat = new THREE.MeshStandardMaterial({ color: 0x2a6635, map: folTex, roughness: 0.92, envMapIntensity: 0.22 });
    const highlandFarMat = new THREE.MeshStandardMaterial({ color: 0x4b7760, roughness: 0.94, envMapIntensity: 0.18 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });

    function buildRidgeMesh(width, depth, zCenter, maxH, seed, mat, softRolling) {
      const geo = new THREE.PlaneGeometry(width, depth, 64, 14);
      geo.rotateX(-Math.PI * 0.5);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const roadMask = Math.min(1, Math.max(0, (Math.abs(x) - 26) / 36));
        const zFade = Math.sin(((z + depth * 0.5) / depth) * Math.PI);
        let h;
        if (softRolling) {
          const w1 = 0.5 + 0.5 * Math.sin(x * 0.018 + seed);
          const w2 = 0.5 + 0.5 * Math.cos(x * 0.042 - seed * 1.4 + z * 0.015);
          h = (w1 * 0.68 + w2 * 0.32) * maxH * roadMask * zFade;
        } else {
          const r1 = 1.0 - Math.abs(Math.sin(x * 0.024 + seed));
          const r2 = 1.0 - Math.abs(Math.sin(x * 0.061 - seed * 1.7 + z * 0.02));
          const r3 = 0.5 + 0.5 * Math.cos(x * 0.13 + z * 0.05);
          h = (r1 * 0.56 + r2 * 0.30 + r3 * 0.14) * maxH * roadMask * zFade;
        }
        pos.setY(i, h - 0.6);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat);
      m.position.set(0, 0, zCenter);
      return m;
    }

    // Mode 1: Mountain Range (Northwest passes, Hai Van, Karst, Japan)
    const horizonMountainGroup = new THREE.Group();
    horizonMountainGroup.add(
      buildRidgeMesh(520, 95, -215, 38, 0.8, mtNearMat, false),
      buildRidgeMesh(680, 120, -320, 68, 2.3, mtFarMat, false)
    );
    scene.add(horizonMountainGroup);

    // Mode 2: Rolling Highland Hills (Forest, Old Town, Tay Nguyen highlands, Southeast hills)
    const horizonHighlandGroup = new THREE.Group();
    horizonHighlandGroup.add(
      buildRidgeMesh(560, 100, -230, 19, 1.2, highlandNearMat, true),
      buildRidgeMesh(720, 125, -335, 31, 2.9, highlandFarMat, true)
    );
    horizonHighlandGroup.visible = false;
    scene.add(horizonHighlandGroup);

    // Mode 3: Flat Delta Horizon (Mekong & Red River — ZERO mountains, open bamboo treelines!)
    const horizonFlatGroup = new THREE.Group();
    const flatTreeMat = new THREE.MeshStandardMaterial({ color: 0x2f6a2e, roughness: 0.94, envMapIntensity: 0.15 });
    const flatHazeMat = new THREE.MeshBasicMaterial({ color: 0x6b8f5e, transparent: true, opacity: 0.45 });
    const deltaHazeBand = new THREE.Mesh(new THREE.PlaneGeometry(880, 4.5), flatHazeMat);
    deltaHazeBand.position.set(0, 1.8, -325);
    horizonFlatGroup.add(deltaHazeBand);
    for (let i = 0; i < 18; i++) {
      const sideX = (i - 8.5) * 44;
      if (Math.abs(sideX) < 30) continue;
      const grove = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5 + (i % 3) * 2.2, 0), flatTreeMat);
      grove.scale.set(2.8, 0.45, 0.9);
      grove.position.set(sideX, 1.2, -235 - (i % 4) * 22);
      horizonFlatGroup.add(grove);
    }
    PBR.optimizeStaticGroup(horizonFlatGroup, false);
    horizonFlatGroup.visible = false;
    scene.add(horizonFlatGroup);

    // Mode 4: City Skyline (TP.HCM, Ha Noi, Da Nang, Hai Phong — Skyscrapers & Lit Windows!)
    const horizonCityGroup = new THREE.Group();
    const cityWinTex = PBR.getBuildingWindowTexture ? PBR.getBuildingWindowTexture() : null;
    const citySkyMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: cityWinTex,
      emissive: 0xfde68a,
      emissiveMap: cityWinTex,
      emissiveIntensity: 0.3,
      roughness: 0.48,
      metalness: 0.35,
    });
    const cityBeaconMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xff1e42,
      emissiveIntensity: 1.6,
    });
    for (let i = 0; i < 36; i++) {
      const bx = ((i - 17.5) * 18) + (i % 2) * 5;
      if (Math.abs(bx) < 28) continue;
      const bh = 28 + ((i * 19) % 74);
      const bw = 9 + (i % 4) * 2.5;
      const bz = -220 - (i % 5) * 24;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw), citySkyMat);
      tower.position.set(bx, bh * 0.5 - 0.5, bz);
      horizonCityGroup.add(tower);
      if (bh > 68) {
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 16, 6), lampPoleMat);
        spire.position.set(bx, bh + 7.5, bz);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), cityBeaconMat);
        beacon.position.set(bx, bh + 15.8, bz);
        horizonCityGroup.add(spire, beacon);
      }
    }
    PBR.optimizeStaticGroup(horizonCityGroup, false);
    horizonCityGroup.visible = false;
    scene.add(horizonCityGroup);

    // Mode 5: Ocean Horizon (Beach, Sea Crossing, Coast & Islands — Distant Islands & Ships!)
    const horizonOceanGroup = new THREE.Group();
    const islMat = new THREE.MeshStandardMaterial({ color: 0x2c6e58, roughness: 0.92, envMapIntensity: 0.18 });
    [-165, 145].forEach((ix, idx) => {
      const island = new THREE.Mesh(new THREE.ConeGeometry(42 + idx * 14, 11 + idx * 3, 12), islMat);
      island.scale.set(1.8, 0.75, 0.9);
      island.position.set(ix, 3.2, -330 - idx * 18);
      horizonOceanGroup.add(island);
    });
    // Distant Cargo Ship on far water horizon
    const shipHull = new THREE.Mesh(new THREE.BoxGeometry(22, 3.2, 5.5), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
    shipHull.position.set(78, 1.2, -265);
    const shipBridge = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.6, 4.5), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }));
    shipBridge.position.set(85, 4.6, -265);
    const shipCargo = new THREE.Mesh(new THREE.BoxGeometry(11, 2.4, 4.2), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.65 }));
    shipCargo.position.set(75, 3.6, -265);
    horizonOceanGroup.add(shipHull, shipBridge, shipCargo);
    PBR.optimizeStaticGroup(horizonOceanGroup, false);
    horizonOceanGroup.visible = false;
    scene.add(horizonOceanGroup);

    // Northwest Drifting 3D Sea of Clouds (Floats inside Mountain Valleys!)
    const cloudSeaGroup = new THREE.Group();
    const cloudTex = PBR.getCloudPuffTexture ? PBR.getCloudPuffTexture() : null;
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      map: cloudTex,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const cloudPuffs = [];
    for (let i = 0; i < 20; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const puff = new THREE.Mesh(new THREE.PlaneGeometry(46, 18), cloudMat);
      const baseX = side * (28 + (i % 5) * 24);
      const baseY = 6 + (i % 4) * 3.2;
      const baseZ = -85 - Math.floor(i / 2) * 19;
      puff.position.set(baseX, baseY, baseZ);
      puff.rotation.x = -Math.PI * 0.38;
      cloudSeaGroup.add(puff);
      cloudPuffs.push({ mesh: puff, baseX, baseY, phase: i * 0.9 });
    }
    cloudSeaGroup.visible = false;
    scene.add(cloudSeaGroup);

    // Volumetric Sunbeams (God-Rays) & Post-Rain 3D Rainbow Arch!
    const sunbeamGroup = new THREE.Group();
    const sunbeamMat = new THREE.MeshBasicMaterial({
      color: 0xfef3c7,
      map: PBR.getSunbeamTexture ? PBR.getSunbeamTexture() : null,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (let s = 0; s < 5; s++) {
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(24, 110), sunbeamMat);
      shaft.position.set(-48 + s * 28, 34, -180 - s * 14);
      shaft.rotation.z = -0.34;
      sunbeamGroup.add(shaft);
    }
    sunbeamGroup.visible = false;
    scene.add(sunbeamGroup);

    const rainbowMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: PBR.getRainbowTexture ? PBR.getRainbowTexture() : null,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const rainbowMesh = new THREE.Mesh(new THREE.PlaneGeometry(260, 130), rainbowMat);
    rainbowMesh.position.set(22, 42, -255);
    rainbowMesh.visible = false;
    scene.add(rainbowMesh);

    const horizonGroup = horizonMountainGroup;

    const fujiGroup = new THREE.Group();
    const fujiCone = new THREE.Mesh(new THREE.ConeGeometry(98, 80, 24), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 }));
    fujiCone.position.set(0, 39, -380);
    const fujiSnow = new THREE.Mesh(new THREE.ConeGeometry(35, 30, 24), snowCapMat);
    fujiSnow.position.set(0, 65, -380);
    fujiGroup.add(fujiCone, fujiSnow);
    PBR.optimizeStaticGroup(fujiGroup, false);
    fujiGroup.visible = false;
    scene.add(fujiGroup);

    // V-Formation of Soaring 3D White Storks / Seagulls (Flapping wings across the sky!)
    const birdFlockGroup = new THREE.Group();
    const birds = [];
    const birdWingMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
    for (let b = 0; b < 7; b++) {
      const bRoot = new THREE.Group();
      const idx = b - 3;
      bRoot.position.set(idx * 2.2, Math.abs(idx) * 0.35, Math.abs(idx) * 1.8);
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.28), birdWingMat);
      wL.rotation.x = -Math.PI * 0.5;
      wL.position.x = -0.45;
      const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.28), birdWingMat);
      wR.rotation.x = -Math.PI * 0.5;
      wR.position.x = 0.45;
      bRoot.add(wL, wR);
      birdFlockGroup.add(bRoot);
      birds.push({ wL, wR, phase: b * 0.7 });
    }
    scene.add(birdFlockGroup);

    // ========================================================================
    // 4. GPU-MERGED 3D CABLE-STAYED BRIDGE RIG (1 Single Draw Call!)
    // ========================================================================
    const bridgeGroup = new THREE.Group();
    const bridgeCableSpecs = [];
    const towerConcreteMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      map: PBR.getSurfaceTexture ? PBR.getSurfaceTexture('concrete', 1, 6) : null,
      normalMap: PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture('concrete', 1, 6) : null,
      roughnessMap: PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture('concrete', 1, 6) : null,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.72,
    });
    const cableGoldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.3 });
    const bridgeUpVec = new THREE.Vector3(0, 1, 0);
    [-95, -225].forEach((pz) => {
      const pylon = new THREE.Group();
      pylon.position.z = pz;
      [-ROAD_WIDTH * 0.5 - 1.4, ROAD_WIDTH * 0.5 + 1.4].forEach((px) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.7, 38, 2.3), towerConcreteMat);
        leg.position.set(px, 16, 0);
        pylon.add(leg);
        for (let c = 1; c <= 7; c++) {
          [-1, 1].forEach((dir) => {
            const pTop = new THREE.Vector3(px * 0.96, 32.2 - c * 0.72, 0);
            const pBot = new THREE.Vector3(px * 0.96, 0.8, dir * c * 8.2);
            const delta = pTop.clone().sub(pBot);
            const len = delta.length();
            const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 5), cableGoldMat);
            cable.position.copy(pBot).add(pTop).multiplyScalar(0.5);
            cable.quaternion.setFromUnitVectors(bridgeUpVec, delta.normalize());
            pylon.add(cable);
            bridgeCableSpecs.push({ zTopAbs: Math.abs(pTop.z), zBotAbs: Math.abs(pBot.z), yTop: pTop.y, yBot: pBot.y });
          });
        }
      });
      const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 4.6, 1.8, 2.1), towerConcreteMat);
      crossBeam.position.set(0, 29.5, 0);
      pylon.add(crossBeam);
      bridgeGroup.add(pylon);
    });
    PBR.optimizeStaticGroup(bridgeGroup, true);
    bridgeGroup.visible = false;
    scene.add(bridgeGroup);

    // ========================================================================
    // 5. GPU-MERGED 3D PHONG NHA STALACTITE CAVE (0 Dynamic Lights = 0 Stutters!)
    // ========================================================================
    const karstTex = PBR.getSurfaceTexture ? PBR.getSurfaceTexture('karst_rock', 6, 6) : null;
    const caveRockMat = new THREE.MeshStandardMaterial({ color: 0x475569, map: karstTex, roughness: 0.78, side: THREE.DoubleSide });
    const stalactiteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, map: karstTex, roughness: 0.42 });

    const portalGroup = new THREE.Group();
    const cliffL = new THREE.Mesh(new THREE.DodecahedronGeometry(18, 1), caveRockMat);
    cliffL.position.set(-19, 10, 0);
    const cliffR = new THREE.Mesh(new THREE.DodecahedronGeometry(18, 1), caveRockMat);
    cliffR.position.set(19, 10, 0);
    const cliffTop = new THREE.Mesh(new THREE.BoxGeometry(46, 18, 10), caveRockMat);
    cliffTop.position.set(0, 17.5, 0);
    const darkMouth = new THREE.Mesh(new THREE.CircleGeometry(10.2, 18, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x030712 }));
    darkMouth.position.set(0, 0.1, 5.2);
    portalGroup.add(cliffL, cliffR, cliffTop, darkMouth);
    PBR.optimizeStaticGroup(portalGroup, false);
    portalGroup.visible = false;
    scene.add(portalGroup);

    const caveInteriorGroup = new THREE.Group();
    const vaultGeo = new THREE.CylinderGeometry(14.5, 14.5, 280, 18, 16, true, 0, Math.PI);
    vaultGeo.rotateZ(Math.PI * 0.5);
    vaultGeo.rotateY(Math.PI * 0.5);
    const vPos = vaultGeo.attributes.position;
    for (let i = 0; i < vPos.count; i++) {
      const vx = vPos.getX(i), vy = vPos.getY(i), vz = vPos.getZ(i);
      const jitter = Math.sin(vz * 0.18 + vx * 0.4) * 1.1 + Math.cos(vz * 0.35 - vy * 0.3) * 0.65;
      if (vy > 1.2) vPos.setXYZ(i, vx + jitter * 0.4, vy + jitter * 0.5, vz);
    }
    vaultGeo.computeVertexNormals();
    const vaultMesh = new THREE.Mesh(vaultGeo, caveRockMat);
    vaultMesh.position.set(0, 0, -110);
    caveInteriorGroup.add(vaultMesh);

    const stalactitesRing = new THREE.Group();
    const caveGemColors = [0xf59e0b, 0x38bdf8, 0xc084fc, 0x34d399];
    for (let i = 0; i < 72; i++) {
      const z = -((i * 3.6) % 250) + 15;
      const ang = 0.22 + ((i * 0.618) % 1) * (Math.PI - 0.44);
      const rx = Math.cos(ang) * 13.2;
      const ry = Math.sin(ang) * 13.2;
      const h = 2.5 + (i % 5) * 1.25;
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.45 + (i % 3) * 0.18, h, 7), stalactiteMat);
      st.position.set(rx, ry - h * 0.35, z);
      st.rotation.x = Math.PI;
      stalactitesRing.add(st);

      if (i % 2 === 0) {
        const side = i % 4 === 0 ? -1 : 1;
        const sgX = side * (ROAD_WIDTH * 0.5 + 1.8 + (i % 3) * 0.8);
        const sgH = 2.0 + (i % 4) * 0.95;
        const sg = new THREE.Mesh(new THREE.ConeGeometry(0.58, sgH, 7), stalactiteMat);
        sg.position.set(sgX, sgH * 0.5, z);
        stalactitesRing.add(sg);

        if (i % 6 === 0) {
          // Touristic Cavern Colored Floodlight Crystal Fixtures along cave walls!
          const lampCol = caveGemColors[(i / 6) % caveGemColors.length];
          const lampOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: lampCol }));
          lampOrb.position.set(sgX, 0.6, z + 0.8);
          stalactitesRing.add(lampOrb);
        }
      }
    }
    PBR.optimizeStaticGroup(stalactitesRing, false);
    caveInteriorGroup.add(stalactitesRing);
    caveInteriorGroup.visible = false;
    scene.add(caveInteriorGroup);

    // ========================================================================
    // 6. PLAYER, COCKPIT, POOLED TRAFFIC, PROPS, POWERUPS & WEATHER
    // ========================================================================
    const playerRig = window.GameVehicles3D.createPlayerRig(scene);
    const cockpitRig = window.GameVehicles3D.createCockpit3DRig(camera);

    const trafficPool = {};
    const activeTrafficGroup = new THREE.Group();
    scene.add(activeTrafficGroup);

    const propCachePool = {};
    const activePropGroup = new THREE.Group();
    scene.add(activePropGroup);

    // GPU InstancedMesh Alpha-Cutout Palms & Broadleaf Roadside Forest (4 Draw Calls for 96+ Trees!)
    const TREE_POOL_CAP = 48;
    const instancedForestGroup = new THREE.Group();
    const instTreeBarkMat = new THREE.MeshStandardMaterial({
      color: 0xd6ccc2,
      map: PBR.getSurfaceTexture ? PBR.getSurfaceTexture('bark', 1, 2) : null,
      normalMap: PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture('bark', 1, 2) : null,
      roughnessMap: PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture('bark', 1, 2) : null,
      roughness: 0.90,
      envMapIntensity: 0.25,
    });
    const instPalmCrownMat = PBR.attachWindSwayShader(new THREE.MeshStandardMaterial({
      map: PBR.getPalmFrondAlphaTexture ? PBR.getPalmFrondAlphaTexture() : null,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.78,
      envMapIntensity: 0.30,
    }), 0.10, false);
    const instLeafCrownMat = PBR.attachWindSwayShader(new THREE.MeshStandardMaterial({
      map: PBR.getTreeFoliageAlphaTexture ? PBR.getTreeFoliageAlphaTexture() : null,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.80,
      envMapIntensity: 0.30,
    }), 0.08, false);

    const palmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.24, 2.1, 0.04),
      new THREE.Vector3(0.64, 4.3, 0.12),
      new THREE.Vector3(0.95, 6.35, 0.18),
    ]);
    const palmTrunkGeo = new THREE.TubeGeometry(palmCurve, 7, 0.21, 6, false);
    if (palmTrunkGeo.attributes && palmTrunkGeo.attributes.position) {
      const posAttr = palmTrunkGeo.attributes.position;
      const cPt = new THREE.Vector3();
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i), vy = posAttr.getY(i), vz = posAttr.getZ(i);
        const t = Math.max(0, Math.min(1, vy / 6.35));
        palmCurve.getPointAt(t, cPt);
        const taper = 1.38 - t * 0.66;
        posAttr.setXYZ(i, cPt.x + (vx - cPt.x) * taper, cPt.y + (vy - cPt.y) * taper, cPt.z + (vz - cPt.z) * taper);
      }
      palmTrunkGeo.computeVertexNormals();
    }
    const palmCrownTmp = new THREE.Group();
    for (let f = 0; f < 7; f++) {
      const ang = (f / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 3.75), instPalmCrownMat);
      frond.position.set(0.95 + Math.sin(ang) * 1.28, 6.26 - (f % 2) * 0.16, 0.18 + Math.cos(ang) * 1.28);
      frond.rotation.order = 'YXZ';
      frond.rotation.y = ang;
      frond.rotation.x = 0.54 + (f % 3) * 0.18;
      frond.rotation.z = (f % 2 === 0 ? 1 : -1) * 0.12;
      palmCrownTmp.add(frond);
    }
    PBR.optimizeStaticGroup(palmCrownTmp, true);
    const palmCrownGeo = (palmCrownTmp.children[0] && palmCrownTmp.children[0].geometry) || new THREE.PlaneGeometry(3.2, 3.8);

    const leafTrunkTmp = new THREE.Group();
    const ltRoot = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.85, 7), instTreeBarkMat);
    ltRoot.position.y = 0.42;
    const ltMain = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 4.3, 7), instTreeBarkMat);
    ltMain.position.set(0.08, 2.15, 0);
    ltMain.rotation.z = -0.05;
    const ltFork = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.65, 6), instTreeBarkMat);
    ltFork.position.set(-0.38, 3.1, 0.14);
    ltFork.rotation.z = 0.48;
    leafTrunkTmp.add(ltRoot, ltMain, ltFork);
    PBR.optimizeStaticGroup(leafTrunkTmp, true);
    const leafTrunkGeo = (leafTrunkTmp.children[0] && leafTrunkTmp.children[0].geometry) || new THREE.CylinderGeometry(0.18, 0.38, 4.4, 7);

    const leafCrownTmp = new THREE.Group();
    [
      [0.14, 4.85, -0.06, 4.6, 4.6, 0.1, 0.08],
      [0.14, 4.85, -0.06, 4.5, 4.5, 1.15, -0.08],
      [0.14, 4.85, -0.06, 4.4, 4.4, 2.20, 0.10],
      [-0.85, 3.95, 0.35, 3.2, 3.0, 0.6, 0.22],
      [0.95, 4.10, -0.30, 3.3, 3.1, 2.1, -0.20],
    ].forEach(([cx, cy, cz, cw, ch, ry, rx]) => {
      const card = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), instLeafCrownMat);
      card.position.set(cx, cy, cz);
      card.rotation.order = 'YXZ';
      card.rotation.y = ry;
      card.rotation.x = rx;
      leafCrownTmp.add(card);
    });
    PBR.optimizeStaticGroup(leafCrownTmp, true);
    const leafCrownGeo = (leafCrownTmp.children[0] && leafCrownTmp.children[0].geometry) || new THREE.PlaneGeometry(5.0, 5.2);

    const palmTrunkInst = new THREE.InstancedMesh(palmTrunkGeo, instTreeBarkMat, TREE_POOL_CAP);
    const palmCrownInst = new THREE.InstancedMesh(palmCrownGeo, instPalmCrownMat, TREE_POOL_CAP);
    const leafTrunkInst = new THREE.InstancedMesh(leafTrunkGeo, instTreeBarkMat, TREE_POOL_CAP);
    const leafCrownInst = new THREE.InstancedMesh(leafCrownGeo, instLeafCrownMat, TREE_POOL_CAP);
    [palmTrunkInst, palmCrownInst, leafTrunkInst, leafCrownInst].forEach((im) => {
      im.frustumCulled = false;
      im.castShadow = true;
      im.receiveShadow = true;
      im.count = 0;
      instancedForestGroup.add(im);
    });
    scene.add(instancedForestGroup);
    const instDummy = new THREE.Object3D();
    let activeInstancedTreeCount = 0;

    // GPU InstancedMesh Road-Seam Grass Tufts, Mossy Rocks & Curb Pebbles (3 Draw Calls for Organic Blending!)
    const GRASS_POOL_CAP = 120;
    const ROCK_POOL_CAP = 72;
    const PEBBLE_POOL_CAP = 84;
    const vergeScatterGroup = new THREE.Group();

    const vergeGrassMat = PBR.attachWindSwayShader(new THREE.MeshStandardMaterial({
      color: 0xeef7e4,
      map: PBR.getGrassTuftAlphaTexture ? PBR.getGrassTuftAlphaTexture() : null,
      alphaTest: 0.36,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.86,
      envMapIntensity: 0.25,
    }), 0.06, false);
    const vGrassTmp = new THREE.Group();
    for (let k = 0; k < 2; k++) {
      const blade = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.94), vergeGrassMat);
      blade.position.y = 0.42;
      blade.rotation.order = 'YXZ';
      blade.rotation.y = k * Math.PI * 0.5 + 0.35;
      blade.rotation.x = 0.12;
      vGrassTmp.add(blade);
    }
    PBR.optimizeStaticGroup(vGrassTmp, false);
    const vergeGrassGeo = (vGrassTmp.children[0] && vGrassTmp.children[0].geometry) || new THREE.PlaneGeometry(1.38, 0.94);

    const vergeRockMat = new THREE.MeshStandardMaterial({
      color: 0xc2c8cc,
      map: PBR.getSurfaceTexture ? PBR.getSurfaceTexture('karst_rock', 1, 1) : null,
      normalMap: PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture('karst_rock', 1, 1) : null,
      roughnessMap: PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture('karst_rock', 1, 1) : null,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughness: 0.92,
      envMapIntensity: 0.28,
    });
    const vergeRockGeo = new THREE.DodecahedronGeometry(0.46, 0);
    if (vergeRockGeo.attributes && vergeRockGeo.attributes.position) {
      const rp = vergeRockGeo.attributes.position;
      for (let i = 0; i < rp.count; i++) {
        const vx = rp.getX(i), vy = rp.getY(i), vz = rp.getZ(i);
        const j = Math.sin(vx * 7.3 + vy * 11.1 + vz * 5.7) * 0.16;
        rp.setXYZ(i, vx * (1.28 + j), (vy < 0 ? vy * 0.38 : vy * (0.68 + j * 0.6)) + 0.16, vz * (1.05 - j * 0.5));
      }
      vergeRockGeo.computeVertexNormals();
    }

    const vergePebbleMat = new THREE.MeshStandardMaterial({
      color: 0x646b73,
      roughness: 0.88,
      metalness: 0.04,
      envMapIntensity: 0.25,
    });
    const vergePebbleGeo = new THREE.DodecahedronGeometry(0.14, 0);
    vergePebbleGeo.scale(1.35, 0.48, 1.05);
    vergePebbleGeo.translate(0, 0.04, 0);

    const vergeGrassInst = new THREE.InstancedMesh(vergeGrassGeo, vergeGrassMat, GRASS_POOL_CAP);
    const vergeRockInst = new THREE.InstancedMesh(vergeRockGeo, vergeRockMat, ROCK_POOL_CAP);
    const vergePebbleInst = new THREE.InstancedMesh(vergePebbleGeo, vergePebbleMat, PEBBLE_POOL_CAP);
    [vergeGrassInst, vergeRockInst, vergePebbleInst].forEach((im, idx) => {
      im.frustumCulled = false;
      im.castShadow = idx !== 2;
      im.receiveShadow = true;
      im.count = 0;
      vergeScatterGroup.add(im);
    });
    scene.add(vergeScatterGroup);
    let activeVergeScatterCount = 0;

    // 3D Provincial Welcome & Farewell Highway Archways Pool
    const gatePool = {};
    const activeGateGroup = new THREE.Group();
    scene.add(activeGateGroup);

    const powerupPool = [];
    const powerupGroup = new THREE.Group();
    scene.add(powerupGroup);
    for (let i = 0; i < 8; i++) {
      const pg = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.12, 8, 18), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      pg.add(ring, gem);
      pg.userData = { ring, gem };
      pg.visible = false;
      powerupGroup.add(pg);
      powerupPool.push(pg);
    }

    const checkpointArch = new THREE.Group();
    const cpMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
    const cpPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 8.5, 0.65), cpMat);
    cpPillarL.position.set(-ROAD_WIDTH * 0.5 - 0.5, 4.25, 0);
    const cpPillarR = cpPillarL.clone();
    cpPillarR.position.x = ROAD_WIDTH * 0.5 + 0.5;
    const cpBanner = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 1.8, 1.4, 0.5), new THREE.MeshBasicMaterial({ color: 0xeab308 }));
    cpBanner.position.set(0, 8.2, 0);
    checkpointArch.add(cpPillarL, cpPillarR, cpBanner);
    PBR.optimizeStaticGroup(checkpointArch, false);
    checkpointArch.visible = false;
    scene.add(checkpointArch);

    const PARTICLE_COUNT = 420;
    const weatherGeo = new THREE.BufferGeometry();
    const wPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      wPositions[i * 3] = (Math.random() - 0.5) * 52;
      wPositions[i * 3 + 1] = Math.random() * 20;
      wPositions[i * 3 + 2] = -Math.random() * 88 + 10;
    }
    weatherGeo.setAttribute('position', new THREE.BufferAttribute(wPositions, 3));
    const weatherMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      map: PBR.getSmokePuffTexture ? PBR.getSmokePuffTexture() : null,
      size: 0.28,
      transparent: true,
      opacity: 0.82,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const weatherPoints = new THREE.Points(weatherGeo, weatherMat);
    weatherPoints.visible = false;
    scene.add(weatherPoints);

    // ========================================================================
    // 7. INTERACTIVE 360° ORBIT CAMERA CONTROLS
    // ========================================================================
    const orbit = {
      active: false,
      dragging: false,
      yaw: 0,
      pitch: 0.24,
      distance: 7.4,
      lastX: 0,
      lastY: 0,
    };

    if (webglCanvas && webglCanvas.addEventListener) {
      const stageEl = webglCanvas.parentElement || webglCanvas;
      stageEl.addEventListener('mousedown', (e) => {
        if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
        orbit.dragging = true;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
      });
      window.addEventListener('mousemove', (e) => {
        if (!orbit.dragging) return;
        const dx = e.clientX - orbit.lastX;
        const dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          orbit.active = true;
          orbit.yaw -= dx * 0.0085;
          orbit.pitch = Math.max(0.06, Math.min(1.25, orbit.pitch + dy * 0.0065));
        }
      });
      window.addEventListener('mouseup', () => {
        orbit.dragging = false;
      });
      stageEl.addEventListener('dblclick', () => {
        orbit.active = false;
        orbit.yaw = 0;
        orbit.pitch = 0.24;
        orbit.distance = 7.4;
      });
      stageEl.addEventListener('wheel', (e) => {
        if (!orbit.active) return;
        orbit.distance = Math.max(3.6, Math.min(24.0, orbit.distance + (e.deltaY > 0 ? 0.8 : -0.8)));
      }, { passive: true });
    }

    let lastEnvStage = '';
    let currentEnvRT = null;
    const envScene = new THREE.Scene();
    const envSkyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(20, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0x0284c7, side: THREE.BackSide })
    );
    const envGroundMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshBasicMaterial({ color: 0x1e293b })
    );
    envGroundMesh.rotation.x = -Math.PI * 0.5;
    envGroundMesh.position.y = -2;
    envScene.add(envSkyMesh, envGroundMesh);

    let smoothCamX = 0;
    let scenicPanX = 0;
    let inspectAngle = 0;
    let lastPropClearanceOk = true;
    let scenicInspectActive = false;
    let lastGroundL = '', lastGroundR = '';
    let recentRainTimer = 0;
    let currentHorizonMode = 'mountain_range';

    function getHorizonMode(mapId, seg) {
      if (mapId === 'vietnam' && seg) {
        const t = seg.terrain;
        if (t === 'sea' || t === 'coast' || t === 'island') return 'ocean_horizon';
        if (t === 'city') return 'city_skyline';
        if (t === 'mekong' || t === 'red_river') return 'flat_delta';
        if (t === 'southeast' || t === 'highlands' || t === 'central') return 'highland_hills';
        if (t === 'karst' || t === 'mountain') return 'mountain_range';
      }
      if (mapId === 'beach') return 'ocean_horizon';
      if (mapId === 'city') return 'city_skyline';
      if (mapId === 'forest' || mapId === 'old_town') return 'highland_hills';
      return 'mountain_range';
    }

    // ========================================================================
    // MAIN 60-FPS LOCKED 3D FRAME RENDERER
    // ========================================================================
    function render3DScene(frame) {
      const {
        world,
        settings,
        activeMapId,
        lighting,
        weather,
        vnSeg,
        inSolidTunnel,
        inCaveNow,
        scenicTarget,
        scenicInspect,
        dt,
      } = frame;

      if (!!settings.twoWay !== currentTwoWay) {
        currentTwoWay = !!settings.twoWay;
        roadTexSet = PBR.createAsphaltTextures(currentTwoWay);
        roadMat.map = roadTexSet.map;
        roadMat.bumpMap = roadTexSet.bumpMap;
        roadMat.normalMap = roadTexSet.normalMap || null;
        roadMat.roughnessMap = roadTexSet.roughnessMap;
        roadMat.needsUpdate = true;
      }

      const vnSpec = activeMapId === 'vietnam' ? world.vnSpecialMode : null;
      const isBridge = vnSpec === 'bridge';
      const isSea = activeMapId === 'vietnam' && vnSeg && vnSeg.terrain === 'sea';
      const isCoast = activeMapId === 'beach' || (activeMapId === 'vietnam' && vnSeg && vnSeg.terrain === 'coast' && !vnSpec);
      currentHorizonMode = getHorizonMode(activeMapId, vnSeg);

      if (PBR.updateWindTime) {
        PBR.updateWindTime(world.timeSec || 0, (lighting.rainIntensity || 0) + (weather.headlights ? 0.2 : 0));
      }

      // 1-Uniform GPU Road Curvature + Hill Elevation (0 CPU vertex loops!)
      const curve = world.roadCurve || 0;
      uRoadCurve.value = curve;

      const scrollMeters = (world.scrollOffset || 0) * Z_SCALE;
      let targetHill = 0;
      if (!inSolidTunnel && !isSea) {
        if (isBridge) {
          targetHill = 3.8;
        } else if (currentHorizonMode === 'mountain_range') {
          targetHill = 4.8 + Math.sin(scrollMeters * 0.012) * 2.8;
        } else if (currentHorizonMode === 'highland_hills') {
          targetHill = 3.1 + Math.sin(scrollMeters * 0.014) * 1.9;
        } else if (currentHorizonMode === 'city_skyline' || (currentHorizonMode === 'ocean_horizon' && !isSea)) {
          targetHill = 1.2 + Math.sin(scrollMeters * 0.010) * 0.8;
        }
      }
      uRoadHill.value += (targetHill - uRoadHill.value) * Math.min(1, (dt || 0.016) * 2.2);

      const texScroll = scrollMeters * 0.05;
      roadTexSet.map.offset.y = -texScroll;
      roadTexSet.bumpMap.offset.y = -texScroll;
      roadTexSet.roughnessMap.offset.y = -texScroll;

      const delinSpacing = 10.5;
      const delinOffset = scrollMeters % delinSpacing;
      delinGroup.visible = !inCaveNow;
      if (!inCaveNow) {
        for (const dp of delineatorPairs) {
          const z3d = 18 - dp.baseIdx * delinSpacing + delinOffset;
          const yHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
          dp.group.position.set(curveOffsetAtZ(z3d, curve), yHill, z3d);
        }
      }

      // Scrolling Urban / Scenic Highway Streetlamps
      const showLamps = !inCaveNow && !isSea && (
        activeMapId === 'city' || activeMapId === 'old_town' || activeMapId === 'japan' ||
        (vnSeg && (vnSeg.terrain === 'city' || vnSeg.terrain === 'southeast'))
      );
      streetlampGroup.visible = !!showLamps;
      if (showLamps) {
        const lampSpacing = 26.0;
        const lampOffset = scrollMeters % lampSpacing;
        lampBulbMat.emissiveIntensity = (weather.headlights || (lighting.nightFactor || 0) > 0.25) ? 1.85 : 0.25;
        for (const lp of streetlampPairs) {
          const lz3d = 18 - lp.baseIdx * lampSpacing + lampOffset;
          const lyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(lz3d, uRoadHill.value) : 0;
          lp.group.position.set(curveOffsetAtZ(lz3d, curve), lyHill, lz3d);
          lp.group.rotation.y = curveHeadingAtZ(lz3d, curve);
        }
      }

      const wetness = inSolidTunnel ? 0.12 : Math.max(0, lighting.rainIntensity || 0);
      roadMat.roughness = 0.80 - wetness * 0.60;
      roadMat.metalness = 0.08 + wetness * 0.35;

      // Sky Dome, Crisp Fog & Balanced ACES Exposure
      const u = skyDome.material.uniforms;
      u.uSkyTop.value.set(inCaveNow ? '#050811' : lighting.skyTop);
      u.uSkyMid.value.set(inCaveNow ? '#090d16' : lighting.skyMid);
      u.uSkyBottom.value.set(inCaveNow ? '#0f172a' : lighting.skyBottom);
      u.uSunColor.value.set(lighting.sunColor || '#fde68a');
      const sunAz = 0.52 + Math.cos(world.dayPhase * Math.PI * 2) * 0.25;
      const sunEl = Math.max(-0.22, lighting.sunElev || 0.48);
      u.uSunDir.value.set(sunAz, sunEl, -0.65).normalize();
      u.uNight.value = lighting.nightFactor || 0;
      u.uCloud.value = lighting.cloudCover || 0.18;
      u.uTime.value = world.timeSec || 0;

      if (renderer) {
        renderer.toneMappingExposure = inSolidTunnel || lighting.isNight ? 0.98 : (lighting.isSunset ? 0.90 : 0.86);
      }

      const fogCol = inSolidTunnel ? '#0b1322' : lighting.skyBottom;
      scene.fog.color.set(fogCol);
      scene.fog.density = inSolidTunnel ? 0.0062 : (0.00085 + (lighting.rainIntensity || 0) * 0.0014);

      const flashBoost = (world.lightningFlash || 0) * 1.4;
      const daySunPower = inSolidTunnel ? 0.12 : Math.max(0.14, (1 - (lighting.nightFactor || 0)) * 1.08 * (1 - (lighting.cloudCover || 0) * 0.42)) + flashBoost;
      dirLight.intensity = daySunPower;
      dirLight.color.set(inSolidTunnel ? '#38bdf8' : (flashBoost > 0.4 ? '#e0f2fe' : (lighting.sunColor || '#fff7ed')));
      dirLight.position.set(sunAz * 72, Math.max(18, sunEl * 84), 32);

      hemiLight.intensity = inSolidTunnel ? 0.52 : (0.34 + (1 - (lighting.nightFactor || 0)) * 0.34);
      hemiLight.color.set(inSolidTunnel ? '#38bdf8' : lighting.skyMid);
      hemiLight.groundColor.set(inSolidTunnel ? '#78350f' : '#223026');

      const envKey = inSolidTunnel ? 'cave' : lighting.stageId;
      if (pmremGen && window.GameAssets3D && window.GameAssets3D.loadRealHDRIs) {
        window.GameAssets3D.loadRealHDRIs(pmremGen, () => { lastEnvStage = ''; });
      }
      const realHdri = !inSolidTunnel && window.GameAssets3D && window.GameAssets3D.getHDRIForStage
        ? window.GameAssets3D.getHDRIForStage(lighting.stageId)
        : null;
      const realHdriBg = !inSolidTunnel && window.GameAssets3D && window.GameAssets3D.getHDRIBackgroundForStage
        ? window.GameAssets3D.getHDRIBackgroundForStage(lighting.stageId)
        : null;

      if (realHdri && realHdriBg) {
        scene.environment = realHdri;
        scene.background = realHdriBg;
        skyDome.visible = false;
        const hdriFogHex = lighting.isNight ? '#0b1528' : (lighting.isSunset ? '#d89c78' : '#99c5eb');
        scene.fog.color.set(hdriFogHex);
        scene.fog.density = 0.00105 + (lighting.rainIntensity || 0) * 0.0015;
      } else {
        scene.background = null;
        skyDome.visible = true;
        if (pmremGen && envKey !== lastEnvStage) {
          lastEnvStage = envKey;
          envSkyMesh.material.color.set(inSolidTunnel ? '#1e293b' : lighting.skyMid);
          envGroundMesh.material.color.set(inSolidTunnel ? '#090d16' : '#1e293b');
          if (currentEnvRT) currentEnvRT.dispose();
          currentEnvRT = pmremGen.fromScene(envScene, 0.04);
          scene.environment = currentEnvRT.texture;
        }
      }
      lastEnvStage = envKey;

      // Terrain, Animated 3D Ocean, 5 Geographic Horizons, Sea of Clouds, Sunbeams, Rainbow
      const isSnowGround = (lighting.snowAccum || 0) > 0.42 && !isSea && !isBridge;

      let gKindL = 'grass', gKindR = 'grass';
      if (isSnowGround) {
        gKindL = 'snow'; gKindR = isCoast ? 'sand' : 'snow';
      } else if (activeMapId === 'beach' || isCoast) {
        gKindL = 'sand'; gKindR = 'sand';
      } else if (activeMapId === 'forest') {
        gKindL = 'forest'; gKindR = 'forest';
      } else if (activeMapId === 'city' || (vnSeg && vnSeg.terrain === 'city')) {
        gKindL = 'city'; gKindR = 'city';
      } else if (activeMapId === 'old_town') {
        gKindL = 'old_town'; gKindR = 'old_town';
      } else if (activeMapId === 'japan') {
        gKindL = 'japan'; gKindR = 'japan';
      } else if (vnSeg && (vnSeg.terrain === 'mekong' || vnSeg.terrain === 'red_river')) {
        gKindL = 'rice_gold'; gKindR = 'rice_gold';
      }

      if (gKindL !== lastGroundL) {
        lastGroundL = gKindL;
        terrainMatL.map = PBR.getGroundTexture(gKindL);
        terrainMatL.normalMap = PBR.getGroundNormalTexture ? PBR.getGroundNormalTexture(gKindL) : null;
        terrainMatL.roughnessMap = PBR.getGroundRoughnessTexture ? PBR.getGroundRoughnessTexture(gKindL) : null;
        terrainMatL.needsUpdate = true;
      }
      if (gKindR !== lastGroundR) {
        lastGroundR = gKindR;
        terrainMatR.map = PBR.getGroundTexture(gKindR);
        terrainMatR.normalMap = PBR.getGroundNormalTexture ? PBR.getGroundNormalTexture(gKindR) : null;
        terrainMatR.roughnessMap = PBR.getGroundRoughnessTexture ? PBR.getGroundRoughnessTexture(gKindR) : null;
        terrainMatR.needsUpdate = true;
      }
      terrainMatL.map.offset.y = -scrollMeters * 0.035;
      terrainMatR.map.offset.y = -scrollMeters * 0.035;

      if (isSea || isBridge) {
        terrainL.visible = false;
        terrainR.visible = false;
        oceanMesh.visible = true;
        oceanMesh.position.set(0, isBridge ? -5.5 : -0.45, -165);
        surfStrip.visible = false;
      } else if (isCoast) {
        terrainL.visible = true;
        terrainR.visible = false;
        oceanMesh.visible = true;
        oceanMesh.position.set(475 + ROAD_WIDTH * 0.5 + 2.5, -0.32, -165);
        surfStrip.visible = true;
        surfStrip.position.x = ROAD_WIDTH * 0.5 + 2.2 + Math.sin(world.timeSec * 2.4) * 0.45;
      } else {
        terrainL.visible = !inCaveNow;
        terrainR.visible = !inCaveNow;
        oceanMesh.visible = false;
        surfStrip.visible = false;
      }

      if (oceanMesh.visible) {
        waterNormal.offset.x = Math.sin(world.timeSec * 0.25) * 0.15;
        waterNormal.offset.y = -scrollMeters * 0.02 - world.timeSec * 0.06;
      }

      fujiGroup.visible = activeMapId === 'japan' && !inSolidTunnel;
      horizonMountainGroup.visible = !inSolidTunnel && currentHorizonMode === 'mountain_range';
      horizonHighlandGroup.visible = !inSolidTunnel && currentHorizonMode === 'highland_hills';
      horizonFlatGroup.visible = !inSolidTunnel && currentHorizonMode === 'flat_delta';
      horizonCityGroup.visible = !inSolidTunnel && currentHorizonMode === 'city_skyline';
      horizonOceanGroup.visible = !inSolidTunnel && currentHorizonMode === 'ocean_horizon';

      if (horizonCityGroup.visible) {
        citySkyMat.emissiveIntensity = 0.22 + (lighting.nightFactor || 0) * 1.25;
        cityBeaconMat.emissiveIntensity = (Math.floor((world.timeSec || 0) * 2) % 2 === 0) ? 1.9 : 0.35;
      }

      cloudSeaGroup.visible = !inSolidTunnel && currentHorizonMode === 'mountain_range';
      if (cloudSeaGroup.visible) {
        const tC = world.timeSec || 0;
        for (const cp of cloudPuffs) {
          cp.mesh.position.x = cp.baseX + Math.sin(tC * 0.14 + cp.phase) * 7.5;
          cp.mesh.position.y = cp.baseY + Math.cos(tC * 0.20 + cp.phase) * 0.8;
        }
      }

      const rainNowAmt = lighting.rainIntensity || 0;
      if (rainNowAmt > 0.14) {
        recentRainTimer = 18.0;
      } else if (recentRainTimer > 0) {
        recentRainTimer = Math.max(0, recentRainTimer - (dt || 0.016));
      }
      rainbowMesh.visible = !inSolidTunnel && recentRainTimer > 0 && rainNowAmt < 0.14 && (lighting.nightFactor || 0) < 0.35;
      if (rainbowMesh.visible) {
        rainbowMat.opacity = Math.min(0.58, recentRainTimer * 0.08) * Math.max(0, 1 - rainNowAmt * 4);
      }

      sunbeamGroup.visible = !inSolidTunnel && (lighting.nightFactor || 0) < 0.48 && rainNowAmt < 0.35 && (lighting.cloudCover || 0) < 0.72;
      if (sunbeamGroup.visible) {
        sunbeamGroup.position.x = sunAz * 45;
        sunbeamMat.opacity = 0.08 + Math.max(0, 1 - (lighting.nightFactor || 0) * 2) * 0.10 * (lighting.isSunset ? 1.45 : 1.0);
      }

      // Animate soaring white stork/seagull flock in clear daytime sky!
      const showBirds = !inSolidTunnel && !lighting.isNight && rainNowAmt < 0.2 && currentHorizonMode !== 'city_skyline';
      birdFlockGroup.visible = showBirds;
      if (showBirds) {
        const bt = (world.timeSec || 0) * 0.35;
        birdFlockGroup.position.set(Math.sin(bt) * 28, 22 + Math.cos(bt * 1.3) * 3, -95 - ((world.timeSec * 4) % 60));
        for (const bd of birds) {
          const flap = Math.sin((world.timeSec || 0) * 6.5 + bd.phase) * 0.45;
          bd.wL.rotation.z = flap;
          bd.wR.rotation.z = -flap;
        }
      }

      bridgeGroup.visible = isBridge;
      if (isBridge) {
        const bMod = scrollMeters % 130;
        bridgeGroup.position.z = bMod;
        bridgeGroup.position.x = curveOffsetAtZ(-80, curve) * 0.35;
      }

      const pendingCaveZ = activeMapId === 'vietnam' && world.vnPendingMode && world.vnPendingMode.mode === 'cave' ? world.vnPendingMode.z : null;
      const pendingTunnelZ = world.tunnelState === 'approaching' ? world.tunnelPortalZ : null;
      const portalGameZ = pendingCaveZ !== null ? pendingCaveZ : pendingTunnelZ;
      if (portalGameZ !== null && portalGameZ > -20 && portalGameZ <= 1200) {
        const pz3d = -portalGameZ * Z_SCALE;
        const pyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(pz3d, uRoadHill.value) : 0;
        portalGroup.visible = true;
        portalGroup.position.set(curveOffsetAtZ(pz3d, curve), pyHill, pz3d);
      } else {
        portalGroup.visible = false;
      }

      caveInteriorGroup.visible = inSolidTunnel;
      if (inSolidTunnel) {
        stalactitesRing.position.z = scrollMeters % 42;
      }

      // Update Player 3D Vehicle Rig + Focus Car-Tracking Shadow Frustum
      const playerX3D = world.playerX * X_SCALE;
      dirLight.target.position.set(playerX3D, 0, -28);
      dirLight.target.updateMatrixWorld();
      dirLight.position.set(playerX3D + sunAz * 62, Math.max(20, sunEl * 76), 28);
      const speedMps = (world.effectiveSpeed || 0) * Z_SCALE;
      window.GameVehicles3D.updatePlayerRig(playerRig, {
        vehicleType: settings.vehicle,
        paint: settings.paint,
        underglow: settings.underglow,
        x3d: playerX3D,
        y3d: 0,
        tilt: world.playerTilt || 0,
        braking: !!world.braking,
        nitroActive: !!world.nitroActive,
        hasShield: !!world.hasShield,
        invulnBlink: (world.invulnTimer || 0) > 0,
        headlightsOn: !!weather.headlights,
        headlightAlpha: weather.headlightAlpha || 0.7,
        isRain: !inSolidTunnel && rainNowAmt > 0.12,
        isSnow: !inSolidTunnel && (lighting.snowIntensity || 0) > 0.12,
        isCockpit: settings.camera === 'cockpit' && !orbit.active,
        speedMetersPerSec: speedMps,
        timeSec: world.timeSec || 0,
      }, dt || 0.016);

      // Sync Pooled 3D Traffic Vehicles
      for (const list of Object.values(trafficPool)) {
        for (const u of list) u.used = false;
      }
      const wheelRotAngle = -scrollMeters * 1.4;
      for (const car of world.traffic) {
        if (car.z < -120 || car.z > 1180) continue;
        const tType = car.type || 'sedan';
        if (!trafficPool[tType]) trafficPool[tType] = [];
        let unit = trafficPool[tType].find((u) => !u.used);
        if (!unit) {
          unit = window.GameVehicles3D.buildTrafficUnit(tType);
          unit.used = false;
          activeTrafficGroup.add(unit.group);
          trafficPool[tType].push(unit);
        }
        unit.used = true;
        unit.group.visible = true;

        const z3d = -car.z * Z_SCALE;
        const cx3d = car.x * X_SCALE + curveOffsetAtZ(z3d, curve);
        const yHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
        const heading = curveHeadingAtZ(z3d, curve);
        unit.group.position.set(cx3d, yHill, z3d);
        unit.group.rotation.y = (car.oncoming ? Math.PI : 0) + heading;

        if (tType !== 'police' && tType !== 'ambulance' && tType !== 'taxi' && car.color) {
          unit.paintMat.color.set(car.color);
        }
        unit.headMat.color.setHex(weather.headlights ? 0xffffff : 0x94a3b8);
        unit.tailMat.color.setHex(weather.headlights ? 0xff1e42 : 0xb91c1c);

        for (const w of unit.wheels) {
          if (w.userData && w.userData.spinGroup) w.userData.spinGroup.rotation.x = wheelRotAngle;
        }

        const blinkOn = Math.floor((world.timeSec || 0) * 6) % 2 === 0;
        unit.bL.visible = car.turnSignal < 0 && blinkOn;
        unit.bR.visible = car.turnSignal > 0 && blinkOn;

        if (unit.sirenRed && unit.sirenBlue) {
          const redTurn = Math.floor((world.timeSec || 0) * 9) % 2 === 0;
          unit.sirenRed.visible = redTurn;
          unit.sirenBlue.visible = !redTurn;
          if (unit.sirenGroundMat) {
            unit.sirenGroundMat.color.setHex(redTurn ? 0xff1e42 : 0x3b82f6);
          }
        }
      }
      for (const list of Object.values(trafficPool)) {
        for (const u of list) {
          if (!u.used) u.group.visible = false;
        }
      }

      // Sync GPU-Merged 3D Roadside Props & Unobstructed VIP Landmark Plazas
      lastPropClearanceOk = true;
      let inspectedPos = null;
      for (const list of Object.values(propCachePool)) {
        for (const item of list) item.used = false;
      }
      if (!inSolidTunnel) {
        const activeLandmarks = [];
        for (const p of world.props) {
          if ((p.layer === 'landmark' || (p.type && p.type.startsWith('vn_lm:'))) && p.z >= -80 && p.z <= 1780) {
            activeLandmarks.push(p);
          }
        }

        for (const prop of world.props) {
          const isLandmark = prop.layer === 'landmark' || (prop.type && prop.type.startsWith('vn_lm:'));
          // Extended draw distance for Monumental Landmarks + Cull distant clutter
          const maxPropZ = isLandmark ? 1780 : (prop.layer === 'far2' ? 780 : 1200);
          if (prop.z < -75 || prop.z > maxPropZ) continue;
          if (portalGameZ !== null && prop.z > portalGameZ - 25) continue;

          // Wide Vista Corridor: clear foreground & neighboring props on landmark side so towers never hide monuments!
          if (!isLandmark && activeLandmarks.some((lm) => lm.side === prop.side && (Math.abs(prop.z - lm.z) < 460 || (prop.z < lm.z && lm.z - prop.z < 540)))) {
            continue;
          }

          const key = isLandmark ? (prop.type + '|' + (prop.label || '') + '|' + prop.side) : (prop.type + '|' + (prop.side > 0 ? 'R' : 'L'));
          if (!propCachePool[key]) propCachePool[key] = [];
          let entry = propCachePool[key].find((e) => !e.used);
          if (!entry) {
            const mesh = window.GameLandmarks3D.buildProp3D(activeMapId, prop.type, prop.label || '', prop.side || 1);
            activePropGroup.add(mesh);
            const b3 = new THREE.Box3().setFromObject(mesh);
            const rawSpanX = b3.max.x - b3.min.x;
            const rawSpanY = b3.max.y - b3.min.y;
            const halfW = (Number.isFinite(rawSpanX) && rawSpanX > 0.2) ? Math.min(24, rawSpanX * 0.5) : 2.8;
            const height = (Number.isFinite(rawSpanY) && rawSpanY > 0.2) ? Math.min(72, rawSpanY) : 8.0;
            entry = { mesh, halfW, height, used: false };
            propCachePool[key].push(entry);
          }
          entry.used = true;
          entry.mesh.visible = true;

          const z3d = -prop.z * Z_SCALE;
          const rawOff = isLandmark
            ? (ROAD_WIDTH * 0.5 + 5.8 + entry.halfW)
            : Math.max(ROAD_WIDTH * 0.5 + 3.8 + entry.halfW, Math.abs(prop.offset || 1.2) * X_SCALE + entry.halfW * 0.55);
          if (rawOff - entry.halfW < ROAD_WIDTH * 0.5 + 2.5) {
            lastPropClearanceOk = false;
          }
          const px3d = (prop.side || 1) * rawOff + curveOffsetAtZ(z3d, curve);
          const pyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
          entry.mesh.position.set(px3d, pyHill, z3d);

          if (isLandmark && scenicInspect && (prop.label === scenicInspect.label || Math.abs(prop.z - (scenicInspect.z || 0)) < 25)) {
            inspectedPos = { x: px3d, y: pyHill, z: z3d, halfW: entry.halfW, height: entry.height };
          }

          if (entry.mesh.userData.spinRotor) {
            entry.mesh.userData.spinRotor.rotation.z = (world.timeSec || 0) * 1.8;
          }
          if (entry.mesh.userData.spinReel) {
            entry.mesh.userData.spinReel.rotation.x = -(world.timeSec || 0) * 4.5;
          }
        }
      }
      for (const list of Object.values(propCachePool)) {
        for (const item of list) {
          if (!item.used) item.mesh.visible = false;
        }
      }

      // Sync 4-Draw-Call GPU InstancedMesh Alpha-Cutout Palms & Broadleaf Trees along Roadside!
      let pIdx = 0;
      let lIdx = 0;
      const showInstForest = !inCaveNow && !isSea && !isBridge;
      instancedForestGroup.visible = showInstForest;
      if (showInstForest) {
        const lmList = [];
        for (const p of world.props) {
          if ((p.layer === 'landmark' || (p.type && p.type.startsWith('vn_lm:'))) && p.z >= -80 && p.z <= 1780) {
            lmList.push(p);
          }
        }
        const treeStep = 17.5;
        const baseSlot = Math.floor(scrollMeters / treeStep);
        const modOff = scrollMeters % treeStep;
        const terrainType = vnSeg && vnSeg.terrain;
        const palmBias = (activeMapId === 'beach' || terrainType === 'island' || terrainType === 'coast' || terrainType === 'mekong')
          ? 0.78
          : ((terrainType === 'southeast' || terrainType === 'central') ? 0.35 : 0.08);
        instLeafCrownMat.color.setHex(activeMapId === 'japan' ? 0xf9a8d4 : (lighting.seasonId === 'autumn' ? 0xf59e0b : 0xffffff));

        for (let s = 0; s < 32; s++) {
          const wSlot = baseSlot - s;
          const z3d = 16 - s * treeStep + modOff;
          if (z3d < -250 || z3d > 20) continue;
          const tzGame = -z3d / Z_SCALE;
          if (portalGameZ !== null && tzGame > portalGameZ - 25) continue;

          for (const side of [-1, 1]) {
            if (isCoast && side > 0) continue;
            if (lmList.some((lm) => lm.side === side && Math.abs(tzGame - lm.z) < 440)) continue;
            const hVal = (((wSlot * 2654435761) ^ (side * 374761393)) >>> 0) / 4294967295;
            if (activeMapId === 'city' || terrainType === 'city') {
              if (hVal > 0.38) continue;
            }
            const hVal2 = (((wSlot * 1597334677) ^ (side * 2246822519)) >>> 0) / 4294967295;
            const xOff = ROAD_WIDTH * 0.5 + 5.6 + (hVal * 11.5);
            const tx3d = side * xOff + curveOffsetAtZ(z3d, curve);
            const tyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
            const treeScale = 0.82 + ((hVal * 7) % 1) * 0.58;
            instDummy.position.set(tx3d, tyHill, z3d);
            instDummy.rotation.set((hVal2 - 0.5) * 0.14, hVal * Math.PI * 2, (((hVal * 11) % 1) - 0.5) * 0.14);
            instDummy.scale.set(
              treeScale * (0.90 + hVal2 * 0.20),
              treeScale * (0.88 + ((hVal2 * 5) % 1) * 0.26),
              treeScale * (0.90 + hVal2 * 0.20)
            );
            instDummy.updateMatrix();
            if (((hVal * 1.37) % 1) < palmBias && pIdx < TREE_POOL_CAP) {
              palmTrunkInst.setMatrixAt(pIdx, instDummy.matrix);
              palmCrownInst.setMatrixAt(pIdx, instDummy.matrix);
              pIdx++;
            } else if (lIdx < TREE_POOL_CAP) {
              leafTrunkInst.setMatrixAt(lIdx, instDummy.matrix);
              leafCrownInst.setMatrixAt(lIdx, instDummy.matrix);
              lIdx++;
            }
          }
        }
      }
      palmTrunkInst.count = pIdx;
      palmCrownInst.count = pIdx;
      leafTrunkInst.count = lIdx;
      leafCrownInst.count = lIdx;
      palmTrunkInst.instanceMatrix.needsUpdate = true;
      palmCrownInst.instanceMatrix.needsUpdate = true;
      leafTrunkInst.instanceMatrix.needsUpdate = true;
      leafCrownInst.instanceMatrix.needsUpdate = true;
      activeInstancedTreeCount = pIdx + lIdx;

      // Sync 3-Draw-Call GPU InstancedMesh Road-Seam Grass Tufts, Mossy Rocks & Curb Pebbles!
      let gIdx = 0, rIdx = 0, pbIdx = 0;
      const showVergeScatter = !inCaveNow && !isSea && !isBridge;
      vergeScatterGroup.visible = showVergeScatter;
      if (showVergeScatter) {
        const scTerrain = vnSeg && vnSeg.terrain;
        const isCityScat = activeMapId === 'city' || scTerrain === 'city';
        const isBeachScat = activeMapId === 'beach' || isCoast;
        vergeGrassMat.color.setHex(
          isSnowGround ? 0xcbd5e1
            : (isBeachScat ? 0xd9c27e : (lighting.seasonId === 'autumn' ? 0xd99b43 : 0xeef7e4))
        );

        const scatStep = 5.4;
        const baseScatSlot = Math.floor(scrollMeters / scatStep);
        const modScatOff = scrollMeters % scatStep;

        for (let s = 0; s < 34; s++) {
          const wSlot = baseScatSlot - s;
          const z3d = 14 - s * scatStep + modScatOff;
          if (z3d < -185 || z3d > 16) continue;
          const szHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
          const cxCurve = curveOffsetAtZ(z3d, curve);

          for (const side of [-1, 1]) {
            if (isCoast && side > 0) continue;
            const h1 = (((wSlot * 2654435761) ^ (side * 374761393)) >>> 0) / 4294967295;
            const h2 = (((wSlot * 1597334677) ^ (side * 668265263)) >>> 0) / 4294967295;
            if (isCityScat && h1 > 0.35) continue;

            // Grass tufts hugging BOTH the barrier foot/outer verge slope & road shoulder
            if (gIdx < GRASS_POOL_CAP) {
              const innerSeam = (h2 < 0.42) && !isCityScat;
              const gxOff = innerSeam ? (ROAD_WIDTH * 0.5 - 0.14 + h1 * 0.34) : (ROAD_WIDTH * 0.5 + 1.15 + h1 * 4.4);
              const gScale = innerSeam ? (0.55 + h2 * 0.45) : (0.85 + h2 * 0.95);
              instDummy.position.set(side * gxOff + cxCurve, szHill - 0.02, z3d + (h2 - 0.5) * 2.2);
              instDummy.rotation.set((h1 - 0.5) * 0.16, h2 * Math.PI * 2, (h2 - 0.5) * 0.16);
              instDummy.scale.set(gScale * (0.9 + h1 * 0.3), gScale * (0.8 + h2 * 0.45), gScale * (0.9 + h1 * 0.3));
              instDummy.updateMatrix();
              vergeGrassInst.setMatrixAt(gIdx++, instDummy.matrix);
            }
            if (!isCityScat && gIdx < GRASS_POOL_CAP && ((h1 * 3.1) % 1) > 0.32) {
              const gxOff2 = ROAD_WIDTH * 0.5 + 1.35 + ((h2 * 5.7) % 1) * 6.8;
              const gScale2 = 0.90 + ((h1 * 4.3) % 1) * 1.15;
              instDummy.position.set(side * gxOff2 + cxCurve, szHill - 0.03, z3d + (h1 - 0.5) * 3.6);
              instDummy.rotation.set(0, ((h1 * 9) % 1) * Math.PI * 2, 0);
              instDummy.scale.set(gScale2, gScale2 * 1.08, gScale2);
              instDummy.updateMatrix();
              vergeGrassInst.setMatrixAt(gIdx++, instDummy.matrix);
            }

            // Faceted mossy rocks embedded against outside of barriers & roadside slopes
            if (rIdx < ROCK_POOL_CAP && ((h2 * 2.7) % 1) < (isCityScat ? 0.18 : 0.62)) {
              const rxOff = ROAD_WIDTH * 0.5 + 0.95 + ((h1 * 3.9) % 1) * 4.2;
              const rScale = 0.55 + ((h2 * 7.1) % 1) * 1.05;
              instDummy.position.set(side * rxOff + cxCurve, szHill - 0.04, z3d + (h2 - 0.5) * 2.8);
              instDummy.rotation.set((h1 - 0.5) * 0.25, h1 * Math.PI * 2, (h2 - 0.5) * 0.25);
              instDummy.scale.set(rScale * (0.85 + h1 * 0.45), rScale * (0.65 + h2 * 0.4), rScale * (0.85 + h2 * 0.45));
              instDummy.updateMatrix();
              vergeRockInst.setMatrixAt(rIdx++, instDummy.matrix);
            }

            // Loose dark stones/pebbles scattered naturally right inside the curb-to-asphalt gutter
            if (pbIdx < PEBBLE_POOL_CAP && ((h1 * 5.3) % 1) < (isCityScat ? 0.25 : 0.78)) {
              const pxOff = ROAD_WIDTH * 0.5 - 0.10 - ((h2 * 3.7) % 1) * 0.52;
              const pbScale = 0.55 + ((h1 * 8.3) % 1) * 0.95;
              instDummy.position.set(side * pxOff + cxCurve, szHill, z3d + (h1 - 0.5) * 3.0);
              instDummy.rotation.set(0, h2 * Math.PI * 2, 0);
              instDummy.scale.set(pbScale * (0.9 + h2 * 0.4), pbScale * 0.85, pbScale * (0.9 + h1 * 0.4));
              instDummy.updateMatrix();
              vergePebbleInst.setMatrixAt(pbIdx++, instDummy.matrix);
            }
          }
        }
      }
      vergeGrassInst.count = gIdx;
      vergeRockInst.count = rIdx;
      vergePebbleInst.count = pbIdx;
      vergeGrassInst.instanceMatrix.needsUpdate = true;
      vergeRockInst.instanceMatrix.needsUpdate = true;
      vergePebbleInst.instanceMatrix.needsUpdate = true;
      activeVergeScatterCount = gIdx + rIdx + pbIdx;

      // Sync 3D Powerups & Checkpoint Gate
      for (let i = 0; i < powerupPool.length; i++) {
        const pg = powerupPool[i];
        const item = world.powerups[i];
        if (!item || item.z < -40 || item.z > 1150) {
          pg.visible = false;
          continue;
        }
        pg.visible = true;
        const z3d = -item.z * Z_SCALE;
        const pyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(z3d, uRoadHill.value) : 0;
        pg.position.set(item.x * X_SCALE + curveOffsetAtZ(z3d, curve), 1.05 + pyHill + Math.sin(world.timeSec * 4 + i) * 0.22, z3d);
        pg.rotation.y = (world.timeSec || 0) * 2.4;
        const col = item.type === 'shield' ? 0xfbbf24 : (item.type === 'life' ? 0xf43f5e : 0x38bdf8);
        pg.userData.ring.material.color.setHex(col);
        pg.userData.gem.material.color.setHex(0xffffff);
      }

      if (settings.mode === 'checkpoint' && world.checkpointZ >= -20 && world.checkpointZ <= 1180) {
        const cz = -world.checkpointZ * Z_SCALE;
        const cyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(cz, uRoadHill.value) : 0;
        checkpointArch.visible = true;
        checkpointArch.position.set(curveOffsetAtZ(cz, curve), cyHill, cz);
      } else {
        checkpointArch.visible = false;
      }

      // Sync 3D Provincial Welcome & Farewell Overhead Highway Gates!
      for (const list of Object.values(gatePool)) {
        for (const gItem of list) gItem.used = false;
      }
      if (!inSolidTunnel && activeMapId === 'vietnam' && Array.isArray(world.vnGates) && window.GameLandmarks3D.buildProvinceGate3D) {
        for (const gate of world.vnGates) {
          if (gate.z < -45 || gate.z > 1220) continue;
          const gKey = gate.kind + '|' + gate.provName;
          if (!gatePool[gKey]) gatePool[gKey] = [];
          let gEntry = gatePool[gKey].find((e) => !e.used);
          if (!gEntry) {
            const gMesh = window.GameLandmarks3D.buildProvinceGate3D(gate.kind, gate.provName);
            activeGateGroup.add(gMesh);
            gEntry = { mesh: gMesh, used: false };
            gatePool[gKey].push(gEntry);
          }
          gEntry.used = true;
          gEntry.mesh.visible = true;
          const gz3d = -gate.z * Z_SCALE;
          const gyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(gz3d, uRoadHill.value) : 0;
          gEntry.mesh.position.set(curveOffsetAtZ(gz3d, curve), gyHill, gz3d);
          gEntry.mesh.rotation.y = curveHeadingAtZ(gz3d, curve);
        }
      }
      for (const list of Object.values(gatePool)) {
        for (const gItem of list) {
          if (!gItem.used) gItem.mesh.visible = false;
        }
      }

      // 3D Weather Particles
      const isSakura = activeMapId === 'japan' || lighting.seasonId === 'spring';
      const isAutumn = lighting.seasonId === 'autumn';
      const showParticles = !inSolidTunnel && ((lighting.rainIntensity || 0) > 0.08 || (lighting.snowIntensity || 0) > 0.08 || isSakura || isAutumn);
      weatherPoints.visible = showParticles;
      if (showParticles) {
        const arr = weatherGeo.attributes.position.array;
        const isRainNow = (lighting.rainIntensity || 0) > 0.12;
        const isSnowNow = !isRainNow && (lighting.snowIntensity || 0) > 0.12;
        weatherMat.color.setHex(isRainNow ? 0xbae6fd : (isSnowNow ? 0xe2e8f0 : (isAutumn ? 0xd97706 : 0xf472b6)));
        weatherMat.size = isRainNow ? 0.22 : 0.34;
        const fallY = isRainNow ? 28.0 : (isSnowNow ? 4.5 : 2.6);
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          arr[i * 3 + 1] -= fallY * (dt || 0.016);
          arr[i * 3 + 2] += speedMps * (dt || 0.016) * 0.45;
          if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 20;
          if (arr[i * 3 + 2] > 10) arr[i * 3 + 2] = -85;
        }
        weatherGeo.attributes.position.needsUpdate = true;
      }

      // Update True 3D Camera Modes (+ Scenic Pan & 360 Landmark Check-In Inspect!)
      smoothCamX += (playerX3D - smoothCamX) * Math.min(1, (dt || 0.016) * 9.5);
      const speedNorm = Math.min(1.3, (world.effectiveSpeed || 0) / 950);
      scenicInspectActive = !!(scenicInspect && scenicInspect.label);

      let targetPanX = 0;
      if (!scenicInspectActive && scenicTarget && scenicTarget.z > 15 && scenicTarget.z < 760) {
        const proximity = Math.max(0, 1 - Math.abs(scenicTarget.z - 220) / 540);
        targetPanX = (scenicTarget.side || 1) * 9.6 * Math.min(1, proximity * 1.35);
      }
      scenicPanX += (targetPanX - scenicPanX) * Math.min(1, (dt || 0.016) * 2.4);

      if (scenicInspectActive) {
        if (!inspectedPos) {
          const iz3d = -(scenicInspect.z || 140) * Z_SCALE;
          const iyHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(iz3d, uRoadHill.value) : 0;
          inspectedPos = {
            x: (scenicInspect.side || 1) * (ROAD_WIDTH * 0.5 + 16.0) + curveOffsetAtZ(iz3d, curve),
            y: iyHill,
            z: iz3d,
            halfW: 11,
            height: 18,
          };
        }
        inspectAngle += (dt || 0.016) * 0.42;
        const theta = inspectAngle + (orbit.yaw || 0);
        const phi = Math.max(0.14, Math.min(0.68, orbit.pitch || 0.28));
        const orbitRadius = Math.max(18, Math.min(48, 25 + ((orbit.distance || 7.4) - 7.4) * 1.5 + (inspectedPos.halfW || 10) * 0.55));
        camera.fov = 52;
        camera.updateProjectionMatrix();
        camera.position.set(
          inspectedPos.x + Math.sin(theta) * Math.cos(phi) * orbitRadius,
          inspectedPos.y + Math.sin(phi) * orbitRadius + Math.min(8, (inspectedPos.height || 16) * 0.25),
          inspectedPos.z + Math.cos(theta) * Math.cos(phi) * orbitRadius
        );
        camera.lookAt(inspectedPos.x, inspectedPos.y + Math.min(12, (inspectedPos.height || 16) * 0.35), inspectedPos.z);
        window.GameVehicles3D.updateCockpit3DRig(cockpitRig, { visible: false });
      } else if (orbit.active) {
        const ox = playerX3D + Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * orbit.distance;
        const oy = Math.max(0.55, Math.sin(orbit.pitch) * orbit.distance + 0.65);
        const oz = Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * orbit.distance;
        camera.fov = 55;
        camera.updateProjectionMatrix();
        camera.position.set(ox, oy, oz);
        camera.lookAt(playerX3D, 0.85, -1.2);
        window.GameVehicles3D.updateCockpit3DRig(cockpitRig, { visible: false });
      } else if (settings.camera === 'cockpit') {
        camera.fov = 62 + speedNorm * 9 + (world.nitroActive ? 5 : 0);
        camera.updateProjectionMatrix();
        camera.position.set(playerX3D, settings.vehicle === 'suv' ? 1.48 : 1.18, 0.12);
        const lookZ = -32;
        const lookHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(lookZ, uRoadHill.value) : 0;
        camera.lookAt(playerX3D * 0.85 + curveOffsetAtZ(lookZ, curve) + scenicPanX * 0.85, 1.05 + lookHill * 0.45, lookZ);
        camera.rotation.z = -(world.playerTilt || 0) * 0.035;

        const speedKmh = Math.round((world.effectiveSpeed || 0) * 0.42);
        const rpmRatio = Math.min(1, 0.25 + ((world.effectiveSpeed || 0) % 180) / 190 + (world.nitroActive ? 0.35 : 0));
        window.GameVehicles3D.updateCockpit3DRig(cockpitRig, {
          visible: true,
          vehicleType: settings.vehicle,
          paint: settings.paint,
          steer: Math.max(-1, Math.min(1, (world.playerTilt || 0) + curve * 0.18)),
          speedKmh,
          rpmRatio,
          nitroActive: !!world.nitroActive,
          isRain: !inSolidTunnel && (lighting.rainIntensity || 0) > 0.12,
          timeSec: world.timeSec || 0,
        });
      } else if (settings.camera === 'topdown') {
        camera.fov = 50;
        camera.updateProjectionMatrix();
        camera.position.set(smoothCamX * 0.45, 25.5, 10.5);
        camera.lookAt(smoothCamX * 0.35 + curveOffsetAtZ(-24, curve) * 0.4, 0, -24);
        window.GameVehicles3D.updateCockpit3DRig(cockpitRig, { visible: false });
      } else {
        const targetFov = 56 + speedNorm * 12 + (world.nitroActive ? 6 : 0);
        camera.fov += (targetFov - camera.fov) * 0.15;
        camera.updateProjectionMatrix();
        const shakeX = (world.shakeTimer || 0) > 0 ? (Math.random() - 0.5) * 0.35 : 0;
        const shakeY = (world.shakeTimer || 0) > 0 ? (Math.random() - 0.5) * 0.25 : 0;
        camera.position.set(smoothCamX * 0.86 + shakeX, 2.85 + shakeY, 6.55 - (world.nitroActive ? 0.45 : 0));
        const lookZ = -28;
        const lookHill = PBR.hillOffsetAtZ ? PBR.hillOffsetAtZ(lookZ, uRoadHill.value) : 0;
        camera.lookAt(smoothCamX * 0.55 + curveOffsetAtZ(lookZ, curve) * 0.65 + scenicPanX, 1.25 + lookHill * 0.45, lookZ);
        camera.rotation.z = -(world.playerTilt || 0) * 0.03;
        window.GameVehicles3D.updateCockpit3DRig(cockpitRig, { visible: false });
      }

      if (composer && renderer) {
        try {
          if (outputPass && outputPass.uniforms && outputPass.uniforms.uExposure) {
            outputPass.uniforms.uExposure.value = renderer.toneMappingExposure || 0.90;
          }
          composer.render();
        } catch (e) {
          composer = null;
          renderer.render(scene, camera);
        }
      } else if (renderer) {
        renderer.render(scene, camera);
      }
    }

    function projectWorldToScreen(gameX, gameZ, W_px, H_px) {
      const z3d = -gameZ * Z_SCALE;
      const v = new THREE.Vector3(gameX * X_SCALE, 1.6, z3d);
      v.project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * W_px,
        y: (-v.y * 0.5 + 0.5) * H_px,
      };
    }

    function resetOrbit() {
      orbit.active = false;
      orbit.yaw = 0;
      orbit.pitch = 0.24;
      orbit.distance = 7.4;
    }

    function resizeViewport(newW, newH) {
      const safeW = Math.max(320, Math.round(newW || 900));
      const safeH = Math.max(240, Math.round(newH || 640));
      camera.aspect = safeW / safeH;
      camera.updateProjectionMatrix();
      if (renderer) {
        const curDpr = Math.min(1.5, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
        renderer.setPixelRatio(curDpr);
        renderer.setSize(safeW, safeH, false);
        if (composer) composer.setSize(safeW, safeH);
      }
    }

    return {
      render3DScene,
      projectWorldToScreen,
      resetOrbit,
      resizeViewport,
      isOrbitActive: () => orbit.active,
      getDebugInfo: () => ({
        horizonMode: currentHorizonMode,
        roadHill: uRoadHill.value,
        visibleHorizons: {
          mountain_range: horizonMountainGroup.visible,
          highland_hills: horizonHighlandGroup.visible,
          flat_delta: horizonFlatGroup.visible,
          city_skyline: horizonCityGroup.visible,
          ocean_horizon: horizonOceanGroup.visible,
        },
        cloudSeaVisible: cloudSeaGroup.visible,
        streetlampsVisible: streetlampGroup.visible,
        sunbeamsVisible: sunbeamGroup.visible,
        rainbowVisible: rainbowMesh.visible,
        lastPropClearanceOk,
        scenicInspectActive,
        scenicPanX,
        instancedTreeCount: activeInstancedTreeCount,
        vergeScatterCount: activeVergeScatterCount,
        ssaoEnabled: !!composer,
        checkBridgeCables: () => bridgeCableSpecs.length > 0 && bridgeCableSpecs.every((s) => s.zTopAbs < s.zBotAbs && s.yTop > s.yBot),
      }),
    };
  }

  window.GameWorld3D = {
    createEngine,
  };
})();
