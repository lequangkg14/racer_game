(function () {
  const THREE = window.THREE;

  // ============================================================================
  // 1. MAP, SEASON & ANTI-GLARE 7-STAGE DAY/NIGHT LIGHTING DEFINITIONS
  // ============================================================================
  const MAPS = {
    beach: {
      id: 'beach',
      name: 'Đường biển',
      roadColor: '#374151',
      roadShoulder: '#d97706',
      laneLine: '#fef08a',
      edgeLine: '#ffffff',
      leftGround: '#d8b474',
      rightGround: '#0284c7',
      innerProps: ['palm', 'umbrella', 'surfboard', 'cliff_rock', 'shrub_hedge', 'speed_sign'],
      midProps: ['palm_cluster', 'tiki', 'lifeguard', 'palm'],
      outerProps: ['beach_villa', 'palm_cluster', 'tiki', 'palm', 'coconut_stand', 'beach_bar'],
      detailProps: ['beach_chair', 'coconut_stand', 'sand_castle', 'pedestrian', 'shrub_hedge'],
      zones: [
        { name: 'Khu Resort Ven Biển', ground: '#d8b474', outer: ['beach_villa', 'palm_cluster', 'beach_bar', 'ferris_wheel'], detail: ['beach_chair', 'pedestrian', 'coconut_stand'] },
        { name: 'Bãi Tắm & Phố Biển', ground: '#dfc084', outer: ['tiki', 'beach_bar', 'umbrella', 'coconut_stand'], detail: ['umbrella', 'sand_castle', 'beach_chair', 'surfboard'] },
        { name: 'Đèo Đá Ven Biển', ground: '#9c8669', outer: ['cliff_rock', 'palm_cluster', 'wind_turbine', 'lifeguard'], detail: ['cliff_rock', 'shrub_hedge', 'surfboard'] },
      ],
      propTypes: ['palm', 'umbrella', 'surfboard', 'tiki'],
    },
    forest: {
      id: 'forest',
      name: 'Đường rừng',
      roadColor: '#2d343d',
      roadShoulder: '#78553a',
      laneLine: '#e2e8f0',
      edgeLine: '#a3e635',
      leftGround: '#17381a',
      rightGround: '#153217',
      innerProps: ['bush_fern', 'wildflower_patch', 'shrub_hedge', 'rock_flowers', 'ranger_sign', 'speed_sign'],
      midProps: ['pine', 'oak', 'autumn_tree', 'pine'],
      outerProps: ['pine', 'oak', 'birch', 'cabin', 'autumn_tree', 'campsite'],
      detailProps: ['fallen_log', 'mushroom_patch', 'bush_fern', 'wildflower_patch', 'deer'],
      zones: [
        { name: 'Rừng Thông Xanh Sâu', ground: '#143819', outer: ['pine', 'pine', 'waterfall_rock', 'cabin'], detail: ['bush_fern', 'fallen_log', 'mushroom_patch'] },
        { name: 'Thung Lũng Lá Đỏ & Cắm Trại', ground: '#4a3316', outer: ['autumn_tree', 'autumn_tree', 'campsite', 'waterfall_rock'], detail: ['wildflower_patch', 'rock_flowers', 'deer'] },
        { name: 'Cao Nguyên Bạch Dương', ground: '#1f3b35', outer: ['birch', 'birch', 'cabin', 'wind_turbine'], detail: ['deer', 'mushroom_patch', 'fallen_log'] },
      ],
      propTypes: ['pine', 'oak', 'rock_flowers', 'ranger_sign'],
    },
    city: {
      id: 'city',
      name: 'Thành phố',
      roadColor: '#1a2230',
      roadShoulder: '#475569',
      laneLine: '#38bdf8',
      edgeLine: '#e2e8f0',
      leftGround: '#131a29',
      rightGround: '#131a29',
      innerProps: ['lamp', 'parked_car', 'fire_hydrant', 'bollard_post', 'traffic_light', 'tree_planter'],
      midProps: ['bus_stop', 'neon_board', 'city_mall', 'cafe_storefront', 'utility_pole', 'speed_sign'],
      outerProps: ['building', 'glass_tower', 'city_mall', 'glass_tower', 'building'],
      detailProps: ['news_kiosk', 'bike_rack', 'pedestrian', 'trash_bin', 'tree_planter', 'parked_moto'],
      zones: [
        { name: 'Khu Tài Chính Tháp Kính', ground: '#17253a', outer: ['glass_tower', 'billboard_led', 'glass_tower', 'building'], detail: ['tree_planter', 'pedestrian', 'news_kiosk'] },
        { name: 'Phố Thương Mại & Cà Phê', ground: '#2a2433', outer: ['city_mall', 'cafe_storefront', 'billboard_led', 'building'], detail: ['pedestrian', 'bike_rack', 'parked_moto'] },
        { name: 'Đại Lộ Đêm Neon', ground: '#19132b', outer: ['neon_board', 'billboard_led', 'ferris_wheel', 'glass_tower'], detail: ['parked_moto', 'trash_bin', 'pedestrian', 'lamp'] },
      ],
      propTypes: ['building', 'lamp', 'neon_board', 'bus_stop'],
    },
    old_town: {
      id: 'old_town',
      name: 'Phố cổ',
      roadColor: '#3f3834',
      roadShoulder: '#b45309',
      laneLine: '#fcd34d',
      edgeLine: '#fef3c7',
      leftGround: '#6b4e34',
      rightGround: '#6b4e34',
      innerProps: ['lantern', 'flower_wall', 'cafe_table', 'bollard_post', 'shrub_hedge'],
      midProps: ['old_house', 'lantern', 'flower_wall', 'old_house', 'banyan_tree'],
      outerProps: ['old_house', 'old_temple', 'old_house', 'banyan_tree'],
      detailProps: ['street_vendor', 'cyclo', 'parked_moto', 'pedestrian', 'flower_pot'],
      zones: [
        { name: 'Phố Ẩm Thực & Xe Đẩy', ground: '#6b4c30', outer: ['old_house', 'old_house', 'flower_wall'], detail: ['street_vendor', 'cafe_table', 'pedestrian'] },
        { name: 'Khu Đền Chùa & Cây Đa Cổ', ground: '#4a452d', outer: ['old_temple', 'banyan_tree', 'stone_bridge_arch', 'old_house'], detail: ['flower_pot', 'cyclo', 'pedestrian'] },
        { name: 'Phố Đèn Lồng & Xích Lô', ground: '#593622', outer: ['old_house', 'stone_bridge_arch', 'lantern', 'old_temple'], detail: ['cyclo', 'street_vendor', 'flower_pot', 'lantern'] },
      ],
      propTypes: ['old_house', 'lantern', 'flower_wall', 'cafe_table'],
    },
    japan: {
      id: 'japan',
      name: 'Đường phố Nhật Bản',
      roadColor: '#242429',
      roadShoulder: '#52525b',
      laneLine: '#f9a8d4',
      edgeLine: '#fce7f3',
      leftGround: '#2b2132',
      rightGround: '#2b2132',
      innerProps: ['vending', 'utility_pole', 'parked_car', 'jp_lantern_pole', 'jp_sign', 'bollard_post'],
      midProps: ['sakura', 'torii', 'jp_house', 'konbini', 'sakura', 'stone_lantern'],
      outerProps: ['jp_house', 'sakura', 'bamboo', 'konbini', 'jp_house', 'sakura', 'bamboo'],
      detailProps: ['stone_lantern', 'pedestrian', 'bike_rack', 'flower_pot', 'vending', 'parked_moto'],
      zones: [
        { name: 'Phố Cổ Machiya & Cổng Đền', ground: '#342630', outer: ['jp_house', 'torii', 'shrine_bell', 'sakura'], detail: ['stone_lantern', 'flower_pot', 'pedestrian'] },
        { name: 'Rừng Tre & Đại Lộ Anh Đào', ground: '#1e3326', outer: ['bamboo', 'sakura', 'shrine_bell', 'bamboo'], detail: ['stone_lantern', 'bike_rack', 'pedestrian'] },
        { name: 'Phố Đêm & Cửa Hàng 24H', ground: '#1d1b2e', outer: ['konbini', 'jp_sign', 'konbini', 'jp_house'], detail: ['vending', 'parked_moto', 'pedestrian'] },
      ],
      propTypes: ['sakura', 'jp_sign', 'torii', 'vending'],
    },
    vietnam: {
      id: 'vietnam',
      name: 'Việt Nam',
      roadColor: '#334155',
      roadShoulder: '#b45309',
      laneLine: '#fef08a',
      edgeLine: '#ffffff',
      leftGround: '#166534',
      rightGround: '#15803d',
      innerProps: ['vn_crop:rice_paddy', 'vn_crop:coconut', 'vn_crop:fruit_orchard'],
      midProps: ['vn_crop:thot_not', 'vn_crop:fruit_orchard', 'vn_crop:rice_paddy'],
      outerProps: ['vn_crop:rice_paddy', 'vn_crop:coconut', 'vn_crop:karst_peak'],
      detailProps: ['vn_crop:lotus_pond', 'vn_crop:rice_paddy'],
      zones: [],
      propTypes: ['vn_crop:rice_paddy', 'vn_crop:coconut'],
    },
  };

  const MAP_ORDER = ['beach', 'forest', 'city', 'old_town', 'japan'];

  const WEATHERS = {
    day: { id: 'day', name: 'Ban ngày', headlights: false, rain: false },
    sunset: { id: 'sunset', name: 'Hoàng hôn', headlights: true, headlightAlpha: 0.55, rain: false },
    night: { id: 'night', name: 'Ban đêm', headlights: true, headlightAlpha: 0.95, rain: false },
    rain: { id: 'rain', name: 'Mưa', headlights: true, headlightAlpha: 0.72, rain: true, snow: false },
    snow: { id: 'snow', name: 'Tuyết rơi', headlights: true, headlightAlpha: 0.5, rain: false, snow: true },
  };
  const WEATHER_ORDER = ['day', 'sunset', 'night', 'rain', 'snow'];

  const SEASONS = {
    spring: { id: 'spring', name: 'Xuân', icon: '🌸', snow: false },
    summer: { id: 'summer', name: 'Hạ', icon: '☀️', snow: false },
    autumn: { id: 'autumn', name: 'Thu', icon: '🍁', snow: false },
    winter: { id: 'winter', name: 'Đông', icon: '❄️', snow: true },
  };
  const SEASON_ORDER = ['spring', 'summer', 'autumn', 'winter'];

  // Deeper, richer, eye-friendly sky colors (zero white horizon washout!)
  const TIME_STAGES = [
    { id: 'dawn', name: 'Bình minh', skyTop: '#1e1b4b', skyMid: '#7e22ce', skyBottom: '#db7093', skyRim: '#f59e0b', sunColor: '#fdba74', sunElev: 0.22, darkness: 0.22, warmGlow: 0.24, headlights: true, hlAlpha: 0.45 },
    { id: 'morning', name: 'Nắng sáng', skyTop: '#075985', skyMid: '#0284c7', skyBottom: '#60a5fa', skyRim: '#93c5fd', sunColor: '#fde68a', sunElev: 0.52, darkness: 0.0, warmGlow: 0.12, headlights: false, hlAlpha: 0.0 },
    { id: 'noon', name: 'Trưa', skyTop: '#0c4a6e', skyMid: '#0369a1', skyBottom: '#38bdf8', skyRim: '#7dd3fc', sunColor: '#fef9c3', sunElev: 0.82, darkness: 0.0, warmGlow: 0.06, headlights: false, hlAlpha: 0.0 },
    { id: 'afternoon', name: 'Chiều', skyTop: '#1e3a8a', skyMid: '#2563eb', skyBottom: '#60a5fa', skyRim: '#fcd34d', sunColor: '#fde047', sunElev: 0.46, darkness: 0.06, warmGlow: 0.16, headlights: false, hlAlpha: 0.0 },
    { id: 'sunset', name: 'Hoàng hôn', skyTop: '#1e1038', skyMid: '#831843', skyBottom: '#d97706', skyRim: '#f59e0b', sunColor: '#f97316', sunElev: 0.16, darkness: 0.24, warmGlow: 0.32, headlights: true, hlAlpha: 0.62 },
    { id: 'evening', name: 'Tối', skyTop: '#060b19', skyMid: '#151538', skyBottom: '#26245c', skyRim: '#3b1d70', sunColor: '#818cf8', sunElev: -0.18, darkness: 0.44, warmGlow: 0.05, headlights: true, hlAlpha: 0.88 },
    { id: 'midnight', name: 'Khuya', skyTop: '#020617', skyMid: '#080c1a', skyBottom: '#111633', skyRim: '#1a1a3d', sunColor: '#60a5fa', sunElev: -0.5, darkness: 0.54, warmGlow: 0.0, headlights: true, hlAlpha: 0.96 },
  ];

  function lerpHexHex(a, b, t) {
    const pa = parseInt(a.replace('#', ''), 16);
    const pb = parseInt(b.replace('#', ''), 16);
    const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * t);
    const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * t);
    const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  }

  function evaluateDayLighting(dayPhase, seasonId, rainIntensity = 0, cloudCover = 0, snowIntensity = 0, snowAccum = 0, prevSeasonId = null, seasonMix = 1) {
    const n = TIME_STAGES.length;
    const norm = ((dayPhase % 1) + 1) % 1;
    const pos = norm * n;
    const i0 = Math.floor(pos) % n;
    const i1 = (i0 + 1) % n;
    const f = pos - Math.floor(pos);
    const s0 = TIME_STAGES[i0];
    const s1 = TIME_STAGES[i1];
    const rainVal = typeof rainIntensity === 'boolean' ? (rainIntensity ? 1 : 0) : Math.max(0, Math.min(1, rainIntensity || 0));
    const cloudVal = Math.max(rainVal, Math.max(0, Math.min(1, cloudCover || 0)));
    const snowVal = Math.max(0, Math.min(1, snowIntensity || (seasonId === 'winter' ? 0.7 : 0)));
    const accumVal = Math.max(0, Math.min(1, snowAccum || (seasonId === 'winter' ? 1 : 0)));

    let skyTop = lerpHexHex(s0.skyTop, s1.skyTop, f);
    let skyMid = lerpHexHex(s0.skyMid, s1.skyMid, f);
    let skyBottom = lerpHexHex(s0.skyBottom, s1.skyBottom, f);
    let skyRim = lerpHexHex(s0.skyRim, s1.skyRim, f);
    let sunColor = lerpHexHex(s0.sunColor, s1.sunColor, f);
    const sunElev = s0.sunElev + (s1.sunElev - s0.sunElev) * f;

    if (cloudVal > 0.01) {
      skyTop = lerpHexHex(skyTop, '#1e293b', 0.55 * cloudVal);
      skyMid = lerpHexHex(skyMid, '#334155', 0.55 * cloudVal);
      skyBottom = lerpHexHex(skyBottom, '#475569', 0.5 * cloudVal);
    }
    if (accumVal > 0.01) {
      skyTop = lerpHexHex(skyTop, '#334155', 0.34 * accumVal);
      skyMid = lerpHexHex(skyMid, '#64748b', 0.34 * accumVal);
      skyBottom = lerpHexHex(skyBottom, '#94a3b8', 0.38 * accumVal);
      skyRim = lerpHexHex(skyRim, '#cbd5e1', 0.42 * accumVal);
    }
    const autumnWeight = (seasonId === 'autumn' ? seasonMix : 0) + (prevSeasonId === 'autumn' ? (1 - seasonMix) : 0);
    if (autumnWeight > 0.01) {
      skyBottom = lerpHexHex(skyBottom, '#ea580c', 0.22 * autumnWeight);
      skyRim = lerpHexHex(skyRim, '#fdba74', 0.25 * autumnWeight);
    }

    const darkness = Math.min(0.65, s0.darkness + (s1.darkness - s0.darkness) * f + cloudVal * 0.14);
    const warmGlow = (s0.warmGlow + (s1.warmGlow - s0.warmGlow) * f) * (1 - cloudVal * 0.65);
    const hlAlpha = Math.max(s0.hlAlpha + (s1.hlAlpha - s0.hlAlpha) * f, rainVal * 0.68, snowVal * 0.48);
    const isNight = darkness >= 0.34;
    const isSunset = s0.id === 'sunset' || s0.id === 'dawn';
    const nightFactor = Math.max(0, Math.min(1, (darkness - 0.18) / 0.38));

    return {
      stageId: s0.id,
      stageName: s0.name,
      dayPhase: norm,
      skyTop,
      skyMid,
      skyBottom,
      skyRim,
      sunColor,
      sunElev,
      darkness,
      nightFactor,
      warmGlow,
      headlights: hlAlpha > 0.2,
      headlightAlpha: hlAlpha,
      isNight,
      isSunset,
      isSnow: snowVal > 0.02 || accumVal > 0.05,
      isRain: rainVal > 0.02,
      rainIntensity: rainVal,
      cloudCover: cloudVal,
      snowIntensity: snowVal,
      snowAccum: accumVal,
      seasonId: seasonId || 'spring',
      prevSeasonId: prevSeasonId || null,
      seasonMix: Math.max(0, Math.min(1, seasonMix)),
      legacyWeatherId: accumVal > 0.45 ? 'snow' : rainVal > 0.25 ? 'rain' : isNight ? 'night' : isSunset ? 'sunset' : 'day',
    };
  }

  // ============================================================================
  // 2. PROCEDURAL REAL-WORLD PBR SURFACE TEXTURES (Brick, Stone, Tile, Karst, Bark)
  // ============================================================================
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function createAsphaltTextures(twoWay) {
    const W = 512, H = 512;
    const diffC = makeCanvas(W, H);
    const dCtx = diffC.getContext('2d');
    const bumpC = makeCanvas(W, H);
    const bCtx = bumpC.getContext('2d');
    const roughC = makeCanvas(W, H);
    const rCtx = roughC.getContext('2d');

    if (dCtx && dCtx.fillRect) {
      dCtx.fillStyle = '#222832';
      dCtx.fillRect(0, 0, W, H);
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, W, H);
      rCtx.fillStyle = '#d2d2d2';
      rCtx.fillRect(0, 0, W, H);

      const rnd = seededRand(4091);
      for (let i = 0; i < 7500; i++) {
        const x = rnd() * W;
        const y = rnd() * H;
        const sz = 1 + rnd() * 2.2;
        const shade = Math.floor(24 + rnd() * 34);
        dCtx.fillStyle = `rgb(${shade},${shade + 3},${shade + 7})`;
        dCtx.fillRect(x, y, sz, sz);
        const bVal = Math.floor(96 + rnd() * 64);
        bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
        bCtx.fillRect(x, y, sz, sz);
      }

      const shoulderPx = 30;
      const innerW = W - shoulderPx * 2;
      for (let lane = 0; lane < 4; lane++) {
        const cx = shoulderPx + innerW * ((lane + 0.5) / 4);
        [-22, 22].forEach((off) => {
          dCtx.fillStyle = 'rgba(10, 14, 20, 0.32)';
          dCtx.fillRect(cx + off - 9, 0, 18, H);
          rCtx.fillStyle = '#929292';
          rCtx.fillRect(cx + off - 9, 0, 18, H);
        });
      }

      // Micro wet-puddle roughness masks (mirror-smooth glossy pockets that gleam under rain/sun)
      for (let p = 0; p < 18; p++) {
        const px = shoulderPx + Math.floor(rnd() * innerW);
        const py = Math.floor(rnd() * H);
        const prx = 14 + Math.floor(rnd() * 26);
        const pry = 28 + Math.floor(rnd() * 54);
        dCtx.fillStyle = 'rgba(8, 12, 20, 0.20)';
        rCtx.fillStyle = '#323232';
        if (typeof rCtx.beginPath === 'function' && typeof rCtx.ellipse === 'function') {
          dCtx.beginPath();
          dCtx.ellipse(px, py, prx, pry, 0, 0, Math.PI * 2);
          dCtx.fill();
          rCtx.beginPath();
          rCtx.ellipse(px, py, prx, pry, 0, 0, Math.PI * 2);
          rCtx.fill();
        } else {
          dCtx.fillRect(px - prx, py - pry, prx * 2, pry * 2);
          rCtx.fillRect(px - prx, py - pry, prx * 2, pry * 2);
        }
      }

      // Road-edge dust/moss grime, hairline asphalt cracks & highway lane markings
      function drawLaneOverlays() {
        const crackRnd = seededRand(8123);
        // Edge grime & mossy shoulder wear gradients (anchors asphalt seam to roadside curbs)
        if (typeof dCtx.createLinearGradient === 'function') {
          const gL = dCtx.createLinearGradient(0, 0, 44, 0);
          gL.addColorStop(0, 'rgba(38, 44, 30, 0.58)');
          gL.addColorStop(0.45, 'rgba(52, 48, 38, 0.28)');
          gL.addColorStop(1, 'rgba(0, 0, 0, 0)');
          dCtx.fillStyle = gL;
          dCtx.fillRect(0, 0, 44, H);

          const gR = dCtx.createLinearGradient(W, 0, W - 44, 0);
          gR.addColorStop(0, 'rgba(38, 44, 30, 0.58)');
          gR.addColorStop(0.45, 'rgba(52, 48, 38, 0.28)');
          gR.addColorStop(1, 'rgba(0, 0, 0, 0)');
          dCtx.fillStyle = gR;
          dCtx.fillRect(W - 44, 0, 44, H);
        }

        // Organic hairline road cracks & tar repair seams for lived-in realism
        if (typeof dCtx.beginPath === 'function' && typeof dCtx.moveTo === 'function' && typeof dCtx.lineTo === 'function' && typeof dCtx.stroke === 'function') {
          for (let c = 0; c < 14; c++) {
            const onEdge = c < 8;
            let cx = onEdge ? (c % 2 === 0 ? 18 + crackRnd() * 48 : W - 18 - crackRnd() * 48) : (60 + crackRnd() * (W - 120));
            let cy = crackRnd() * H;
            dCtx.beginPath();
            dCtx.moveTo(cx, cy);
            const segs = 4 + Math.floor(crackRnd() * 5);
            for (let s = 0; s < segs; s++) {
              cx += (crackRnd() - 0.5) * 24;
              cy += 10 + crackRnd() * 18;
              dCtx.lineTo(cx, cy);
            }
            dCtx.strokeStyle = 'rgba(10, 13, 18, 0.62)';
            dCtx.lineWidth = 1.1 + crackRnd() * 1.4;
            dCtx.stroke();
          }
        }

        for (let y = 0; y < H; y += 32) {
          dCtx.fillStyle = (y / 32) % 2 === 0 ? '#a85a0b' : '#c9d1dc';
          dCtx.fillRect(0, y, 14, 32);
          dCtx.fillRect(W - 14, y, 14, 32);
        }

        dCtx.fillStyle = 'rgba(226, 232, 240, 0.88)';
        dCtx.fillRect(shoulderPx - 4, 0, 6, H);
        dCtx.fillRect(W - shoulderPx - 2, 0, 6, H);

        for (let div = 1; div <= 3; div++) {
          const lx = shoulderPx + (innerW * div) / 4;
          if (twoWay && div === 2) {
            dCtx.fillStyle = '#eab308';
            dCtx.fillRect(lx - 7, 0, 5, H);
            dCtx.fillRect(lx + 2, 0, 5, H);
          } else {
            dCtx.fillStyle = '#eab308';
            for (let y = 16; y < H; y += 128) {
              dCtx.fillRect(lx - 3, y, 6, 68);
              dCtx.fillStyle = '#38bdf8';
              dCtx.fillRect(lx - 2, y + 88, 4, 8);
              dCtx.fillStyle = '#eab308';
            }
          }
        }
      }
      drawLaneOverlays();

      const Assets = window.GameAssets3D;
      if (Assets && Assets.isBrowserRuntime) {
        const photoImg = new Image();
        photoImg.onload = () => {
          dCtx.drawImage(photoImg, 0, 0, W, H);
          dCtx.fillStyle = 'rgba(18, 22, 28, 0.25)';
          dCtx.fillRect(0, 0, W, H);
          drawLaneOverlays();
          map.needsUpdate = true;
        };
        photoImg.src = 'assets/textures/asphalt_diff.jpg';
      }
    }

    const Assets = window.GameAssets3D;
    const normalMap = Assets && Assets.loadPhotoTexture ? Assets.loadPhotoTexture('assets/textures/asphalt_nor.jpg', false, 1, 18) : null;
    const map = new THREE.CanvasTexture(diffC);
    const bumpMap = new THREE.CanvasTexture(bumpC);
    const roughnessMap = (Assets && Assets.loadPhotoTexture ? Assets.loadPhotoTexture('assets/textures/asphalt_rough.jpg', false, 1, 18) : null) || new THREE.CanvasTexture(roughC);
    [map, bumpMap, roughnessMap].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1, 18);
      t.anisotropy = 8;
    });
    map.encoding = THREE.sRGBEncoding;
    return { map, bumpMap, roughnessMap, normalMap };
  }

  function createWaterNormalTexture() {
    const W = 256, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      ctx.fillStyle = '#8080ff';
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 4) {
        for (let x = 0; x < W; x += 4) {
          const w1 = Math.sin((x / W) * Math.PI * 8 + Math.cos((y / H) * Math.PI * 6) * 1.6);
          const w2 = Math.cos((y / H) * Math.PI * 10 + (x / W) * Math.PI * 4);
          const nx = Math.floor(128 + w1 * 32);
          const ny = Math.floor(128 + w2 * 32);
          ctx.fillStyle = `rgb(${nx},${ny},240)`;
          ctx.fillRect(x, y, 4, 4);
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(18, 32);
    return tex;
  }

  const groundTexCache = {};
  function getGroundTexture(kind) {
    if (groundTexCache[kind]) return groundTexCache[kind];
    const Assets = window.GameAssets3D;
    const photoGrounds = {
      grass: 'assets/textures/grass_diff.jpg',
      forest: 'assets/textures/grass_diff.jpg',
      sand: 'assets/textures/sand_diff.jpg',
      city: 'assets/textures/concrete_diff.jpg',
      old_town: 'assets/textures/plaster_diff.jpg',
    };
    if (Assets && Assets.isBrowserRuntime && photoGrounds[kind] && Assets.loadPhotoTexture) {
      const pTex = Assets.loadPhotoTexture(photoGrounds[kind], true, 18, 30);
      if (pTex) {
        groundTexCache[kind] = pTex;
        return pTex;
      }
    }
    const W = 256, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    const palettes = {
      sand: ['#c8a668', '#b89456', '#d6b67a'],
      grass: ['#1c5e2c', '#154d23', '#236e35'],
      forest: ['#143819', '#0f2b13', '#1d4a22'],
      rice_gold: ['#b88208', '#ca920e', '#946806'],
      city: ['#1e293b', '#131c2b', '#2b394f'],
      old_town: ['#5e432c', '#4d3622', '#6e5036'],
      japan: ['#2b2234', '#211929', '#392c45'],
      rock: ['#475569', '#334155', '#5b6b82'],
      snow: ['#cbd5e1', '#b6c3d4', '#dce4ee'],
    };
    const pal = palettes[kind] || palettes.grass;
    if (ctx && ctx.fillRect) {
      ctx.fillStyle = pal[0];
      ctx.fillRect(0, 0, W, H);
      const rnd = seededRand(kind.length * 917 + 13);
      for (let i = 0; i < 2400; i++) {
        ctx.fillStyle = rnd() > 0.5 ? pal[1] : pal[2];
        const w = kind === 'rice_gold' ? 14 : (kind === 'city' ? 24 : 5);
        const h = kind === 'rice_gold' ? 3 : (kind === 'city' ? 24 : 5);
        ctx.fillRect(rnd() * W, rnd() * H, w, h);
      }
      if (kind === 'rice_gold') {
        ctx.strokeStyle = '#4d7c0f';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, W - 8, H - 8);
        ctx.beginPath();
        ctx.moveTo(0, H * 0.5); ctx.lineTo(W, H * 0.5);
        ctx.moveTo(W * 0.5, 0); ctx.lineTo(W * 0.5, H);
        ctx.stroke();
      } else if (kind === 'city') {
        ctx.strokeStyle = '#3b4a61';
        ctx.lineWidth = 2;
        for (let k = 0; k < W; k += 32) {
          ctx.beginPath();
          ctx.moveTo(k, 0); ctx.lineTo(k, H);
          ctx.moveTo(0, k); ctx.lineTo(W, k);
          ctx.stroke();
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(18, 30);
    tex.encoding = THREE.sRGBEncoding;
    groundTexCache[kind] = tex;
    return tex;
  }

  function getGroundNormalTexture(kind) {
    const Assets = window.GameAssets3D;
    if (!Assets || !Assets.isBrowserRuntime || !Assets.loadPhotoTexture) return null;
    const map = {
      sand: 'assets/textures/sand_nor.jpg',
      grass: 'assets/textures/grass_nor.jpg',
      forest: 'assets/textures/grass_nor.jpg',
      rice_gold: 'assets/textures/grass_nor.jpg',
      city: 'assets/textures/concrete_nor.jpg',
      old_town: 'assets/textures/plaster_nor.jpg',
    };
    return map[kind] ? Assets.loadPhotoTexture(map[kind], false, 18, 30) : null;
  }

  function getGroundRoughnessTexture(kind) {
    const Assets = window.GameAssets3D;
    if (!Assets || !Assets.isBrowserRuntime || !Assets.loadPhotoTexture) return null;
    const map = {
      sand: 'assets/textures/sand_rough.jpg',
      grass: 'assets/textures/grass_rough.jpg',
      forest: 'assets/textures/grass_rough.jpg',
      rice_gold: 'assets/textures/grass_rough.jpg',
      city: 'assets/textures/concrete_rough.jpg',
      old_town: 'assets/textures/plaster_rough.jpg',
    };
    return map[kind] ? Assets.loadPhotoTexture(map[kind], false, 18, 30) : null;
  }

  // Architectural & Natural Surface Textures (Brick, Stone, Roof Tiles, Karst, Bark, Foliage, Granite)
  const surfaceTexCache = {};
  function getSurfaceTexture(kind, repeatX = 2, repeatY = 2) {
    const cacheKey = `${kind}:${repeatX}:${repeatY}`;
    if (surfaceTexCache[cacheKey]) return surfaceTexCache[cacheKey];
    const Assets = window.GameAssets3D;
    const photoSurfaces = {
      brick: 'assets/textures/brick_diff.jpg',
      karst_rock: 'assets/textures/rock_diff.jpg',
      citadel_stone: 'assets/textures/rock_diff.jpg',
      roof_tile: 'assets/textures/roof_diff.jpg',
      bark: 'assets/textures/bark_diff.jpg',
      marble: 'assets/textures/marble_diff.jpg',
      hoian_wall: 'assets/textures/plaster_diff.jpg',
      dark_wood: 'assets/textures/wood_diff.jpg',
      concrete: 'assets/textures/concrete_diff.jpg',
      foliage_green: 'assets/textures/foliage_diff.jpg',
    };
    if (Assets && Assets.isBrowserRuntime && photoSurfaces[kind] && Assets.loadPhotoTexture) {
      const pTex = Assets.loadPhotoTexture(photoSurfaces[kind], true, repeatX, repeatY);
      if (pTex) {
        surfaceTexCache[cacheKey] = pTex;
        return pTex;
      }
    }
    const W = 256, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    const rnd = seededRand(kind.length * 1337 + 29);

    if (ctx && ctx.fillRect) {
      if (kind === 'brick') {
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(0, 0, W, H);
        const bw = 32, bh = 16;
        for (let row = 0; row < H / bh; row++) {
          const off = (row % 2) * (bw * 0.5);
          for (let col = -1; col <= W / bw; col++) {
            const r = 148 + Math.floor(rnd() * 44);
            const g = 54 + Math.floor(rnd() * 24);
            const b = 26 + Math.floor(rnd() * 18);
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fillRect(col * bw + off + 1.5, row * bh + 1.5, bw - 3, bh - 3);
          }
        }
      } else if (kind === 'citadel_stone') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 0, W, H);
        const bw = 42, bh = 24;
        for (let row = 0; row < H / bh; row++) {
          const off = (row % 2) * 21;
          for (let col = -1; col <= W / bw; col++) {
            const v = 82 + Math.floor(rnd() * 38);
            ctx.fillStyle = `rgb(${v},${v + 4},${v + 8})`;
            ctx.fillRect(col * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
          }
        }
        // Subtle ancient moss streaks
        for (let i = 0; i < 90; i++) {
          ctx.fillStyle = 'rgba(34, 84, 45, 0.25)';
          ctx.fillRect(rnd() * W, rnd() * H, 8 + rnd() * 14, 4 + rnd() * 8);
        }
      } else if (kind === 'roof_tile') {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(0, 0, W, H);
        for (let y = 0; y < H; y += 14) {
          ctx.fillStyle = '#450a0a';
          ctx.fillRect(0, y + 10, W, 4);
          for (let x = 0; x < W; x += 16) {
            ctx.fillStyle = (x / 16) % 2 === 0 ? '#9a3412' : '#b45309';
            ctx.fillRect(x + 1, y, 14, 11);
          }
        }
      } else if (kind === 'gold_tile') {
        ctx.fillStyle = '#92400e';
        ctx.fillRect(0, 0, W, H);
        for (let y = 0; y < H; y += 14) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(0, y + 10, W, 4);
          for (let x = 0; x < W; x += 16) {
            ctx.fillStyle = (x / 16) % 2 === 0 ? '#d97706' : '#eab308';
            ctx.fillRect(x + 1, y, 14, 11);
          }
        }
      } else if (kind === 'karst_rock') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, W, H);
        for (let x = 0; x < W; x += 5) {
          const shade = 52 + Math.floor(rnd() * 48);
          ctx.fillStyle = `rgb(${shade},${shade + 6},${shade + 10})`;
          ctx.fillRect(x, 0, 5, H);
        }
        for (let i = 0; i < 320; i++) {
          ctx.fillStyle = rnd() > 0.45 ? 'rgba(21, 94, 42, 0.45)' : 'rgba(15, 23, 42, 0.35)';
          ctx.fillRect(rnd() * W, rnd() * H, 10 + rnd() * 18, 6 + rnd() * 14);
        }
      } else if (kind === 'bark') {
        ctx.fillStyle = '#4a3222';
        ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 420; i++) {
          ctx.fillStyle = rnd() > 0.5 ? '#362215' : '#634531';
          ctx.fillRect(rnd() * W, rnd() * H, 4, 18 + rnd() * 22);
        }
      } else if (kind === 'foliage_green' || kind === 'foliage_pink' || kind === 'foliage_autumn') {
        const base = kind === 'foliage_pink' ? ['#db2777', '#f472b6', '#fbcfe8']
          : kind === 'foliage_autumn' ? ['#b45309', '#d97706', '#f59e0b']
          : ['#14532d', '#166534', '#228b22'];
        ctx.fillStyle = base[0];
        ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 1400; i++) {
          ctx.fillStyle = rnd() > 0.42 ? base[1] : base[2];
          ctx.fillRect(rnd() * W, rnd() * H, 7, 7);
        }
      } else if (kind === 'marble') {
        ctx.fillStyle = '#dce2ea';
        ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 300; i++) {
          ctx.fillStyle = rnd() > 0.5 ? '#cbd5e1' : '#e8edf3';
          ctx.fillRect(rnd() * W, rnd() * H, 28, 6);
        }
      } else if (kind === 'hoian_wall') {
        ctx.fillStyle = '#d49b1a';
        ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 450; i++) {
          ctx.fillStyle = rnd() > 0.5 ? '#be8712' : '#e0ab2b';
          ctx.fillRect(rnd() * W, rnd() * H, 14, 8);
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    surfaceTexCache[cacheKey] = tex;
    return tex;
  }

  function getSurfaceNormalTexture(kind, repeatX = 2, repeatY = 2) {
    const Assets = window.GameAssets3D;
    if (!Assets || !Assets.isBrowserRuntime || !Assets.loadPhotoTexture) return null;
    const photoNormals = {
      brick: 'assets/textures/brick_nor.jpg',
      karst_rock: 'assets/textures/rock_nor.jpg',
      citadel_stone: 'assets/textures/rock_nor.jpg',
      roof_tile: 'assets/textures/roof_nor.jpg',
      bark: 'assets/textures/bark_nor.jpg',
      marble: 'assets/textures/marble_nor.jpg',
      hoian_wall: 'assets/textures/plaster_nor.jpg',
      dark_wood: 'assets/textures/wood_nor.jpg',
      concrete: 'assets/textures/concrete_nor.jpg',
      foliage_green: 'assets/textures/foliage_nor.jpg',
    };
    return photoNormals[kind] ? Assets.loadPhotoTexture(photoNormals[kind], false, repeatX, repeatY) : null;
  }

  function getSurfaceRoughnessTexture(kind, repeatX = 2, repeatY = 2) {
    const Assets = window.GameAssets3D;
    if (!Assets || !Assets.isBrowserRuntime || !Assets.loadPhotoTexture) return null;
    const photoRoughness = {
      brick: 'assets/textures/brick_rough.jpg',
      karst_rock: 'assets/textures/rock_rough.jpg',
      citadel_stone: 'assets/textures/rock_rough.jpg',
      roof_tile: 'assets/textures/roof_rough.jpg',
      bark: 'assets/textures/bark_rough.jpg',
      marble: 'assets/textures/marble_rough.jpg',
      hoian_wall: 'assets/textures/plaster_rough.jpg',
      dark_wood: 'assets/textures/wood_rough.jpg',
      concrete: 'assets/textures/concrete_rough.jpg',
      foliage_green: 'assets/textures/foliage_rough.jpg',
    };
    return photoRoughness[kind] ? Assets.loadPhotoTexture(photoRoughness[kind], false, repeatX, repeatY) : null;
  }

  const buildingTexCache = {};
  function getBuildingWindowTexture(style, isLit) {
    const key = style + ':' + (isLit ? 'lit' : 'day');
    if (buildingTexCache[key]) return buildingTexCache[key];
    const W = 256, H = 512;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      ctx.fillStyle = style === 'glass' ? (isLit ? '#091326' : '#163052') : (isLit ? '#1c1917' : '#94a3b8');
      ctx.fillRect(0, 0, W, H);
      const rnd = seededRand(style === 'glass' ? 77 : 203);
      const cols = 8, rows = 20;
      const cw = W / cols, rh = H / rows;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const on = rnd() > 0.36;
          if (isLit && on) {
            ctx.fillStyle = rnd() > 0.38 ? '#fde68a' : (style === 'glass' ? '#38bdf8' : '#fed7aa');
          } else {
            ctx.fillStyle = style === 'glass' ? '#38bdf8' : '#334155';
            ctx.globalAlpha = isLit ? 0.22 : 0.45;
          }
          ctx.fillRect(col * cw + 4, r * rh + 4, cw - 8, rh - 8);
          ctx.globalAlpha = 1;
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    buildingTexCache[key] = tex;
    return tex;
  }

  const signboardTexCache = {};
  function getSignboardTexture(label) {
    const text = (label || 'Địa danh Việt Nam').trim();
    if (signboardTexCache[text]) return signboardTexCache[text];
    const W = 640, H = 160;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      // High-contrast anti-glare highway landmark sign (deep forest emerald + crisp gold border)
      ctx.fillStyle = '#053b2c';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, W - 16, H - 16);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🇻🇳 DI TÍCH - DANH THẮNG VIỆT NAM', W * 0.5, 50);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
      ctx.fillText(text, W * 0.5, 108, W - 48);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    signboardTexCache[text] = tex;
    return tex;
  }

  let cachedHaloTex = null;
  function getGlowHaloTexture() {
    if (cachedHaloTex) return cachedHaloTex;
    const W = 128, H = 128;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.createRadialGradient) {
      const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      g.addColorStop(0.28, 'rgba(255, 255, 255, 0.42)');
      g.addColorStop(0.65, 'rgba(255, 255, 255, 0.08)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    cachedHaloTex = new THREE.CanvasTexture(c);
    return cachedHaloTex;
  }

  // ============================================================================
  // 3. EYE-FRIENDLY GLSL ATMOSPHERIC 3D SKY DOME (Zero Horizon Glare!)
  // ============================================================================
  function createSkyDome() {
    const geo = new THREE.SphereGeometry(1400, 36, 24);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uSkyTop: { value: new THREE.Color('#075985') },
        uSkyMid: { value: new THREE.Color('#0284c7') },
        uSkyBottom: { value: new THREE.Color('#60a5fa') },
        uSunColor: { value: new THREE.Color('#fde68a') },
        // Offset sun to upper-right so it never shines blindingly into the road center!
        uSunDir: { value: new THREE.Vector3(0.58, 0.52, -0.62).normalize() },
        uNight: { value: 0.0 },
        uCloud: { value: 0.2 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uSkyTop;
        uniform vec3 uSkyMid;
        uniform vec3 uSkyBottom;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uNight;
        uniform float uCloud;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uSkyBottom, uSkyMid, smoothstep(0.0, 0.30, h));
          col = mix(col, uSkyTop, smoothstep(0.28, 0.88, h));

          // Gentle natural solar disc & subtle warm aura (never blinding!)
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 24.0) * 0.22 * (1.0 - uNight * 0.85);
          col += uSunColor * smoothstep(0.9982, 0.9996, sunAmt) * 0.78 * (1.0 - uNight * 0.9);

          // Soft shaded 3D cumulus cloud layer
          if (dir.y > 0.05) {
            vec2 uv = dir.xz / (dir.y + 0.22) * 1.85 + vec2(uTime * 0.01, uTime * 0.005);
            float n = noise(uv) * 0.6 + noise(uv * 2.4) * 0.28 + noise(uv * 5.2) * 0.12;
            float cloudMask = smoothstep(0.58 - uCloud * 0.20, 0.86, n) * smoothstep(0.05, 0.22, dir.y);
            vec3 cloudShade = mix(vec3(0.76, 0.82, 0.90), vec3(0.92, 0.95, 0.98), smoothstep(0.55, 0.85, n));
            vec3 cloudCol = mix(cloudShade, uSunColor * 0.88, 0.18) * (1.0 - uNight * 0.80);
            col = mix(col, cloudCol, cloudMask * (0.45 + uCloud * 0.32));
          }

          // Twinkling night stars
          if (uNight > 0.25 && dir.y > 0.06) {
            vec2 suv = floor(dir.xz / (dir.y + 0.35) * 240.0);
            float st = hash(suv);
            if (st > 0.994) {
              float twinkle = 0.55 + 0.45 * sin(uTime * 3.5 + st * 90.0);
              col += vec3(0.9, 0.95, 1.0) * twinkle * uNight * 0.95;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    return mesh;
  }

  // ============================================================================
  // 4. ZERO-LAG GPU GEOMETRY MERGER, LICENSE PLATES & GPU ROAD CURVE SHADER
  // ============================================================================
  const sharedVertexColMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.18,
    envMapIntensity: 0.35,
  });
  const sharedGlowVertexMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
  });

  function hasDynamicAncestor(node, stopRoot) {
    let cur = node;
    while (cur && cur !== stopRoot) {
      if (cur.userData && cur.userData.keepDynamic) return true;
      cur = cur.parent;
    }
    return false;
  }

  function optimizeStaticGroup(rootGroup, castShadows = true) {
    if (!rootGroup) return rootGroup;
    rootGroup.updateMatrixWorld(true);
    const invRoot = new THREE.Matrix4().copy(rootGroup.matrixWorld).invert();

    const buckets = new Map();
    const toRemove = [];

    rootGroup.traverse((child) => {
      if (!child.isMesh || child === rootGroup) return;
      if (hasDynamicAncestor(child, rootGroup)) return;
      const mat = child.material;
      if (!mat || mat.transparent) return;

      const srcGeo = child.geometry;
      if (!srcGeo || !srcGeo.attributes || !srcGeo.attributes.position) return;

      const geo = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
      const relMat = new THREE.Matrix4().multiplyMatrices(invRoot, child.matrixWorld);
      geo.applyMatrix4(relMat);
      if (!geo.attributes.normal) geo.computeVertexNormals();

      const hasTex = !!(mat.map || mat.emissiveMap || mat.normalMap);
      const isBasic = !!mat.isMeshBasicMaterial;
      const key = hasTex ? ('tex:' + mat.uuid) : (isBasic ? 'vcol_basic' : 'vcol_std');

      if (!buckets.has(key)) {
        buckets.set(key, {
          hasTex,
          material: hasTex ? mat : (isBasic ? sharedGlowVertexMat : sharedVertexColMat),
          positions: [],
          normals: [],
          uvs: [],
          colors: [],
          totalVerts: 0,
        });
      }

      const b = buckets.get(key);
      const posArr = geo.attributes.position.array;
      const normArr = geo.attributes.normal.array;
      const vCount = posArr.length / 3;
      b.positions.push(posArr);
      b.normals.push(normArr);
      b.totalVerts += vCount;

      if (hasTex) {
        const uvAttr = geo.attributes.uv;
        b.uvs.push(uvAttr ? uvAttr.array : new Float32Array(vCount * 2));
      } else {
        const c = mat.color || new THREE.Color(0xffffff);
        const colArr = new Float32Array(vCount * 3);
        for (let i = 0; i < vCount; i++) {
          colArr[i * 3] = c.r;
          colArr[i * 3 + 1] = c.g;
          colArr[i * 3 + 2] = c.b;
        }
        b.colors.push(colArr);
      }

      geo.dispose();
      toRemove.push(child);
    });

    for (const child of toRemove) {
      if (child.parent) child.parent.remove(child);
    }

    // Prune empty static subgroups
    for (let i = rootGroup.children.length - 1; i >= 0; i--) {
      const ch = rootGroup.children[i];
      if (!ch.isMesh && (!ch.userData || !ch.userData.keepDynamic) && ch.children.length === 0) {
        rootGroup.remove(ch);
      }
    }

    for (const b of buckets.values()) {
      if (b.totalVerts === 0) continue;
      const merged = new THREE.BufferGeometry();
      const posOut = new Float32Array(b.totalVerts * 3);
      const normOut = new Float32Array(b.totalVerts * 3);
      let off3 = 0;
      for (let i = 0; i < b.positions.length; i++) {
        posOut.set(b.positions[i], off3);
        normOut.set(b.normals[i], off3);
        off3 += b.positions[i].length;
      }
      merged.setAttribute('position', new THREE.BufferAttribute(posOut, 3));
      merged.setAttribute('normal', new THREE.BufferAttribute(normOut, 3));

      if (b.hasTex) {
        const uvOut = new Float32Array(b.totalVerts * 2);
        let off2 = 0;
        for (let i = 0; i < b.uvs.length; i++) {
          uvOut.set(b.uvs[i], off2);
          off2 += b.uvs[i].length;
        }
        merged.setAttribute('uv', new THREE.BufferAttribute(uvOut, 2));
      } else {
        const colOut = new Float32Array(b.totalVerts * 3);
        let offC = 0;
        for (let i = 0; i < b.colors.length; i++) {
          colOut.set(b.colors[i], offC);
          offC += b.colors[i].length;
        }
        merged.setAttribute('color', new THREE.BufferAttribute(colOut, 3));
      }

      merged.computeBoundingSphere();
      const mergedMesh = new THREE.Mesh(merged, b.material);
      mergedMesh.castShadow = castShadows && b.material !== sharedGlowVertexMat;
      mergedMesh.receiveShadow = true;
      rootGroup.add(mergedMesh);
    }

    return rootGroup;
  }

  const plateCache = {};
  function getLicensePlateTexture(code = '51K-888.88') {
    if (plateCache[code]) return plateCache[code];
    const c = makeCanvas(256, 64);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 256, 64);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.strokeRect(3, 3, 250, 58);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(6, 6, 32, 52);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VN', 22, 40);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
      ctx.fillText(code, 144, 44);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    plateCache[code] = tex;
    return tex;
  }

  function drawFivePointStar(ctx, cx, cy, outerR, innerR, fillStyle) {
    if (!ctx || !ctx.beginPath) return;
    ctx.save();
    ctx.fillStyle = fillStyle || '#ffff00';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let cachedVNFlagTex = null;
  function getVietnamFlagTexture() {
    if (cachedVNFlagTex) return cachedVNFlagTex;
    const W = 512, H = 340;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      // Vivid crimson silk background (#da251d) + subtle rippling cloth shading
      ctx.fillStyle = '#da251d';
      ctx.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 8) {
        const wave = Math.sin((x / W) * Math.PI * 4);
        ctx.fillStyle = wave > 0 ? `rgba(255,255,255,${wave * 0.09})` : `rgba(0,0,0,${-wave * 0.14})`;
        ctx.fillRect(x, 0, 8, H);
      }
      // Crisp, mathematically exact 5-pointed golden star (#ffff00) centered on the red flag!
      drawFivePointStar(ctx, W * 0.5, H * 0.52, H * 0.30, H * 0.30 * 0.382, '#ffff00');
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    cachedVNFlagTex = tex;
    return tex;
  }

  const gateTexCache = {};
  function getProvinceGateTexture(kind, provName) {
    const cleanProv = (provName || 'Tỉnh Việt Nam').trim();
    const upperProv = cleanProv.toUpperCase();
    const hasPrefix = upperProv.startsWith('TỈNH ') || upperProv.startsWith('THÀNH PHỐ ');
    const displayProv = hasPrefix ? upperProv : ('TỈNH ' + upperProv);
    const key = kind + ':' + displayProv;
    if (gateTexCache[key]) return gateTexCache[key];

    const W = 1024, H = 220;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      const isWelcome = kind !== 'farewell';
      ctx.fillStyle = isWelcome ? '#88131b' : '#083a52';
      ctx.fillRect(0, 0, W, H);

      // Double ornamental golden border
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, W - 20, H - 20);
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      // Flanking 5-pointed golden stars on left & right of gate banner
      drawFivePointStar(ctx, 74, H * 0.5, 30, 11.5, '#ffff00');
      drawFivePointStar(ctx, W - 74, H * 0.5, 30, 11.5, '#ffff00');

      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 28px "Segoe UI", Arial, sans-serif';
      if (isWelcome) {
        ctx.fillText('✦ KÍNH CHÀO QUÝ KHÁCH ✦', W * 0.5, 72);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 38px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`CHÀO MỪNG ĐẾN VỚI ĐỊA PHẬN ${displayProv}`, W * 0.5, 138, W - 210);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
        ctx.fillText('CHÚC QUÝ KHÁCH THƯỢNG LỘ BÌNH AN!', W * 0.5, 180);
      } else {
        ctx.fillText(`✦ TẠM BIỆT ĐỊA PHẬN ${displayProv} ✦`, W * 0.5, 74, W - 210);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 40px "Segoe UI", Arial, sans-serif';
        ctx.fillText('XIN TẠM BIỆT & HẸN GẶP LẠI QUÝ KHÁCH!', W * 0.5, 138, W - 210);
        ctx.fillStyle = '#bae6fd';
        ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
        ctx.fillText('CHÚC QUÝ KHÁCH VẠN DẶM BÌNH AN!', W * 0.5, 180);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    gateTexCache[key] = tex;
    return tex;
  }

  let cachedContactShadow = null;
  function getContactShadowTexture() {
    if (cachedContactShadow) return cachedContactShadow;
    const W = 128, H = 128;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.createRadialGradient) {
      const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
      g.addColorStop(0, 'rgba(2, 6, 16, 0.78)');
      g.addColorStop(0.55, 'rgba(2, 6, 16, 0.45)');
      g.addColorStop(0.85, 'rgba(2, 6, 16, 0.12)');
      g.addColorStop(1, 'rgba(2, 6, 16, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    cachedContactShadow = new THREE.CanvasTexture(c);
    return cachedContactShadow;
  }

  // CPU elevation helper matching the GPU uRoadHill vertex curve
  function hillOffsetAtZ(z3d, hillStrength) {
    if (!hillStrength) return 0;
    const d = Math.max(0, -z3d);
    return hillStrength * (0.5 - 0.5 * Math.cos(d * 0.025));
  }

  // GPU Vertex Shader Road Curvature + Hill Elevation Deformation
  function attachRoadCurveShader(material, curveUniform, hillUniform) {
    const hUniform = hillUniform || { value: 0 };
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uRoadCurve = curveUniform;
      shader.uniforms.uRoadHill = hUniform;
      shader.vertexShader = 'uniform float uRoadCurve;\nuniform float uRoadHill;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float curveDist = max(0.0, -transformed.z);
         transformed.x += uRoadCurve * (curveDist * curveDist) * 0.00115;
         transformed.y += uRoadHill * (0.5 - 0.5 * cos(curveDist * 0.025));`
      );
    };
    material.customProgramCacheKey = () => 'road_curve_hill_v2';
    return material;
  }

  // GPU Wind Sway Shader for Flags & Foliage (Zero CPU cost!)
  const sharedWindTime = { value: 0 };

  function updateWindTime(timeSec, windStrength) {
    sharedWindTime.value = timeSec * (1.0 + (windStrength || 0) * 0.6);
  }

  function attachWindSwayShader(material, amp, isFlag) {
    if (!material) return material;
    const a = typeof amp === 'number' ? amp : 0.08;
    const flagMode = !!isFlag;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = sharedWindTime;
      shader.uniforms.uWindAmp = { value: a };
      shader.vertexShader = 'uniform float uWindTime;\nuniform float uWindAmp;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        flagMode
          ? `#include <begin_vertex>
             float flagWave = sin(uWindTime * 4.6 + transformed.x * 3.2 + transformed.z * 2.4) * uWindAmp;
             transformed.z += flagWave;
             transformed.y += flagWave * 0.35;`
          : `#include <begin_vertex>
             float leafHeight = clamp(transformed.y * 0.22, 0.0, 1.5);
             float leafSway = sin(uWindTime * 2.1 + transformed.x * 0.45 + transformed.z * 0.45) * uWindAmp * leafHeight;
             transformed.x += leafSway;
             transformed.z += leafSway * 0.45;`
      );
    };
    material.customProgramCacheKey = () => `wind_sway_${flagMode ? 'flag' : 'leaf'}_${a.toFixed(2)}`;
    return material;
  }

  const fxTexCache = {};

  function getCloudPuffTexture() {
    const key = 'cloud_puff';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.createRadialGradient === 'function') {
      const lobes = [[64, 66, 52], [42, 74, 34], [88, 72, 36], [62, 50, 38]];
      for (const [lx, ly, lr] of lobes) {
        const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, lr);
        g.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        g.addColorStop(0.55, 'rgba(241, 245, 249, 0.55)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    fxTexCache[key] = tex;
    return tex;
  }

  function getRainbowTexture() {
    const key = 'rainbow_arch';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(256, 128);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.createRadialGradient === 'function') {
      const g = ctx.createRadialGradient(128, 128, 74, 128, 128, 122);
      g.addColorStop(0.0, 'rgba(255,255,255,0)');
      g.addColorStop(0.12, 'rgba(139,92,246,0.34)');
      g.addColorStop(0.28, 'rgba(59,130,246,0.42)');
      g.addColorStop(0.45, 'rgba(34,197,94,0.45)');
      g.addColorStop(0.62, 'rgba(250,204,21,0.48)');
      g.addColorStop(0.78, 'rgba(249,115,22,0.45)');
      g.addColorStop(0.90, 'rgba(239,68,68,0.40)');
      g.addColorStop(1.0, 'rgba(239,68,68,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 128);
    }
    const tex = new THREE.CanvasTexture(c);
    fxTexCache[key] = tex;
    return tex;
  }

  function getSunbeamTexture() {
    const key = 'sunbeam_shaft';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(128, 256);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.createRadialGradient === 'function') {
      // Soft elliptical volumetric beam fading completely to 0 alpha before all 4 quad edges
      if (typeof ctx.save === 'function') ctx.save();
      if (typeof ctx.scale === 'function') ctx.scale(1, 2);
      const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 58);
      g.addColorStop(0.0, 'rgba(255, 250, 224, 0.42)');
      g.addColorStop(0.35, 'rgba(254, 240, 178, 0.22)');
      g.addColorStop(0.75, 'rgba(254, 240, 178, 0.05)');
      g.addColorStop(1.0, 'rgba(255, 248, 220, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      if (typeof ctx.restore === 'function') ctx.restore();
    }
    const tex = new THREE.CanvasTexture(c);
    fxTexCache[key] = tex;
    return tex;
  }

  function getSmokePuffTexture() {
    const key = 'smoke_puff';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(96, 96);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.createRadialGradient === 'function') {
      const g = ctx.createRadialGradient(48, 48, 4, 48, 48, 46);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.5, 'rgba(226,232,240,0.42)');
      g.addColorStop(1, 'rgba(226,232,240,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 96, 96);
    }
    const tex = new THREE.CanvasTexture(c);
    fxTexCache[key] = tex;
    return tex;
  }

  // Alpha-Cutout Tropical Palm Frond Card Texture (Feathery Pinnate Leaflets for GPU InstancedMesh!)
  function getPalmFrondAlphaTexture() {
    const key = 'palm_frond_alpha';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.beginPath === 'function') {
      // Central arching rachis stem
      ctx.strokeStyle = '#65a30d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(128, 250);
      ctx.quadraticCurveTo(128, 128, 128, 12);
      ctx.stroke();

      // Radiating sharp pinnate leaflets on left & right sides
      for (let i = 0; i < 19; i++) {
        const t = i / 18;
        const y = 236 - t * 212;
        const reach = (Math.sin(t * Math.PI * 0.92) * 0.85 + 0.15) * 110;
        [-1, 1].forEach((side) => {
          ctx.fillStyle = i % 3 === 0 ? '#15803d' : (i % 2 === 0 ? '#16a34a' : '#4d7c0f');
          ctx.beginPath();
          ctx.moveTo(128, y + 3);
          ctx.quadraticCurveTo(128 + side * reach * 0.55, y - 16, 128 + side * reach, y - 4 + t * 14);
          ctx.quadraticCurveTo(128 + side * reach * 0.5, y + 4, 128, y - 2);
          ctx.closePath();
          ctx.fill();
        });
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    fxTexCache[key] = tex;
    return tex;
  }

  // Alpha-Cutout Broadleaf / Tram Tree Foliage Card Texture (Clustered Organic Leaves!)
  function getTreeFoliageAlphaTexture() {
    const key = 'tree_foliage_alpha';
    if (fxTexCache[key]) return fxTexCache[key];
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    if (ctx && typeof ctx.beginPath === 'function') {
      const rnd = seededRand(8412);
      // Woody twig branches from base
      ctx.strokeStyle = '#4a3222';
      ctx.lineWidth = 5;
      [[-45, 72], [0, 42], [48, 78], [-68, 126], [66, 120]].forEach(([dx, ty]) => {
        ctx.beginPath();
        ctx.moveTo(128, 242);
        ctx.quadraticCurveTo(128 + dx * 0.4, 175, 128 + dx, ty);
        ctx.stroke();
      });

      const greens = ['#14532d', '#166534', '#15803d', '#228b22', '#2ea043', '#4d7c0f'];
      for (let i = 0; i < 110; i++) {
        const ang = rnd() * Math.PI * 2;
        const rad = Math.pow(rnd(), 0.65) * 96;
        const lx = 128 + Math.cos(ang) * rad;
        const ly = 118 + Math.sin(ang) * rad * 0.92;
        if (ly > 230 || ly < 16 || lx < 14 || lx > 242) continue;
        const lw = 11 + rnd() * 11;
        const lh = 6 + rnd() * 6;
        ctx.fillStyle = greens[Math.floor((1 - (ly / 256)) * 3 + rnd() * 3) % greens.length];
        if (typeof ctx.save === 'function') {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(ang + (rnd() - 0.5) * 0.8);
          ctx.beginPath();
          ctx.moveTo(-lw, 0);
          ctx.quadraticCurveTo(0, -lh, lw, 0);
          ctx.quadraticCurveTo(0, lh, -lw, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    fxTexCache[key] = tex;
    return tex;
  }

  // Alpha-Cutout Arching Wild Grass & Weed Tuft Texture (for seamless road-edge & monument base blending!)
  function getGrassTuftAlphaTexture() {
    const key = 'grass_tuft_alpha';
    if (fxTexCache[key]) return fxTexCache[key];
    const W = 256, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    const rnd = seededRand(9141);
    if (ctx && ctx.fillRect) {
      if (typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, W, H);
      const greens = ['#1f3d1a', '#2e5822', '#3f6e27', '#55842f', '#6b8e36', '#7e8438'];
      const bladeCount = 34;
      for (let i = 0; i < bladeCount; i++) {
        const bx = 28 + rnd() * (W - 56);
        const by = H - 6 - rnd() * 14;
        const lean = (bx / W - 0.5) * 145 + (rnd() - 0.5) * 58;
        const tipX = Math.max(8, Math.min(W - 8, bx + lean));
        const tipY = 22 + rnd() * 110;
        const ctrlX = bx + lean * 0.45;
        const ctrlY = (by + tipY) * 0.48;
        const halfBase = 5 + rnd() * 6;
        ctx.fillStyle = greens[i % greens.length];
        if (typeof ctx.beginPath === 'function' && typeof ctx.quadraticCurveTo === 'function') {
          ctx.beginPath();
          ctx.moveTo(bx - halfBase, by);
          ctx.quadraticCurveTo(ctrlX - halfBase * 0.35, ctrlY, tipX, tipY);
          ctx.quadraticCurveTo(ctrlX + halfBase * 0.55, ctrlY + 6, bx + halfBase, by);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Subtle dark root-base shadow mass + tiny dried wildflower specks
      if (typeof ctx.createLinearGradient === 'function') {
        const rootGrad = ctx.createLinearGradient(0, H - 54, 0, H);
        rootGrad.addColorStop(0, 'rgba(20, 32, 14, 0)');
        rootGrad.addColorStop(1, 'rgba(18, 28, 12, 0.72)');
        ctx.fillStyle = rootGrad;
        ctx.fillRect(24, H - 54, W - 48, 54);
      }
      for (let f = 0; f < 6; f++) {
        ctx.fillStyle = f % 2 === 0 ? '#eab308' : '#f1f5f9';
        ctx.fillRect(45 + rnd() * (W - 90), 56 + rnd() * 90, 4, 4);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    fxTexCache[key] = tex;
    return tex;
  }

  // Weathered Concrete Jersey-Barrier Texture (Expansion joints, base moss/soil grime, rainwater streaks, cracks!)
  function getWeatheredBarrierTexture() {
    const key = 'weathered_barrier_tex';
    if (fxTexCache[key]) return fxTexCache[key];
    const W = 256, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    const rnd = seededRand(5521);
    if (ctx && ctx.fillRect) {
      ctx.fillStyle = '#a8a69e';
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 2200; i++) {
        const v = 132 + Math.floor(rnd() * 52);
        ctx.fillStyle = `rgb(${v},${v - 2},${v - 7})`;
        ctx.fillRect(rnd() * W, rnd() * H, 2 + rnd() * 3, 2 + rnd() * 3);
      }
      // Vertical weathering & rainwater streaks
      for (let s = 0; s < 38; s++) {
        const sx = rnd() * W;
        const sh = 35 + rnd() * 140;
        ctx.fillStyle = s % 3 === 0 ? 'rgba(52, 62, 40, 0.24)' : 'rgba(54, 52, 46, 0.20)';
        ctx.fillRect(sx, rnd() * (H - sh), 2 + rnd() * 5, sh);
      }
      // Base soil / moss grime gradient along the bottom (UV v=0 is bottom of barrier profile)
      if (typeof ctx.createLinearGradient === 'function') {
        const gBase = ctx.createLinearGradient(0, H * 0.62, 0, H);
        gBase.addColorStop(0, 'rgba(42, 48, 30, 0)');
        gBase.addColorStop(0.55, 'rgba(52, 58, 34, 0.42)');
        gBase.addColorStop(1, 'rgba(34, 38, 24, 0.78)');
        ctx.fillStyle = gBase;
        ctx.fillRect(0, H * 0.62, W, H * 0.38);
      }
      // Expansion-joint concrete seams & chipped cracks
      for (let j = 32; j < W; j += 64) {
        ctx.fillStyle = 'rgba(30, 32, 34, 0.65)';
        ctx.fillRect(j, 0, 3, H);
        ctx.fillStyle = 'rgba(220, 218, 210, 0.35)';
        ctx.fillRect(j + 3, 0, 2, H);
      }
      if (typeof ctx.beginPath === 'function' && typeof ctx.moveTo === 'function' && typeof ctx.lineTo === 'function' && typeof ctx.stroke === 'function') {
        for (let k = 0; k < 6; k++) {
          let cx = rnd() * W;
          let cy = H * (0.45 + rnd() * 0.5);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          for (let seg = 0; seg < 4; seg++) {
            cx += (rnd() - 0.5) * 18;
            cy -= 8 + rnd() * 16;
            ctx.lineTo(cx, cy);
          }
          ctx.strokeStyle = 'rgba(32, 34, 30, 0.55)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(24, 1);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    fxTexCache[key] = tex;
    return tex;
  }

  // Hybrid Architectural Landmark Elevation Facades (Arches, Louvers, Masonry, Stained Glass!)
  function getLandmarkFacadeTexture(kind) {
    const key = 'lm_facade_' + kind;
    if (fxTexCache[key]) return fxTexCache[key];
    const W = 512, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    if (ctx && ctx.fillRect) {
      if (kind === 'cho_ben_thanh') {
        ctx.fillStyle = '#f3e5c2';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(0, 0, W, 18);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(0, 20, W, 8);
        for (let b = 0; b < 6; b++) {
          const bx = 24 + b * 82;
          ctx.fillStyle = '#451a03';
          ctx.fillRect(bx, 118, 46, 134);
          if (typeof ctx.beginPath === 'function') {
            ctx.beginPath();
            ctx.arc(bx + 23, 118, 23, Math.PI, 0);
            ctx.fill();
          }
          ctx.strokeStyle = '#9a3412';
          ctx.lineWidth = 4;
          ctx.strokeRect(bx - 3, 52, 52, 46);
          ctx.fillStyle = '#7c2d12';
          for (let lv = 58; lv < 94; lv += 8) ctx.fillRect(bx + 2, lv, 42, 4);
        }
      } else if (kind === 'nha_tho_duc_ba') {
        ctx.fillStyle = '#9f361e';
        ctx.fillRect(0, 0, W, H);
        for (let y = 0; y < H; y += 16) {
          ctx.fillStyle = y % 32 === 0 ? 'rgba(69,10,10,0.35)' : 'rgba(255,214,190,0.12)';
          ctx.fillRect(0, y, W, 2);
        }
        for (let w = 0; w < 5; w++) {
          const wx = 32 + w * 96;
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(wx, 82, 44, 152);
          ctx.fillStyle = '#fde68a';
          ctx.fillRect(wx + 8, 92, 28, 76);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 4;
          ctx.strokeRect(wx, 82, 44, 152);
        }
      } else if (kind === 'dinh_doc_lap') {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f1f5f9';
        for (let x = 8; x < W; x += 22) {
          ctx.fillRect(x, 10, 8, H - 20);
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(x + 8, 10, 3, H - 20);
          ctx.fillStyle = '#f1f5f9';
        }
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(0, 0, W, 16);
        ctx.fillRect(0, H - 16, W, 16);
      } else {
        // ngo_mon_hue or traditional imperial stone citadel
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        for (let y = 0; y < H; y += 32) {
          ctx.fillStyle = (y / 32) % 2 === 0 ? '#748294' : '#64748b';
          ctx.fillRect(0, y, W, 30);
          for (let x = ((y / 32) % 2) * 32; x < W; x += 64) ctx.strokeRect(x, y, 64, 32);
        }
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(W * 0.38, 74, W * 0.24, H - 74);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(W * 0.38, 74, W * 0.24, H - 74);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    fxTexCache[key] = tex;
    return tex;
  }

  window.GameMaps = {
    MAPS,
    MAP_ORDER,
    WEATHERS,
    WEATHER_ORDER,
    SEASONS,
    SEASON_ORDER,
    TIME_STAGES,
    evaluateDayLighting,
  };

  window.GamePBR = {
    createAsphaltTextures,
    createWaterNormalTexture,
    getGroundTexture,
    getGroundNormalTexture,
    getGroundRoughnessTexture,
    getSurfaceTexture,
    getSurfaceNormalTexture,
    getSurfaceRoughnessTexture,
    getBuildingWindowTexture,
    getSignboardTexture,
    getGlowHaloTexture,
    getVietnamFlagTexture,
    getProvinceGateTexture,
    getContactShadowTexture,
    getCloudPuffTexture,
    getRainbowTexture,
    getSunbeamTexture,
    getSmokePuffTexture,
    getPalmFrondAlphaTexture,
    getTreeFoliageAlphaTexture,
    getGrassTuftAlphaTexture,
    getWeatheredBarrierTexture,
    getLandmarkFacadeTexture,
    createSkyDome,
    optimizeStaticGroup,
    getLicensePlateTexture,
    hillOffsetAtZ,
    attachRoadCurveShader,
    attachWindSwayShader,
    updateWindTime,
  };
})();
