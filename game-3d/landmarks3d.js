(function () {
  const THREE = window.THREE;

  // Shared textured & vertex-bakeable PBR materials
  let mats = null;
  function getMats() {
    if (mats) return mats;
    const PBR = window.GamePBR;
    const tex = (k, rx, ry) => (PBR && PBR.getSurfaceTexture ? PBR.getSurfaceTexture(k, rx, ry) : null);
    const norm = (k, rx, ry) => (PBR && PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture(k, rx, ry) : null);
    const rough = (k, rx, ry) => (PBR && PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture(k, rx, ry) : null);

    mats = {
      bark: new THREE.MeshStandardMaterial({ color: 0xd6ccc2, map: tex('bark', 1, 2), normalMap: norm('bark', 1, 2), roughnessMap: rough('bark', 1, 2), roughness: 0.90, envMapIntensity: 0.28 }),
      palmTrunk: new THREE.MeshStandardMaterial({ color: 0xe6ccb2, map: tex('bark', 1, 3), normalMap: norm('bark', 1, 3), roughnessMap: rough('bark', 1, 3), roughness: 0.88, envMapIntensity: 0.28 }),
      leafBright: (() => { const m = new THREE.MeshStandardMaterial({ color: 0x86efac, map: tex('foliage_green', 2, 2), normalMap: norm('foliage_green', 2, 2), roughnessMap: rough('foliage_green', 2, 2), roughness: 0.78, envMapIntensity: 0.34 }); return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.09, false) : m; })(),
      leafGreen: (() => { const m = new THREE.MeshStandardMaterial({ color: 0x74c69d, map: tex('foliage_green', 2, 2), normalMap: norm('foliage_green', 2, 2), roughnessMap: rough('foliage_green', 2, 2), roughness: 0.80, envMapIntensity: 0.32 }); return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.08, false) : m; })(),
      leafDark: (() => { const m = new THREE.MeshStandardMaterial({ color: 0x52b788, map: tex('foliage_green', 2, 2), normalMap: norm('foliage_green', 2, 2), roughnessMap: rough('foliage_green', 2, 2), roughness: 0.84, envMapIntensity: 0.28 }); return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.07, false) : m; })(),
      leafAutumn: (() => { const m = new THREE.MeshStandardMaterial({ color: 0xf59e0b, map: tex('foliage_autumn', 2, 2), roughness: 0.78, envMapIntensity: 0.3 }); return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.09, false) : m; })(),
      leafSakura: (() => { const m = new THREE.MeshStandardMaterial({ color: 0xf472b6, map: tex('foliage_pink', 2, 2), roughness: 0.72, envMapIntensity: 0.35 }); return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.10, false) : m; })(),
      palmFrondAlpha: (() => {
        const m = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: PBR && PBR.getPalmFrondAlphaTexture ? PBR.getPalmFrondAlphaTexture() : null,
          alphaTest: 0.42,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.78,
          envMapIntensity: 0.30,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.09, false) : m;
      })(),
      leafClusterAlpha: (() => {
        const m = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: PBR && PBR.getTreeFoliageAlphaTexture ? PBR.getTreeFoliageAlphaTexture() : null,
          alphaTest: 0.42,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.80,
          envMapIntensity: 0.30,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.07, false) : m;
      })(),
      leafSakuraAlpha: (() => {
        const m = new THREE.MeshStandardMaterial({
          color: 0xf9a8d4,
          map: PBR && PBR.getTreeFoliageAlphaTexture ? PBR.getTreeFoliageAlphaTexture() : null,
          alphaTest: 0.42,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.74,
          envMapIntensity: 0.34,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.08, false) : m;
      })(),
      leafAutumnAlpha: (() => {
        const m = new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          map: PBR && PBR.getTreeFoliageAlphaTexture ? PBR.getTreeFoliageAlphaTexture() : null,
          alphaTest: 0.42,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.78,
          envMapIntensity: 0.30,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.08, false) : m;
      })(),
      grassTuftAlpha: (() => {
        const m = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: PBR && PBR.getGrassTuftAlphaTexture ? PBR.getGrassTuftAlphaTexture() : null,
          alphaTest: 0.38,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.86,
          envMapIntensity: 0.25,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.05, false) : m;
      })(),
      brick: new THREE.MeshStandardMaterial({ color: 0xe7d3c6, map: tex('brick', 3, 3), normalMap: norm('brick', 3, 3), roughnessMap: rough('brick', 3, 3), roughness: 0.82, envMapIntensity: 0.35 }),
      citadelStone: new THREE.MeshStandardMaterial({ color: 0xcfd6de, map: tex('citadel_stone', 3, 2), normalMap: norm('citadel_stone', 3, 2), roughnessMap: rough('citadel_stone', 3, 2), roughness: 0.85, envMapIntensity: 0.35 }),
      karstRock: new THREE.MeshStandardMaterial({ color: 0xbac4cf, map: tex('karst_rock', 2, 2), normalMap: norm('karst_rock', 2, 2), roughnessMap: rough('karst_rock', 2, 2), roughness: 0.88, envMapIntensity: 0.32 }),
      roofTile: new THREE.MeshStandardMaterial({ color: 0xe8d5c4, map: tex('roof_tile', 4, 2), normalMap: norm('roof_tile', 4, 2), roughnessMap: rough('roof_tile', 4, 2), roughness: 0.74, envMapIntensity: 0.36 }),
      goldTile: new THREE.MeshStandardMaterial({ color: 0xd97706, map: tex('gold_tile', 4, 2), roughness: 0.55, metalness: 0.25, envMapIntensity: 0.45 }),
      marble: new THREE.MeshStandardMaterial({ color: 0xf8fafc, map: tex('marble', 2, 2), normalMap: norm('marble', 2, 2), roughnessMap: rough('marble', 2, 2), roughness: 0.38, metalness: 0.08, envMapIntensity: 0.52 }),
      granite: new THREE.MeshStandardMaterial({ color: 0xd4d4d8, map: tex('concrete', 3, 3), normalMap: norm('concrete', 3, 3), roughnessMap: rough('concrete', 3, 3), roughness: 0.72, metalness: 0.10, envMapIntensity: 0.38 }),
      hoiAnWall: new THREE.MeshStandardMaterial({ color: 0xf4c44e, map: tex('hoian_wall', 2, 2), normalMap: norm('hoian_wall', 2, 2), roughnessMap: rough('hoian_wall', 2, 2), roughness: 0.82, envMapIntensity: 0.34 }),
      creamWall: new THREE.MeshStandardMaterial({ color: 0xfaf3dd, map: tex('hoian_wall', 2, 2), normalMap: norm('hoian_wall', 2, 2), roughnessMap: rough('hoian_wall', 2, 2), roughness: 0.78, envMapIntensity: 0.34 }),
      // Untextured colored materials (automatically merged into 1 single vertexColors BufferGeometry by optimizeStaticGroup!)
      vermilion: new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.52 }),
      goldMetal: new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.35 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4 }),
      darkWood: new THREE.MeshStandardMaterial({ color: 0xd6c7b8, map: tex('dark_wood', 2, 2), normalMap: norm('dark_wood', 2, 2), roughnessMap: rough('dark_wood', 2, 2), roughness: 0.82, envMapIntensity: 0.32 }),
      thatch: new THREE.MeshStandardMaterial({ color: 0xb48a4e, roughness: 0.92 }),
      bambooGreen: new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.65 }),
      duckweed: new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.75 }),
      bridgeBlue: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 }),
      navyHull: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }),
      coastGuardOrange: new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45 }),
      nonLa: new THREE.MeshStandardMaterial({ color: 0xdfc286, roughness: 0.82 }),
      whiteBird: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 }),
      flagCloth: (() => {
        const ft = PBR && PBR.getVietnamFlagTexture ? PBR.getVietnamFlagTexture() : null;
        const m = new THREE.MeshStandardMaterial({
          color: ft ? 0xffffff : 0xda251d,
          map: ft,
          emissive: ft ? 0xffffff : 0x450a0a,
          emissiveMap: ft,
          emissiveIntensity: ft ? 0.24 : 0.2,
          roughness: 0.55,
          side: THREE.DoubleSide,
        });
        return PBR && PBR.attachWindSwayShader ? PBR.attachWindSwayShader(m, 0.12, true) : m;
      })(),
      flagRed: new THREE.MeshStandardMaterial({ color: 0xda251d, roughness: 0.5, side: THREE.DoubleSide }),
      starGold: new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
      glowWarm: new THREE.MeshBasicMaterial({ color: 0xfde68a }),
      glowCyan: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      glowPink: new THREE.MeshBasicMaterial({ color: 0xf472b6 }),
      glowRed: new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      waterPool: new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.16, metalness: 0.18, envMapIntensity: 0.5 }),
      waterfallFoam: new THREE.MeshBasicMaterial({ color: 0xe0f2fe }),
    };
    return mats;
  }

  function finalizeOptimized(group, castShadow = true) {
    if (window.GamePBR && window.GamePBR.optimizeStaticGroup) {
      return window.GamePBR.optimizeStaticGroup(group, castShadow);
    }
    return group;
  }

  // ============================================================================
  // SHARED REAL-LIFE VIETNAMESE ARCHITECTURAL & LIVING ENTITY HELPERS
  // ============================================================================
  function createVietnamFlag3D(poleHeight = 9.5, flagW = 3.0, flagH = 2.0) {
    const M = getMats();
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.13, poleHeight, 8), M.steel);
    pole.position.y = poleHeight * 0.5;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), M.goldMetal);
    finial.position.y = poleHeight + 0.09;

    // Gently billowing S-curved 3D cloth geometry mapped with the exact 5-pointed Golden Star Vietnam Flag texture!
    const clothGeo = new THREE.PlaneGeometry(flagW, flagH, 8, 2);
    const pos = clothGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i) + flagW * 0.5; // 0 at pole -> flagW at fly end
      const t = lx / Math.max(0.01, flagW);
      pos.setZ(i, Math.sin(t * Math.PI * 2.0) * 0.16 * t);
    }
    clothGeo.computeVertexNormals();
    const flag = new THREE.Mesh(clothGeo, M.flagCloth);
    flag.position.set(flagW * 0.5 + 0.06, poleHeight - flagH * 0.54, 0);

    g.add(pole, finial, flag);
    return g;
  }

  function createBeveledPlinthMesh(w, h, d, bevel, mat) {
    const b = Math.min(bevel || 0.06, Math.min(w, h, d) * 0.32);
    const hw = Math.max(0.08, w * 0.5 - b);
    const hd = Math.max(0.08, d * 0.5 - b);
    const shape = new THREE.Shape();
    shape.moveTo(-hw, -hd);
    shape.lineTo(hw, -hd);
    shape.lineTo(hw, hd);
    shape.lineTo(-hw, hd);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.04, h - b * 2),
      bevelEnabled: true,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 2,
      steps: 1,
    });
    geo.rotateX(-Math.PI * 0.5);
    geo.translate(0, b, 0);
    const uvAttr = geo.attributes.uv;
    if (uvAttr) {
      for (let i = 0; i < uvAttr.count; i++) {
        uvAttr.setXY(i, uvAttr.getX(i) * 0.22, uvAttr.getY(i) * 0.22);
      }
    }
    return new THREE.Mesh(geo, mat);
  }

  function createGrassTuftCluster3D(scale = 1, includeRock = false) {
    const M = getMats();
    const g = new THREE.Group();
    const w = 1.18 * scale;
    const h = 0.84 * scale;
    for (let i = 0; i < 3; i++) {
      const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.grassTuftAlpha);
      card.position.y = h * 0.44;
      card.rotation.order = 'YXZ';
      card.rotation.y = (i * Math.PI) / 3 + 0.2;
      card.rotation.x = 0.14;
      g.add(card);
    }
    if (includeRock) {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36 * scale, 0), M.karstRock);
      stone.scale.set(1.35, 0.62, 1.08);
      stone.position.set(0.28 * scale, 0.16 * scale, 0.14 * scale);
      stone.rotation.y = 0.65;
      g.add(stone);
    }
    return g;
  }

  function createPalmTree3D(scale = 1, isPalmyra = false) {
    const M = getMats();
    const g = new THREE.Group();
    let py = 0, px = 0;
    const segs = isPalmyra ? 7 : 6;
    for (let i = 0; i < segs; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.20 - i * 0.018, 0.25 - i * 0.018, 1.24, 8), isPalmyra ? M.darkWood : M.palmTrunk);
      seg.position.set(px, py + 0.6, 0);
      seg.rotation.z = isPalmyra ? -0.014 * i : -0.055 * i;
      g.add(seg);
      py += 1.14;
      px += (isPalmyra ? 0.012 : 0.048) * i;
    }
    // Natural grass undergrowth anchoring trunk base into soil
    g.add(createGrassTuftCluster3D(0.95, true));

    const crown = new THREE.Group();
    crown.position.set(px, py, 0);
    for (let c = 0; c < 4; c++) {
      const a = c * Math.PI * 0.5;
      const nut = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 7), M.darkWood);
      nut.position.set(Math.cos(a) * 0.22, -0.15, Math.sin(a) * 0.22);
      crown.add(nut);
    }
    // Arching multi-angle feathered alpha-cutout palm fronds (Zero boxy cards!)
    const frondCount = isPalmyra ? 11 : 9;
    const fW = isPalmyra ? 2.15 : 2.45;
    const fH = isPalmyra ? 2.65 : 2.95;
    for (let f = 0; f < frondCount; f++) {
      const ang = (f / frondCount) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.PlaneGeometry(fW, fH), M.palmFrondAlpha);
      const tier = f % 3;
      const radialOff = 1.05 + tier * 0.16;
      frond.position.set(Math.sin(ang) * radialOff, 0.35 - tier * 0.26, Math.cos(ang) * radialOff);
      frond.rotation.order = 'YXZ';
      frond.rotation.y = ang;
      frond.rotation.x = 0.52 + tier * 0.24;
      frond.rotation.z = (f % 2 === 0 ? 1 : -1) * 0.14;
      crown.add(frond);
    }
    g.add(crown);
    g.scale.setScalar(scale);
    return g;
  }

  function createLushBroadleafTree3D(leafMat, heightScale = 1) {
    const M = getMats();
    const isSakura = leafMat === M.leafSakura;
    const isAutumn = leafMat === M.leafAutumn;
    const isCustom = leafMat && leafMat !== M.leafGreen && leafMat !== M.leafDark && !isSakura && !isAutumn;
    const crownMat = isCustom ? leafMat : (isSakura ? M.leafSakuraAlpha : (isAutumn ? M.leafAutumnAlpha : M.leafClusterAlpha));
    const g = new THREE.Group();
    // Flared natural root base + tapered bark trunk + forked crooked boughs
    const rootFlare = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.72, 7), M.bark);
    rootFlare.position.y = 0.34;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.38, 2.95, 8), M.bark);
    trunk.position.y = 1.48;
    trunk.rotation.z = 0.05;
    g.add(rootFlare, trunk);
    // Natural grass & rock skirt at trunk root so tree blends into ground
    g.add(createGrassTuftCluster3D(0.95, true));

    [
      [-0.78, 2.55, 0.28, 0.54, 0.16],
      [0.82, 2.65, -0.24, -0.50, -0.14],
      [0.14, 2.85, 0.70, 0.12, 0.50],
      [-0.20, 2.75, -0.68, -0.12, -0.46],
    ].forEach(([bx, by, bz, rz, rx]) => {
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.15, 1.60, 6), M.bark);
      limb.position.set(bx * 0.55, by, bz * 0.55);
      limb.rotation.set(rx, 0, rz);
      g.add(limb);
    });

    // Organic wispy multi-plane alpha-cutout branch canopy (ZERO green lollipop spheres!)
    const cards = [
      [0.08, 4.45, -0.05, 3.6, 3.6, 0.05, 0.10],
      [0.08, 4.45, -0.05, 3.5, 3.5, 1.12, -0.08],
      [0.08, 4.45, -0.05, 3.4, 3.4, 2.18, 0.09],
      [-1.08, 3.85, 0.55, 2.65, 2.55, 0.52, 0.24],
      [1.12, 3.78, -0.48, 2.70, 2.55, 2.05, -0.22],
      [0.24, 3.72, 1.12, 2.55, 2.45, 1.42, 0.22],
      [-0.32, 3.58, -1.08, 2.55, 2.45, 2.65, -0.24],
      [0.0, 5.10, 0.0, 2.75, 2.25, 0.85, 0.85],
    ];
    cards.forEach(([cx, cy, cz, cw, ch, ry, rx], idx) => {
      const card = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), crownMat);
      card.position.set(cx, cy, cz);
      card.rotation.order = 'YXZ';
      card.rotation.y = ry;
      card.rotation.x = rx;
      card.rotation.z = (idx % 2 === 0 ? 1 : -1) * 0.10;
      g.add(card);
    });

    // Natural undergrowth ferns beside tree trunk
    const fern = createGrassTuftCluster3D(1.18, false);
    fern.position.set(1.12, 0, 0.58);
    g.add(fern);

    g.scale.setScalar(heightScale);
    return g;
  }

  function createTraditionalRoof3D(w, d, h, tileMat) {
    const M = getMats();
    const mat = tileMat || M.roofTile;
    const g = new THREE.Group();
    // Bake 45-degree diamond rotation into unit pyramid BEFORE non-uniform scale so rectangular roofs never skew diagonally!
    const coneGeo = new THREE.ConeGeometry(Math.SQRT1_2, h, 4);
    coneGeo.rotateY(Math.PI * 0.25);
    const cone = new THREE.Mesh(coneGeo, mat);
    cone.scale.set(w * 1.08, 1, d * 1.08);
    cone.position.y = h * 0.5;
    const ridgeLen = Math.max(0.4, Math.abs(w - d) * 0.55 + w * 0.28);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.22, 0.24), M.goldMetal);
    ridge.position.y = h * 0.94;
    g.add(cone, ridge);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 5), mat);
      tip.position.set(sx * w * 0.54, 0.22, sz * d * 0.54);
      tip.rotation.z = -sx * 0.58;
      tip.rotation.x = sz * 0.58;
      g.add(tip);
    });
    return g;
  }

  function createArchPortal3D(w, h, thickness, frameMat, recessMat) {
    const g = new THREE.Group();
    const r = w * 0.5;
    const postH = Math.max(0.4, h - r);
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.32, postH, thickness), frameMat);
    postL.position.set(-r, postH * 0.5, 0);
    const postR = postL.clone();
    postR.position.x = r;
    const archTop = new THREE.Mesh(new THREE.TorusGeometry(r, 0.16, 8, 16, Math.PI), frameMat);
    archTop.position.set(0, postH, 0);
    const backing = new THREE.Mesh(new THREE.BoxGeometry(w - 0.15, postH, thickness * 0.65), recessMat);
    backing.position.set(0, postH * 0.5, 0);
    const backDisc = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.08, r - 0.08, thickness * 0.65, 14, 1, false, 0, Math.PI), recessMat);
    backDisc.rotation.z = -Math.PI * 0.5;
    backDisc.rotation.y = Math.PI * 0.5;
    backDisc.position.set(0, postH, 0);
    g.add(postL, postR, archTop, backing, backDisc);
    return g;
  }

  function createVietnameseVillager3D(shirtHex = 0x2563eb, withNonLa = true) {
    const M = getMats();
    const g = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.78, 7), M.darkWood);
    legs.position.y = 0.39;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.68, 7), new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.8 }));
    torso.position.y = 1.08;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), M.nonLa);
    head.position.y = 1.56;
    g.add(legs, torso, head);
    if (withNonLa) {
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.22, 10), M.nonLa);
      hat.position.y = 1.70;
      g.add(hat);
    }
    return g;
  }

  function createWaterBuffalo3D() {
    const M = getMats();
    const bufMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78 });
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.90, 1.82), bufMat);
    body.position.y = 0.94;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.66), bufMat);
    head.position.set(0, 1.04, -1.14);
    const horns = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 6, 12, Math.PI), M.darkWood);
    horns.rotation.x = Math.PI * 0.5;
    horns.position.set(0, 1.26, -1.24);
    [[-0.32, -0.64], [0.32, -0.64], [-0.32, 0.64], [0.32, 0.64]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.84, 7), bufMat);
      leg.position.set(lx, 0.42, lz);
      g.add(leg);
    });
    g.add(body, head, horns);
    return g;
  }

  function createWhiteEgret3D() {
    const M = getMats();
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 7), M.whiteBird);
    body.scale.set(0.8, 0.9, 1.5);
    body.position.y = 0.55;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.45, 6), M.whiteBird);
    neck.position.set(0, 0.82, -0.22);
    neck.rotation.x = 0.25;
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 5), M.goldMetal);
    beak.rotation.x = -Math.PI * 0.5;
    beak.position.set(0, 1.02, -0.38);
    g.add(body, neck, beak);
    return g;
  }

  function createLandmarkCourtyardPlaza(root, w = 21, d = 18, hasWater = false) {
    const M = getMats();
    if (!hasWater) {
      // 3-Tier Beveled Stone Foundation (Zero razor-sharp 90° edges!)
      const footing = createBeveledPlinthMesh(w + 1.5, 0.22, d + 1.5, 0.08, M.citadelStone);
      footing.position.y = 0;
      const midTerrace = createBeveledPlinthMesh(w + 0.35, 0.22, d + 0.35, 0.07, M.marble);
      midTerrace.position.y = 0.16;
      const topSlab = createBeveledPlinthMesh(w - 0.5, 0.20, d - 0.5, 0.06, M.granite);
      topSlab.position.y = 0.32;
      const uplightStrip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, 0.06, 0.18), M.glowWarm);
      uplightStrip.position.set(0, 0.53, -d * 0.44);
      root.add(footing, midTerrace, topSlab, uplightStrip);

      // Front ceremonial stepped staircase with chamfered side stringers!
      for (let st = 0; st < 3; st++) {
        const stepMesh = createBeveledPlinthMesh(4.8 + (2 - st) * 0.6, 0.14, 0.58, 0.04, st === 2 ? M.marble : M.granite);
        stepMesh.position.set(0, st * 0.13, d * 0.5 + 0.55 - st * 0.44);
        root.add(stepMesh);
      }
      [-2.75, 2.75].forEach((sx) => {
        const rail = createBeveledPlinthMesh(0.32, 0.56, 1.85, 0.06, M.marble);
        rail.position.set(sx, 0.14, d * 0.5 + 0.12);
        rail.rotation.x = 0.22;
        root.add(rail);
      });

      for (let x = -w * 0.42; x <= w * 0.42; x += 3.2) {
        const post = createBeveledPlinthMesh(0.32, 0.85, 0.32, 0.05, M.marble);
        post.position.set(x, 0.45, -d * 0.45);
        root.add(post);
      }
      [-w * 0.41, w * 0.41].forEach((tx) => {
        const planter = createBeveledPlinthMesh(2.2, 0.48, 2.2, 0.08, M.citadelStone);
        planter.position.set(tx, 0.28, d * 0.34);
        const t = createLushBroadleafTree3D(M.leafGreen, 0.82);
        t.position.set(tx, 0.48, d * 0.34);
        root.add(planter, t);
      });

      // Organic ground-blending grass tufts & mossy boulders along outer base seam
      const edgeOffsets = [
        [-w * 0.48, d * 0.48, 1.15, true],
        [w * 0.48, d * 0.48, 1.15, true],
        [-w * 0.50, 0, 1.05, true],
        [w * 0.50, 0, 1.05, true],
        [-w * 0.36, d * 0.52, 0.95, false],
        [w * 0.36, d * 0.52, 0.95, false],
        [-w * 0.48, -d * 0.46, 1.05, true],
        [w * 0.48, -d * 0.46, 1.05, true],
      ];
      edgeOffsets.forEach(([ex, ez, sc, hasRock], idx) => {
        const tuft = createGrassTuftCluster3D(sc, hasRock);
        tuft.position.set(ex, 0.0, ez);
        tuft.rotation.y = idx * 0.95;
        root.add(tuft);
      });
    } else {
      const rim = createBeveledPlinthMesh(w + 0.9, 0.24, d + 0.9, 0.07, M.citadelStone);
      rim.position.y = 0.0;
      root.add(rim);
      [[-w * 0.48, d * 0.48], [w * 0.48, d * 0.48], [-w * 0.48, -d * 0.48], [w * 0.48, -d * 0.48]].forEach(([ex, ez], idx) => {
        const tuft = createGrassTuftCluster3D(1.0, true);
        tuft.position.set(ex, 0.0, ez);
        tuft.rotation.y = idx * 1.3;
        root.add(tuft);
      });
    }
  }

  const realPhotoTexCache = {};
  function attachSignboard3D(root, label, side = 1, lmBox = null) {
    if (!label || !window.GamePBR) return;
    const M = getMats();
    const signGroup = new THREE.Group();
    const tex = window.GamePBR.getSignboardTexture(label);
    const boardMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.58,
      metalness: 0.05,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.16,
      envMapIntensity: 0.15,
    });
    const board = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.72, 0.16), boardMat);
    board.position.y = 3.15;
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 7.6, 8), M.steel);
    postL.position.set(-2.6, 3.8, 0);
    const postR = postL.clone();
    postR.position.x = 2.6;
    signGroup.add(board, postL, postR);

    if (window.GameVietnam && typeof window.GameVietnam.fetchLandmarkPhoto === 'function' && typeof Image !== 'undefined') {
      const photoFrame = new THREE.Group();
      photoFrame.userData.keepDynamic = true;
      photoFrame.visible = false;
      const border = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.85, 0.14), M.goldMetal);
      border.position.y = 6.15;
      const photoMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.55,
        metalness: 0.02,
        emissive: 0xffffff,
        emissiveIntensity: 0.12,
        envMapIntensity: 0.1,
      });
      const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.05, 3.5), photoMat);
      photoPlane.position.set(0, 6.15, 0.085);
      const photoBack = photoPlane.clone();
      photoBack.position.z = -0.085;
      photoBack.rotation.y = Math.PI;
      photoFrame.add(border, photoPlane, photoBack);
      signGroup.add(photoFrame);

      const applyTex = (loadedTex) => {
        photoMat.map = loadedTex;
        photoMat.emissiveMap = loadedTex;
        photoMat.needsUpdate = true;
        photoFrame.visible = true;
      };

      if (realPhotoTexCache[label]) {
        applyTex(realPhotoTexCache[label]);
      } else {
        window.GameVietnam.fetchLandmarkPhoto(null, (url) => {
          if (!url) return;
          const hiResUrl = url.replace(/\/\d+px-/, '/640px-');
          const loader = new THREE.TextureLoader();
          if (loader.setCrossOrigin) loader.setCrossOrigin('anonymous');
          loader.load(hiResUrl, (t) => {
            t.encoding = THREE.sRGBEncoding;
            t.anisotropy = 4;
            realPhotoTexCache[label] = t;
            applyTex(t);
          });
        }, label);
      }
    }

    const frontEdgeZ = (lmBox && Number.isFinite(lmBox.max.z)) ? lmBox.max.z : 7.5;
    const spanX = (lmBox && Number.isFinite(lmBox.max.x - lmBox.min.x)) ? (lmBox.max.x - lmBox.min.x) : 14;
    const zFront = Math.max(8.6, frontEdgeZ + 2.6);
    const xOff = -side * Math.min(7.4, Math.max(4.6, spanX * 0.24));
    signGroup.position.set(xOff, 0, zFront);
    signGroup.rotation.y = -side * 0.22;
    finalizeOptimized(signGroup, false);
    root.add(signGroup);
    root.userData.signboardClear = zFront > frontEdgeZ + 1.0;
  }

  // ============================================================================
  // 1. ALL 36 REAL-LIFE VIETNAM 3D LANDMARK SCULPTURES (100% Dedicated Visuals!)
  // ============================================================================
  function buildVietnamLandmark3D(visual, label, side = 1) {
    const M = getMats();
    const PBR = window.GamePBR;
    const norm = (k, rx, ry) => (PBR && PBR.getSurfaceNormalTexture ? PBR.getSurfaceNormalTexture(k, rx, ry) : null);
    const rough = (k, rx, ry) => (PBR && PBR.getSurfaceRoughnessTexture ? PBR.getSurfaceRoughnessTexture(k, rx, ry) : null);
    const outer = new THREE.Group();
    const g = new THREE.Group();
    g.rotation.y = -side * 0.26;
    outer.add(g);

    const aquaticTypes = [
      'cau_rong', 'cau_hon', 'cap_treo', 'chua_mot_cot', 'thap_rua', 'chua_cau',
      'hon_trong_mai', 'cong_to_vo', 'thac_ban_gioc', 'cho_noi', 'tramsu_gate',
      'wind_farm', 'sea_ship', 'cau_day_vang', 'karst_peak', 'cau_hien_luong',
    ];
    createLandmarkCourtyardPlaza(g, 19, 17, aquaticTypes.includes(visual));

    if (visual === 'landmark_81') {
      const glassTex = PBR ? PBR.getBuildingWindowTexture('glass', true) : null;
      const towerMat = new THREE.MeshStandardMaterial({
        color: 0x1e40af,
        map: glassTex,
        emissive: 0x0284c7,
        emissiveMap: glassTex,
        emissiveIntensity: 0.42,
        metalness: 0.68,
        roughness: 0.16,
        envMapIntensity: 0.55,
      });
      // Stepped Vincom Center glass podium
      const podBase = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.8, 13.0), M.marble);
      podBase.position.y = 1.4;
      const podGlass = new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.2, 11.6), towerMat);
      podGlass.position.y = 3.8;
      g.add(podBase, podGlass);
      // 25-tube authentic bamboo-bundle grid (5x5 shafts rising in spiraling heights!)
      const gridHeights = [
        [14.5, 17.0, 21.5, 16.5, 13.5],
        [18.5, 27.0, 34.5, 25.5, 17.5],
        [23.0, 35.5, 44.5, 33.5, 21.0],
        [17.5, 25.0, 32.0, 24.0, 16.0],
        [13.0, 16.0, 20.0, 15.5, 12.5],
      ];
      for (let gx = 0; gx < 5; gx++) {
        for (let gz = 0; gz < 5; gz++) {
          const th = gridHeights[gx][gz];
          const tx = (gx - 2) * 1.95;
          const tz = (gz - 2) * 1.95;
          const tw = (gx === 2 && gz === 2) ? 2.15 : 1.88;
          const shaft = new THREE.Mesh(new THREE.BoxGeometry(tw, th, tw), towerMat);
          shaft.position.set(tx, th * 0.5, tz);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.08, 0.28, tw + 0.08), M.glowCyan);
          cap.position.set(tx, th + 0.14, tz);
          g.add(shaft, cap);
          if (th > 28) {
            const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, th * 0.85, 0.14), M.glowCyan);
            fin.position.set(tx + (gx >= 2 ? 0.96 : -0.96), th * 0.48, tz + (gz >= 2 ? 0.96 : -0.96));
            g.add(fin);
          }
        }
      }
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.36, 9.8, 10), M.glowCyan);
      spire.position.set(0, 49.4, 0);
      g.add(spire);
    } else if (visual === 'nha_tho_duc_ba') {
      // Hybrid Architectural Romanesque Red-Brick Basilica with Photoscanned Normal + Detailed Facade Elevation!
      const churchFacTex = PBR && PBR.getLandmarkFacadeTexture ? PBR.getLandmarkFacadeTexture('nha_tho_duc_ba') : null;
      const churchFacMat = churchFacTex
        ? new THREE.MeshStandardMaterial({ map: churchFacTex, normalMap: norm('brick', 3, 2), roughness: 0.80, envMapIntensity: 0.35 })
        : M.brick;
      const nave = new THREE.Mesh(new THREE.BoxGeometry(8.8, 9.8, 14.4), churchFacMat);
      nave.position.set(0, 4.9, 1.6);
      const clerestory = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.2, 13.8), M.brick);
      clerestory.position.set(0, 10.6, 1.6);
      const roofShape = new THREE.Shape();
      roofShape.moveTo(-3.4, 0);
      roofShape.lineTo(0, 3.4);
      roofShape.lineTo(3.4, 0);
      roofShape.closePath();
      const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 14.0, bevelEnabled: false });
      roofGeo.translate(0, 0, -7.0);
      const naveRoof = new THREE.Mesh(roofGeo, M.roofTile);
      naveRoof.position.set(0, 12.2, 1.6);
      g.add(nave, clerestory, naveRoof);
      // Apse semicircular sanctuary & side flying buttresses
      const apse = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 9.2, 14, 1, false, -Math.PI * 0.5, Math.PI), M.brick);
      apse.rotation.y = Math.PI;
      apse.position.set(0, 4.6, 8.8);
      g.add(apse);
      for (let z = -3.5; z <= 6.5; z += 2.5) {
        [-4.55, 4.55].forEach((bx) => {
          const but = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.4, 0.7), M.brick);
          but.position.set(bx, 4.2, z);
          g.add(but);
        });
      }
      // Twin 3-stage bell towers with arched louvered belfries & 8-sided pyramidal zinc spires
      [-3.35, 3.35].forEach((tx) => {
        const tBase = new THREE.Mesh(new THREE.BoxGeometry(2.9, 16.2, 3.0), M.brick);
        tBase.position.set(tx, 8.1, -4.8);
        const belfryArch = createArchPortal3D(1.3, 3.2, 0.35, M.marble, M.darkWood);
        belfryArch.position.set(tx, 11.4, -6.25);
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 3.3), M.marble);
        cornice.position.set(tx, 16.3, -4.8);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(1.78, 8.8, 8), M.citadelStone);
        spire.position.set(tx, 20.9, -4.8);
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.14), M.goldMetal);
        crossV.position.set(tx, 25.9, -4.8);
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.14, 0.14), M.goldMetal);
        crossH.position.set(tx, 26.15, -4.8);
        g.add(tBase, belfryArch, cornice, spire, crossV, crossH);
      });
      // Sculpted Rose Window + Radial Mullions + Triple Romanesque Arched Portals + Statue Column
      const roseOuter = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.2, 8, 20), M.marble);
      roseOuter.position.set(0, 8.4, -5.65);
      const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(1.42, 16), M.glowWarm);
      roseGlass.position.set(0, 8.4, -5.68);
      roseGlass.rotation.y = Math.PI;
      g.add(roseOuter, roseGlass);
      for (let r = 0; r < 4; r++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.08, 0.08), M.marble);
        spoke.position.set(0, 8.4, -5.7);
        spoke.rotation.z = (r * Math.PI) / 4;
        g.add(spoke);
      }
      [-1.55, 0, 1.55].forEach((ax, idx) => {
        const portal = createArchPortal3D(idx === 1 ? 1.55 : 1.05, idx === 1 ? 3.8 : 2.9, 0.45, M.marble, M.darkWood);
        portal.position.set(ax, 0.1, -5.7);
        g.add(portal);
      });
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.78, 2.5, 10), M.marble);
      ped.position.set(0, 1.35, -8.5);
      const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 1.9, 10), M.marble);
      statue.position.set(0, 3.55, -8.5);
      g.add(ped, statue);
    } else if (visual === 'cho_ben_thanh') {
      // Hybrid 4-bay Ben Thanh Market Hall with Detailed Elevation Texture, Plaster NormalMap & Clock Tower!
      const btFacTex = PBR && PBR.getLandmarkFacadeTexture ? PBR.getLandmarkFacadeTexture('cho_ben_thanh') : null;
      const btFacMat = btFacTex
        ? new THREE.MeshStandardMaterial({ map: btFacTex, normalMap: norm('hoian_wall', 3, 2), roughness: 0.78, envMapIntensity: 0.35 })
        : M.creamWall;
      const mainHall = new THREE.Mesh(new THREE.BoxGeometry(16.0, 5.8, 10.6), btFacMat);
      mainHall.position.y = 3.0;
      const hallRoof = createTraditionalRoof3D(17.0, 11.6, 3.2, M.roofTile);
      hallRoof.position.y = 5.9;
      g.add(mainHall, hallRoof);
      [-5.6, -3.4, 3.4, 5.6].forEach((ax) => {
        const bayArch = createArchPortal3D(1.5, 3.4, 0.35, M.creamWall, M.darkWood);
        bayArch.position.set(ax, 0.2, -5.35);
        g.add(bayArch);
      });
      const gateBox = new THREE.Mesh(new THREE.BoxGeometry(5.6, 6.6, 3.4), M.creamWall);
      gateBox.position.set(0, 3.3, -4.8);
      const southArch = createArchPortal3D(3.2, 4.4, 0.65, M.goldMetal, M.darkWood);
      southArch.position.set(0, 0.1, -6.4);
      const pediment = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.6, 4), M.roofTile);
      pediment.rotation.y = Math.PI * 0.25;
      pediment.position.set(0, 7.2, -5.2);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(4.0, 11.6, 4.0), M.creamWall);
      tower.position.set(0, 5.8, -4.6);
      const tRoof = createTraditionalRoof3D(4.9, 4.9, 2.4, M.roofTile);
      tRoof.position.set(0, 11.6, -4.6);
      g.add(gateBox, southArch, pediment, tower, tRoof);
      [[0, -6.64, Math.PI], [0, -2.56, 0], [-2.04, -4.6, -Math.PI * 0.5], [2.04, -4.6, Math.PI * 0.5]].forEach(([cx, cz, ry]) => {
        const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.1, 8, 20), M.goldMetal);
        bezel.position.set(cx, 9.2, cz);
        bezel.rotation.y = ry;
        const cf = new THREE.Mesh(new THREE.CircleGeometry(1.06, 18), M.marble);
        cf.position.set(cx, 9.2, cz);
        cf.rotation.y = ry;
        const dialHand1 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.08), M.darkWood);
        dialHand1.position.set(cx + (ry === -Math.PI * 0.5 ? -0.05 : ry === Math.PI * 0.5 ? 0.05 : 0), 9.45, cz + (ry === Math.PI ? -0.05 : ry === 0 ? 0.05 : 0));
        dialHand1.rotation.y = ry;
        g.add(bezel, cf, dialHand1);
      });
    } else if (visual === 'dinh_doc_lap') {
      // Hybrid Reunification Palace: cantilevered 2F box, detailed facade screen + 3D bamboo stone louvers!
      const dinhFacTex = PBR && PBR.getLandmarkFacadeTexture ? PBR.getLandmarkFacadeTexture('dinh_doc_lap') : null;
      const dinhFacMat = dinhFacTex
        ? new THREE.MeshStandardMaterial({ map: dinhFacTex, normalMap: norm('concrete', 2, 1), roughness: 0.65, envMapIntensity: 0.42 })
        : M.darkWood;
      const gFloor = new THREE.Mesh(new THREE.BoxGeometry(15.4, 3.0, 8.2), M.granite);
      gFloor.position.set(0, 1.5, 1.8);
      const wing2 = new THREE.Mesh(new THREE.BoxGeometry(17.6, 5.2, 9.4), M.marble);
      wing2.position.set(0, 5.6, 1.2);
      const recessed = new THREE.Mesh(new THREE.BoxGeometry(16.2, 4.5, 0.4), dinhFacMat);
      recessed.position.set(0, 5.6, -3.45);
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.65, 10.0), M.marble);
      fascia.position.set(0, 8.45, 1.0);
      g.add(gFloor, wing2, recessed, fascia);
      for (let i = -15; i <= 15; i++) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.8, 0.52), M.marble);
        louver.position.set(i * 0.52, 5.6, -3.6);
        g.add(louver);
      }
      const porteCochere = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.42, 4.0), M.marble);
      porteCochere.position.set(0, 3.6, -4.6);
      const topPavilion = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.2, 4.2), M.marble);
      topPavilion.position.set(0, 9.8, 1.0);
      const pavRoof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.35, 5.0), M.marble);
      pavRoof.position.set(0, 11.0, 1.0);
      const flag = createVietnamFlag3D(6.2, 2.3, 1.5);
      flag.position.set(0, 11.2, 1.0);
      const lawn = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.24, 20), M.leafGreen);
      lawn.position.set(0, 0.18, -6.5);
      const fountainPool = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.45, 16), M.waterPool);
      fountainPool.position.set(0, 0.35, -6.5);
      const jet = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.75, 8), M.waterfallFoam);
      jet.position.set(0, 1.25, -6.5);
      g.add(porteCochere, topPavilion, pavRoof, flag, lawn, fountainPool, jet);
    } else if (visual === 'cau_vang') {
      // Sculpted Curved Golden Bridge Viaduct cradled by Twin Giant Weathered Stone Hands!
      const cliff = new THREE.Mesh(new THREE.DodecahedronGeometry(9.0, 1), M.karstRock);
      cliff.scale.set(1.3, 0.95, 0.85);
      cliff.position.set(0, 4.2, 4.2);
      g.add(cliff);
      const pathPts = [];
      for (let i = 0; i <= 14; i++) {
        const a = -0.34 * Math.PI + (i / 14) * (0.68 * Math.PI);
        pathPts.push(new THREE.Vector3(Math.sin(a) * 10.6, 8.8 + Math.cos(a * 0.5) * 0.35, 3.6 - Math.cos(a) * 7.8));
      }
      const bridgeCurveSpline = new THREE.CatmullRomCurve3(pathPts);
      const deckTube = new THREE.Mesh(new THREE.TubeGeometry(bridgeCurveSpline, 28, 0.65, 8, false), M.goldMetal);
      const flowerRim = new THREE.Mesh(new THREE.TubeGeometry(bridgeCurveSpline, 24, 0.25, 6, false), M.leafSakura);
      flowerRim.position.y = 0.55;
      g.add(deckTube, flowerRim);
      [-4.8, 4.8].forEach((hx, hIdx) => {
        const handG = new THREE.Group();
        handG.position.set(hx, 4.9, -3.2);
        const wrist = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.75, 4.4, 10), M.citadelStone);
        wrist.position.set(0, -1.3, 1.4);
        wrist.rotation.x = -0.55;
        const palm = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), M.citadelStone);
        palm.scale.set(1.35, 0.85, 1.15);
        palm.position.set(0, 1.3, 0);
        handG.add(wrist, palm);
        for (let f = -1.5; f <= 1.5; f += 1) {
          const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 2.3, 8), M.citadelStone);
          seg1.position.set(f * 0.68, 2.9, -1.15);
          seg1.rotation.x = -0.18;
          const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), M.citadelStone);
          knuckle.position.set(f * 0.68, 3.85, -1.25);
          const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.75, 8), M.citadelStone);
          seg2.position.set(f * 0.68, 4.55, -0.82);
          seg2.rotation.x = 0.46;
          handG.add(seg1, knuckle, seg2);
        }
        const thumbDir = hIdx === 0 ? 1 : -1;
        const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.48, 2.4, 8), M.citadelStone);
        thumb.position.set(thumbDir * 1.75, 2.8, 0.45);
        thumb.rotation.z = -thumbDir * 0.45;
        handG.add(thumb);
        g.add(handG);
      });
    } else if (visual === 'cau_rong') {
      // Continuous Sinusoidal 3D Dragon Spine TubeGeometry, Dorsal Crest & Fire Plume over River!
      const river = new THREE.Mesh(new THREE.BoxGeometry(22, 0.35, 12.5), M.waterPool);
      river.position.y = 0.18;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.68, 4.6), M.granite);
      deck.position.y = 3.6;
      g.add(river, deck);
      [-7.0, 0, 7.0].forEach((px) => {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 3.8), M.citadelStone);
        pier.position.set(px, 1.8, 0);
        g.add(pier);
      });
      const spinePts = [];
      for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const sx = -8.6 + t * 17.2;
        const sy = 4.0 + Math.abs(Math.sin(t * Math.PI * 3.0)) * 3.4;
        const sz = Math.sin(t * Math.PI * 3.0) * 0.85;
        spinePts.push(new THREE.Vector3(sx, sy, sz));
      }
      const dragonSpine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts), 36, 0.42, 8, false), M.goldMetal);
      g.add(dragonSpine);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.25, 1.2), M.goldMetal);
      snout.position.set(-9.6, 6.0, 0);
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.8, 7), M.goldMetal);
      hornL.position.set(-8.8, 7.1, -0.4);
      hornL.rotation.z = -0.55;
      const hornR = hornL.clone();
      hornR.position.z = 0.4;
      const fireCone = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.2, 8), M.glowRed);
      fireCone.rotation.z = Math.PI * 0.52;
      fireCone.position.set(-12.0, 5.8, 0);
      const tailFin = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.6, 6), M.goldMetal);
      tailFin.position.set(9.2, 5.2, 0);
      tailFin.rotation.z = -0.82;
      g.add(snout, hornL, hornR, fireCone, tailFin);
    } else if (visual === 'cau_day_vang') {
      // Iconic Cable-Stayed River Bridge (Cầu Cần Thơ / Cầu Bãi Cháy / Cầu Mỹ Thuận) with A-Frame Pylons & Fan Cables!
      const river = new THREE.Mesh(new THREE.BoxGeometry(22, 0.35, 13), M.waterPool);
      river.position.y = 0.18;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(21.4, 0.55, 4.2), M.granite);
      deck.position.y = 5.4;
      g.add(river, deck);
      const cableUpVec = new THREE.Vector3(0, 1, 0);
      [-5.2, 5.2].forEach((tx) => {
        const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.52, 14.5, 8), M.marble);
        legL.position.set(tx, 7.2, -1.35);
        legL.rotation.x = 0.125;
        const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.52, 14.5, 8), M.marble);
        legR.position.set(tx, 7.2, 1.35);
        legR.rotation.x = -0.125;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 1.6), M.vermilion);
        cap.position.set(tx, 14.2, 0);
        g.add(legL, legR, cap);
        for (let c = 1; c <= 5; c++) {
          [-1, 1].forEach((dir) => {
            [-1, 1].forEach((zSide) => {
              const pTop = new THREE.Vector3(tx, 13.8 - c * 0.38, zSide * 0.42);
              const pBot = new THREE.Vector3(tx + dir * c * 1.05, 5.65, zSide * 1.9);
              const delta = pTop.clone().sub(pBot);
              const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, delta.length(), 5), M.goldMetal);
              cable.position.copy(pBot).add(pTop).multiplyScalar(0.5);
              cable.quaternion.setFromUnitVectors(cableUpVec, delta.normalize());
              cable.userData.cableTopXAbs = Math.abs(pTop.x - tx);
              cable.userData.cableBotXAbs = Math.abs(pBot.x - tx);
              g.add(cable);
            });
          });
        }
      });
      const barge = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 5.2), M.coastGuardOrange);
      barge.position.set(0, 0.5, 2.2);
      g.add(barge);
      let fanCount = 0;
      let fanOk = true;
      g.traverse((c) => {
        if (c.isMesh && c.userData && c.userData.cableTopXAbs !== undefined) {
          fanCount++;
          if (c.userData.cableTopXAbs >= c.userData.cableBotXAbs) fanOk = false;
        }
      });
      outer.userData.cableFanVerified = fanCount === 40 && fanOk;
    } else if (visual === 'cau_hien_luong') {
      // Historic Hien Luong Twin-Color Steel Truss Bridge (Blue North half + Yellow South half!) + Monumental Flag Tower!
      const river = new THREE.Mesh(new THREE.BoxGeometry(20, 0.35, 12), M.waterPool);
      river.position.y = 0.18;
      const spanBlue = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.9, 3.2), M.bridgeBlue);
      spanBlue.position.set(-4.6, 2.8, 0);
      const spanYellow = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.9, 3.2), M.goldMetal);
      spanYellow.position.set(4.6, 2.8, 0);
      const pedestal = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.6, 5.4), M.marble);
      pedestal.position.set(-5.8, 1.8, 4.2);
      const flag = createVietnamFlag3D(12.5, 3.8, 2.5);
      flag.position.set(-5.8, 3.6, 4.2);
      g.add(river, spanBlue, spanYellow, pedestal, flag);
    } else if (visual === 'cau_hon' || visual === 'cap_treo') {
      const sea = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 0.3, 24), M.waterPool);
      sea.position.y = 0.15;
      g.add(sea);
      if (visual === 'cau_hon') {
        // Kiss Bridge Phu Quoc: Two sweeping curved walkways arcing over sea meeting with romantic gap!
        [-1, 1].forEach((dir) => {
          const armPts = [
            new THREE.Vector3(dir * 9.5, 2.2, -1.8),
            new THREE.Vector3(dir * 6.0, 3.8, -0.4),
            new THREE.Vector3(dir * 2.5, 4.7, 0.3),
            new THREE.Vector3(dir * 0.45, 5.0, 0.5),
          ];
          const arm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(armPts), 16, 0.62, 8, false), M.marble);
          const goldRim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(armPts), 16, 0.22, 6, false), M.goldMetal);
          goldRim.position.y = 0.48;
          const pier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.78, 4.2, 10), M.granite);
          pier1.position.set(dir * 6.2, 2.1, -0.4);
          g.add(arm, goldRim, pier1);
        });
        const kissGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 5.0, 10), M.glowWarm);
        kissGlow.position.set(0, 2.6, 0.5);
        g.add(kissGlow);
      } else {
        const island = new THREE.Mesh(new THREE.ConeGeometry(3.8, 2.2, 10), M.karstRock);
        island.position.y = 1.0;
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.65, 22.0, 8), M.vermilion);
        tower.position.y = 11.0;
        const crossArm = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.65, 1.1), M.steel);
        crossArm.position.y = 21.6;
        g.add(island, tower, crossArm);
        [-2.8, 2.8].forEach((gx, idx) => {
          const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 18.0, 6), M.steel);
          cable.rotation.x = Math.PI * 0.5;
          cable.position.set(gx, 21.3, 0);
          const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.95, 2.1), M.goldMetal);
          cabin.position.set(gx, 18.2, idx === 0 ? -3.0 : 3.0);
          g.add(cable, cabin);
        });
      }
    } else if (visual === 'hai_dang_bien') {
      // Coastal Island Lighthouse (Hải đăng Hòn Khoai / Thổ Châu / Kê Gà / Đại Lãnh / Trường Sa) on Rocky Headland!
      const headland = new THREE.Mesh(new THREE.DodecahedronGeometry(6.4, 1), M.karstRock);
      headland.scale.set(1.3, 0.75, 1.2);
      headland.position.y = 2.2;
      const keeperHouse = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.8, 4.2), M.creamWall);
      keeperHouse.position.set(3.2, 4.6, 1.2);
      const khRoof = createTraditionalRoof3D(5.4, 4.8, 1.5, M.roofTile);
      khRoof.position.set(3.2, 6.0, 1.2);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.05, 14.5, 14), M.marble);
      tower.position.set(-1.5, 10.6, 0);
      const redBand = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.55, 2.6, 14), M.vermilion);
      redBand.position.set(-1.5, 13.5, 0);
      const lanternRoom = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.8, 12), M.glowWarm);
      lanternRoom.position.set(-1.5, 18.6, 0);
      const dome = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.4, 12), M.vermilion);
      dome.position.set(-1.5, 20.1, 0);
      const flag = createVietnamFlag3D(6.5, 2.2, 1.45);
      flag.position.set(-5.0, 3.8, -2.0);
      g.add(headland, keeperHouse, khRoof, tower, redBand, lanternRoom, dome, flag);
    } else if (visual === 'wind_farm') {
      // Bac Lieu / Ninh Thuan Offshore Wind Farm (3 Tall Turbines over Sea with Spinning 3D Rotors!)
      const sea = new THREE.Mesh(new THREE.BoxGeometry(20, 0.3, 14), M.waterPool);
      sea.position.y = 0.15;
      const walkway = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.45, 1.8), M.granite);
      walkway.position.set(0, 1.6, 0);
      g.add(sea, walkway);
      let mainRotor = null;
      [[-5.8, -1.5, 1.0], [0, 1.5, 1.12], [5.8, -1.2, 0.95]].forEach(([wx, wz, sc], idx) => {
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 1.8, 10), M.citadelStone);
        pier.position.set(wx, 0.9, wz);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * sc, 0.62 * sc, 16.5 * sc, 10), M.marble);
        mast.position.set(wx, 1.6 + 8.25 * sc, wz);
        const rotor = new THREE.Group();
        rotor.userData.keepDynamic = true;
        rotor.position.set(wx, 1.6 + 16.5 * sc, wz - 0.45);
        for (let b = 0; b < 3; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.34, 6.2 * sc, 0.1), M.marble);
          blade.rotation.z = (b * Math.PI * 2) / 3 + idx * 0.6;
          blade.translateY(3.0 * sc);
          rotor.add(blade);
        }
        if (idx === 1) mainRotor = rotor;
        g.add(pier, mast, rotor);
      });
      outer.userData.spinRotor = mainRotor;
    } else if (visual === 'sea_ship') {
      // Vietnam Coast Guard / Fisheries Surveillance Patrol Vessel (Tàu Cảnh sát biển / Kiểm ngư bảo vệ Hoàng Sa - Trường Sa!)
      const sea = new THREE.Mesh(new THREE.CylinderGeometry(11.0, 11.0, 0.3, 24), M.waterPool);
      sea.position.y = 0.15;
      const hull = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.2, 14.8), M.navyHull);
      hull.position.y = 1.2;
      const bow = new THREE.Mesh(new THREE.ConeGeometry(2.7, 4.6, 4), M.navyHull);
      bow.rotation.x = -Math.PI * 0.5;
      bow.rotation.z = Math.PI * 0.25;
      bow.position.set(0, 1.4, -9.2);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.48, 13.5), M.coastGuardOrange);
      stripe.position.y = 1.55;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.6, 4.6), M.navyHull);
      bridge.position.set(0, 3.5, -1.8);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 4.2, 8), M.steel);
      mast.position.set(0, 6.5, -1.8);
      const flag = createVietnamFlag3D(4.6, 2.0, 1.35);
      flag.position.set(0, 2.2, 5.8);
      g.add(sea, hull, bow, stripe, bridge, mast, flag);
    } else if (visual === 'tramsu_gate') {
      // Tra Su / U Minh Melaleuca Forest (Rừng tràm ngập bèo xanh + Cầu tre vạn bước + Đàn cò trắng + Xuồng ba lá!)
      const swamp = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.28, 15.5), M.duckweed);
      swamp.position.y = 0.14;
      const bambooBridge = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.18, 1.6), M.bambooGreen);
      bambooBridge.position.set(0, 1.15, -2.2);
      g.add(swamp, bambooBridge);
      [[-6, -4], [-3, 3], [0, 4.5], [3.5, 2.5], [6.5, -3], [-5.5, 2], [5, 4]].forEach(([tx, tz]) => {
        const tr = createLushBroadleafTree3D(M.leafDark, 1.05);
        tr.position.set(tx, 0.1, tz);
        g.add(tr);
      });
      [[-2.5, -4.5], [1.8, -3.8], [4.2, -1.0]].forEach(([ex, ez]) => {
        const egret = createWhiteEgret3D();
        egret.position.set(ex, 0.25, ez);
        g.add(egret);
      });
      const sampan = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 4.2), M.darkWood);
      sampan.position.set(-1.5, 0.35, -4.8);
      sampan.rotation.y = 0.4;
      g.add(sampan);
    } else if (visual === 'thot_not_grove') {
      // An Giang Heart-Shaped Palmyra Palm Cluster amidst Golden Rice Field & Seven-Mountains Oxen!
      const paddy = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.24, 14.5), M.hoiAnWall);
      paddy.position.y = 0.12;
      g.add(paddy);
      [[-2.8, -0.5, 1.15], [0, 0.8, 1.32], [2.8, -0.4, 1.10], [-1.2, 2.2, 0.95], [1.5, 2.0, 1.0]].forEach(([px, pz, sc]) => {
        const p = createPalmTree3D(sc, true);
        p.position.set(px, 0.15, pz);
        g.add(p);
      });
      const ox = createWaterBuffalo3D();
      ox.position.set(-4.6, 0.2, -3.2);
      g.add(ox);
    } else if (visual === 'lang_sen') {
      // Uncle Ho's Lotus Village Homestead (Nhà tranh 5 gian mái lá Làng Sen + Giếng nước + Lũy tre + Hồ sen hồng!)
      const house = new THREE.Mesh(new THREE.BoxGeometry(10.2, 3.2, 4.8), M.nonLa);
      house.position.set(-1.5, 1.7, 2.2);
      const thatchRoof = createTraditionalRoof3D(11.4, 6.0, 2.4, M.thatch);
      thatchRoof.position.set(-1.5, 3.3, 2.2);
      const pond = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.35, 18), M.waterPool);
      pond.position.set(4.8, 0.22, -2.6);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 8), M.leafGreen);
        pad.position.set(4.8 + Math.cos(a) * 2.2, 0.42, -2.6 + Math.sin(a) * 2.2);
        const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.32, 7), M.leafSakura);
        lotus.position.set(4.8 + Math.cos(a) * 2.2, 0.58, -2.6 + Math.sin(a) * 2.2);
        g.add(pad, lotus);
      }
      for (let b = -3; b <= 3; b++) {
        const bam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.8, 7), M.bambooGreen);
        bam.position.set(-7.4, 3.9, b * 1.3);
        g.add(bam);
      }
      g.add(house, thatchRoof, pond);
    } else if (visual === 'nha_tu_di_tich') {
      // Historic Prison / Revolutionary Relic (Nhà tù Côn Đảo / Phú Quốc / Sơn La / Đồi A1) with Stone Walls, Watchtower & Memorial!
      const wallF = new THREE.Mesh(new THREE.BoxGeometry(15.2, 3.4, 0.85), M.citadelStone);
      wallF.position.set(0, 1.8, -4.2);
      const archGate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.4, 1.4), M.brick);
      archGate.position.set(0, 2.3, -4.2);
      const ward = new THREE.Mesh(new THREE.BoxGeometry(11.5, 3.8, 5.2), M.creamWall);
      ward.position.set(-1.5, 2.0, 2.2);
      const wardRoof = createTraditionalRoof3D(12.4, 6.0, 1.8, M.roofTile);
      wardRoof.position.set(-1.5, 3.9, 2.2);
      const watchtower = new THREE.Mesh(new THREE.BoxGeometry(2.4, 7.6, 2.4), M.citadelStone);
      watchtower.position.set(5.8, 3.9, -2.5);
      const wtRoof = createTraditionalRoof3D(3.0, 3.0, 1.2, M.roofTile);
      wtRoof.position.set(5.8, 7.7, -2.5);
      const memorial = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.95, 6.8, 4), M.marble);
      memorial.position.set(-5.6, 3.5, -1.8);
      const flag = createVietnamFlag3D(8.2, 2.5, 1.65);
      flag.position.set(0, 0.2, 0);
      g.add(wallF, archGate, ward, wardRoof, watchtower, wtRoof, memorial, flag);
    } else if (visual === 'tuong_chua_kito') {
      // Christ the King Statue Vung Tau: Mountain stairs, octagonal pedestal & Lathe sculpted draped marble robe!
      const mount = new THREE.Mesh(new THREE.ConeGeometry(9.2, 7.2, 16), M.leafDark);
      mount.position.y = 3.6;
      const stairRun = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 7.8), M.citadelStone);
      stairRun.position.set(0, 3.8, -4.6);
      stairRun.rotation.x = 0.72;
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.7, 2.6, 8), M.citadelStone);
      pedestal.position.y = 7.6;
      const robePts = [
        new THREE.Vector2(1.55, 0), new THREE.Vector2(1.4, 1.8), new THREE.Vector2(1.18, 4.2),
        new THREE.Vector2(1.05, 6.2), new THREE.Vector2(1.38, 7.6), new THREE.Vector2(0.55, 8.2),
      ];
      const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 14), M.marble);
      robe.position.y = 8.9;
      const arms = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 8.2, 10), M.marble);
      arms.rotation.z = Math.PI * 0.5;
      arms.position.y = 15.8;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 12), M.marble);
      head.position.y = 17.8;
      const crown = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.10, 6, 18), M.glowWarm);
      crown.position.set(0, 18.0, 0.2);
      g.add(mount, stairRun, pedestal, robe, arms, head, crown);
    } else if (visual === 'karst_peak') {
      // Trang An / Tam Coc / Nho Que River Gorge Karst Peaks with Water Cave & Rowing Boat!
      const river = new THREE.Mesh(new THREE.BoxGeometry(19.5, 0.35, 15.5), M.waterPool);
      river.position.y = 0.18;
      const p1 = new THREE.Mesh(new THREE.ConeGeometry(5.6, 14.8, 10), M.karstRock);
      p1.position.set(-4.5, 7.4, 1.5);
      const p2 = new THREE.Mesh(new THREE.ConeGeometry(5.2, 12.6, 10), M.karstRock);
      p2.position.set(4.6, 6.3, 1.2);
      const caveMouth = new THREE.Mesh(new THREE.TorusGeometry(2.8, 1.1, 8, 16, Math.PI), M.karstRock);
      caveMouth.position.set(0, 0.4, 1.2);
      const boat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 4.2), M.darkWood);
      boat.position.set(0, 0.38, -3.6);
      const rower = createVietnameseVillager3D(0xfef08a, true);
      rower.scale.setScalar(0.8);
      rower.position.set(0, 0.55, -2.2);
      g.add(river, p1, p2, caveMouth, boat, rower);
    } else if (visual === 'mieu_chua') {
      // Grand Multi-Tiered Pagoda & 7-Story Stupa Complex (Bái Đính / Yên Tử / Miếu Bà Chúa Xứ / Chùa Dơi / Đền Hùng)
      const hall1 = new THREE.Mesh(new THREE.BoxGeometry(11.2, 4.2, 7.2), M.creamWall);
      hall1.position.set(-1.8, 2.2, 1.8);
      const r1 = createTraditionalRoof3D(12.6, 8.4, 2.2, M.roofTile);
      r1.position.set(-1.8, 4.3, 1.8);
      const hall2 = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.8, 5.0), M.vermilion);
      hall2.position.set(-1.8, 6.4, 1.8);
      const r2 = createTraditionalRoof3D(9.2, 6.4, 2.4, M.goldTile);
      r2.position.set(-1.8, 7.8, 1.8);
      g.add(hall1, r1, hall2, r2);
      // 7-story Buddhist Stupa (Bảo tháp 7 tầng) alongside main sanctuary!
      for (let s = 0; s < 7; s++) {
        const w = 3.2 - s * 0.28;
        const stBody = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.5, w * 0.54, 1.65, 8), M.brick);
        stBody.position.set(5.8, 1.1 + s * 1.85, 0.5);
        const stEave = createTraditionalRoof3D(w * 1.28, w * 1.28, 0.65, M.roofTile);
        stEave.position.set(5.8, 1.9 + s * 1.85, 0.5);
        g.add(stBody, stEave);
      }
      // 3-Door Tam Quan Gate at front
      [-3.4, -1.2, 1.2, 3.4].forEach((px) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.2, 8), M.vermilion);
        col.position.set(px - 1.8, 2.2, -5.2);
        g.add(col);
      });
      const gateR = createTraditionalRoof3D(8.6, 2.2, 1.5, M.roofTile);
      gateR.position.set(-1.8, 4.3, -5.2);
      g.add(gateR);
    } else if (visual === 'mui_ca_mau' || visual === 'cot_co_chu_quyen') {
      if (visual === 'mui_ca_mau') {
        // Sculpted Extrude Boat Prow Monument + Mangrove Water Pier + GPS 0001 Monument + Tall Flag!
        const mangroveSea = new THREE.Mesh(new THREE.CylinderGeometry(10.8, 10.8, 0.3, 22), M.waterPool);
        mangroveSea.position.y = 0.15;
        const hullShape = new THREE.Shape();
        hullShape.moveTo(-6.2, 0);
        hullShape.lineTo(2.4, 0);
        hullShape.quadraticCurveTo(6.4, 1.8, 7.2, 4.4);
        hullShape.lineTo(1.2, 2.8);
        hullShape.lineTo(-5.8, 1.6);
        hullShape.closePath();
        const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 3.4, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25 });
        hullGeo.translate(0, 0, -1.7);
        const shipHull = new THREE.Mesh(hullGeo, M.marble);
        shipHull.position.set(-1.2, 0.4, 0);
        const sailShape = new THREE.Shape();
        sailShape.moveTo(0, 0);
        sailShape.lineTo(3.8, 0.8);
        sailShape.quadraticCurveTo(2.2, 6.2, 0.3, 9.6);
        sailShape.closePath();
        const sailGeo = new THREE.ExtrudeGeometry(sailShape, { depth: 0.38, bevelEnabled: false });
        sailGeo.translate(0, 0, -0.19);
        const sail = new THREE.Mesh(sailGeo, M.marble);
        sail.position.set(-0.6, 2.2, 0);
        const gpsPed = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 2.4, 6), M.granite);
        gpsPed.position.set(4.8, 1.2, -3.4);
        const gpsStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), M.vermilion);
        gpsStar.position.set(4.8, 3.0, -3.4);
        const flag = createVietnamFlag3D(10.8, 3.2, 2.1);
        flag.position.set(-4.4, 2.2, 0);
        g.add(mangroveSea, shipHull, sail, gpsPed, gpsStar, flag);
      } else {
        const t1 = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.6, 2.2, 8), M.citadelStone);
        t1.position.y = 1.1;
        const t2 = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.6, 2.0, 8), M.citadelStone);
        t2.position.y = 3.2;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.0, 9.2, 8), M.citadelStone);
        shaft.position.y = 8.8;
        const baseDoor = createArchPortal3D(1.6, 3.0, 0.5, M.marble, M.darkWood);
        baseDoor.position.set(0, 0.1, -5.9);
        const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 2.8, 0.85, 8), M.marble);
        gallery.position.y = 13.6;
        const flag = createVietnamFlag3D(11.8, 3.9, 2.6);
        flag.position.y = 14.0;
        const stele = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.3, 0.58), M.granite);
        stele.position.set(5.2, 2.6, -3.5);
        const steleRoof = createTraditionalRoof3D(2.6, 1.3, 0.95, M.roofTile);
        steleRoof.position.set(5.2, 4.25, -3.5);
        g.add(t1, t2, shaft, baseDoor, gallery, flag, stele, steleRoof);
      }
    } else if (visual === 'chua_mot_cot') {
      // Sculpted Lathe Stone Lotus Pillar + 8 Wooden Cantilever Struts + Upturned Curved Tile Sanctuary!
      const wall = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.85, 12.2), M.brick);
      wall.position.y = 0.42;
      const water = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.9, 11.2), M.waterPool);
      water.position.y = 0.44;
      g.add(wall, water);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const r = 2.6 + (i % 3) * 1.0;
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 8), M.leafGreen);
        pad.position.set(Math.cos(a) * r, 0.92, Math.sin(a) * r);
        g.add(pad);
        if (i % 2 === 0) {
          const bloom = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 7), M.leafSakura);
          bloom.position.set(Math.cos(a) * r, 1.1, Math.sin(a) * r);
          g.add(bloom);
        }
      }
      const pillarPts = [
        new THREE.Vector2(0.95, 0), new THREE.Vector2(0.74, 0.9), new THREE.Vector2(0.72, 3.6),
        new THREE.Vector2(1.05, 4.7), new THREE.Vector2(1.18, 5.0),
      ];
      const pillar = new THREE.Mesh(new THREE.LatheGeometry(pillarPts, 16), M.citadelStone);
      pillar.position.y = 0.5;
      for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2;
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.5, 0.22), M.darkWood);
        strut.position.set(Math.cos(ang) * 1.25, 4.4, Math.sin(ang) * 1.25);
        strut.rotation.z = -Math.cos(ang) * 0.58;
        strut.rotation.x = Math.sin(ang) * 0.58;
        g.add(strut);
      }
      const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.38, 5.2), M.darkWood);
      floorDeck.position.y = 5.45;
      const shrine = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.4, 4.0), M.vermilion);
      shrine.position.y = 6.8;
      const roof = createTraditionalRoof3D(6.2, 6.2, 2.5, M.roofTile);
      roof.position.y = 8.0;
      const stairs = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 5.0), M.brick);
      stairs.position.set(0, 3.2, -3.5);
      stairs.rotation.x = 0.72;
      g.add(pillar, floorDeck, shrine, roof, stairs);
    } else if (visual === 'thap_rua') {
      // Turtle Tower (Tháp Rùa Hồ Gươm): Emerald Lake + Island + 3 Arched Tiers + Curved Roof & Star Finial!
      const lake = new THREE.Mesh(new THREE.CylinderGeometry(11.0, 11.0, 0.3, 24), M.waterPool);
      lake.position.y = 0.15;
      const mound = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 7.0, 1.05, 18), M.leafGreen);
      mound.position.y = 0.58;
      g.add(lake, mound);
      [[5.0, 2.9, 2.45, 3], [3.7, 2.5, 5.15, 3], [2.4, 2.1, 7.45, 1]].forEach(([w, h, y, arches]) => {
        const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * 0.8), M.creamWall);
        tier.position.y = y;
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.24, w * 0.8 + 0.35), M.marble);
        cornice.position.y = y + h * 0.5;
        g.add(tier, cornice);
        for (let a = 0; a < arches; a++) {
          const ax = (a - (arches - 1) * 0.5) * 1.2;
          const archF = createArchPortal3D(0.75, h * 0.68, 0.25, M.creamWall, M.darkWood);
          archF.position.set(ax, y - h * 0.45, -w * 0.4);
          g.add(archF);
        }
      });
      const roof = createTraditionalRoof3D(3.1, 2.6, 1.5, M.roofTile);
      roof.position.y = 8.6;
      const finialStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), M.goldMetal);
      finialStar.position.y = 10.4;
      g.add(roof, finialStar);
    } else if (visual === 'lang_bac') {
      // Ho Chi Minh Mausoleum: Ba Dinh ceremonial greens + Fluted Granite Colonnade + Tiered Roof + Crimson Crest!
      const baDinhGreen = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.25, 16.0), M.leafGreen);
      baDinhGreen.position.y = 0.14;
      const step1 = new THREE.Mesh(new THREE.BoxGeometry(16.8, 1.4, 12.6), M.granite);
      step1.position.y = 0.85;
      const step2 = new THREE.Mesh(new THREE.BoxGeometry(14.8, 1.2, 11.0), M.granite);
      step2.position.y = 2.15;
      const chamber = new THREE.Mesh(new THREE.BoxGeometry(11.2, 6.4, 7.6), M.vermilion);
      chamber.position.y = 5.9;
      g.add(baDinhGreen, step1, step2, chamber);
      for (let i = -4; i <= 4; i++) {
        const colF = new THREE.Mesh(new THREE.BoxGeometry(0.64, 6.4, 0.64), M.marble);
        colF.position.set(i * 1.4, 5.9, -4.35);
        const colB = colF.clone();
        colB.position.z = 4.35;
        g.add(colF, colB);
      }
      const corniceBeam = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.85, 10.4), M.granite);
      corniceBeam.position.y = 9.45;
      const attic1 = new THREE.Mesh(new THREE.BoxGeometry(13.4, 1.45, 9.6), M.granite);
      attic1.position.y = 10.4;
      const crimsonHeader = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.9, 0.3), M.vermilion);
      crimsonHeader.position.set(0, 10.4, -4.9);
      const attic2 = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.15, 8.2), M.marble);
      attic2.position.y = 11.7;
      [-1.3, 1.3].forEach((gx) => {
        const guard = createVietnameseVillager3D(0xf8fafc, false);
        guard.position.set(gx, 2.75, -5.0);
        g.add(guard);
      });
      [-7.8, 7.8].forEach((bx) => {
        for (let k = -1; k <= 1; k++) {
          const bam = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 7.6, 7), M.bambooGreen);
          bam.position.set(bx, 3.8, k * 1.4);
          g.add(bam);
        }
      });
      const flag = createVietnamFlag3D(8.8, 2.7, 1.75);
      flag.position.set(0, 0.25, -7.4);
      g.add(corniceBeam, attic1, crimsonHeader, attic2, flag);
    } else if (visual === 'ngo_mon_hue') {
      // Hybrid U-Shaped Hue Imperial Citadel Rampart with Masonry Elevation + NormalMap & 5 Arched Gates!
      const hueFacTex = PBR && PBR.getLandmarkFacadeTexture ? PBR.getLandmarkFacadeTexture('ngo_mon_hue') : null;
      const hueFacMat = hueFacTex
        ? new THREE.MeshStandardMaterial({ map: hueFacTex, normalMap: norm('citadel_stone', 4, 2), roughness: 0.84, envMapIntensity: 0.35 })
        : M.citadelStone;
      const rampart = new THREE.Mesh(new THREE.BoxGeometry(17.6, 5.2, 6.8), hueFacMat);
      rampart.position.y = 2.7;
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.2, 6.4), M.citadelStone);
      wingL.position.set(-6.9, 2.7, -4.6);
      const wingR = wingL.clone();
      wingR.position.x = 6.9;
      g.add(rampart, wingL, wingR);
      for (let x = -8.2; x <= 8.2; x += 1.6) {
        const crenel = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.68, 0.45), M.citadelStone);
        crenel.position.set(x, 5.55, -3.2);
        g.add(crenel);
      }
      [-4.6, -2.3, 0, 2.3, 4.6].forEach((gx, idx) => {
        const gateArch = createArchPortal3D(idx === 2 ? 2.1 : 1.35, idx === 2 ? 3.8 : 3.1, 6.9, idx === 2 ? M.goldMetal : M.marble, M.darkWood);
        gateArch.position.set(gx, 0.1, 0);
        g.add(gateArch);
      });
      const pav1 = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.0, 4.8), M.vermilion);
      pav1.position.y = 6.8;
      const roof1 = createTraditionalRoof3D(13.0, 6.0, 2.1, M.goldTile);
      roof1.position.y = 8.3;
      const pav2 = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.4, 3.5), M.vermilion);
      pav2.position.y = 9.9;
      const roof2 = createTraditionalRoof3D(7.8, 4.7, 2.3, M.goldTile);
      roof2.position.y = 11.1;
      const flag = createVietnamFlag3D(7.0, 2.5, 1.65);
      flag.position.set(0, 5.3, -3.1);
      g.add(pav1, roof1, pav2, roof2, flag);
    } else if (visual === 'chua_cau') {
      // Hoi An Japanese Covered Bridge with Extruded Curved Arched Timber Span & Glow Lanterns!
      const canal = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.35, 10.8), M.waterPool);
      canal.position.y = 0.18;
      g.add(canal);
      [-4.6, -1.5, 1.5, 4.6].forEach((px) => {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.9, 4.4), M.citadelStone);
        pier.position.set(px, 1.45, 0);
        g.add(pier);
      });
      const archShape = new THREE.Shape();
      archShape.moveTo(-6.5, 0);
      archShape.quadraticCurveTo(0, 1.8, 6.5, 0);
      archShape.lineTo(6.5, 3.0);
      archShape.quadraticCurveTo(0, 4.6, -6.5, 3.0);
      archShape.closePath();
      const hallGeo = new THREE.ExtrudeGeometry(archShape, { depth: 4.3, bevelEnabled: false });
      hallGeo.translate(0, 0, -2.15);
      const bridgeHall = new THREE.Mesh(hallGeo, M.hoiAnWall);
      bridgeHall.position.y = 2.1;
      const centralRoof = createTraditionalRoof3D(7.2, 5.4, 2.5, M.roofTile);
      centralRoof.position.y = 5.7;
      const leftRoof = createTraditionalRoof3D(4.4, 4.8, 1.9, M.roofTile);
      leftRoof.position.set(-4.5, 5.15, 0);
      leftRoof.rotation.z = 0.12;
      const rightRoof = leftRoof.clone();
      rightRoof.position.x = 4.5;
      rightRoof.rotation.z = -0.12;
      [-4.2, -1.6, 1.6, 4.2].forEach((lx, idx) => {
        const lant = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), idx % 2 === 0 ? M.glowRed : M.glowWarm);
        lant.position.set(lx, 4.4, -2.35);
        g.add(lant);
      });
      g.add(bridgeHall, centralRoof, leftRoof, rightRoof);
    } else if (visual === 'thap_cham') {
      // Sculpted Corbeled Terracotta Cham Kalan Tower with Sandstone East Vestibule Flame Pediment!
      const vestibule = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.0, 3.8), M.brick);
      vestibule.position.set(0, 2.1, -3.5);
      const portalArch = createArchPortal3D(1.5, 2.9, 0.55, M.citadelStone, M.darkWood);
      portalArch.position.set(0, 0.2, -5.35);
      const flameGable = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.6, 3), M.citadelStone);
      flameGable.position.set(0, 5.2, -4.4);
      g.add(vestibule, portalArch, flameGable);
      [[5.8, 6.0, 3.0], [4.3, 4.2, 7.9], [3.0, 3.1, 11.4], [1.7, 2.3, 14.0]].forEach(([w, h, y]) => {
        const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), M.brick);
        tier.position.y = y;
        g.add(tier);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
          const pin = new THREE.Mesh(new THREE.ConeGeometry(0.30, 1.05, 4), M.citadelStone);
          pin.position.set(sx * w * 0.48, y + h * 0.5 + 0.42, sz * w * 0.48);
          g.add(pin);
        });
      });
      const crownPin = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.6, 8), M.citadelStone);
      crownPin.position.y = 15.9;
      g.add(crownPin);
    } else if (visual === 'hon_trong_mai' || visual === 'cong_to_vo') {
      const bay = new THREE.Mesh(new THREE.CylinderGeometry(11.0, 11.0, 0.3, 24), M.waterPool);
      bay.position.y = 0.15;
      g.add(bay);
      if (visual === 'cong_to_vo') {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(5.2, 1.55, 10, 20, Math.PI), M.karstRock);
        arch.position.y = 0.6;
        g.add(arch);
      } else {
        [[-2.5, -0.24, 1.05], [2.5, 0.26, 0.95]].forEach(([kx, tilt, sc]) => {
          const stack = new THREE.Group();
          stack.position.set(kx, 0.2, 0);
          stack.rotation.z = tilt;
          const narrowBase = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 0.95, 2.4, 8), M.karstRock);
          narrowBase.position.y = 1.2;
          const upperRock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8 * sc, 1), M.karstRock);
          upperRock.scale.set(0.85, 1.95, 0.78);
          upperRock.position.y = 5.4 * sc;
          const crownBush = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 * sc, 1), M.leafDark);
          crownBush.position.y = 8.8 * sc;
          stack.add(narrowBase, upperRock, crownBush);
          g.add(stack);
        });
        const junk = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 4.4), M.darkWood);
        junk.position.set(5.4, 0.5, -3.2);
        junk.rotation.y = 0.45;
        const junkSail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.8, 2.2), M.brick);
        junkSail.position.set(5.4, 2.1, -3.2);
        junkSail.rotation.y = 0.45;
        g.add(junk, junkSail);
      }
    } else if (visual === 'thac_ban_gioc') {
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 0.35, 22), M.waterPool);
      pool.position.y = 0.18;
      const mainCliff = new THREE.Mesh(new THREE.BoxGeometry(15.5, 12.5, 7.2), M.karstRock);
      mainCliff.position.set(0, 6.25, 2.6);
      const midTerrace = new THREE.Mesh(new THREE.BoxGeometry(14.2, 5.5, 3.6), M.karstRock);
      midTerrace.position.set(0, 2.75, -0.8);
      g.add(pool, mainCliff, midTerrace);
      [-4.2, 0, 4.2].forEach((wx) => {
        const upperFall = new THREE.Mesh(new THREE.BoxGeometry(2.5, 7.2, 0.6), M.waterfallFoam);
        upperFall.position.set(wx, 8.8, -1.0);
        upperFall.rotation.x = -0.14;
        const lowerFall = new THREE.Mesh(new THREE.BoxGeometry(2.8, 5.6, 0.6), M.waterfallFoam);
        lowerFall.position.set(wx, 2.8, -2.65);
        lowerFall.rotation.x = -0.18;
        g.add(upperFall, lowerFall);
      });
    } else if (visual === 'dinh_fansipan') {
      for (let i = 0; i < 8; i++) {
        const mat = i % 2 === 0 ? M.hoiAnWall : M.leafGreen;
        const tier = new THREE.Mesh(new THREE.CylinderGeometry(9.2 - i * 1.02, 9.8 - i * 1.02, 1.35, 16), mat);
        tier.position.y = 0.8 + i * 1.32;
        g.add(tier);
      }
      const pyramid = new THREE.Mesh(new THREE.ConeGeometry(1.9, 3.4, 3), M.steel);
      pyramid.position.y = 12.2;
      const flag = createVietnamFlag3D(6.8, 2.4, 1.6);
      flag.position.set(2.4, 10.4, 0);
      g.add(pyramid, flag);
    } else if (visual === 'tuong_phat_nui_cam') {
      // Sculpted Mount Cam Maitreya Statue: Layered Carved Pink Lotus Throne + Lathe Draped Torso & Radiant Halo!
      const mount = new THREE.Mesh(new THREE.ConeGeometry(9.6, 6.2, 14), M.leafDark);
      mount.position.y = 3.1;
      const lotus1 = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.0, 1.2, 16), M.leafSakura);
      lotus1.position.y = 6.4;
      g.add(mount, lotus1);
      for (let p = 0; p < 12; p++) {
        const ang = (p / 12) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.85, 5), M.leafSakura);
        petal.position.set(Math.cos(ang) * 4.2, 6.9, Math.sin(ang) * 4.2);
        petal.rotation.z = -Math.cos(ang) * 0.42;
        petal.rotation.x = Math.sin(ang) * 0.42;
        g.add(petal);
      }
      const torsoPts = [
        new THREE.Vector2(3.6, 0), new THREE.Vector2(3.8, 1.4), new THREE.Vector2(3.1, 3.2),
        new THREE.Vector2(2.6, 4.4), new THREE.Vector2(1.4, 5.2),
      ];
      const belly = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 16), M.marble);
      belly.position.y = 7.0;
      const shoulderRobe = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.52, 8, 18), M.marble);
      shoulderRobe.rotation.x = Math.PI * 0.42;
      shoulderRobe.position.y = 10.6;
      const head = new THREE.Mesh(new THREE.SphereGeometry(1.62, 14, 12), M.marble);
      head.position.y = 13.4;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.16, 6, 22), M.glowWarm);
      halo.position.set(0, 13.4, 0.85);
      g.add(belly, shoulderRobe, head, halo);
    } else if (visual === 'hoa_atiso') {
      const plaza = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.8, 0.65, 20), M.granite);
      plaza.position.y = 0.4;
      const budMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.25, metalness: 0.2 });
      for (let i = 0; i < 5; i++) {
        const tier = new THREE.Mesh(new THREE.CylinderGeometry(3.8 - i * 0.68, 4.4 - i * 0.62, 2.2, 10), budMat);
        tier.position.y = 1.6 + i * 1.95;
        tier.rotation.y = i * 0.32;
        g.add(tier);
      }
      g.add(plaza);
    } else if (visual === 'doi_cat_mui_ne') {
      const duneRed = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.88 });
      const d1 = new THREE.Mesh(new THREE.ConeGeometry(9.2, 6.4, 18), duneRed);
      d1.scale.set(1.35, 1, 0.9);
      d1.position.set(-2.0, 3.2, 1.2);
      const d2 = new THREE.Mesh(new THREE.ConeGeometry(7.4, 5.0, 18), M.hoiAnWall);
      d2.position.set(3.8, 2.5, -1.4);
      g.add(d1, d2);
    } else if (visual === 'cho_noi') {
      const river = new THREE.Mesh(new THREE.CylinderGeometry(10.8, 10.8, 0.3, 22), M.waterPool);
      river.position.y = 0.15;
      g.add(river);
      [[-3.8, -2.0, 0.25, 0xef4444], [3.2, -1.2, -0.35, 0xfacc15], [-0.5, 1.8, 0.12, 0x22c55e], [-4.2, 2.8, -0.2, 0xf97316], [3.6, 3.2, 0.3, 0xeab308]].forEach(([bx, bz, ry, fruitCol]) => {
        const sampan = new THREE.Group();
        sampan.position.set(bx, 0.32, bz);
        sampan.rotation.y = ry;
        const hull = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.62, 4.8), M.darkWood);
        hull.position.y = 0.28;
        const cabin = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.8, 8, 1, false, 0, Math.PI), M.nonLa);
        cabin.rotation.z = Math.PI * 0.5;
        cabin.rotation.y = Math.PI * 0.5;
        cabin.position.set(0, 0.62, 0.7);
        const fruit = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), new THREE.MeshStandardMaterial({ color: fruitCol, roughness: 0.6 }));
        fruit.position.set(0, 0.85, -1.0);
        const vendor = createVietnameseVillager3D(0x0284c7, true);
        vendor.scale.setScalar(0.82);
        vendor.position.set(0, 0.52, 1.8);
        const cayBeo = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 3.9, 6), M.bambooGreen);
        cayBeo.position.set(0, 2.2, -2.0);
        sampan.add(hull, cabin, fruit, vendor, cayBeo);
        g.add(sampan);
      });
    } else {
      const mainHall = new THREE.Mesh(new THREE.BoxGeometry(9.4, 4.8, 6.4), M.creamWall);
      mainHall.position.set(0, 2.5, 1.5);
      const roof = createTraditionalRoof3D(10.8, 7.6, 2.6, M.roofTile);
      roof.position.set(0, 4.9, 1.5);
      const flag = createVietnamFlag3D(8.2, 2.5, 1.65);
      flag.position.set(5.8, 0.2, -2.5);
      g.add(mainHall, roof, flag);
    }

    g.scale.setScalar(1.38);
    finalizeOptimized(g, true);
    const lmBox = new THREE.Box3().setFromObject(g);
    attachSignboard3D(outer, label, side, lmBox);
    if (window.GameAssets3D && window.GameAssets3D.attachLandmarkGLBIfConfigured) {
      window.GameAssets3D.attachLandmarkGLBIfConfigured(visual, outer, g);
    }
    return outer;
  }

  // ============================================================================
  // 2. ALL 17 REGIONAL VIETNAM CROPS & 6 GLOBAL MAP SCENERY PROPS (GPU-MERGED!)
  // ============================================================================
  function buildProp3D(mapId, propType, label, side = 1) {
    if (propType && propType.startsWith('vn_lm:')) {
      return buildVietnamLandmark3D(propType.slice(6), label, side);
    }

    const M = getMats();
    const PBR = window.GamePBR;
    const g = new THREE.Group();

    if (propType === 'vn_crop:may_gat_lua') {
      [-1.1, 1.1].forEach((tx) => {
        const track = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.78, 3.4), M.darkWood);
        track.position.set(tx, 0.4, 0);
        g.add(track);
      });
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.65, 4.0), M.vermilion);
      chassis.position.y = 1.45;
      const grainTank = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.95, 2.2), M.marble);
      grainTank.position.set(0, 2.65, 0.55);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.45, 1.55), M.marble);
      cab.position.set(0, 2.85, -1.05);
      const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 4.2, 10), M.goldMetal);
      reel.userData.keepDynamic = true;
      reel.rotation.z = Math.PI * 0.5;
      reel.position.set(0, 0.78, -2.65);
      const cutterBar = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.25, 0.8), M.vermilion);
      cutterBar.position.set(0, 0.45, -2.35);
      const auger = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.6, 7), M.steel);
      auger.rotation.z = 0.85;
      auger.position.set(1.85, 2.9, 0.4);
      g.add(chassis, grainTank, cab, reel, cutterBar, auger);
      g.userData.spinReel = reel;
      return finalizeOptimized(g, true);
    }

    if (propType === 'vn_crop:rice_paddy') {
      for (let i = 0; i < 4; i++) {
        const sheaf = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.35, 0.85, 7), M.hoiAnWall);
        sheaf.position.set((i - 1.5) * 1.15, 0.42, (i % 2) * 0.9);
        g.add(sheaf);
      }
      const farmer = createVietnameseVillager3D(0x92400e, true);
      farmer.position.set(-0.8, 0, -0.8);
      const buffalo = createWaterBuffalo3D();
      buffalo.position.set(1.8, 0, 0.6);
      buffalo.rotation.y = -0.45;
      g.add(farmer, buffalo);
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:tramsu') {
      const swamp = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.15, 14), M.duckweed);
      swamp.position.y = 0.08;
      const tree = createLushBroadleafTree3D(M.leafDark, 1.0);
      const egret = createWhiteEgret3D();
      egret.position.set(1.6, 0.12, -1.2);
      g.add(swamp, tree, egret);
      return finalizeOptimized(g, true);
    }

    if (propType === 'vn_crop:sea_buoy') {
      // Realistic Maritime Steel Channel Buoy: Pontoon Drum, Waterline Band, 4 Inclined Truss Legs & Navigation Lantern!
      const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.58, 16), M.vermilion);
      hull.position.y = 0.28;
      const waterline = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.34, 0.16, 16), M.marble);
      waterline.position.y = 0.12;
      const deckPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 0.10, 14), M.steel);
      deckPlate.position.y = 0.60;
      g.add(hull, waterline, deckPlate);
      const upVec = new THREE.Vector3(0, 1, 0);
      [[-0.78, -0.78], [0.78, -0.78], [-0.78, 0.78], [0.78, 0.78]].forEach(([lx, lz]) => {
        const pBot = new THREE.Vector3(lx, 0.60, lz);
        const pTop = new THREE.Vector3(lx * 0.36, 3.05, lz * 0.36);
        const delta = pTop.clone().sub(pBot);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, delta.length(), 6), M.vermilion);
        leg.position.copy(pBot).add(pTop).multiplyScalar(0.5);
        leg.quaternion.setFromUnitVectors(upVec, delta.normalize());
        g.add(leg);
      });
      const crownRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.14, 12), M.steel);
      crownRing.position.y = 3.08;
      const solarBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.42), M.goldMetal);
      solarBox.position.y = 2.65;
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.38, 10), M.glowWarm);
      lens.position.y = 3.35;
      const topMark = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 10), M.vermilion);
      topMark.position.y = 3.72;
      g.add(crownRing, solarBox, lens, topMark);
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:pepper_garden') {
      // Tall green Phu Quoc / Central Highlands Black Pepper Vine Columns!
      [[-1.2, -0.6], [1.2, -0.6], [0, 1.1]].forEach(([px, pz]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 3.4, 8), M.leafDark);
        pole.position.set(px, 1.7, pz);
        g.add(pole);
      });
      return finalizeOptimized(g, true);
    }

    if (propType === 'vn_crop:garlic_field') {
      // Ly Son White-Sand Garlic Ridges!
      for (let r = -1; r <= 1; r++) {
        const bed = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.28, 0.85), M.marble);
        bed.position.set(0, 0.14, r * 1.25);
        const shoots = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.42, 0.48), M.bambooGreen);
        shoots.position.set(0, 0.45, r * 1.25);
        g.add(bed, shoots);
      }
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:sand_dune') {
      const d1 = new THREE.Mesh(new THREE.ConeGeometry(3.8, 2.4, 14), M.nonLa);
      d1.scale.set(1.4, 1, 0.9);
      d1.position.y = 1.2;
      g.add(d1);
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:lotus_pond') {
      const water = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.16, 16), M.waterPool);
      water.position.y = 0.08;
      g.add(water);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.04, 8), M.leafGreen);
        pad.position.set(Math.cos(a) * 1.8, 0.18, Math.sin(a) * 1.8);
        const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 7), M.leafSakura);
        lotus.position.set(Math.cos(a) * 1.8, 0.36, Math.sin(a) * 1.8);
        g.add(pad, lotus);
      }
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:dragonfruit' || propType === 'vn_crop:dragon_fruit') {
      [-1.4, 1.4].forEach((px) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.75, 0.28), M.granite);
        post.position.set(px, 0.88, 0);
        const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), M.leafGreen);
        canopy.scale.set(1.1, 0.65, 1.1);
        canopy.position.set(px, 1.75, 0);
        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 7), M.leafSakura);
        fruit.position.set(px + 0.55, 1.45, -0.4);
        g.add(post, canopy, fruit);
      });
      return finalizeOptimized(g, false);
    }

    if (propType === 'vn_crop:coffee_tea' || propType === 'vn_crop:terraced_rice' || propType === 'vn_crop:tea_hill') {
      const isRice = propType === 'vn_crop:terraced_rice';
      for (let r = 0; r < 4; r++) {
        const mat = isRice ? (r % 2 === 0 ? M.hoiAnWall : M.leafGreen) : (r % 2 === 0 ? M.leafGreen : M.leafDark);
        const hedge = new THREE.Mesh(new THREE.CylinderGeometry(3.8 - r * 0.82, 4.2 - r * 0.82, 0.92, 12), mat);
        hedge.position.y = 0.46 + r * 0.88;
        g.add(hedge);
      }
      return finalizeOptimized(g, true);
    }

    if (propType === 'vn_crop:city_trees') {
      // Vietnamese Urban Shophouse + Street Lamp + Sidewalk Tree!
      const house = new THREE.Mesh(new THREE.BoxGeometry(5.2, 8.8, 5.4), M.creamWall);
      house.position.set(2.8 * side, 4.4, 0);
      const tree = createLushBroadleafTree3D(M.leafGreen, 0.88);
      tree.position.set(-1.6 * side, 0, 1.8);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 6.2, 7), M.steel);
      pole.position.set(-2.2 * side, 3.1, -1.8);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), M.glowWarm);
      bulb.position.set(-2.8 * side, 6.1, -1.8);
      g.add(house, tree, pole, bulb);
      return finalizeOptimized(g, true);
    }

    if (propType === 'palm' || propType === 'palm_cluster' || propType === 'vn_crop:coconut' || propType === 'vn_crop:thot_not') {
      const isPalmyra = propType === 'vn_crop:thot_not';
      g.add(createPalmTree3D(1.05, isPalmyra));
      if (propType === 'palm_cluster' || propType === 'vn_crop:coconut') {
        const p2 = createPalmTree3D(0.84, isPalmyra);
        p2.position.set(2.0, 0, 1.3);
        p2.rotation.y = 2.2;
        g.add(p2);
      }
      return finalizeOptimized(g, true);
    }

    if (propType === 'pine' || propType === 'vn_crop:pine_forest') {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 2.8, 8), M.bark);
      tr.position.y = 1.4;
      g.add(tr);
      [0, 1, 2, 3].forEach((lvl) => {
        const c = new THREE.Mesh(new THREE.ConeGeometry(2.35 - lvl * 0.42, 2.5, 9), M.leafDark);
        c.position.y = 2.6 + lvl * 1.45;
        g.add(c);
      });
      return finalizeOptimized(g, true);
    }

    if (propType === 'sakura' || propType === 'vn_crop:peach_tree' || propType === 'oak' || propType === 'autumn_tree' || propType === 'birch' || propType === 'banyan_tree' || propType === 'vn_crop:fruit_orchard' || propType === 'vn_crop:bang_vuong') {
      const isPink = propType === 'sakura' || propType === 'vn_crop:peach_tree';
      const lm = isPink ? M.leafSakura : (propType === 'autumn_tree' ? M.leafAutumn : M.leafGreen);
      const sc = (propType === 'banyan_tree' || propType === 'vn_crop:bang_vuong') ? 1.32 : 1.05;
      return finalizeOptimized(createLushBroadleafTree3D(lm, sc), true);
    }

    if (propType === 'speed_sign' || propType === 'ranger_sign' || propType === 'bollard_post') {
      const kmBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.92, 0.32), M.marble);
      kmBody.position.y = 0.46;
      const kmCap = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.28, 0.34), M.vermilion);
      kmCap.position.y = 1.06;
      g.add(kmBody, kmCap);
      if (propType === 'speed_sign') {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 7), M.steel);
        pole.position.set(0.9, 1.4, 0);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 14), M.vermilion);
        rim.rotation.x = Math.PI * 0.5;
        rim.position.set(0.9, 2.8, 0);
        const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 14), M.marble);
        inner.rotation.x = Math.PI * 0.5;
        inner.position.set(0.9, 2.8, 0);
        g.add(pole, rim, inner);
      }
      return finalizeOptimized(g, false);
    }

    if (propType === 'bamboo') {
      for (let i = -2; i <= 2; i++) {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 8.2, 7), M.bambooGreen);
        stalk.position.set(i * 0.45, 4.1, (i % 2) * 0.35);
        stalk.rotation.z = i * 0.03;
        g.add(stalk);
      }
      return finalizeOptimized(g, true);
    }

    if (propType === 'torii') {
      [-2.0, 2.0].forEach((px) => {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.7, 8), M.citadelStone);
        base.position.set(px, 0.35, 0);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 6.2, 10), M.vermilion);
        col.position.set(px, 3.3, 0);
        g.add(base, col);
      });
      const kasagi = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.42, 0.58), M.vermilion);
      kasagi.position.y = 6.4;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.18, 0.65), M.darkWood);
      cap.position.y = 6.7;
      const nuki = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.30, 0.38), M.vermilion);
      nuki.position.y = 5.1;
      g.add(kasagi, cap, nuki);
      return finalizeOptimized(g, true);
    }

    if (propType === 'building' || propType === 'glass_tower' || propType === 'city_mall' || propType === 'billboard_led' || propType === 'neon_board') {
      const isGlass = propType === 'glass_tower' || propType === 'billboard_led';
      const w = propType === 'city_mall' ? 10.5 : 7.2;
      const h = isGlass ? 27.0 : (propType === 'city_mall' ? 11.5 : 19.5);
      const tex = PBR ? PBR.getBuildingWindowTexture(isGlass ? 'glass' : 'office', true) : null;
      const bMat = new THREE.MeshStandardMaterial({
        color: isGlass ? 0x1e3a8a : 0x64748b,
        map: tex,
        emissive: isGlass ? 0x0284c7 : 0xfde68a,
        emissiveMap: tex,
        emissiveIntensity: 0.34,
        metalness: isGlass ? 0.6 : 0.25,
        roughness: isGlass ? 0.22 : 0.58,
        envMapIntensity: 0.42,
      });
      const podium = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 3.2, 7.6), M.granite);
      podium.position.y = 1.6;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h, 6.8), bMat);
      tower.position.y = h * 0.5;
      const roofTop = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 1.6, 4.2), M.citadelStone);
      roofTop.position.y = h + 0.8;
      g.add(podium, tower, roofTop);
      if (propType === 'billboard_led' || propType === 'neon_board') {
        const neon = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 2.8, 0.2), side > 0 ? M.glowCyan : M.glowPink);
        neon.position.set(0, 7.8, -3.55);
        g.add(neon);
      }
      return finalizeOptimized(g, true);
    }

    if (propType === 'old_house' || propType === 'old_temple' || propType === 'jp_house' || propType === 'konbini' || propType === 'beach_villa' || propType === 'cabin' || propType === 'cafe_storefront') {
      const wallM = propType === 'old_house' ? M.hoiAnWall : (propType === 'beach_villa' || propType === 'konbini' ? M.marble : M.creamWall);
      const house = new THREE.Mesh(new THREE.BoxGeometry(6.2, 5.8, 5.6), wallM);
      house.position.y = 2.9;
      const balcony = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.35, 1.1), M.darkWood);
      balcony.position.set(0, 3.4, -3.0);
      const awning = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.16, 1.4), M.vermilion);
      awning.position.set(0, 2.3, -3.2);
      awning.rotation.x = 0.28;
      const roof = createTraditionalRoof3D(7.0, 6.4, 2.2, propType === 'jp_house' ? M.citadelStone : M.roofTile);
      roof.position.y = 5.8;
      const flowers = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), M.leafSakura);
      flowers.scale.set(1.8, 0.7, 0.8);
      flowers.position.set(-1.5, 3.7, -3.2);
      g.add(house, balcony, awning, roof, flowers);
      return finalizeOptimized(g, true);
    }

    if (propType === 'lamp' || propType === 'jp_lantern_pole' || propType === 'lantern' || propType === 'utility_pole') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 6.4, 7), M.steel);
      pole.position.y = 3.2;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.1), M.steel);
      arm.position.set(-side * 0.75, 6.35, 0);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), propType === 'lantern' ? M.glowRed : M.glowWarm);
      bulb.position.set(-side * 1.45, 6.18, 0);
      g.add(pole, arm, bulb);
      return finalizeOptimized(g, false);
    }

    if (propType === 'wind_turbine') {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.62, 18.0, 10), M.marble);
      mast.position.y = 9.0;
      const rotor = new THREE.Group();
      rotor.userData.keepDynamic = true;
      rotor.position.set(0, 18.0, -0.45);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 6.6, 0.1), M.marble);
        blade.rotation.z = (b * Math.PI * 2) / 3;
        blade.translateY(3.2);
        rotor.add(blade);
      }
      g.add(mast, rotor);
      g.userData.spinRotor = rotor;
      return finalizeOptimized(g, true);
    }

    if (propType === 'vn_crop:karst_peak' || propType === 'cliff_rock' || propType === 'waterfall_rock' || propType === 'ocean_rock') {
      const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(4.6, 1), M.karstRock);
      r1.scale.set(1.15, 1.95, 0.95);
      r1.position.y = 3.8;
      g.add(r1);
      for (let c = 0; c < 3; c++) {
        const crown = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.8), M.leafClusterAlpha);
        crown.position.set(0.3, 7.6, 0);
        crown.rotation.y = (c * Math.PI) / 3;
        g.add(crown);
      }
      const skirt = createGrassTuftCluster3D(1.3, true);
      skirt.position.set(0, 0, 2.4);
      g.add(skirt);
      return finalizeOptimized(g, true);
    }

    if (propType === 'sailboat' || propType === 'vn_crop:fishing_boat') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 6.2), M.bridgeBlue);
      hull.position.y = 0.55;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.25, 6.25), M.vermilion);
      trim.position.y = 1.05;
      const wheelhouse = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.45, 2.0), M.marble);
      wheelhouse.position.set(0, 1.75, 0.6);
      const flag = createVietnamFlag3D(3.2, 1.2, 0.8);
      flag.position.set(0, 2.4, 0.6);
      g.add(hull, trim, wheelhouse, flag);
      return finalizeOptimized(g, false);
    }

    if (propType === 'pedestrian' || propType === 'street_vendor' || propType === 'cyclo') {
      const person = createVietnameseVillager3D(side > 0 ? 0x0ea5e9 : 0xeab308, true);
      g.add(person);
      if (propType === 'street_vendor') {
        const basketL = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.28, 8), M.nonLa);
        basketL.position.set(-0.65, 0.35, 0);
        const basketR = basketL.clone();
        basketR.position.x = 0.65;
        g.add(basketL, basketR);
      }
      return finalizeOptimized(g, false);
    }

    g.add(createGrassTuftCluster3D(1.15, true));
    const lowCrown = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.35), M.leafClusterAlpha);
    lowCrown.position.set(0, 0.72, 0);
    const lowCrown2 = lowCrown.clone();
    lowCrown2.rotation.y = Math.PI * 0.5;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), M.starGold);
    bloom.position.set(0.15, 0.92, 0.12);
    g.add(lowCrown, lowCrown2, bloom);
    return finalizeOptimized(g, false);
  }

  // ============================================================================
  // 3. MONUMENTAL 3D PROVINCIAL WELCOME & FAREWELL HIGHWAY ARCHWAYS
  // ============================================================================
  const gateMeshCache = {};
  function buildProvinceGate3D(kind, provName) {
    const key = kind + '|' + (provName || '');
    if (gateMeshCache[key]) return gateMeshCache[key].clone();

    const M = getMats();
    const PBR = window.GamePBR;
    const g = new THREE.Group();
    const isWelcome = kind !== 'farewell';
    const pillarColMat = isWelcome ? M.vermilion : M.bridgeBlue;

    // Left & Right Grand Traditional Gate Pillars (Stepped & beveled stone pedestals + grass/rock soil blend!)
    [-10.3, 10.3].forEach((px, idx) => {
      const dir = idx === 0 ? -1 : 1;
      const plinthFoot = createBeveledPlinthMesh(3.45, 0.44, 3.65, 0.09, M.citadelStone);
      plinthFoot.position.set(px, 0, 0);
      const plinthMid = createBeveledPlinthMesh(2.85, 0.58, 3.05, 0.08, M.granite);
      plinthMid.position.set(px, 0.40, 0);
      const plinthCap = createBeveledPlinthMesh(2.35, 0.36, 2.55, 0.07, M.marble);
      plinthCap.position.set(px, 0.94, 0);
      const colMain = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 8.8, 12), pillarColMat);
      colMain.position.set(px, 5.6, 0);
      const colOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 6.8, 10), M.goldMetal);
      colOuter.position.set(px + dir * 1.45, 4.4, 0);
      // Decorative side wing roof with straight aligned beams + hanging glowing lantern!
      const sideRoof = createTraditionalRoof3D(3.8, 2.8, 1.5, isWelcome ? M.roofTile : M.goldTile);
      sideRoof.position.set(px + dir * 0.72, 7.85, 0);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), isWelcome ? M.glowRed : M.glowWarm);
      lantern.position.set(px + dir * 1.85, 6.8, 0);

      // Organic grass tufts & mossy boulders around each pillar pedestal
      const gFront = createGrassTuftCluster3D(1.15, true);
      gFront.position.set(px + dir * 0.85, 0, 1.95);
      const gBack = createGrassTuftCluster3D(1.05, false);
      gBack.position.set(px + dir * 0.95, 0, -1.95);
      const gOut = createGrassTuftCluster3D(1.20, true);
      gOut.position.set(px + dir * 1.95, 0, 0);

      g.add(plinthFoot, plinthMid, plinthCap, colMain, colOuter, sideRoof, lantern, gFront, gBack, gOut);
    });

    // Overhead Structural Arch Beam (chamfered gold moldings + curved traditional crest)
    const beamBacking = new THREE.Mesh(new THREE.BoxGeometry(22.4, 2.75, 0.95), pillarColMat);
    beamBacking.position.set(0, 8.85, 0);
    const goldTrimTop = createBeveledPlinthMesh(23.1, 0.30, 1.22, 0.06, M.goldMetal);
    goldTrimTop.position.set(0, 10.18, 0);
    const goldTrimBot = createBeveledPlinthMesh(22.7, 0.26, 1.16, 0.05, M.goldMetal);
    goldTrimBot.position.set(0, 7.30, 0);
    const centerCrestRoof = createTraditionalRoof3D(10.0, 2.6, 1.65, M.goldTile);
    centerCrestRoof.position.set(0, 10.42, 0);
    g.add(beamBacking, goldTrimTop, goldTrimBot, centerCrestRoof);

    // High-Resolution Illuminated Gate Banner (Front & Back)
    const bannerTex = PBR && PBR.getProvinceGateTexture ? PBR.getProvinceGateTexture(kind, provName) : null;
    const bannerMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: bannerTex,
      emissive: 0xffffff,
      emissiveMap: bannerTex,
      emissiveIntensity: 0.28,
      roughness: 0.45,
      envMapIntensity: 0.15,
    });
    const bannerFront = new THREE.Mesh(new THREE.PlaneGeometry(19.6, 2.38), bannerMat);
    bannerFront.position.set(0, 8.85, 0.52);
    const bannerBack = bannerFront.clone();
    bannerBack.position.z = -0.52;
    bannerBack.rotation.y = Math.PI;
    g.add(bannerFront, bannerBack);

    // 3 Proud Waving 3D Vietnam National Flags (with crisp 5-pointed Golden Stars!) crowning the Archway!
    [-7.2, 0, 7.2].forEach((fx, i) => {
      const f = createVietnamFlag3D(i === 1 ? 4.4 : 3.6, i === 1 ? 2.7 : 2.2, i === 1 ? 1.8 : 1.48);
      f.position.set(fx, i === 1 ? 11.6 : 10.35, 0);
      g.add(f);
    });

    finalizeOptimized(g, true);
    gateMeshCache[key] = g;
    return g.clone();
  }

  window.GameLandmarks3D = {
    buildProp3D,
    buildVietnamLandmark3D,
    buildProvinceGate3D,
  };
})();
