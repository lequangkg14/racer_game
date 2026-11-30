(function () {
  const THREE = window.THREE;

  const VEHICLES = {
    sport: {
      id: 'sport',
      name: 'Xe Thể Thao',
      width: 0.24,
      handling: 1.25,
      topSpeedMult: 1.12,
      startLives: 3,
      color: '#ef4444',
      accent: '#f8fafc',
      plate: '51K-888.88',
    },
    classic: {
      id: 'classic',
      name: 'Xe Cổ',
      width: 0.25,
      handling: 1.0,
      topSpeedMult: 1.0,
      startLives: 3,
      color: '#d97706',
      accent: '#fef3c7',
      plate: '30A-686.86',
    },
    moto: {
      id: 'moto',
      name: 'Mô Tô',
      width: 0.16,
      handling: 1.35,
      topSpeedMult: 1.08,
      startLives: 3,
      color: '#0ea5e9',
      accent: '#0f172a',
      plate: '59A3-999.99',
    },
    suv: {
      id: 'suv',
      name: 'SUV / Bán Tải',
      width: 0.29,
      handling: 0.9,
      topSpeedMult: 0.96,
      startLives: 4,
      color: '#16a34a',
      accent: '#14532d',
      plate: '29A-797.97',
    },
    hypercar: {
      id: 'hypercar',
      name: 'Siêu xe F1',
      width: 0.25,
      handling: 1.38,
      topSpeedMult: 1.24,
      startLives: 3,
      color: '#06b6d4',
      accent: '#facc15',
      plate: '43A-999.99',
    },
  };

  // Shared PBR sub-materials
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.86, metalness: 0.08 });
  const alloyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.88, envMapIntensity: 0.55 });
  const discMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.78 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.45 });
  const goldForkMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.25, metalness: 0.85 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x131720, roughness: 0.42, metalness: 0.38 });
  const grilleMat = new THREE.MeshStandardMaterial({ color: 0x090d14, roughness: 0.75, metalness: 0.2 });
  const interiorMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.8 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.12, metalness: 0.94, envMapIntensity: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a1322,
    roughness: 0.08,
    metalness: 0.2,
    clearcoat: 0.95,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.82,
    envMapIntensity: 0.6,
  });

  // High-detail Wheel Geometries (Shared across all vehicles for zero memory overhead!)
  const wheelGeoTire = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 24);
  wheelGeoTire.rotateZ(Math.PI * 0.5);
  const wheelGeoRimOuter = new THREE.CylinderGeometry(0.25, 0.25, 0.286, 20);
  wheelGeoRimOuter.rotateZ(Math.PI * 0.5);
  const wheelGeoDisc = new THREE.CylinderGeometry(0.21, 0.21, 0.06, 18);
  wheelGeoDisc.rotateZ(Math.PI * 0.5);
  const wheelGeoHub = new THREE.CylinderGeometry(0.08, 0.08, 0.30, 12);
  wheelGeoHub.rotateZ(Math.PI * 0.5);
  const twinSpokeGeo = new THREE.BoxGeometry(0.302, 0.028, 0.23);

  function createWheel3D(radiusScale = 1, widthScale = 1, detailed = true) {
    const pivot = new THREE.Group();
    pivot.userData.keepDynamic = true;
    const spin = new THREE.Group();

    const tire = new THREE.Mesh(wheelGeoTire, tireMat);
    tire.castShadow = detailed;
    spin.add(tire);

    const rim = new THREE.Mesh(wheelGeoRimOuter, carbonMat);
    const hub = new THREE.Mesh(wheelGeoHub, chromeMat);
    spin.add(rim, hub);

    // 5-Twin-Spoke Alloy Rim Pattern
    const spokeCount = detailed ? 5 : 3;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i * Math.PI * 2) / spokeCount;
      const sp1 = new THREE.Mesh(twinSpokeGeo, alloyMat);
      sp1.rotation.x = ang + 0.08;
      spin.add(sp1);
      if (detailed) {
        const sp2 = new THREE.Mesh(twinSpokeGeo, alloyMat);
        sp2.rotation.x = ang - 0.08;
        spin.add(sp2);
      }
    }

    if (detailed) {
      const disc = new THREE.Mesh(wheelGeoDisc, discMat);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.15, 0.11), caliperMat);
      cal.position.set(0, 0.13, 0.11);
      pivot.add(disc, cal);
      pivot.userData.discMesh = disc;
    }

    pivot.add(spin);
    pivot.scale.set(widthScale, radiusScale, radiusScale);
    pivot.userData.spinGroup = spin;
    return pivot;
  }

  // Smooth Bezier/Quadratic Curved Automotive Side-Profile Extruder (Silky modern car curves!)
  function createSmoothExtrudedBody(segments, width, bevel = 0.09, mat) {
    const shape = new THREE.Shape();
    shape.moveTo(segments[0][0], segments[0][1]);
    for (let i = 1; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.length === 4) {
        shape.quadraticCurveTo(seg[0], seg[1], seg[2], seg[3]);
      } else {
        shape.lineTo(seg[0], seg[1]);
      }
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.1, width - bevel * 2),
      bevelEnabled: true,
      bevelSegments: 5,
      curveSegments: 16,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    });
    geo.translate(0, 0, -(width - bevel * 2) * 0.5);
    geo.rotateY(-Math.PI * 0.5);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function applyPaintStyle(mat, accentMat, paintVal, defaultHex, timeSec) {
    if (paintVal === 'chrome') {
      mat.color.setHex(0xdbe4ee);
      mat.metalness = 0.96;
      mat.roughness = 0.07;
      mat.clearcoat = 1.0;
      if (accentMat) accentMat.emissive.setHex(0x000000);
    } else if (paintVal === 'matte_neon') {
      mat.color.setHex(0x0f172a);
      mat.metalness = 0.25;
      mat.roughness = 0.62;
      mat.clearcoat = 0.15;
      if (accentMat) {
        accentMat.color.setHex(0x22d3ee);
        accentMat.emissive.setHex(0x06b6d4);
        accentMat.emissiveIntensity = 1.2;
      }
    } else if (paintVal === 'rainbow') {
      const hue = ((timeSec || 0) * 0.18) % 1;
      mat.color.setHSL(hue, 0.86, 0.48);
      mat.metalness = 0.72;
      mat.roughness = 0.16;
      mat.clearcoat = 0.95;
      if (accentMat) {
        accentMat.color.setHSL((hue + 0.35) % 1, 0.95, 0.55);
        accentMat.emissive.setHSL((hue + 0.35) % 1, 0.95, 0.28);
        accentMat.emissiveIntensity = 0.9;
      }
    } else {
      const hex = (!paintVal || paintVal === 'default') ? defaultHex : paintVal;
      mat.color.set(hex);
      mat.metalness = 0.58;
      mat.roughness = 0.18;
      mat.clearcoat = 0.92;
      if (accentMat) {
        accentMat.emissive.setHex(0x000000);
        accentMat.emissiveIntensity = 0;
      }
    }
  }

  function addWheelArchFlares(root, halfW, wbF, wbR, rScale, mat) {
    const flareGeo = new THREE.TorusGeometry(0.39 * rScale, 0.065, 8, 16, Math.PI);
    [
      [-halfW + 0.02, wbF, -Math.PI * 0.5],
      [halfW - 0.02, wbF, Math.PI * 0.5],
      [-halfW + 0.02, wbR, -Math.PI * 0.5],
      [halfW - 0.02, wbR, Math.PI * 0.5],
    ].forEach(([fx, fz, ry]) => {
      const flare = new THREE.Mesh(flareGeo, mat);
      flare.position.set(fx, 0.36 * rScale, fz);
      flare.rotation.y = ry;
      root.add(flare);
    });
  }

  function addInteriorSeats(root, yBase = 0.58) {
    [-0.42, 0.42].forEach((sx) => {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.58, 0.14), interiorMat);
      back.position.set(sx, yBase + 0.26, 0.32);
      back.rotation.x = 0.22;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.12), caliperMat);
      head.position.set(sx, yBase + 0.62, 0.38);
      root.add(back, head);
    });
  }

  // ============================================================================
  // 1. HIGH-DETAIL SMOOTH-CURVED 3D PLAYER VEHICLES (5 Distinct Classes)
  // ============================================================================
  function buildVehicleBody(type, bodyMat, accentMat, detailed = true) {
    const root = new THREE.Group();
    const wheels = [];

    if (type === 'moto') {
      // High-detail Supersport 3D Motorcycle + Articulated Racing Rider
      const wFront = createWheel3D(0.92, 0.56, detailed);
      wFront.position.set(0, 0.34, -1.08);
      const wRear = createWheel3D(0.96, 0.74, detailed);
      wRear.position.set(0, 0.35, 1.02);
      root.add(wFront, wRear);
      wheels.push({ pivot: wFront, front: true }, { pivot: wRear, front: false });

      // Smooth curved aerodynamic fairing + sculpted fuel tank + sharp tail cowl
      const fairing = createSmoothExtrudedBody([
        [-1.22, 0.52],
        [-1.12, 0.88, -0.82, 0.98],
        [-0.45, 1.06, -0.15, 1.02],
        [0.25, 0.76],
        [0.85, 0.98, 1.24, 0.96],
        [1.20, 0.76],
        [0.42, 0.44],
        [-0.75, 0.34],
      ], 0.54, 0.06, bodyMat);
      root.add(fairing);

      // Front mudguard + rear swingarm + underbelly carbon pan + aero MotoGP winglets
      const fenderF = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 14, Math.PI * 0.7), bodyMat);
      fenderF.rotation.y = Math.PI * 0.5;
      fenderF.rotation.z = 0.4;
      fenderF.position.set(0, 0.34, -1.08);
      const swingarm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.85), alloyMat);
      swingarm.position.set(0, 0.38, 0.62);
      const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.65, 12), chromeMat);
      exhaust.position.set(0.24, 0.54, 0.82);
      exhaust.rotation.x = 0.32;
      [-0.32, 0.32].forEach((wx) => {
        const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.22), carbonMat);
        winglet.position.set(wx, 0.76, -0.96);
        winglet.rotation.z = wx > 0 ? -0.25 : 0.25;
        root.add(winglet);
      });
      root.add(fenderF, swingarm, exhaust);

      // Golden Ohlins inverted front forks + handlebars + grips + sleek rearview mirrors
      [-0.15, 0.15].forEach((ox) => {
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.82, 10), goldForkMat);
        fork.position.set(ox, 0.62, -0.92);
        fork.rotation.x = 0.36;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.30, 8), carbonMat);
        bar.rotation.z = Math.PI * 0.5;
        bar.position.set(ox * 1.65, 0.94, -0.68);
        const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.12, 8), caliperMat);
        grip.rotation.z = Math.PI * 0.5;
        grip.position.set(ox * 2.15, 0.94, -0.68);
        const mStalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 6), carbonMat);
        mStalk.position.set(ox * 1.8, 1.03, -0.78);
        mStalk.rotation.z = ox > 0 ? -0.35 : 0.35;
        const mHead = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.04), bodyMat);
        mHead.position.set(ox * 2.1, 1.10, -0.82);
        root.add(fork, bar, grip, mStalk, mHead);
      });

      const chainGuard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.72), carbonMat);
      chainGuard.position.set(-0.22, 0.38, 0.62);
      const tailFender = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.36), carbonMat);
      tailFender.position.set(0, 0.72, 1.32);
      tailFender.rotation.x = -0.58;
      root.add(chainGuard, tailFender);

      const screen = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10, 0, Math.PI, 0, Math.PI * 0.55), glassMat);
      screen.position.set(0, 0.94, -0.72);
      screen.rotation.x = -0.55;
      root.add(screen);

      // Articulated 3D Racing Rider (Jacket, Arms, Thighs/Knee-Sliders, Boots, Aero Helmet + Visor)
      const suitMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5, metalness: 0.2 });
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.17, 0.72, 12), suitMat);
      torso.position.set(0, 1.12, 0.06);
      torso.rotation.x = 0.88;
      torso.castShadow = detailed;
      const hump = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 8), bodyMat);
      hump.position.set(0, 1.24, 0.22);
      hump.rotation.x = -0.7;
      [-0.22, 0.22].forEach((lx) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.56, 8), suitMat);
        arm.position.set(lx, 1.04, -0.38);
        arm.rotation.x = 1.05;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.58, 8), suitMat);
        leg.position.set(lx, 0.68, 0.25);
        leg.rotation.x = -0.65;
        root.add(arm, leg);
      });
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), bodyMat);
      helmet.position.set(0, 1.34, -0.36);
      helmet.scale.set(0.92, 0.96, 1.18);
      const visor = new THREE.Mesh(new THREE.SphereGeometry(0.226, 14, 10, 0, Math.PI, 0.25, 0.88), glassMat);
      visor.position.copy(helmet.position);
      visor.rotation.y = -Math.PI * 0.5;
      root.add(torso, hump, helmet, visor);

      return { root, wheels, halfW: 0.34, rearZ: 1.24, frontZ: -1.24, tailY: 0.88, headY: 0.74 };
    }

    // 4-Wheeled Smooth Aerodynamic Vehicles
    const dims = {
      sport: { w: 2.06, wbF: -1.46, wbR: 1.42, frontZ: -2.38, rearZ: 2.30, tailY: 0.76, headY: 0.60 },
      hypercar: { w: 2.16, wbF: -1.54, wbR: 1.48, frontZ: -2.50, rearZ: 2.40, tailY: 0.70, headY: 0.52 },
      classic: { w: 2.00, wbF: -1.44, wbR: 1.40, frontZ: -2.34, rearZ: 2.28, tailY: 0.78, headY: 0.68 },
      suv: { w: 2.20, wbF: -1.52, wbR: 1.48, frontZ: -2.40, rearZ: 2.36, tailY: 0.98, headY: 0.88 },
    }[type] || { w: 2.06, wbF: -1.46, wbR: 1.42, frontZ: -2.38, rearZ: 2.30, tailY: 0.76, headY: 0.60 };

    const halfW = dims.w * 0.5;
    const wScale = type === 'suv' ? 1.18 : (type === 'hypercar' ? 1.03 : 0.98);
    [
      [-halfW + 0.08, dims.wbF, true],
      [halfW - 0.08, dims.wbF, true],
      [-halfW + 0.08, dims.wbR, false],
      [halfW - 0.08, dims.wbR, false],
    ].forEach(([wx, wz, isFront]) => {
      const w = createWheel3D(wScale, 1.0, detailed);
      w.position.set(wx, 0.36 * wScale, wz);
      root.add(w);
      wheels.push({ pivot: w, front: isFront });
    });

    addWheelArchFlares(root, halfW, dims.wbF, dims.wbR, wScale, type === 'suv' ? carbonMat : bodyMat);
    if (detailed) addInteriorSeats(root, type === 'suv' ? 0.78 : 0.54);

    if (type === 'suv') {
      const lower = createSmoothExtrudedBody([
        [-2.40, 0.36],
        [-2.38, 0.96, -2.18, 1.04],
        [-1.18, 1.08],
        [-0.82, 1.66, -0.52, 1.70],
        [1.72, 1.68, 1.96, 1.60],
        [2.32, 1.08],
        [2.36, 0.40],
      ], dims.w, 0.10, bodyMat);
      const cabinGlass = createSmoothExtrudedBody([
        [-1.12, 1.10],
        [-0.78, 1.62, -0.50, 1.65],
        [1.68, 1.63, 1.88, 1.56],
        [2.18, 1.10],
      ], dims.w - 0.16, 0.05, glassMat);
      // Slatted front SUV grille + skid plate + roof rails + LED offroad bar + rear spare wheel
      const grille = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.68, 0.42, 0.08), grilleMat);
      grille.position.set(0, 0.76, -2.41);
      const skid = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.62, 0.18, 0.25), alloyMat);
      skid.position.set(0, 0.34, -2.35);
      [-0.72, 0.72].forEach((rx) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.1), carbonMat);
        rail.position.set(rx, 1.75, 0.52);
        const step = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 1.95), carbonMat);
        step.position.set(rx > 0 ? halfW + 0.02 : -halfW - 0.02, 0.34, 0);
        root.add(rail, step);
      });
      const spare = createWheel3D(0.90, 0.82, false);
      spare.rotation.y = Math.PI * 0.5;
      spare.position.set(0, 1.08, 2.42);
      root.add(lower, cabinGlass, grille, skid, spare);
    } else if (type === 'classic') {
      // Sculpted 1969 Fastback GT Muscle Coupe
      const lower = createSmoothExtrudedBody([
        [-2.34, 0.32],
        [-2.32, 0.80, -2.05, 0.86],
        [-0.95, 0.90],
        [-0.55, 1.35, -0.25, 1.38],
        [0.65, 1.36, 1.82, 0.94],
        [2.28, 0.88],
        [2.30, 0.34],
      ], dims.w, 0.09, bodyMat);
      const cabinGlass = createSmoothExtrudedBody([
        [-0.88, 0.92],
        [-0.50, 1.31, -0.22, 1.34],
        [0.60, 1.32, 1.68, 0.95],
      ], dims.w - 0.22, 0.04, glassMat);
      const hoodScoop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.95), carbonMat);
      hoodScoop.position.set(0, 0.92, -1.52);
      const fGrille = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.72, 0.28, 0.1), grilleMat);
      fGrille.position.set(0, 0.64, -2.35);
      const fBump = new THREE.Mesh(new THREE.BoxGeometry(dims.w + 0.06, 0.14, 0.16), chromeMat);
      fBump.position.set(0, 0.40, -2.36);
      const rBump = fBump.clone();
      rBump.position.set(0, 0.42, 2.32);
      [-0.22, 0.22].forEach((sx) => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 1.30), accentMat);
        st.position.set(sx, 0.89, -1.58);
        st.rotation.x = 0.04;
        root.add(st);
      });
      root.add(lower, cabinGlass, hoodScoop, fGrille, fBump, rBump);
    } else if (type === 'hypercar') {
      // Sculpted Le Mans Prototype / McLaren-Koenigsegg Teardrop Hypercar
      const lower = createSmoothExtrudedBody([
        [-2.50, 0.18],
        [-2.42, 0.52, -1.95, 0.68],
        [-1.22, 0.74],
        [-0.68, 1.12, -0.15, 1.16],
        [0.62, 1.14, 1.65, 0.80],
        [2.38, 0.78],
        [2.42, 0.24],
      ], dims.w, 0.09, bodyMat);
      const canopy = createSmoothExtrudedBody([
        [-1.14, 0.76],
        [-0.62, 1.09, -0.12, 1.13],
        [0.55, 1.11, 1.45, 0.82],
      ], dims.w * 0.68, 0.06, glassMat);
      // Side carbon air-intake blades + dorsal fin + swan-neck GT wing + front splitter
      [-halfW + 0.02, halfW - 0.02].forEach((sx) => {
        const intake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.95), carbonMat);
        intake.position.set(sx, 0.56, 0.35);
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 2.2), carbonMat);
        skirt.position.set(sx, 0.20, 0);
        root.add(intake, skirt);
      });
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 1.25), carbonMat);
      fin.position.set(0, 1.04, 1.32);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 1.04, 0.05, 0.36), carbonMat);
      wing.position.set(0, 1.14, 2.24);
      wing.rotation.x = 0.12;
      [-0.62, 0.62].forEach((wx) => {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.18), carbonMat);
        strut.position.set(wx, 0.93, 2.20);
        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.42), accentMat);
        endplate.position.set(wx > 0 ? dims.w * 0.52 : -dims.w * 0.52, 1.14, 2.24);
        root.add(strut, endplate);
      });
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 1.02, 0.05, 0.46), carbonMat);
      splitter.position.set(0, 0.19, -2.34);
      root.add(lower, canopy, fin, wing, splitter);
    } else {
      // Sculpted Modern GT Supercar Coupe (Porsche 911 GT3 / Ferrari Roma inspired curves!)
      const lower = createSmoothExtrudedBody([
        [-2.38, 0.22],
        [-2.32, 0.62, -1.92, 0.74],
        [-1.12, 0.82],
        [-0.58, 1.25, -0.10, 1.28],
        [0.68, 1.26, 1.72, 0.88],
        [2.28, 0.84],
        [2.32, 0.26],
      ], dims.w, 0.09, bodyMat);
      const cabinGlass = createSmoothExtrudedBody([
        [-1.04, 0.84],
        [-0.52, 1.22, -0.08, 1.25],
        [0.64, 1.23, 1.58, 0.90],
      ], dims.w - 0.24, 0.05, glassMat);
      const frontIntake = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.76, 0.24, 0.1), grilleMat);
      frontIntake.position.set(0, 0.40, -2.38);
      const frontLip = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.98, 0.05, 0.28), carbonMat);
      frontLip.position.set(0, 0.22, -2.32);
      [-halfW + 0.02, halfW - 0.02].forEach((sx) => {
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 2.05), carbonMat);
        skirt.position.set(sx, 0.23, 0);
        root.add(skirt);
      });
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.94, 0.05, 0.30), carbonMat);
      spoiler.position.set(0, 1.06, 2.16);
      spoiler.rotation.x = 0.1;
      [-0.65, 0.65].forEach((sx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.15), carbonMat);
        leg.position.set(sx, 0.93, 2.14);
        root.add(leg);
      });
      root.add(lower, cabinGlass, frontIntake, frontLip, spoiler);
    }

    // Smoked rear window + dark carbon rear fascia panel + Aero Diffuser + Vietnamese License Plate + Chrome Exhausts
    const rearWin = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.76, 0.34, 0.72), glassMat);
    rearWin.position.set(0, dims.tailY + 0.32, dims.rearZ - 0.88);
    rearWin.rotation.x = type === 'suv' ? 0.95 : 0.42;
    const rearPanel = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.88, 0.24, 0.06), carbonMat);
    rearPanel.position.set(0, dims.tailY - 0.02, dims.rearZ + 0.035);
    root.add(rearWin, rearPanel);

    const diff = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.80, 0.18, 0.14), carbonMat);
    diff.position.set(0, 0.28, dims.rearZ + 0.02);
    root.add(diff);
    for (let s = -2; s <= 2; s++) {
      const strake = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.18), carbonMat);
      strake.position.set(s * 0.24, 0.26, dims.rearZ + 0.05);
      root.add(strake);
    }

    const vSpec = VEHICLES[type] || VEHICLES.sport;
    const plateTex = window.GamePBR && window.GamePBR.getLicensePlateTexture
      ? window.GamePBR.getLicensePlateTexture(vSpec.plate)
      : null;
    const plateMat = plateTex
      ? new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.4, metalness: 0.1 })
      : chromeMat;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.03), plateMat);
    plate.position.set(0, dims.tailY - 0.22, dims.rearZ + 0.06);
    root.add(plate);

    // Exhaust surrounds + Quad/Dual Chrome Muffler Tips
    const exhHousing = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.16, 0.14), grilleMat);
    exhHousing.position.set(0, 0.28, dims.rearZ + 0.01);
    root.add(exhHousing);

    [-0.64, -0.50, 0.50, 0.64].forEach((ex, i) => {
      if (type === 'classic' && (i === 1 || i === 2)) return;
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.24, 12), chromeMat);
      pipe.rotation.x = Math.PI * 0.5;
      pipe.position.set(ex, 0.28, dims.rearZ + 0.08);
      root.add(pipe);
    });

    // Sculpted Side Mirrors with Amber LED Signal Strips, Exterior Wipers, Roof Shark-Fin Antenna & Cabin Details
    const ledTurnMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    [-halfW - 0.05, halfW + 0.05].forEach((mx) => {
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.04, 0.06), carbonMat);
      stalk.position.set(mx * 0.95, dims.tailY + 0.14, -0.68);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.105, 0.15), bodyMat);
      mir.position.set(mx, dims.tailY + 0.18, -0.68);
      const mirLed = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), ledTurnMat);
      mirLed.position.set(mx, dims.tailY + 0.18, -0.76);
      root.add(stalk, mir, mirLed);
    });

    [-0.25, 0.22].forEach((wx) => {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.03), carbonMat);
      wiper.position.set(wx, dims.tailY + 0.14, -1.04);
      wiper.rotation.y = 0.15;
      root.add(wiper);
    });

    if (type !== 'hypercar') {
      const sharkFin = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 4), carbonMat);
      sharkFin.scale.set(0.45, 1.0, 1.65);
      sharkFin.position.set(0, type === 'suv' ? 1.72 : 1.34, 0.68);
      sharkFin.rotation.x = -0.35;
      root.add(sharkFin);
    }

    if (detailed) {
      const dashConsole = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.72, 0.22, 0.36), interiorMat);
      dashConsole.position.set(0, dims.tailY + 0.02, -0.52);
      const steerRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 8, 16), carbonMat);
      steerRim.position.set(-0.40, dims.tailY + 0.12, -0.34);
      steerRim.rotation.x = -0.35;
      const frontBumperBeam = new THREE.Mesh(new THREE.BoxGeometry(dims.w * 0.84, 0.055, 0.12), chromeMat);
      frontBumperBeam.position.set(0, 0.42, dims.frontZ - 0.04);
      root.add(dashConsole, steerRim, frontBumperBeam);
    }

    return { root, wheels, halfW, rearZ: dims.rearZ, frontZ: dims.frontZ, tailY: dims.tailY, headY: dims.headY };
  }

  // ============================================================================
  // PLAYER RIG WITH FIXED CONSTANT LIGHT COUNT (ZERO SHADER RECOMPILES!)
  // ============================================================================
  function createPlayerRig(scene) {
    const group = new THREE.Group();
    scene.add(group);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      metalness: 0.58,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.35,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.5,
      roughness: 0.25,
    });
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xff1e42,
      emissive: 0xff1133,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const headEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe0f2fe,
      emissiveIntensity: 1.4,
      roughness: 0.1,
    });

    // FIXED 1 SpotLight (wide twin-beam illumination) + 1 Rear/Accent PointLight — ALWAYS kept in scene so shaders compile ONCE!
    const headSpot = new THREE.SpotLight(0xe0f2fe, 0, 92, Math.PI * 0.26, 0.52, 1.2);
    const headTarget = new THREE.Object3D();
    headTarget.position.set(0, 0.1, -44);
    group.add(headSpot, headTarget);
    headSpot.target = headTarget;

    const rearPoint = new THREE.PointLight(0xff1e42, 0.35, 10, 1.7);
    group.add(rearPoint);

    // Grounded Dark Ambient-Occlusion Contact Shadow right beneath tires & chassis!
    const shadowTex = window.GamePBR && window.GamePBR.getContactShadowTexture ? window.GamePBR.getContactShadowTexture() : null;
    if (shadowTex) {
      const contactShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.65, 5.4),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.82, depthWrite: false })
      );
      contactShadow.rotation.x = -Math.PI * 0.5;
      contactShadow.position.set(0, 0.02, 0);
      group.add(contactShadow);
    }

    // Emissive ground reflection pool for Underglow / Brake / Nitro (Zero extra dynamic PointLights!)
    const haloTex = window.GamePBR && window.GamePBR.getGlowHaloTexture ? window.GamePBR.getGlowHaloTexture() : null;
    const underStripMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      map: haloTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const underStrip = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.2), underStripMat);
    underStrip.rotation.x = -Math.PI * 0.5;
    underStrip.position.set(0, 0.03, 0);
    group.add(underStrip);

    // 3D Nitro Plasma Cones
    const nitroGroup = new THREE.Group();
    const nitroMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 });
    const nitroCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    [-0.56, 0.56].forEach((nx) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 1.45, 12), nitroMat);
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(nx, 0.28, 3.0);
      const core = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.80, 10), nitroCoreMat);
      core.rotation.x = Math.PI * 0.5;
      core.position.set(nx, 0.28, 2.7);
      nitroGroup.add(cone, core);
    });
    nitroGroup.visible = false;
    group.add(nitroGroup);

    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      wireframe: true,
      transparent: true,
      opacity: 0.40,
    });
    const shieldMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(2.65, 2), shieldMat);
    shieldMesh.position.set(0, 0.85, 0);
    shieldMesh.visible = false;
    group.add(shieldMesh);

    const PBR = window.GamePBR || {};
    const brakeDiscMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.35,
      metalness: 0.78,
      emissive: 0xff4500,
      emissiveIntensity: 0,
    });

    // Twin Volumetric Headlight Cones (Zero extra lights, Additive Blending!)
    const sunbeamTex = PBR.getSunbeamTexture ? PBR.getSunbeamTexture() : null;
    const headConeMat = new THREE.MeshBasicMaterial({
      color: 0xfef3c7,
      map: sunbeamTex,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const headConeGroup = new THREE.Group();
    const headConeGeo = new THREE.ConeGeometry(1.55, 13.5, 16, 1, true);
    [-0.65, 0.65].forEach((cx) => {
      const cone = new THREE.Mesh(headConeGeo, headConeMat);
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(cx, 0.55, -8.7);
      headConeGroup.add(cone);
    });
    headConeGroup.visible = false;
    group.add(headConeGroup);

    // Exhaust Backfire Flare Cones (Decel / Nitro Shift Pop)
    const backfireGroup = new THREE.Group();
    const backfireMat = new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const backfireCoreMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    [-0.56, 0.56].forEach((bx) => {
      const bfOuter = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.72, 10), backfireMat);
      bfOuter.rotation.x = Math.PI * 0.5;
      bfOuter.position.set(bx, 0.28, 2.55);
      const bfCore = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.42, 8), backfireCoreMat);
      bfCore.rotation.x = Math.PI * 0.5;
      bfCore.position.set(bx, 0.28, 2.42);
      backfireGroup.add(bfOuter, bfCore);
    });
    backfireGroup.visible = false;
    group.add(backfireGroup);

    // 12-Puff Pooled 3D Tire Spray / Drift Smoke (Zero GC allocations in loop!)
    const smokeTex = PBR.getSmokePuffTexture ? PBR.getSmokePuffTexture() : null;
    const smokeGeo = new THREE.PlaneGeometry(0.85, 0.85);
    const smokePool = [];
    for (let i = 0; i < 12; i++) {
      const smMat = new THREE.MeshBasicMaterial({
        color: 0xe2e8f0,
        map: smokeTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const smMesh = new THREE.Mesh(smokeGeo, smMat);
      smMesh.visible = false;
      group.add(smMesh);
      smokePool.push({ mesh: smMesh, mat: smMat, life: 0, maxLife: 0.45, vx: 0, vy: 0, vz: 0 });
    }

    const rig = {
      group,
      currentType: '',
      modelRoot: null,
      wheels: [],
      bodyMat,
      accentMat,
      tailMat,
      headEmissiveMat,
      brakeDiscMat,
      brakeHeat: 0,
      headSpot,
      rearPoint,
      headConeGroup,
      headConeMat,
      backfireGroup,
      backfireTimer: 0,
      prevSpeed: 0,
      prevNitro: false,
      smokePool,
      smokeCursor: 0,
      smokeAccum: 0,
      rearZ: 2.1,
      halfW: 0.95,
      underStrip,
      underStripMat,
      nitroGroup,
      shieldMesh,
      wheelSpin: 0,
    };

    rebuildPlayerModel(rig, 'sport');
    return rig;
  }

  function alignRigAttachments(rig, built, type) {
    rig.rearZ = built.rearZ;
    rig.halfW = built.halfW;
    rig.headSpot.position.set(0, built.headY + 0.1, built.frontZ - 0.1);
    rig.rearPoint.position.set(0, built.tailY, built.rearZ + 0.5);
    if (rig.headConeGroup && rig.headConeGroup.children.length === 2) {
      const cxOff = type === 'moto' ? 0 : built.halfW * 0.68;
      rig.headConeGroup.children[0].position.set(-cxOff, built.headY - 0.12, built.frontZ - 6.75);
      rig.headConeGroup.children[1].position.set(cxOff, built.headY - 0.12, built.frontZ - 6.75);
      rig.headConeGroup.children[1].visible = type !== 'moto';
    }
    if (rig.backfireGroup && rig.backfireGroup.children.length >= 4) {
      const bxOff = type === 'moto' ? 0 : built.halfW * 0.52;
      rig.backfireGroup.children[0].position.set(-bxOff, 0.28, built.rearZ + 0.48);
      rig.backfireGroup.children[1].position.set(-bxOff, 0.28, built.rearZ + 0.34);
      rig.backfireGroup.children[2].position.set(bxOff, 0.28, built.rearZ + 0.48);
      rig.backfireGroup.children[3].position.set(bxOff, 0.28, built.rearZ + 0.34);
      rig.backfireGroup.children[2].visible = type !== 'moto';
      rig.backfireGroup.children[3].visible = type !== 'moto';
    }
  }

  function rebuildPlayerModel(rig, type) {
    if (rig.currentType === type && rig.modelRoot) return;
    if (rig.modelRoot) rig.group.remove(rig.modelRoot);
    rig.currentType = type;
    const built = buildVehicleBody(type, rig.bodyMat, rig.accentMat, true);
    rig.modelRoot = built.root;
    rig.wheels = built.wheels;
    if (rig.brakeDiscMat) {
      for (const w of built.wheels) {
        if (w.pivot && w.pivot.userData && w.pivot.userData.discMesh) {
          w.pivot.userData.discMesh.material = rig.brakeDiscMat;
        }
      }
    }
    rig.group.add(built.root);

    // Sculpted 3D Taillight Clusters + Full-Width Lightbar + CHMSL
    const tailW = type === 'moto' ? 0.34 : built.halfW * 1.76;
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(tailW, 0.085, 0.08), rig.tailMat);
    tailBar.position.set(0, built.tailY, built.rearZ + 0.05);
    built.root.add(tailBar);

    if (type !== 'moto') {
      [-built.halfW * 0.72, built.halfW * 0.72].forEach((tx) => {
        const cluster = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 0.09), rig.tailMat);
        cluster.position.set(tx, built.tailY - 0.02, built.rearZ + 0.05);
        built.root.add(cluster);
      });
      const chmsl = new THREE.Mesh(new THREE.BoxGeometry(tailW * 0.46, 0.04, 0.06), rig.tailMat);
      chmsl.position.set(0, built.tailY + 0.36, built.rearZ - 0.42);
      built.root.add(chmsl);
    }

    // Recessed Projector Headlights + DRL Eyebrows
    const headOff = type === 'moto' ? [0] : [-built.halfW * 0.72, built.halfW * 0.72];
    headOff.forEach((hx) => {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(type === 'moto' ? 0.32 : 0.42, 0.15, 0.10), carbonMat);
      housing.position.set(hx, built.headY, built.frontZ - 0.02);
      const lens = new THREE.Mesh(new THREE.BoxGeometry(type === 'moto' ? 0.28 : 0.36, 0.09, 0.08), rig.headEmissiveMat);
      lens.position.set(hx, built.headY, built.frontZ - 0.05);
      built.root.add(housing, lens);
    });

    alignRigAttachments(rig, built, type);

    // Asynchronously upgrade to Real High-Poly .glb Model (e.g., Ferrari 458) if configured in manifest!
    const Assets = window.GameAssets3D;
    if (Assets && Assets.loadVehicleGLB) {
      const reqType = type;
      Assets.loadVehicleGLB(
        reqType,
        {
          bodyMat: rig.bodyMat,
          tailMat: rig.tailMat,
          headEmissiveMat: rig.headEmissiveMat,
          brakeDiscMat: rig.brakeDiscMat,
        },
        (glbBuilt) => {
          if (!glbBuilt || rig.currentType !== reqType) return;
          if (rig.modelRoot) rig.group.remove(rig.modelRoot);
          rig.modelRoot = glbBuilt.root;
          rig.wheels = glbBuilt.wheels;
          rig.group.add(glbBuilt.root);
          alignRigAttachments(rig, glbBuilt, reqType);
        }
      );
    }
  }

  function updatePlayerRig(rig, state, dt) {
    rebuildPlayerModel(rig, state.vehicleType);
    const vSpec = VEHICLES[state.vehicleType] || VEHICLES.sport;
    applyPaintStyle(rig.bodyMat, rig.accentMat, state.paint, vSpec.color, state.timeSec);

    // Never hide group completely (keeps SpotLight/PointLight active in Cockpit & Invuln blink without shader recompile!)
    const hideBody = state.isCockpit || (state.invulnBlink && Math.floor(state.timeSec * 16) % 2 === 1);
    if (rig.modelRoot) rig.modelRoot.visible = !hideBody;
    rig.group.position.set(state.x3d, state.y3d, 0);

    const yaw = -state.tilt * 0.16;
    const roll = state.vehicleType === 'moto' ? -state.tilt * 0.46 : state.tilt * 0.055;
    const pitch = state.braking ? -0.028 : (state.nitroActive ? 0.024 : 0);
    rig.group.rotation.set(pitch, yaw, roll);

    rig.wheelSpin -= (state.speedMetersPerSec * dt) / 0.36;
    const steerAng = -state.tilt * 0.38;
    for (const w of rig.wheels) {
      if (w.front) w.pivot.rotation.y = steerAng;
      if (w.pivot.userData.spinGroup) {
        w.pivot.userData.spinGroup.rotation.x = rig.wheelSpin;
      }
    }

    const hlPower = state.headlightsOn ? (1.1 + state.headlightAlpha * 1.25) : 0;
    rig.headSpot.intensity = hlPower;
    rig.headEmissiveMat.emissiveIntensity = state.headlightsOn ? 1.5 : 0.45;
    if (rig.headConeGroup) {
      rig.headConeGroup.visible = !!state.headlightsOn && !hideBody && (state.headlightAlpha || 0) > 0.08;
      rig.headConeMat.opacity = Math.min(0.24, 0.06 + (state.headlightAlpha || 0) * 0.16);
    }

    const brakeGlow = state.braking ? 1.85 : 0.9;
    rig.tailMat.emissiveIntensity = brakeGlow;
    if (rig.brakeDiscMat) {
      const targetHeat = state.braking && state.speedMetersPerSec > 8 ? 1.0 : 0.0;
      rig.brakeHeat += (targetHeat - rig.brakeHeat) * Math.min(1, dt * (state.braking ? 7 : 3));
      rig.brakeDiscMat.emissiveIntensity = rig.brakeHeat * 1.45;
    }

    // Exhaust Backfire Pops on Nitro Shutoff or Hard Braking Downshift
    const decelDrop = (rig.prevSpeed || 0) - state.speedMetersPerSec;
    if ((rig.prevNitro && !state.nitroActive) || (state.braking && decelDrop > 14 * Math.max(0.008, dt) && state.speedMetersPerSec > 16)) {
      rig.backfireTimer = 0.16;
    }
    rig.prevSpeed = state.speedMetersPerSec;
    rig.prevNitro = !!state.nitroActive;
    if (rig.backfireGroup) {
      if (rig.backfireTimer > 0 && !hideBody && !state.nitroActive) {
        rig.backfireTimer = Math.max(0, rig.backfireTimer - dt);
        rig.backfireGroup.visible = true;
        const popScale = 0.7 + Math.abs(Math.sin(state.timeSec * 68)) * 0.65;
        rig.backfireGroup.scale.set(1, 1, popScale);
      } else {
        rig.backfireGroup.visible = false;
      }
    }

    // Pooled 3D Tire Spray & Drift Smoke
    if (rig.smokePool && rig.smokePool.length) {
      const drifting = Math.abs(state.tilt) > 0.42 && state.speedMetersPerSec > 20;
      const wetSpray = !!(state.isRain || state.isSnow) && state.speedMetersPerSec > 15;
      if ((drifting || wetSpray) && !hideBody) {
        rig.smokeAccum += dt;
        const interval = drifting ? 0.032 : 0.05;
        if (rig.smokeAccum >= interval) {
          rig.smokeAccum = 0;
          const puff = rig.smokePool[rig.smokeCursor % rig.smokePool.length];
          rig.smokeCursor++;
          const sideSign = rig.smokeCursor % 2 === 0 ? -1 : 1;
          const xOff = rig.currentType === 'moto' ? 0 : sideSign * (rig.halfW * 0.78);
          puff.life = puff.maxLife;
          puff.vx = sideSign * (drifting ? 0.9 : 0.45) - state.tilt * 0.6;
          puff.vy = drifting ? 1.15 : 0.95;
          puff.vz = 4.2 + state.speedMetersPerSec * 0.14;
          puff.mat.color.setHex(state.isSnow ? 0xf8fafc : (wetSpray && !drifting ? 0xcbd5e1 : 0xe2e8f0));
          puff.mesh.position.set(xOff, 0.22, (rig.rearZ || 2.0) - 0.1);
          puff.mesh.scale.setScalar(drifting ? 0.65 : 0.52);
          puff.mesh.rotation.z = (rig.smokeCursor * 1.1) % (Math.PI * 2);
          puff.mesh.visible = true;
        }
      }
      for (const puff of rig.smokePool) {
        if (puff.life > 0) {
          puff.life = Math.max(0, puff.life - dt);
          if (puff.life <= 0 || hideBody) {
            puff.mesh.visible = false;
          } else {
            const pRatio = puff.life / puff.maxLife;
            puff.mesh.position.x += puff.vx * dt;
            puff.mesh.position.y += puff.vy * dt;
            puff.mesh.position.z += puff.vz * dt;
            const sc = 0.55 + (1 - pRatio) * 1.45;
            puff.mesh.scale.setScalar(sc);
            puff.mat.opacity = pRatio * (drifting ? 0.44 : 0.34);
          }
        }
      }
    }
    if (state.nitroActive) {
      rig.rearPoint.color.setHex(0x38bdf8);
      rig.rearPoint.intensity = 1.65;
    } else {
      rig.rearPoint.color.setHex(0xff1e42);
      rig.rearPoint.intensity = state.braking ? 1.35 : (state.headlightsOn ? 0.55 : 0.2);
    }

    if (state.underglow && state.underglow !== 'none' && !hideBody) {
      if (state.underglow === 'rainbow') {
        const h = ((state.timeSec || 0) * 0.35) % 1;
        rig.underStripMat.color.setHSL(h, 0.95, 0.55);
      } else {
        rig.underStripMat.color.set(state.underglow);
      }
      rig.underStripMat.opacity = 0.68;
      rig.underStrip.visible = true;
    } else {
      rig.underStrip.visible = false;
    }

    rig.nitroGroup.visible = !!state.nitroActive && !hideBody;
    if (state.nitroActive) {
      const flicker = 0.85 + Math.sin(state.timeSec * 48) * 0.22;
      rig.nitroGroup.scale.set(1, 1, flicker);
    }

    rig.shieldMesh.visible = !!state.hasShield && !hideBody;
    if (state.hasShield) {
      rig.shieldMesh.rotation.y = state.timeSec * 0.9;
      rig.shieldMesh.rotation.x = state.timeSec * 0.4;
    }
  }

  // ============================================================================
  // 2. TRUE 3D COCKPIT INTERIOR RIG
  // ============================================================================
  function createCockpit3DRig(camera) {
    const root = new THREE.Group();
    camera.add(root);

    const dashMat = new THREE.MeshStandardMaterial({ color: 0x111622, roughness: 0.68, metalness: 0.2 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.6, roughness: 0.3 });
    const hoodMat = new THREE.MeshPhysicalMaterial({ color: 0xef4444, metalness: 0.58, roughness: 0.18, clearcoat: 0.9, envMapIntensity: 0.55 });

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 1.65), hoodMat);
    hood.position.set(0, -0.44, -1.55);
    hood.rotation.x = 0.06;
    root.add(hood);

    const dash = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.38, 0.65), dashMat);
    dash.position.set(0, -0.46, -0.68);
    root.add(dash);
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.015, 0.02), trimMat);
    ledStrip.position.set(0, -0.28, -0.38);
    root.add(ledStrip);

    [-0.88, 0.88].forEach((px, idx) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.95, 0.12), dashMat);
      pillar.position.set(px, 0.12, -0.66);
      pillar.rotation.z = idx === 0 ? -0.24 : 0.24;
      pillar.rotation.x = -0.35;
      root.add(pillar);
    });
    const header = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.10, 0.24), dashMat);
    header.position.set(0, 0.54, -0.56);
    root.add(header);

    const mirrorHousing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.05), dashMat);
    mirrorHousing.position.set(0.18, 0.40, -0.58);
    const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.09), chromeMat);
    mirrorGlass.position.set(0.18, 0.40, -0.552);
    root.add(mirrorHousing, mirrorGlass);

    const dashCanvas = document.createElement('canvas');
    dashCanvas.width = 256;
    dashCanvas.height = 128;
    const dashCtx = dashCanvas.getContext('2d');
    const dashTex = new THREE.CanvasTexture(dashCanvas);
    dashTex.encoding = THREE.sRGBEncoding;
    const clusterScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.46, 0.22),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    clusterScreen.position.set(-0.26, -0.24, -0.46);
    clusterScreen.rotation.x = -0.22;
    root.add(clusterScreen);

    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(-0.26, -0.28, -0.34);
    wheelGroup.rotation.x = -0.24;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.024, 12, 32), dashMat);
    const redMarker = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.026, 10, 12, 0.22), caliperMat);
    redMarker.rotation.z = Math.PI * 0.5 - 0.11;
    const centerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 16), carbonMat);
    centerHub.rotation.x = Math.PI * 0.5;
    const spokeL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.02), alloyMat);
    spokeL.position.set(-0.10, -0.02, 0);
    const spokeR = spokeL.clone();
    spokeR.position.set(0.10, -0.02, 0);
    const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.15, 0.02), alloyMat);
    spokeB.position.set(0, -0.10, 0);
    wheelGroup.add(rim, redMarker, centerHub, spokeL, spokeR, spokeB);
    root.add(wheelGroup);

    const wipers = [];
    [-0.38, 0.22].forEach((wx) => {
      const wpPivot = new THREE.Group();
      wpPivot.position.set(wx, -0.27, -0.66);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.014, 0.015), carbonMat);
      blade.position.set(0.22, 0.02, 0);
      wpPivot.add(blade);
      root.add(wpPivot);
      wipers.push(wpPivot);
    });

    // Dynamic Windshield Rain Streaks Plane behind wipers
    const rainCanvas = document.createElement('canvas');
    rainCanvas.width = 128;
    rainCanvas.height = 128;
    const rainCtx = rainCanvas.getContext('2d');
    const rainTex = new THREE.CanvasTexture(rainCanvas);
    const rainPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.76, 0.86),
      new THREE.MeshBasicMaterial({ map: rainTex, transparent: true, opacity: 0.72, depthWrite: false })
    );
    rainPlane.position.set(0, 0.08, -0.71);
    rainPlane.rotation.x = -0.22;
    rainPlane.visible = false;
    root.add(rainPlane);

    root.visible = false;
    return {
      root,
      wheelGroup,
      wipers,
      dashCanvas,
      dashCtx,
      dashTex,
      rainCanvas,
      rainCtx,
      rainTex,
      rainPlane,
      lastRainUpdate: -1,
      hoodMat,
      lastSpeed: -1,
    };
  }

  function updateCockpit3DRig(cockpit, opts) {
    cockpit.root.visible = !!opts.visible;
    if (!opts.visible) return;

    const vSpec = VEHICLES[opts.vehicleType] || VEHICLES.sport;
    applyPaintStyle(cockpit.hoodMat, null, opts.paint, vSpec.color, opts.timeSec);
    cockpit.wheelGroup.rotation.z = -opts.steer * 0.92;

    const wiperSweep = opts.isRain ? Math.abs(Math.sin(opts.timeSec * 5.2)) * 1.35 : 0.05;
    for (const wp of cockpit.wipers) {
      wp.rotation.z = wiperSweep;
    }

    if (cockpit.rainPlane) {
      cockpit.rainPlane.visible = !!opts.isRain;
      if (opts.isRain && cockpit.rainCtx && cockpit.rainCtx.clearRect && (opts.timeSec - cockpit.lastRainUpdate >= 0.045 || cockpit.lastRainUpdate < 0)) {
        cockpit.lastRainUpdate = opts.timeSec;
        const rCtx = cockpit.rainCtx;
        rCtx.clearRect(0, 0, 128, 128);
        const t = opts.timeSec || 0;
        const spdFactor = 0.6 + Math.min(2.2, (opts.speedKmh || 0) / 140);
        rCtx.strokeStyle = 'rgba(224, 242, 254, 0.68)';
        rCtx.lineWidth = 1.6;
        for (let i = 0; i < 28; i++) {
          const rx = ((i * 47 + Math.sin(i * 3.1) * 19) % 120) + 4;
          const ry = 128 - (((t * 78 * spdFactor + i * 29) % 136));
          const len = 8 + (i % 4) * 4;
          if (typeof rCtx.beginPath === 'function') {
            rCtx.beginPath();
            rCtx.moveTo(rx, ry);
            rCtx.lineTo(rx + (opts.steer || 0) * 6, ry - len);
            rCtx.stroke();
          } else {
            rCtx.fillStyle = 'rgba(224, 242, 254, 0.55)';
            rCtx.fillRect(rx, ry - len, 2, len);
          }
        }
        // Clear diagonal wiper wipe arc zone dynamically
        rCtx.save();
        rCtx.globalCompositeOperation = 'destination-out';
        rCtx.fillStyle = 'rgba(0,0,0,0.75)';
        const wipeNorm = Math.min(1, wiperSweep / 1.35);
        rCtx.fillRect(10, 42, Math.round(108 * wipeNorm), 76);
        rCtx.restore();
        cockpit.rainTex.needsUpdate = true;
      }
    }

    const spd = Math.round(opts.speedKmh || 0);
    if (Math.abs(spd - cockpit.lastSpeed) >= 2 && cockpit.dashCtx && cockpit.dashCtx.fillRect) {
      cockpit.lastSpeed = spd;
      const ctx = cockpit.dashCtx;
      ctx.fillStyle = '#050814';
      ctx.fillRect(0, 0, 256, 128);
      ctx.strokeStyle = opts.nitroActive ? '#38bdf8' : '#1e293b';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 248, 120);

      const rpmW = Math.round(220 * Math.max(0.1, Math.min(1, opts.rpmRatio || 0.4)));
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(18, 16, 220, 16);
      ctx.fillStyle = opts.rpmRatio > 0.82 ? '#ef4444' : '#22d3ee';
      ctx.fillRect(18, 16, rpmW, 16);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 50px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(spd), 112, 86);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 18px "Segoe UI", Arial, sans-serif';
      ctx.fillText('KM/H', 112, 110);

      const gear = Math.min(7, Math.max(1, Math.floor(spd / 75) + 1));
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 38px "Segoe UI", Arial, sans-serif';
      ctx.fillText('G' + gear, 206, 88);

      cockpit.dashTex.needsUpdate = true;
    }
  }

  // ============================================================================
  // 3. HIGH-DETAIL OPTIMIZED 3D TRAFFIC FLEET (0 Dynamic Lights = 60FPS Locked!)
  // ============================================================================
  function buildTrafficUnit(type) {
    const group = new THREE.Group();
    const paintMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.52,
      roughness: 0.24,
      envMapIntensity: 0.5,
    });
    const headMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff1e42 });
    const blinkLMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const blinkRMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });

    let halfW = 0.98, frontZ = -2.2, rearZ = 2.2, lightY = 0.65;
    const wheels = [];

    if (type === 'bus') {
      halfW = 1.24; frontZ = -4.2; rearZ = 4.2; lightY = 0.82;
      // Smooth aerodynamic Vietnamese Sleeper Tour Coach (Xe khách giường nằm!)
      const coach = createSmoothExtrudedBody([
        [-4.20, 0.36],
        [-4.22, 1.45, -3.85, 2.76],
        [3.95, 2.78, 4.18, 2.55],
        [4.20, 0.40],
      ], 2.48, 0.08, paintMat);
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.96, 7.6), glassMat);
      winBand.position.set(0, 2.02, 0.05);
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.36, 1.15, 0.14), glassMat);
      windshield.position.set(0, 1.92, -4.08);
      windshield.rotation.x = 0.18;
      // Rooftop dual AC pods + side luggage compartment lines + wing mirrors
      [-1.4, 1.4].forEach((az) => {
        const ac = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.24, 1.85), chromeMat);
        ac.position.set(0, 2.90, az);
        group.add(ac);
      });
      [-1.32, 1.32].forEach((mx) => {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.38, 0.18), carbonMat);
        mir.position.set(mx, 2.05, -4.15);
        group.add(mir);
      });
      group.add(coach, winBand, windshield);
    } else if (type === 'truck') {
      halfW = 1.22; frontZ = -4.0; rearZ = 4.0; lightY = 0.80;
      const cab = createSmoothExtrudedBody([
        [-4.0, 0.38],
        [-3.98, 1.55, -3.72, 2.58],
        [-1.85, 2.60],
        [-1.85, 0.38],
      ], 2.34, 0.07, paintMat);
      const cabWin = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.78, 1.45), glassMat);
      cabWin.position.set(0, 1.98, -3.15);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.75, 0.1), grilleMat);
      grille.position.set(0, 0.95, -4.02);
      const cargoMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.48, metalness: 0.25 });
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.44, 2.78, 5.55), cargoMat);
      cargo.position.set(0, 1.74, 1.15);
      cargo.castShadow = true; cargo.receiveShadow = true;
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.26, 7.6), carbonMat);
      chassis.position.set(0, 0.48, 0);
      const chromeStack = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 2.2, 8), chromeMat);
      chromeStack.position.set(-1.12, 2.05, -1.78);
      const fBumper = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.22, 0.14), alloyMat);
      fBumper.position.set(0, 0.48, -4.02);
      group.add(cab, cabWin, grille, cargo, chassis, chromeStack, fBumper);
      [-1.24, 1.24].forEach((mx) => {
        const tMir = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), carbonMat);
        tMir.position.set(mx, 1.92, -3.72);
        group.add(tMir);
      });
    } else if (type === 'van' || type === 'ambulance') {
      halfW = 1.05; frontZ = -2.55; rearZ = 2.55; lightY = 0.78;
      if (type === 'ambulance') paintMat.color.setHex(0xf8fafc);
      const body = createSmoothExtrudedBody([
        [-2.55, 0.32],
        [-2.48, 1.05, -1.65, 1.94],
        [2.38, 1.94, 2.50, 1.75],
        [2.54, 0.36],
      ], 2.10, 0.08, paintMat);
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.64, 3.65), glassMat);
      win.position.set(0, 1.48, 0.2);
      const vanGrille = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.32, 0.1), grilleMat);
      vanGrille.position.set(0, 0.70, -2.52);
      group.add(body, win, vanGrille);
      [-1.12, 1.12].forEach((mx) => {
        const vMir = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.12), carbonMat);
        vMir.position.set(mx, 1.32, -1.42);
        group.add(vMir);
      });
      if (type === 'ambulance') {
        const redStripe = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.18, 4.85), caliperMat);
        redStripe.position.set(0, 0.92, 0.1);
        group.add(redStripe);
      }
    } else if (type === 'motorbike') {
      const built = buildVehicleBody('moto', paintMat, alloyMat, false);
      group.add(built.root);
      halfW = 0.34; frontZ = -1.2; rearZ = 1.2; lightY = 0.76;
    } else {
      // sedan, taxi, sport_car, suv, police
      const pType = type === 'sport_car' ? 'sport' : (type === 'suv' ? 'suv' : 'classic');
      if (type === 'police') paintMat.color.setHex(0x111827);
      if (type === 'taxi') paintMat.color.setHex(0xeab308);
      const built = buildVehicleBody(pType, paintMat, alloyMat, false);
      group.add(built.root);
      halfW = built.halfW; frontZ = built.frontZ; rearZ = built.rearZ; lightY = built.tailY;
      if (type === 'police') {
        const whiteDoor = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.02, 0.48, 1.65), chromeMat);
        whiteDoor.position.set(0, 0.62, 0);
        group.add(whiteDoor);
      } else if (type === 'taxi') {
        const sign = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.24), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        sign.position.set(0, 1.46, -0.05);
        group.add(sign);
      }
    }

    if (type === 'bus' || type === 'truck' || type === 'van' || type === 'ambulance') {
      const wb = Math.abs(frontZ) * 0.68;
      [[-halfW + 0.1, -wb], [halfW - 0.1, -wb], [-halfW + 0.1, wb], [halfW - 0.1, wb]].forEach(([wx, wz]) => {
        const w = createWheel3D(1.08, 1.0, false);
        w.position.set(wx, 0.38, wz);
        group.add(w);
        wheels.push(w);
      });
    }

    [-halfW * 0.7, halfW * 0.7].forEach((lx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.08), headMat);
      hl.position.set(lx, lightY, frontZ - 0.04);
      hl.userData.keepDynamic = true;
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.08), tailMat);
      tl.position.set(lx, lightY, rearZ + 0.04);
      tl.userData.keepDynamic = true;
      group.add(hl, tl);
    });

    const bL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.10), blinkLMat);
    bL.position.set(-halfW * 0.86, lightY - 0.08, rearZ + 0.05);
    bL.userData.keepDynamic = true;
    const bR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.10), blinkRMat);
    bR.position.set(halfW * 0.86, lightY - 0.08, rearZ + 0.05);
    bR.userData.keepDynamic = true;
    group.add(bL, bR);

    // Police & Ambulance Emergency Lightbar + Ground Halo Decal (ZERO dynamic PointLights = ZERO shader stutters!)
    let sirenRed = null, sirenBlue = null, sirenGround = null, sirenGroundMat = null;
    if (type === 'police' || type === 'ambulance') {
      const sy = type === 'ambulance' ? 2.02 : 1.44;
      sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.13, 0.24), new THREE.MeshBasicMaterial({ color: 0xff1e42 }));
      sirenRed.position.set(-0.24, sy, -0.1);
      sirenRed.userData.keepDynamic = true;
      sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.13, 0.24), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
      sirenBlue.position.set(0.24, sy, -0.1);
      sirenBlue.userData.keepDynamic = true;
      const haloTex = window.GamePBR && window.GamePBR.getGlowHaloTexture ? window.GamePBR.getGlowHaloTexture() : null;
      sirenGroundMat = new THREE.MeshBasicMaterial({ color: 0xff1e42, map: haloTex, transparent: true, opacity: 0.45, depthWrite: false });
      sirenGround = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 6.8), sirenGroundMat);
      sirenGround.rotation.x = -Math.PI * 0.5;
      sirenGround.position.set(0, 0.04, 0);
      sirenGround.userData.keepDynamic = true;
      group.add(sirenRed, sirenBlue, sirenGround);
    }

    // Soft Grounded Ambient-Occlusion Contact Shadow beneath every traffic vehicle!
    const tShadowTex = window.GamePBR && window.GamePBR.getContactShadowTexture ? window.GamePBR.getContactShadowTexture() : null;
    if (tShadowTex) {
      const tShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(halfW * 2.5, Math.abs(frontZ - rearZ) * 1.18),
        new THREE.MeshBasicMaterial({ map: tShadowTex, transparent: true, opacity: 0.78, depthWrite: false })
      );
      tShadow.rotation.x = -Math.PI * 0.5;
      tShadow.position.set(0, 0.02, 0);
      group.add(tShadow);
    }

    return { group, type, paintMat, headMat, tailMat, bL, bR, sirenRed, sirenBlue, sirenGroundMat, wheels };
  }

  window.GameVehicles = {
    VEHICLES,
  };

  window.GameVehicles3D = {
    createPlayerRig,
    updatePlayerRig,
    createCockpit3DRig,
    updateCockpit3DRig,
    buildTrafficUnit,
  };
})();
