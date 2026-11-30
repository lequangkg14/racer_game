(function () {
  const MAPS = {
    beach: {
      id: 'beach',
      name: 'Đường biển',
      roadColor: '#374151',
      roadShoulder: '#d97706',
      laneLine: '#fef08a',
      edgeLine: '#ffffff',
      leftGround: '#e6c58b',
      rightGround: '#0284c7',
      chaseGroundLeft: '#dfba7c',
      chaseGroundLeftAlt: '#d4ac6d',
      chaseGroundRight: '#0369a1',
      innerProps: ['palm', 'umbrella', 'surfboard', 'cliff_rock', 'shrub_hedge', 'speed_sign'],
      midProps: ['palm_cluster', 'tiki', 'lifeguard', 'palm'],
      outerProps: ['beach_villa', 'palm_cluster', 'tiki', 'palm', 'coconut_stand', 'beach_bar'],
      detailProps: ['beach_chair', 'coconut_stand', 'sand_castle', 'pedestrian', 'shrub_hedge', 'beach_chair'],
      zones: [
        { name: 'Khu Resort Ven Biển', ground: '#e2bd7f', groundAlt: '#d4ac6d', outer: ['beach_villa', 'palm_cluster', 'beach_bar', 'ferris_wheel'], detail: ['beach_chair', 'pedestrian', 'coconut_stand'] },
        { name: 'Bãi Tắm & Phố Biển', ground: '#f0cf93', groundAlt: '#e0bc7b', outer: ['tiki', 'beach_bar', 'umbrella', 'coconut_stand'], detail: ['umbrella', 'sand_castle', 'beach_chair', 'surfboard', 'pedestrian'] },
        { name: 'Đèo Đá Ven Biển', ground: '#a89274', groundAlt: '#8c775c', outer: ['cliff_rock', 'palm_cluster', 'wind_turbine', 'lifeguard'], detail: ['cliff_rock', 'shrub_hedge', 'surfboard'] },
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
      chaseGroundLeft: '#1b431f',
      chaseGroundLeftAlt: '#163819',
      chaseGroundRight: '#183c1c',
      innerProps: ['bush_fern', 'wildflower_patch', 'shrub_hedge', 'rock_flowers', 'ranger_sign', 'speed_sign'],
      midProps: ['pine', 'oak', 'autumn_tree', 'pine'],
      outerProps: ['pine', 'oak', 'birch', 'cabin', 'autumn_tree', 'campsite'],
      detailProps: ['fallen_log', 'mushroom_patch', 'bush_fern', 'wildflower_patch', 'deer', 'rock_flowers'],
      zones: [
        { name: 'Rừng Thông Xanh Sâu', ground: '#143819', groundAlt: '#0f2b13', outer: ['pine', 'pine', 'waterfall_rock', 'cabin'], detail: ['bush_fern', 'fallen_log', 'mushroom_patch'] },
        { name: 'Thung Lũng Lá Đỏ & Cắm Trại', ground: '#4a3316', groundAlt: '#3b2710', outer: ['autumn_tree', 'autumn_tree', 'campsite', 'waterfall_rock'], detail: ['wildflower_patch', 'rock_flowers', 'deer'] },
        { name: 'Cao Nguyên Bạch Dương', ground: '#1f3b35', groundAlt: '#172e29', outer: ['birch', 'birch', 'cabin', 'wind_turbine'], detail: ['deer', 'mushroom_patch', 'fallen_log', 'bush_fern'] },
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
      chaseGroundLeft: '#1e293b',
      chaseGroundLeftAlt: '#172030',
      chaseGroundRight: '#1e293b',
      innerProps: ['lamp', 'parked_car', 'fire_hydrant', 'bollard_post', 'traffic_light', 'tree_planter', 'shrub_hedge'],
      midProps: ['bus_stop', 'neon_board', 'city_mall', 'cafe_storefront', 'utility_pole', 'speed_sign'],
      outerProps: ['building', 'glass_tower', 'city_mall', 'glass_tower', 'building'],
      detailProps: ['news_kiosk', 'bike_rack', 'pedestrian', 'trash_bin', 'pedestrian', 'tree_planter', 'parked_moto'],
      zones: [
        { name: 'Khu Tài Chính Tháp Kính', ground: '#17253a', groundAlt: '#101b2c', outer: ['glass_tower', 'billboard_led', 'glass_tower', 'building'], detail: ['tree_planter', 'pedestrian', 'news_kiosk'] },
        { name: 'Phố Thương Mại & Cà Phê', ground: '#2a2433', groundAlt: '#201b28', outer: ['city_mall', 'cafe_storefront', 'billboard_led', 'building'], detail: ['pedestrian', 'bike_rack', 'parked_moto', 'news_kiosk'] },
        { name: 'Đại Lộ Đêm Neon', ground: '#19132b', groundAlt: '#110c20', outer: ['neon_board', 'billboard_led', 'ferris_wheel', 'glass_tower'], detail: ['parked_moto', 'trash_bin', 'pedestrian', 'lamp'] },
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
      chaseGroundLeft: '#644830',
      chaseGroundLeftAlt: '#583e28',
      chaseGroundRight: '#644830',
      innerProps: ['lantern', 'flower_wall', 'cafe_table', 'bollard_post', 'shrub_hedge'],
      midProps: ['old_house', 'lantern', 'flower_wall', 'old_house', 'banyan_tree'],
      outerProps: ['old_house', 'old_temple', 'old_house', 'banyan_tree'],
      detailProps: ['street_vendor', 'cyclo', 'parked_moto', 'pedestrian', 'flower_pot', 'parked_moto', 'pedestrian', 'trash_bin'],
      zones: [
        { name: 'Phố Ẩm Thực & Xe Đẩy', ground: '#6b4c30', groundAlt: '#5c4026', outer: ['old_house', 'old_house', 'flower_wall'], detail: ['street_vendor', 'cafe_table', 'pedestrian', 'parked_moto'] },
        { name: 'Khu Đền Chùa & Cây Đa Cổ', ground: '#4a452d', groundAlt: '#3b3722', outer: ['old_temple', 'banyan_tree', 'stone_bridge_arch', 'old_house'], detail: ['flower_pot', 'cyclo', 'pedestrian'] },
        { name: 'Phố Đèn Lồng & Xích Lô', ground: '#593622', groundAlt: '#472a1a', outer: ['old_house', 'stone_bridge_arch', 'lantern', 'old_temple'], detail: ['cyclo', 'street_vendor', 'flower_pot', 'lantern'] },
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
      chaseGroundLeft: '#2b2234',
      chaseGroundLeftAlt: '#241c2c',
      chaseGroundRight: '#2b2234',
      innerProps: ['vending', 'utility_pole', 'parked_car', 'jp_lantern_pole', 'jp_sign', 'bollard_post'],
      midProps: ['sakura', 'torii', 'jp_house', 'konbini', 'sakura', 'stone_lantern'],
      outerProps: ['jp_house', 'sakura', 'bamboo', 'konbini', 'jp_house', 'sakura', 'bamboo'],
      detailProps: ['stone_lantern', 'pedestrian', 'bike_rack', 'flower_pot', 'vending', 'parked_moto'],
      zones: [
        { name: 'Phố Cổ Machiya & Cổng Đền', ground: '#342630', groundAlt: '#291d25', outer: ['jp_house', 'torii', 'shrine_bell', 'sakura'], detail: ['stone_lantern', 'flower_pot', 'pedestrian'] },
        { name: 'Rừng Tre & Đại Lộ Anh Đào', ground: '#1e3326', groundAlt: '#16271d', outer: ['bamboo', 'sakura', 'shrine_bell', 'bamboo'], detail: ['stone_lantern', 'bike_rack', 'pedestrian'] },
        { name: 'Phố Đêm & Cửa Hàng 24H', ground: '#1d1b2e', groundAlt: '#151324', outer: ['konbini', 'jp_sign', 'konbini', 'jp_house'], detail: ['vending', 'parked_moto', 'pedestrian', 'bike_rack'] },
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
      chaseGroundLeft: '#166534',
      chaseGroundLeftAlt: '#14532d',
      chaseGroundRight: '#15803d',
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
    day: {
      id: 'day',
      name: 'Ban ngày',
      skyTop: '#0369a1',
      skyMid: '#38bdf8',
      skyBottom: '#bae6fd',
      skyRim: '#f0f9ff',
      ambientOverlay: null,
      headlights: false,
      rain: false,
    },
    sunset: {
      id: 'sunset',
      name: 'Hoàng hôn',
      skyTop: '#31105f',
      skyMid: '#9d174d',
      skyBottom: '#fb923c',
      skyRim: '#fde68a',
      ambientOverlay: 'rgba(249, 115, 22, 0.14)',
      headlights: true,
      headlightAlpha: 0.5,
      rain: false,
    },
    night: {
      id: 'night',
      name: 'Ban đêm',
      skyTop: '#020617',
      skyMid: '#0f172a',
      skyBottom: '#1e1b4b',
      skyRim: '#312e81',
      ambientOverlay: 'rgba(2, 6, 23, 0.48)',
      headlights: true,
      headlightAlpha: 0.95,
      rain: false,
    },
    rain: {
      id: 'rain',
      name: 'Mưa',
      skyTop: '#0f172a',
      skyMid: '#334155',
      skyBottom: '#64748b',
      skyRim: '#94a3b8',
      ambientOverlay: 'rgba(15, 23, 42, 0.28)',
      headlights: true,
      headlightAlpha: 0.65,
      rain: true,
      snow: false,
    },
    snow: {
      id: 'snow',
      name: 'Tuyết rơi',
      skyTop: '#475569',
      skyMid: '#94a3b8',
      skyBottom: '#cbd5e1',
      skyRim: '#f1f5f9',
      ambientOverlay: 'rgba(226, 232, 240, 0.14)',
      headlights: true,
      headlightAlpha: 0.45,
      rain: false,
      snow: true,
    },
  };

  const WEATHER_ORDER = ['day', 'sunset', 'night', 'rain', 'snow'];

  const SEASONS = {
    spring: { id: 'spring', name: 'Xuân', icon: '🌸', groundTint: 'rgba(74, 222, 128, 0.08)', snow: false },
    summer: { id: 'summer', name: 'Hạ', icon: '☀️', groundTint: 'rgba(254, 240, 138, 0.06)', snow: false },
    autumn: { id: 'autumn', name: 'Thu', icon: '🍁', groundTint: 'rgba(217, 119, 6, 0.22)', snow: false },
    winter: { id: 'winter', name: 'Đông', icon: '❄️', groundTint: null, snow: true },
  };
  const SEASON_ORDER = ['spring', 'summer', 'autumn', 'winter'];

  // Continuous 7-stage real-time Day/Night cycle
  const TIME_STAGES = [
    { id: 'dawn', name: 'Bình minh', skyTop: '#312e81', skyMid: '#c084fc', skyBottom: '#fda4af', skyRim: '#fef3c7', darkness: 0.22, warmGlow: 0.26, headlights: true, hlAlpha: 0.42 },
    { id: 'morning', name: 'Nắng sáng', skyTop: '#0284c7', skyMid: '#38bdf8', skyBottom: '#bae6fd', skyRim: '#fef9c3', darkness: 0.0, warmGlow: 0.14, headlights: false, hlAlpha: 0.0 },
    { id: 'noon', name: 'Trưa', skyTop: '#0369a1', skyMid: '#0ea5e9', skyBottom: '#7dd3fc', skyRim: '#f0f9ff', darkness: 0.0, warmGlow: 0.06, headlights: false, hlAlpha: 0.0 },
    { id: 'afternoon', name: 'Chiều', skyTop: '#1d4ed8', skyMid: '#60a5fa', skyBottom: '#fde68a', skyRim: '#fed7aa', darkness: 0.05, warmGlow: 0.18, headlights: false, hlAlpha: 0.0 },
    { id: 'sunset', name: 'Hoàng hôn', skyTop: '#31105f', skyMid: '#9d174d', skyBottom: '#fb923c', skyRim: '#fde68a', darkness: 0.22, warmGlow: 0.34, headlights: true, hlAlpha: 0.58 },
    { id: 'evening', name: 'Tối', skyTop: '#0b1120', skyMid: '#1e1b4b', skyBottom: '#312e81', skyRim: '#4c1d95', darkness: 0.42, warmGlow: 0.05, headlights: true, hlAlpha: 0.85 },
    { id: 'midnight', name: 'Khuya', skyTop: '#020617', skyMid: '#090d1a', skyBottom: '#17153b', skyRim: '#1e1b4b', darkness: 0.52, warmGlow: 0.0, headlights: true, hlAlpha: 0.96 },
  ];

  function lerpHex(a, b, t) {
    const pa = parseInt(a.replace('#', ''), 16);
    const pb = parseInt(b.replace('#', ''), 16);
    const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * t);
    const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * t);
    const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * t);
    return `rgb(${r}, ${g}, ${bl})`;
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

    let skyTop = lerpHex(s0.skyTop, s1.skyTop, f);
    let skyMid = lerpHex(s0.skyMid, s1.skyMid, f);
    let skyBottom = lerpHex(s0.skyBottom, s1.skyBottom, f);
    let skyRim = lerpHex(s0.skyRim, s1.skyRim, f);

    // Gradual sky darkening as rain clouds gather (before & during rain)
    if (cloudVal > 0.01) {
      skyTop = lerpHex(skyTop, '#1e293b', 0.52 * cloudVal);
      skyMid = lerpHex(skyMid, '#475569', 0.52 * cloudVal);
      skyBottom = lerpHex(skyBottom, '#64748b', 0.48 * cloudVal);
    }
    // Gradual winter sky tint based on snow accumulation / season mix
    if (accumVal > 0.01) {
      skyTop = lerpHex(skyTop, '#475569', 0.34 * accumVal);
      skyMid = lerpHex(skyMid, '#94a3b8', 0.34 * accumVal);
      skyBottom = lerpHex(skyBottom, '#cbd5e1', 0.38 * accumVal);
      skyRim = lerpHex(skyRim, '#f1f5f9', 0.45 * accumVal);
    }
    // Gradual autumn golden sky warmth (smooth during giao mùa!)
    const autumnWeight = (seasonId === 'autumn' ? seasonMix : 0) + (prevSeasonId === 'autumn' ? (1 - seasonMix) : 0);
    if (autumnWeight > 0.01) {
      skyBottom = lerpHex(skyBottom, '#fdba74', 0.28 * autumnWeight);
      skyRim = lerpHex(skyRim, '#fed7aa', 0.32 * autumnWeight);
    }

    const darkness = Math.min(0.62, s0.darkness + (s1.darkness - s0.darkness) * f + cloudVal * 0.14);
    const warmGlow = (s0.warmGlow + (s1.warmGlow - s0.warmGlow) * f) * (1 - cloudVal * 0.65);
    const hlAlpha = Math.max(s0.hlAlpha + (s1.hlAlpha - s0.hlAlpha) * f, rainVal * 0.65, snowVal * 0.45);
    const isNight = darkness >= 0.34;
    const isSunset = s0.id === 'sunset' || s0.id === 'dawn';

    return {
      stageId: s0.id,
      stageName: s0.name,
      dayPhase: norm,
      skyTop,
      skyMid,
      skyBottom,
      skyRim,
      darkness,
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

  function drawCloud(ctx, x, y, scale, color, shadeColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // Soft volumetric shaded underside
    ctx.fillStyle = shadeColor || 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.arc(3, 6, 21, 0, Math.PI * 2);
    ctx.arc(25, 2, 26, 0, Math.PI * 2);
    ctx.arc(49, 6, 19, 0, Math.PI * 2);
    ctx.arc(64, 9, 13, 0, Math.PI * 2);
    ctx.fill();

    // Main sunlit cloud body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.arc(22, -8, 26, 0, Math.PI * 2);
    ctx.arc(46, -1, 19, 0, Math.PI * 2);
    ctx.arc(62, 4, 13, 0, Math.PI * 2);
    ctx.arc(26, 7, 20, 0, Math.PI * 2);
    ctx.fill();

    // Bright upper rim highlight for cinematic 3D puff volume
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.arc(19, -14, 16, 0, Math.PI * 2);
    ctx.arc(42, -7, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  let cachedAsphaltPattern = null;
  function getAsphaltPattern(ctx) {
    if (cachedAsphaltPattern !== null) return cachedAsphaltPattern;
    if (typeof document === 'undefined' || !document.createElement || !ctx.createPattern) {
      cachedAsphaltPattern = false;
      return false;
    }
    try {
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      const g = c.getContext('2d');
      if (!g) {
        cachedAsphaltPattern = false;
        return false;
      }
      for (let i = 0; i < 420; i++) {
        const px = (i * 53) % 96;
        const py = (i * 37 + Math.floor(i / 2)) % 96;
        g.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.045)' : 'rgba(0, 0, 0, 0.075)';
        g.fillRect(px, py, (i % 3) === 0 ? 2 : 1, 1);
      }
      cachedAsphaltPattern = ctx.createPattern(c, 'repeat') || false;
    } catch {
      cachedAsphaltPattern = false;
    }
    return cachedAsphaltPattern;
  }

  function evalRoadSlice(cam, fracY) {
    const roadW = cam.topW + (cam.botW - cam.topW) * fracY;
    const baseCenter = cam.topCenterX + (cam.botCenterX - cam.topCenterX) * fracY;
    const curveShift = (cam.curvePx || 0) * Math.pow(Math.max(0, 1 - fracY), 3.2);
    const centerX = baseCenter + curveShift;
    return {
      left: centerX - roadW * 0.5,
      right: centerX + roadW * 0.5,
      centerX,
      roadW,
    };
  }

  function drawTopDownBackground(ctx, W, H, roadLeft, roadRight, mapId, weatherId, scrollOffset, timeSec, transition = null, env = null) {
    if (transition && transition.fromMapId && transition.fromMapId !== mapId && transition.progress < 1) {
      const p = Math.max(0, Math.min(1, transition.progress));
      const ease = p * p * (3 - 2 * p);
      drawTopDownBackground(ctx, W, H, roadLeft, roadRight, transition.fromMapId, weatherId, scrollOffset, timeSec, null, env);
      ctx.save();
      ctx.globalAlpha = ease;
      drawTopDownBackground(ctx, W, H, roadLeft, roadRight, mapId, weatherId, scrollOffset, timeSec, null, env);
      ctx.restore();
      return;
    }
    const map = MAPS[mapId] || MAPS.beach;
    const roadW = roadRight - roadLeft;
    const isRain = weatherId === 'rain';
    const isSnow = weatherId === 'snow';
    const isNight = weatherId === 'night' || weatherId === 'sunset';
    const vnSeg = mapId === 'vietnam' && env ? env.vnSeg : null;
    const vnSpec = mapId === 'vietnam' && env ? env.vnSpecialMode : null;
    const isVNBeach = vnSeg && !vnSpec && vnSeg.terrain === 'coast';
    const isVNSea = (vnSeg && vnSeg.terrain === 'sea') || vnSpec === 'bridge';
    const isVNCity = vnSeg && vnSeg.terrain === 'city';
    const isVNRice = vnSeg && !vnSpec && (vnSeg.terrain === 'mekong' || vnSeg.terrain === 'red_river');

    const leftG = isSnow ? '#e2e8f0' : isVNSea ? '#0284c7' : isVNBeach ? '#e2bd7f' : isVNRice ? '#ca8a04' : isVNCity ? '#1e293b' : (vnSeg && vnSeg.ground ? vnSeg.ground[0] : map.leftGround);
    const rightG = isSnow && mapId !== 'beach' && !isVNBeach && !isVNSea ? '#e2e8f0' : (isVNSea || isVNBeach) ? '#0284c7' : isVNRice ? '#ca8a04' : isVNCity ? '#1e293b' : (vnSeg && vnSeg.ground ? vnSeg.ground[1] : map.rightGround);

    ctx.fillStyle = leftG;
    ctx.fillRect(0, 0, roadLeft, H);
    ctx.fillStyle = rightG;
    ctx.fillRect(roadRight, 0, W - roadRight, H);

    if (mapId === 'beach' || isVNBeach) {
      const sandGrad = ctx.createLinearGradient(0, 0, roadLeft, 0);
      if (isSnow) {
        sandGrad.addColorStop(0, '#cbd5e1');
        sandGrad.addColorStop(0.75, '#f1f5f9');
        sandGrad.addColorStop(1, '#e2e8f0');
      } else {
        sandGrad.addColorStop(0, '#e2bd7f');
        sandGrad.addColorStop(0.75, '#f4d9a6');
        sandGrad.addColorStop(1, '#d4aa6a');
      }
      ctx.fillStyle = sandGrad;
      ctx.fillRect(0, 0, roadLeft, H);

      ctx.fillStyle = isSnow ? '#f8fafc' : '#78350f';
      ctx.fillRect(roadLeft - 26, 0, 26, H);

      const seaGrad = ctx.createLinearGradient(roadRight, 0, W, 0);
      if (isSnow) {
        seaGrad.addColorStop(0, '#e2e8f0');
        seaGrad.addColorStop(0.18, '#64748b');
        seaGrad.addColorStop(0.6, '#334155');
        seaGrad.addColorStop(1, '#1e293b');
      } else {
        seaGrad.addColorStop(0, '#d6b478');
        seaGrad.addColorStop(0.14, '#7dd3fc');
        seaGrad.addColorStop(0.32, '#0ea5e9');
        seaGrad.addColorStop(0.7, '#0284c7');
        seaGrad.addColorStop(1, '#082f49');
      }
      ctx.fillStyle = seaGrad;
      ctx.fillRect(roadRight, 0, W - roadRight, H);

      for (let w = 0; w < 2; w++) {
        ctx.fillStyle = w === 0 ? 'rgba(255, 255, 255, 0.82)' : 'rgba(224, 242, 254, 0.42)';
        ctx.beginPath();
        const baseX = roadRight + 24 + w * 28;
        ctx.moveTo(roadRight + w * 14, 0);
        for (let y = 0; y <= H; y += 14) {
          const offset = Math.sin((y - scrollOffset * 0.45) * 0.032 + timeSec * 2.6 + w * 1.4) * 9;
          ctx.lineTo(baseX + offset, y);
        }
        ctx.lineTo(roadRight + w * 14, H);
        ctx.closePath();
        ctx.fill();
      }
    } else if (mapId === 'forest') {
      for (let i = 0; i < 18; i++) {
        const y = ((i * 82 + scrollOffset) % (H + 60)) - 30;
        ctx.fillStyle = isSnow
          ? 'rgba(255, 255, 255, 0.45)'
          : (i % 2 === 0 ? 'rgba(74, 222, 128, 0.1)' : 'rgba(132, 204, 22, 0.09)');
        ctx.beginPath();
        ctx.ellipse(34 + (i % 3) * 44, y, 28, 12, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(roadRight + 36 + ((i + 1) % 3) * 45, y + 24, 28, 12, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isSnow ? '#f8fafc' : '#78350f';
      ctx.fillRect(roadLeft - 12, 0, 8, H);
      ctx.fillRect(roadRight + 4, 0, 8, H);
    } else if (mapId === 'city' || mapId === 'japan' || mapId === 'old_town') {
      const curbColor = isSnow ? '#f8fafc' : (mapId === 'old_town' ? '#92400e' : '#334155');
      const walkColor = isSnow ? '#cbd5e1' : (mapId === 'old_town' ? '#5c4028' : '#1e293b');
      ctx.fillStyle = walkColor;
      ctx.fillRect(roadLeft - 42, 0, 42, H);
      ctx.fillRect(roadRight, 0, 42, H);
      ctx.fillStyle = curbColor;
      ctx.fillRect(roadLeft - 10, 0, 10, H);
      ctx.fillRect(roadRight, 0, 10, H);
    }

    if (isSnow) {
      // Accumulated snowbanks along both road edges in top-down view
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(roadLeft - 16, 0, 16, H);
      ctx.fillRect(roadRight, 0, 16, H);
      ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
      for (let i = 0; i < 16; i++) {
        const sy = ((i * 54 + scrollOffset) % (H + 60)) - 30;
        ctx.beginPath();
        ctx.ellipse(roadLeft - 10, sy, 14, 20, 0, 0, Math.PI * 2);
        ctx.ellipse(roadRight + 10, sy + 20, 14, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const roadGrad = ctx.createLinearGradient(roadLeft, 0, roadRight, 0);
    roadGrad.addColorStop(0, 'rgba(0, 0, 0, 0.2)');
    roadGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    roadGrad.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
    ctx.fillStyle = map.roadColor;
    ctx.fillRect(roadLeft, 0, roadW, H);
    ctx.fillStyle = roadGrad;
    ctx.fillRect(roadLeft, 0, roadW, H);

    const innerLeft = roadLeft + 18;
    const innerW = roadW - 36;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
    for (let lane = 0; lane < 4; lane++) {
      const lx = innerLeft + (innerW * (lane + 0.5)) / 4;
      ctx.fillRect(lx - 18, 0, 7, H);
      ctx.fillRect(lx + 11, 0, 7, H);
    }

    if (isRain) {
      const sheen = ctx.createLinearGradient(roadLeft, 0, roadRight, 0);
      sheen.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
      sheen.addColorStop(0.5, 'rgba(186, 230, 253, 0.2)');
      sheen.addColorStop(1, 'rgba(56, 189, 248, 0.12)');
      ctx.fillStyle = sheen;
      ctx.fillRect(roadLeft, 0, roadW, H);
    }

    const shoulderW = 10;
    ctx.fillStyle = map.roadShoulder;
    ctx.fillRect(roadLeft, 0, shoulderW, H);
    ctx.fillRect(roadRight - shoulderW, 0, shoulderW, H);

    ctx.fillStyle = map.edgeLine;
    ctx.fillRect(roadLeft + shoulderW + 4, 0, 4, H);
    ctx.fillRect(roadRight - shoulderW - 8, 0, 4, H);

    const dashLen = 46;
    const gapLen = 42;
    const period = dashLen + gapLen;
    const startDash = (scrollOffset % period) - period;

    for (let lane = 1; lane <= 3; lane++) {
      const lx = innerLeft + (innerW * lane) / 4 - 2.5;
      for (let y = startDash; y < H; y += period) {
        ctx.fillStyle = map.laneLine;
        ctx.fillRect(lx, y, 5, dashLen);
        if (isNight || isRain) {
          ctx.fillStyle = mapId === 'city' ? '#38bdf8' : '#fde047';
          ctx.fillRect(lx + 1, y + dashLen + 18, 3, 4);
        }
      }
    }
  }

  function drawChaseSkyAndGround(ctx, W, H, cam, mapId, weatherId, scrollOffset, timeSec, isChill = false, transition = null, env = null) {
    if (transition && transition.fromMapId && transition.fromMapId !== mapId && transition.progress < 1) {
      const p = Math.max(0, Math.min(1, transition.progress));
      const ease = p * p * (3 - 2 * p);
      drawChaseSkyAndGround(ctx, W, H, cam, transition.fromMapId, weatherId, scrollOffset, timeSec, isChill, null, env);
      ctx.save();
      ctx.globalAlpha = ease;
      drawChaseSkyAndGround(ctx, W, H, cam, mapId, weatherId, scrollOffset, timeSec, isChill, null, env);
      ctx.restore();
      // Scenic atmospheric transition mist veil as biomes blend smoothly
      const mistA = Math.sin(p * Math.PI) * 0.26;
      if (mistA > 0.01) {
        const mGrad = ctx.createLinearGradient(0, cam.horizonY - 90, 0, cam.horizonY + 110);
        mGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        mGrad.addColorStop(0.5, weatherId === 'night' ? `rgba(148, 163, 184, ${mistA})` : `rgba(254, 249, 195, ${mistA})`);
        mGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = mGrad;
        ctx.fillRect(0, cam.horizonY - 90, W, 200);
      }
      return;
    }

    const map = MAPS[mapId] || MAPS.beach;
    const lighting = env && env.lighting ? env.lighting : null;
    const weather = lighting || WEATHERS[weatherId] || WEATHERS.day;
    const seasonId = env && env.seasonId ? env.seasonId : (weatherId === 'snow' ? 'winter' : 'spring');
    const zoneIdx = env && typeof env.zoneIdx === 'number' ? env.zoneIdx : 0;
    const horizonY = cam.horizonY;
    const groundH = H - horizonY;
    // Keep distant horizon rock-steady (real 1-point perspective: lane changes don't shift distant mountains/sun)
    const horizonParallax = 0;

    // Multi-stop realistic atmospheric sky gradient (continuous 7-stage day/night + Chill warmth)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, weather.skyTop);
    skyGrad.addColorStop(0.45, weather.skyMid);
    skyGrad.addColorStop(0.82, isChill && weatherId === 'day' && !lighting ? '#fde68a' : weather.skyBottom);
    skyGrad.addColorStop(1, isChill && weatherId === 'day' && !lighting ? '#fed7aa' : weather.skyRim);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY);

    // Atmospheric Rayleigh horizon scatter glow dome
    const scatGrad = ctx.createRadialGradient(W * 0.5, horizonY, 15, W * 0.5, horizonY, W * 0.65);
    const scatCol = weatherId === 'night'
      ? 'rgba(56, 189, 248, 0.14)'
      : weatherId === 'sunset'
      ? 'rgba(251, 146, 60, 0.34)'
      : weatherId === 'snow'
      ? 'rgba(241, 245, 249, 0.35)'
      : isChill
      ? 'rgba(254, 215, 170, 0.28)'
      : 'rgba(224, 242, 254, 0.22)';
    scatGrad.addColorStop(0, scatCol);
    scatGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = scatGrad;
    ctx.fillRect(0, 0, W, horizonY);

    // Cinematic volumetric god-rays (sunbeams) during day & sunset
    if (weatherId === 'day' || weatherId === 'sunset') {
      ctx.save();
      const rayAlpha = isChill ? (weatherId === 'sunset' ? 0.14 : 0.11) : (weatherId === 'sunset' ? 0.09 : 0.06);
      const rayColor = weatherId === 'sunset' || isChill
        ? `rgba(254, 215, 170, ${rayAlpha})`
        : `rgba(255, 255, 255, ${rayAlpha})`;
      const sunOriginX = weatherId === 'sunset' ? W * 0.5 : W * 0.8;
      for (let r = 0; r < 5; r++) {
        const spread = -260 + r * 135 + Math.sin(timeSec * 0.35 + r) * 18;
        ctx.fillStyle = rayColor;
        ctx.beginPath();
        ctx.moveTo(sunOriginX - 18, 0);
        ctx.lineTo(sunOriginX + 18, 0);
        ctx.lineTo(sunOriginX + spread + 95, horizonY + 40);
        ctx.lineTo(sunOriginX + spread - 35, horizonY + 40);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(horizonParallax, 0);

    // Dynamic Celestial Sun & Moon Arc synced to continuous 7-stage dayPhase!
    const dp = lighting && typeof lighting.dayPhase === 'number' ? lighting.dayPhase : (weatherId === 'night' ? 0.85 : weatherId === 'sunset' ? 0.62 : 0.3);
    const isNightSky = dp >= 0.72 || weatherId === 'night';

    if (isNightSky) {
      const nightT = Math.max(0, Math.min(1, (dp - 0.72) / 0.28));
      const moonX = W * (0.22 + nightT * 0.58);
      const moonY = Math.max(36, horizonY - 24 - Math.sin(nightT * Math.PI) * (horizonY * 0.68));
      for (let i = 0; i < 75; i++) {
        const sx = ((i * 197 + 31) % (W + 300)) - 150;
        const sy = (i * 89 + 17) % Math.max(30, horizonY - 20);
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(timeSec * 2.2 + i));
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
        ctx.fillRect(sx, sy, i % 4 === 0 ? 2 : 1.2, i % 4 === 0 ? 2 : 1.2);
      }
      const moonGrad = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 64);
      moonGrad.addColorStop(0, 'rgba(254, 249, 195, 0.96)');
      moonGrad.addColorStop(0.42, 'rgba(254, 249, 195, 0.26)');
      moonGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 64, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
      ctx.fill();

      // Shimmering Aurora Borealis ribbons across starry Winter nights!
      if (seasonId === 'winter' || (lighting && lighting.snowAccum > 0.35)) {
        ctx.save();
        for (let b = 0; b < 2; b++) {
          const aGrad = ctx.createLinearGradient(0, 15, 0, horizonY * 0.65);
          aGrad.addColorStop(0, b === 0 ? 'rgba(52, 211, 153, 0)' : 'rgba(168, 85, 247, 0)');
          aGrad.addColorStop(0.5, b === 0 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(168, 85, 247, 0.16)');
          aGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = aGrad;
          ctx.beginPath();
          ctx.moveTo(0, horizonY * 0.55);
          for (let ax = 0; ax <= W; ax += 40) {
            const wave = Math.sin(ax * 0.009 + timeSec * (0.45 + b * 0.2) + b * 2) * 24;
            ctx.lineTo(ax, 38 + b * 22 + wave);
          }
          ctx.lineTo(W, horizonY * 0.65);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      const shootCycle = timeSec % 9;
      if (shootCycle < 0.7) {
        const t = shootCycle / 0.7;
        const sx = W * 0.22 + t * 180;
        const sy = 24 + t * 56;
        ctx.strokeStyle = `rgba(255, 255, 255, ${1 - t})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 35, sy - 11);
        ctx.stroke();
      }

      // Distant celebratory fireworks blooming softly over Night skyline/bay (clear nights)
      if (weatherId !== 'rain' && (mapId === 'city' || mapId === 'beach' || mapId === 'old_town' || mapId === 'japan')) {
        const fwCols = ['#f472b6', '#38bdf8', '#fde047', '#a78bfa', '#34d399'];
        for (let fw = 0; fw < 2; fw++) {
          const cycle = (timeSec * 0.32 + fw * 0.52) % 1;
          if (cycle < 0.65) {
            const p = cycle / 0.65;
            const fx = W * (fw === 0 ? 0.24 : 0.74) + Math.sin(Math.floor(timeSec * 0.32 + fw) * 3.1) * 55;
            const fy = Math.max(46, horizonY * (0.36 + fw * 0.12));
            const maxR = 26 + fw * 8;
            const alpha = (1 - p) * 0.85;
            const col = fwCols[(Math.floor(timeSec * 0.32) + fw * 2) % fwCols.length];
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = col;
            for (let sp = 0; sp < 14; sp++) {
              const ang = (sp / 14) * Math.PI * 2;
              const sr = p * maxR;
              const px = fx + Math.cos(ang) * sr;
              const py = fy + Math.sin(ang) * sr + p * p * 12;
              ctx.beginPath();
              ctx.arc(px, py, 1.5 * (1 - p * 0.4), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }

      // Distant city night helicopter / aircraft with blinking navigation lights
      if (mapId === 'city') {
        const hx = W - ((timeSec * 28) % (W + 160)) + 80;
        const hy = Math.max(42, horizonY * 0.35) + Math.sin(timeSec * 1.4) * 5;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(hx - 6, hy - 2, 12, 4);
        ctx.fillStyle = Math.sin(timeSec * 8) > 0 ? '#ef4444' : '#f8fafc';
        ctx.beginPath();
        ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (weatherId !== 'rain') {
      const sunT = Math.max(0, Math.min(1, dp / 0.72));
      const sunX = W * (0.16 + sunT * 0.68);
      const sunY = Math.max(34, horizonY - 10 - Math.sin(sunT * Math.PI) * (horizonY * 0.74));
      const isLowSun = sunT < 0.18 || sunT > 0.80;
      const sunR = isLowSun ? 84 : 56;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, sunR);
      sunGrad.addColorStop(0, isLowSun ? '#fef08a' : '#fef9c3');
      sunGrad.addColorStop(0.45, isLowSun ? 'rgba(251, 146, 60, 0.72)' : 'rgba(254, 240, 138, 0.38)');
      sunGrad.addColorStop(1, isLowSun ? 'rgba(251, 146, 60, 0)' : 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (weatherId !== 'night') {
      const cloudColor =
        weatherId === 'rain'
          ? 'rgba(100, 116, 139, 0.62)'
          : weatherId === 'sunset'
          ? 'rgba(253, 186, 116, 0.52)'
          : 'rgba(255, 255, 255, 0.8)';
      const shadeColor =
        weatherId === 'rain'
          ? 'rgba(51, 65, 85, 0.5)'
          : weatherId === 'sunset'
          ? 'rgba(157, 23, 77, 0.35)'
          : 'rgba(186, 230, 253, 0.5)';
      // High-altitude wispy cirrus cloud streaks for layered atmospheric sky depth
      ctx.save();
      ctx.strokeStyle = weatherId === 'sunset' ? 'rgba(254, 215, 170, 0.22)' : 'rgba(255, 255, 255, 0.20)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (let ci = 0; ci < 5; ci++) {
        const cx0 = ((ci * 230 + timeSec * 4.5) % (W + 260)) - 130;
        const cy0 = 18 + (ci % 3) * 14;
        ctx.beginPath();
        ctx.moveTo(cx0, cy0);
        ctx.quadraticCurveTo(cx0 + 55, cy0 - 6, cx0 + 115, cy0 + 2);
        ctx.stroke();
      }
      ctx.restore();

      for (let c = 0; c < 6; c++) {
        const cx = ((c * 210 + timeSec * (7 + c * 2)) % (W + 340)) - 170;
        const cy = 42 + (c % 3) * 32;
        drawCloud(ctx, cx, cy, 0.72 + (c % 2) * 0.28, cloudColor, shadeColor);
      }

      // High-altitude jetliner with faint cinematic contrail gliding across sky
      if (weatherId === 'day' || weatherId === 'sunset') {
        const jx = ((timeSec * 22) % (W + 360)) - 120;
        const jy = Math.min(horizonY * 0.28, 72);
        const trailGrad = ctx.createLinearGradient(jx - 140, jy + 14, jx, jy);
        trailGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        trailGrad.addColorStop(1, weatherId === 'sunset' ? 'rgba(254, 215, 170, 0.42)' : 'rgba(255, 255, 255, 0.36)');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(jx - 140, jy + 14);
        ctx.lineTo(jx, jy);
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(jx - 3, jy - 1, 6, 2);
      }

      // Colorful hot-air balloons drifting serenely across distant Forest & Beach daytime/sunset skies
      if ((mapId === 'forest' || mapId === 'beach') && weatherId !== 'rain') {
        const bCols = ['#ef4444', '#f59e0b', '#38bdf8'];
        for (let hb = 0; hb < 3; hb++) {
          const bx = W * (0.18 + hb * 0.3) + Math.sin(timeSec * 0.15 + hb * 2.1) * 28;
          const by = Math.max(54, horizonY * (0.42 + (hb % 2) * 0.14)) + Math.cos(timeSec * 0.4 + hb) * 6;
          const br = 8 + (hb % 2) * 3;
          ctx.fillStyle = bCols[hb];
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(bx - 1.5, by - br + 1, 3, br * 1.8);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(bx - 2.5, by + br + 3, 5, 3.5);
        }
      }
    }

    // Rich Detailed Horizon Panoramas per Map
    if (mapId === 'japan') {
      // Distant misty alpine foothills
      ctx.fillStyle = weatherId === 'night' ? '#1e1b4b' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(-260, horizonY);
      ctx.quadraticCurveTo(W * 0.14, horizonY - 40, W * 0.36, horizonY);
      ctx.quadraticCurveTo(W * 0.72, horizonY - 34, W + 260, horizonY);
      ctx.closePath();
      ctx.fill();

      // Mount Fuji with shaded snow ridges & mid-slope cloud ring
      ctx.fillStyle = weatherId === 'night' ? '#1e1b4b' : '#475569';
      ctx.beginPath();
      ctx.moveTo(W * 0.21, horizonY);
      ctx.lineTo(W * 0.44, horizonY - 128);
      ctx.lineTo(W * 0.56, horizonY - 128);
      ctx.lineTo(W * 0.79, horizonY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = weatherId === 'sunset' ? '#fed7aa' : '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(W * 0.44, horizonY - 128);
      ctx.lineTo(W * 0.56, horizonY - 128);
      ctx.lineTo(W * 0.64, horizonY - 86);
      ctx.lineTo(W * 0.55, horizonY - 94);
      ctx.lineTo(W * 0.5, horizonY - 80);
      ctx.lineTo(W * 0.45, horizonY - 94);
      ctx.lineTo(W * 0.36, horizonY - 86);
      ctx.closePath();
      ctx.fill();

      // Soft cloud ring wrapping Fuji
      ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
      ctx.beginPath();
      ctx.ellipse(W * 0.5, horizonY - 52, 155, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crimson 5-story pagoda on left
      const px = W * 0.14;
      for (let tier = 0; tier < 5; tier++) {
        const tw = 34 - tier * 3.5;
        const ty = horizonY - 13 - tier * 14;
        ctx.fillStyle = weatherId === 'night' ? '#7f1d1d' : '#b91c1c';
        ctx.fillRect(px - tw * 0.34, ty, tw * 0.68, 13);
        ctx.fillStyle = weatherId === 'night' ? '#090d1a' : '#1e293b';
        ctx.beginPath();
        ctx.moveTo(px - tw * 0.74, ty + 2);
        ctx.lineTo(px, ty - 5);
        ctx.lineTo(px + tw * 0.74, ty + 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px - 1.5, horizonY - 90, 3, 20);

      // Tokyo Tower red-and-white lattice silhouette on right
      const tx = W * 0.82;
      ctx.strokeStyle = weatherId === 'night' ? '#f97316' : '#dc2626';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tx - 18, horizonY);
      ctx.lineTo(tx - 3, horizonY - 95);
      ctx.lineTo(tx + 3, horizonY - 95);
      ctx.lineTo(tx + 18, horizonY);
      ctx.moveTo(tx - 10, horizonY - 42);
      ctx.lineTo(tx + 10, horizonY - 42);
      ctx.moveTo(tx - 6, horizonY - 68);
      ctx.lineTo(tx + 6, horizonY - 68);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(tx - 7, horizonY - 46, 14, 5);
      ctx.fillRect(tx - 1, horizonY - 114, 2, 20);

      // Shinkansen bullet train gliding smoothly across distant elevated viaduct
      const vy = horizonY - 14;
      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#64748b';
      ctx.fillRect(-240, vy, W + 480, 3);
      for (let vp = -220; vp < W + 240; vp += 56) {
        ctx.fillRect(vp, vy + 3, 4, 12);
      }
      const trainX = ((timeSec * 85) % (W + 520)) - 260;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(trainX, vy - 6, 98, 5.5);
      ctx.beginPath();
      ctx.moveTo(trainX + 98, vy - 6);
      ctx.lineTo(trainX + 114, vy - 0.5);
      ctx.lineTo(trainX + 98, vy - 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(trainX, vy - 2.5, 104, 1.5);
      ctx.fillStyle = weatherId === 'night' ? '#fde047' : '#334155';
      for (let tw = 0; tw < 8; tw++) {
        ctx.fillRect(trainX + 6 + tw * 11, vy - 5, 6, 2);
      }
    } else if (mapId === 'city') {
      // Urban skyglow dome + Asphalt-style sweeping rooftop searchlights at night/sunset
      if (weatherId === 'night' || weatherId === 'sunset') {
        const glow = ctx.createRadialGradient(W * 0.5, horizonY, 20, W * 0.5, horizonY, W * 0.6);
        glow.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
        glow.addColorStop(0.5, 'rgba(168, 85, 247, 0.12)');
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(-250, horizonY - 200, W + 500, 200);

        // Sweeping searchlight beams
        ctx.save();
        for (let s = 0; s < 3; s++) {
          const sx = W * (0.22 + s * 0.28);
          const ang = Math.sin(timeSec * (0.7 + s * 0.2) + s * 2.1) * 0.45;
          const bGrad = ctx.createLinearGradient(sx, horizonY - 40, sx + Math.sin(ang) * 190, horizonY - 220);
          bGrad.addColorStop(0, s === 1 ? 'rgba(236, 72, 153, 0.22)' : 'rgba(56, 189, 248, 0.24)');
          bGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.moveTo(sx - 4, horizonY - 40);
          ctx.lineTo(sx + 4, horizonY - 40);
          ctx.lineTo(sx + Math.sin(ang) * 190 + 26, horizonY - 220);
          ctx.lineTo(sx + Math.sin(ang) * 190 - 26, horizonY - 220);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Layer 1: Futuristic Supertall Landmark Tower + Twin SkyPark Towers
      const lx = W * 0.52;
      ctx.fillStyle = weatherId === 'night' ? '#070b14' : '#334155';
      ctx.beginPath();
      ctx.moveTo(lx - 26, horizonY);
      ctx.lineTo(lx - 14, horizonY - 146);
      ctx.lineTo(lx + 14, horizonY - 146);
      ctx.lineTo(lx + 26, horizonY);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(lx - 2, horizonY - 182, 4, 36);
      // Glowing cyan vertical LED edge strip on supertall tower
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(lx - 12, horizonY - 142, 24, 4);
      ctx.fillRect(lx - 1, horizonY - 142, 2, 128);

      // Twin Sky-Bridge Towers on left
      const tx = W * 0.26;
      ctx.fillStyle = weatherId === 'night' ? '#090f1d' : '#334155';
      ctx.fillRect(tx - 24, horizonY - 124, 18, 124);
      ctx.fillRect(tx + 8, horizonY - 124, 18, 124);
      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#475569';
      ctx.fillRect(tx - 32, horizonY - 130, 66, 8);
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(tx - 28, horizonY - 123, 58, 2);

      for (let i = -3; i < 20; i++) {
        const bw = 44 + ((i + 10) % 3) * 14;
        const bh = 62 + (((i + 10) * 41) % 78);
        const bx = i * 58;
        ctx.fillStyle = weatherId === 'night' ? '#090d1a' : '#475569';
        ctx.fillRect(bx, horizonY - bh, bw, bh);
        if ((i + 10) % 3 === 1) {
          ctx.fillRect(bx + bw / 2 - 1.5, horizonY - bh - 18, 3, 18);
          if (Math.sin(timeSec * 3.5 + i) > 0) {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(bx + bw / 2, horizonY - bh - 19, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      // Layer 2: Mid skyline with multicolored lit windows
      const bColor = weatherId === 'night' ? '#0f172a' : '#334155';
      for (let i = -3; i < 21; i++) {
        const bw = 38 + ((i + 10) % 3) * 12;
        const bh = 40 + (((i + 10) * 37) % 62);
        const bx = i * 52;
        ctx.fillStyle = bColor;
        ctx.fillRect(bx, horizonY - bh, bw, bh);
        if (weatherId === 'night' || weatherId === 'sunset') {
          ctx.fillStyle = (i + 10) % 2 === 0 ? 'rgba(250, 204, 21, 0.65)' : 'rgba(56, 189, 248, 0.65)';
          for (let wy = horizonY - bh + 7; wy < horizonY - 7; wy += 9) {
            for (let wx = bx + 5; wx < bx + bw - 7; wx += 8) {
              if ((wx + wy) % 3 !== 0) ctx.fillRect(wx, wy, 4, 5);
            }
          }
        }
      }
    } else if (mapId === 'forest') {
      // 3-layer alpine mountains with snow-dusted far peaks & valley mist
      ctx.fillStyle = weatherId === 'night' ? '#0f172a' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(-250, horizonY);
      for (let x = -250; x <= W + 250; x += 45) {
        const mh = 74 + Math.sin(x * 0.009) * 34 + Math.cos(x * 0.022) * 18;
        ctx.lineTo(x, horizonY - mh);
      }
      ctx.lineTo(W + 250, horizonY);
      ctx.closePath();
      ctx.fill();

      // Valley mist strip + Snow-capped highland peaks + Ancient Castle & Stone Viaduct
      ctx.fillStyle = weatherId === 'sunset' ? 'rgba(254, 215, 170, 0.65)' : 'rgba(248, 250, 252, 0.72)';
      for (let x = -180; x <= W + 180; x += 180) {
        const mh = 74 + Math.sin(x * 0.009) * 34 + Math.cos(x * 0.022) * 18;
        ctx.beginPath();
        ctx.moveTo(x, horizonY - mh);
        ctx.lineTo(x + 28, horizonY - mh + 24);
        ctx.lineTo(x + 8, horizonY - mh + 18);
        ctx.lineTo(x - 16, horizonY - mh + 26);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = weatherId === 'night' ? 'rgba(148, 163, 184, 0.08)' : 'rgba(255, 255, 255, 0.28)';
      ctx.fillRect(-250, horizonY - 46, W + 500, 18);

      // Highland stone castle silhouette on left mountain ridge
      const cx = W * 0.24;
      ctx.fillStyle = weatherId === 'night' ? '#0b1120' : '#334155';
      ctx.fillRect(cx - 26, horizonY - 76, 52, 34);
      ctx.fillRect(cx - 32, horizonY - 92, 12, 50);
      ctx.fillRect(cx + 20, horizonY - 90, 12, 48);
      ctx.fillRect(cx - 8, horizonY - 98, 16, 56);
      ctx.beginPath();
      ctx.moveTo(cx - 34, horizonY - 92);
      ctx.lineTo(cx - 26, horizonY - 104);
      ctx.lineTo(cx - 18, horizonY - 92);
      ctx.moveTo(cx - 10, horizonY - 98);
      ctx.lineTo(cx, horizonY - 112);
      ctx.lineTo(cx + 10, horizonY - 98);
      ctx.fill();
      if (weatherId === 'night' || weatherId === 'sunset') {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(cx - 2, horizonY - 86, 4, 6);
        ctx.fillRect(cx - 27, horizonY - 82, 3, 5);
        ctx.fillRect(cx + 25, horizonY - 80, 3, 5);
      }

      // Multi-arch stone viaduct bridge on right valley
      const vx0 = W * 0.63;
      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#475569';
      ctx.fillRect(vx0, horizonY - 46, 168, 7);
      for (let a = 0; a < 6; a++) {
        ctx.fillRect(vx0 + a * 28, horizonY - 39, 6, 32);
      }

      ctx.fillStyle = weatherId === 'night' ? '#0f2419' : '#1e4620';
      ctx.beginPath();
      ctx.moveTo(-250, horizonY);
      for (let x = -250; x <= W + 250; x += 35) {
        const mh = 42 + Math.sin(x * 0.013 + 2) * 20 + Math.cos(x * 0.03) * 10;
        ctx.lineTo(x, horizonY - mh);
      }
      ctx.lineTo(W + 250, horizonY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = weatherId === 'night' ? '#0b2218' : '#166534';
      ctx.beginPath();
      ctx.moveTo(-250, horizonY);
      for (let x = -250; x <= W + 250; x += 26) {
        const hill = Math.sin(x * 0.02 + 1) * 14 + Math.cos(x * 0.05) * 7 + 22;
        ctx.lineTo(x, horizonY - hill);
      }
      ctx.lineTo(W + 250, horizonY);
      ctx.closePath();
      ctx.fill();
    } else if (mapId === 'old_town') {
      const isDark = weatherId === 'night';
      const isSnow = weatherId === 'snow';
      // Layer 1: Layered misty distant river hills
      ctx.fillStyle = isDark ? '#1a1528' : isSnow ? '#94a3b8' : '#78716c';
      ctx.beginPath();
      ctx.moveTo(-250, horizonY);
      ctx.quadraticCurveTo(W * 0.18, horizonY - 76, W * 0.42, horizonY - 30);
      ctx.quadraticCurveTo(W * 0.68, horizonY - 68, W + 250, horizonY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = isDark ? '#241b2f' : isSnow ? '#cbd5e1' : '#a8a29e';
      ctx.beginPath();
      ctx.moveTo(-250, horizonY);
      ctx.quadraticCurveTo(W * 0.32, horizonY - 46, W * 0.62, horizonY - 22);
      ctx.quadraticCurveTo(W * 0.86, horizonY - 44, W + 250, horizonY);
      ctx.closePath();
      ctx.fill();

      // Layer 2: Calm heritage river band along horizon base
      ctx.fillStyle = isDark ? '#0f172a' : isSnow ? '#64748b' : '#475569';
      ctx.fillRect(-250, horizonY - 12, W + 500, 12);
      ctx.fillStyle = isDark ? 'rgba(251, 146, 60, 0.28)' : 'rgba(254, 243, 199, 0.25)';
      for (let r = 0; r < 14; r++) {
        const rx = r * 74 + Math.sin(timeSec * 1.6 + r) * 8;
        ctx.fillRect(rx, horizonY - 8 + (r % 2) * 3, 28, 2);
      }

      // Layer 3: Varied antique ochre shophouses with curved yin-yang tiled roofs & banyan silhouettes
      for (let i = -3; i < 22; i++) {
        const bx = i * 52;
        if (bx > W * 0.38 && bx < W * 0.60) continue; // Keep center clear for Covered Bridge
        const bh = 24 + (((i + 12) * 19) % 30);
        const bw = 46;
        // Banyan tree silhouette between occasional houses
        if ((i + 10) % 4 === 0) {
          ctx.fillStyle = isDark ? '#14261a' : isSnow ? '#cbd5e1' : '#166534';
          ctx.beginPath();
          ctx.arc(bx + 12, horizonY - bh - 6, 18, 0, Math.PI * 2);
          ctx.arc(bx + 26, horizonY - bh - 10, 15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isDark ? '#3a2718' : (i % 2 === 0 ? '#d97706' : '#ca8a04');
        ctx.fillRect(bx, horizonY - bh, bw, bh);
        // Wooden eaves trim
        ctx.fillStyle = '#78350f';
        ctx.fillRect(bx, horizonY - bh + 5, bw, 3);
        // Curved yin-yang tiled roof
        ctx.fillStyle = isSnow ? '#e2e8f0' : (isDark ? '#451a03' : '#9a3412');
        ctx.beginPath();
        ctx.moveTo(bx - 5, horizonY - bh + 1);
        ctx.quadraticCurveTo(bx + bw * 0.5, horizonY - bh - 16, bx + bw + 5, horizonY - bh + 1);
        ctx.closePath();
        ctx.fill();
        // Warm glowing antique windows
        ctx.fillStyle = isDark || weatherId === 'sunset' ? '#fde047' : '#7c2d12';
        ctx.fillRect(bx + 9, horizonY - bh + 11, 8, 9);
        ctx.fillRect(bx + bw - 17, horizonY - bh + 11, 8, 9);
      }

      // Layer 4: 5-Tier Ancient Pagoda Tower (Tháp Chùa Cổ) on left-center
      const px = W * 0.23;
      for (let tier = 0; tier < 5; tier++) {
        const tw = 42 - tier * 5.2;
        const ty = horizonY - 16 - tier * 17;
        ctx.fillStyle = isDark ? '#451a03' : '#b45309';
        ctx.fillRect(px - tw * 0.36, ty, tw * 0.72, 16);
        ctx.fillStyle = isDark || weatherId === 'sunset' ? '#fbbf24' : '#451a03';
        ctx.fillRect(px - 3, ty + 4, 6, 9);
        ctx.fillStyle = isSnow ? '#f1f5f9' : (isDark ? '#271206' : '#7c2d12');
        ctx.beginPath();
        ctx.moveTo(px - tw * 0.78, ty + 2);
        ctx.quadraticCurveTo(px, ty - 9, px + tw * 0.78, ty + 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px - 1.5, horizonY - 114, 3, 24);

      // Layer 5: Iconic Covered Bridge (Chùa Cầu) at center horizon
      const brX = W * 0.5;
      ctx.fillStyle = isDark ? '#291509' : '#78350f';
      ctx.fillRect(brX - 72, horizonY - 18, 144, 18);
      ctx.fillStyle = isDark ? '#0f172a' : '#334155';
      for (let a = -2; a <= 2; a++) {
        ctx.beginPath();
        ctx.arc(brX + a * 26, horizonY - 2, 9, Math.PI, 0);
        ctx.fill();
      }
      // Bridge pavilion & curved tiled roof
      ctx.fillStyle = isDark ? '#451a03' : '#b45309';
      ctx.fillRect(brX - 64, horizonY - 38, 128, 20);
      ctx.fillStyle = isSnow ? '#f8fafc' : (isDark ? '#3b1507' : '#9a3412');
      ctx.beginPath();
      ctx.moveTo(brX - 74, horizonY - 36);
      ctx.quadraticCurveTo(brX, horizonY - 62, brX + 74, horizonY - 36);
      ctx.closePath();
      ctx.fill();
      // Central ornate turret roof
      ctx.fillStyle = isSnow ? '#e2e8f0' : '#7c2d12';
      ctx.beginPath();
      ctx.moveTo(brX - 28, horizonY - 48);
      ctx.lineTo(brX, horizonY - 72);
      ctx.lineTo(brX + 28, horizonY - 48);
      ctx.closePath();
      ctx.fill();
      // Glowing lanterns along bridge eaves
      for (let l = -3; l <= 3; l++) {
        ctx.fillStyle = l % 2 === 0 ? '#ef4444' : '#facc15';
        ctx.beginPath();
        ctx.arc(brX + l * 18, horizonY - 33, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 6: Cổng Tam Quan Cổ (Traditional 3-Arch Gate) on right-center
      const gx = W * 0.78;
      ctx.fillStyle = isDark ? '#3a1a0a' : '#9a3412';
      ctx.fillRect(gx - 38, horizonY - 42, 76, 42);
      ctx.fillStyle = isDark ? '#1e1b2e' : '#451a03';
      ctx.fillRect(gx - 10, horizonY - 24, 20, 24);
      ctx.fillRect(gx - 30, horizonY - 18, 13, 18);
      ctx.fillRect(gx + 17, horizonY - 18, 13, 18);
      ctx.fillStyle = isSnow ? '#f1f5f9' : '#7c2d12';
      ctx.beginPath();
      ctx.moveTo(gx - 46, horizonY - 40);
      ctx.quadraticCurveTo(gx, horizonY - 58, gx + 46, horizonY - 40);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(gx - 24, horizonY - 52);
      ctx.quadraticCurveTo(gx, horizonY - 72, gx + 24, horizonY - 52);
      ctx.closePath();
      ctx.fill();

      // Distant drifting sky lanterns at night/sunset or gliding birds in daytime
      if (isDark || weatherId === 'sunset') {
        for (let k = 0; k < 9; k++) {
          const lx = ((k * 117 + timeSec * (6 + (k % 3) * 2)) % (W + 80)) - 40;
          const ly = horizonY - 42 - ((k * 29 + timeSec * 4) % 75);
          ctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
          ctx.beginPath();
          ctx.arc(lx, ly, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.fillRect(lx - 1.5, ly - 2.5, 3, 4.5);
        }
      } else if (!isSnow) {
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
        ctx.lineWidth = 1.4;
        for (let b = 0; b < 5; b++) {
          const bx = ((b * 165 + timeSec * 16) % (W + 120)) - 60;
          const by = horizonY - 78 - (b % 3) * 16 + Math.sin(timeSec * 3 + b) * 3;
          const flap = Math.sin(timeSec * 6 + b) * 3;
          ctx.beginPath();
          ctx.moveTo(bx - 6, by + flap);
          ctx.quadraticCurveTo(bx - 2, by - 3, bx, by);
          ctx.quadraticCurveTo(bx + 2, by - 3, bx + 6, by + flap);
          ctx.stroke();
        }
      }
    } else if (mapId === 'beach') {
      ctx.fillStyle = weatherId === 'night' ? '#082f49' : '#0284c7';
      ctx.fillRect(W * 0.45, horizonY - 14, W * 0.75, 14);

      // Distant tropical island silhouette
      ctx.fillStyle = weatherId === 'night' ? '#0f172a' : '#334155';
      ctx.beginPath();
      ctx.moveTo(W * 0.56, horizonY - 12);
      ctx.quadraticCurveTo(W * 0.63, horizonY - 30, W * 0.72, horizonY - 12);
      ctx.closePath();
      ctx.fill();

      // Iconic Coastal Suspension Bridge spanning the distant bay
      const bx1 = W * 0.56;
      const bx2 = W * 0.78;
      const bridgeY = horizonY - 22;
      ctx.strokeStyle = weatherId === 'night' ? '#dc2626' : '#c2410c';
      ctx.lineWidth = 2.6;
      // Twin towers
      ctx.fillStyle = weatherId === 'night' ? '#b91c1c' : '#c2410c';
      ctx.fillRect(bx1 - 3, horizonY - 76, 6, 64);
      ctx.fillRect(bx2 - 3, horizonY - 76, 6, 64);
      ctx.fillRect(bx1 - 6, horizonY - 58, 12, 3);
      ctx.fillRect(bx2 - 6, horizonY - 58, 12, 3);
      // Bridge deck & sweeping suspension cables
      ctx.fillStyle = '#334155';
      ctx.fillRect(bx1 - 58, bridgeY, bx2 - bx1 + 116, 3.5);
      ctx.beginPath();
      ctx.moveTo(bx1 - 56, bridgeY);
      ctx.quadraticCurveTo(bx1 - 24, bridgeY - 2, bx1, horizonY - 74);
      ctx.quadraticCurveTo((bx1 + bx2) * 0.5, bridgeY + 2, bx2, horizonY - 74);
      ctx.quadraticCurveTo(bx2 + 24, bridgeY - 2, bx2 + 56, bridgeY);
      ctx.stroke();
      // Aviation warning lights on bridge towers
      if (weatherId === 'night' || weatherId === 'sunset') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(bx1, horizonY - 78, 2.2, 0, Math.PI * 2);
        ctx.arc(bx2, horizonY - 78, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luxury multi-deck cruise liner gliding on horizon
      const sx = W * 0.78 - Math.sin(timeSec * 0.15) * 18;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sx - 24, horizonY - 17, 48, 5);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(sx - 18, horizonY - 24, 36, 7);
      ctx.fillRect(sx - 10, horizonY - 29, 20, 5);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(sx + 2, horizonY - 34, 5, 5);
      if (weatherId === 'night' || weatherId === 'sunset') {
        ctx.fillStyle = '#fef08a';
        for (let p = -14; p <= 14; p += 6) {
          ctx.fillRect(sx + p, horizonY - 21, 3, 2);
        }
      }

      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#b45309';
      ctx.beginPath();
      ctx.moveTo(W * 0.85, horizonY);
      ctx.lineTo(W * 0.91, horizonY - 20);
      ctx.lineTo(W + 250, horizonY - 20);
      ctx.lineTo(W + 250, horizonY);
      ctx.closePath();
      ctx.fill();

      const lhx = W * 0.92;
      const lhy = horizonY - 20;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(lhx - 5.5, lhy - 36, 11, 36);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(lhx - 5.5, lhy - 26, 11, 8);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lhx - 4, lhy - 42, 8, 6);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lhx - 6, lhy - 46, 12, 4);
      if (weatherId === 'night' || weatherId === 'sunset') {
        const beamAlpha = 0.25 + 0.25 * Math.sin(timeSec * 3);
        ctx.fillStyle = `rgba(254, 240, 138, ${beamAlpha})`;
        ctx.beginPath();
        ctx.moveTo(lhx, lhy - 39);
        ctx.lineTo(lhx - 115, lhy - 62);
        ctx.lineTo(lhx - 115, lhy - 14);
        ctx.closePath();
        ctx.fill();
      }

      for (let b = 0; b < 3; b++) {
        const bx = W * (0.58 + b * 0.11) + Math.sin(timeSec * 0.4 + b) * 14;
        const by = horizonY - 12;
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + 4, by - 22);
        ctx.lineTo(bx + 15, by);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(bx - 4, by, 19, 4);
      }

      // Distant illuminated cruise liner slowly gliding across the ocean horizon
      const shipX = W * 0.62 + ((timeSec * 4.5) % (W * 0.42));
      const shipY = horizonY - 4;
      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(shipX - 28, shipY);
      ctx.lineTo(shipX + 26, shipY);
      ctx.lineTo(shipX + 32, shipY - 6);
      ctx.lineTo(shipX - 24, shipY - 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = weatherId === 'night' ? '#334155' : '#e2e8f0';
      ctx.fillRect(shipX - 18, shipY - 12, 34, 6);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(shipX - 6, shipY - 17, 6, 5);
      if (weatherId === 'night' || weatherId === 'sunset') {
        ctx.fillStyle = '#fef08a';
        for (let w = 0; w < 6; w++) {
          ctx.fillRect(shipX - 15 + w * 5.2, shipY - 10, 2.5, 2);
        }
      }

      // Animated Sun/Moon sparkling water reflection column on the ocean surface
      const shimmerX = W * (0.64 + 0.14 * Math.sin(timeSec * 0.12));
      const shimCol = weatherId === 'sunset' ? '253, 186, 116' : weatherId === 'night' ? '186, 230, 253' : '254, 249, 195';
      for (let s = 0; s < 7; s++) {
        const sy = horizonY + 5 + s * 10;
        const sw = 18 + s * 9 + Math.sin(timeSec * 4 + s * 1.7) * 6;
        ctx.fillStyle = `rgba(${shimCol}, ${Math.max(0.05, 0.34 - s * 0.038)})`;
        ctx.fillRect(shimmerX - sw * 0.5, sy, sw, 2.4);
      }

      ctx.strokeStyle = weatherId === 'night' ? '#94a3b8' : '#f8fafc';
      ctx.lineWidth = 1.8;
      for (let g = 0; g < 4; g++) {
        const gx = ((W * 0.52 + g * 80 + timeSec * 18) % (W * 0.5)) + W * 0.42;
        const gy = 70 + g * 20 + Math.sin(timeSec * 4 + g) * 4;
        ctx.beginPath();
        ctx.arc(gx - 5, gy, 5, Math.PI, Math.PI * 1.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(gx + 5, gy, 5, Math.PI * 1.1, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Living World: City night airliner + sweeping skyscraper searchlights
    if (mapId === 'city') {
      const planeX = (W + 120) - ((timeSec * 16) % (W + 240));
      const planeY = 48 + Math.sin(timeSec * 0.4) * 6;
      ctx.fillStyle = weatherId === 'night' ? 'rgba(226, 232, 240, 0.65)' : 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(planeX, planeY, 16, 2.5);
      ctx.fillRect(planeX + 6, planeY - 3, 4, 8);
      if (Math.floor(timeSec * 3) % 2 === 0) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(planeX + 2, planeY + 1, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (weatherId === 'night') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let sb = 0; sb < 2; sb++) {
          const baseX = sb === 0 ? W * 0.22 : W * 0.78;
          const sway = Math.sin(timeSec * (0.7 + sb * 0.3) + sb * 2.1) * 95;
          const sg = ctx.createLinearGradient(baseX, horizonY, baseX + sway, 0);
          sg.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
          sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.moveTo(baseX - 4, horizonY);
          ctx.lineTo(baseX + 4, horizonY);
          ctx.lineTo(baseX + sway + 34, 0);
          ctx.lineTo(baseX + sway - 34, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Living World: Japan distant Shinkansen bullet train gliding under Mt. Fuji
    if (mapId === 'japan') {
      const vy = horizonY - 12;
      ctx.fillStyle = weatherId === 'night' ? '#1e293b' : '#475569';
      ctx.fillRect(0, vy, W, 3.5);
      const trainX = ((timeSec * 78) % (W + 360)) - 180;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(trainX, vy - 5.5);
      ctx.lineTo(trainX + 115, vy - 5.5);
      ctx.lineTo(trainX + 128, vy - 1);
      ctx.lineTo(trainX, vy - 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(trainX + 2, vy - 3.2, 118, 1.5);
      if (weatherId === 'night' || weatherId === 'sunset') {
        ctx.fillStyle = '#fef08a';
        for (let tw = 0; tw < 12; tw++) {
          ctx.fillRect(trainX + 8 + tw * 8.8, vy - 4.8, 4.5, 1.4);
        }
      }
    }

    ctx.restore(); // end horizon parallax

    // Continuous side backdrop silhouettes anchored to fixed horizon vanishing bounds (never slide/pop on steer)
    const hRoad = {
      left: W * 0.5 - cam.topW * 0.5,
      right: W * 0.5 + cam.topW * 0.5,
    };
    if (mapId === 'forest') {
      ctx.fillStyle = weatherId === 'night' ? '#081b12' : '#123316';
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 8);
      for (let x = 0; x <= hRoad.left - 8; x += 28) {
        const treeTop = 26 + ((x * 13) % 26);
        ctx.lineTo(x, horizonY - treeTop);
      }
      ctx.lineTo(hRoad.left - 8, horizonY + 8);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(hRoad.right + 8, horizonY + 8);
      for (let x = hRoad.right + 8; x <= W; x += 28) {
        const treeTop = 26 + ((x * 17) % 26);
        ctx.lineTo(x, horizonY - treeTop);
      }
      ctx.lineTo(W, horizonY + 8);
      ctx.closePath();
      ctx.fill();
    } else if (mapId === 'city') {
      ctx.fillStyle = weatherId === 'night' ? '#070b14' : '#222b3d';
      for (let x = 0; x < hRoad.left - 12; x += 44) {
        const bh = 48 + ((x * 31) % 68);
        ctx.fillRect(x, horizonY - bh, 42, bh + 8);
      }
      for (let x = hRoad.right + 12; x < W; x += 44) {
        const bh = 48 + ((x * 29) % 68);
        ctx.fillRect(x, horizonY - bh, 42, bh + 8);
      }
    } else if (mapId === 'japan') {
      // Low sakura treeline & traditional tiled eaves only, leaving Fuji, Pagoda & Tokyo Tower clear
      ctx.fillStyle = weatherId === 'night' ? '#2e1036' : '#831843';
      for (let x = 0; x < hRoad.left - 10; x += 36) {
        const th = 11 + ((x * 13) % 10);
        ctx.beginPath();
        ctx.arc(x + 18, horizonY - th * 0.5, th, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let x = hRoad.right + 10; x < W; x += 36) {
        const th = 11 + ((x * 17) % 10);
        ctx.beginPath();
        ctx.arc(x + 18, horizonY - th * 0.5, th, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (mapId === 'old_town') {
      ctx.fillStyle = weatherId === 'night' ? '#2a1c12' : '#7c2d12';
      for (let x = 0; x < hRoad.left - 10; x += 42) {
        const bh = 22 + ((x * 19) % 18);
        ctx.fillRect(x, horizonY - bh, 40, bh + 6);
      }
      for (let x = hRoad.right + 10; x < W; x += 42) {
        const bh = 22 + ((x * 23) % 18);
        ctx.fillRect(x, horizonY - bh, 40, bh + 6);
      }
    } else if (mapId === 'beach') {
      // Lush tropical headland on the left horizon
      ctx.fillStyle = weatherId === 'night' ? '#0c2319' : '#166534';
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 6);
      ctx.lineTo(0, horizonY - 36);
      ctx.quadraticCurveTo(hRoad.left * 0.55, horizonY - 42, hRoad.left - 10, horizonY + 6);
      ctx.closePath();
      ctx.fill();
    } else if (mapId === 'vietnam' && env && env.vnSeg) {
      const terr = env.vnSeg.terrain;
      const subTxt = (env.vnSeg.sub || '').toLowerCase();
      const hasMountain = terr === 'karst' || terr === 'mountain' || terr === 'highlands'
        || /núi|đèo|đỉnh|thất sơn|bà đen|bà nà|yên tử|fansipan|đà lạt/.test(subTxt)
        || (env.vnActiveLmName && /núi|đèo|đỉnh|bà đen|bà nà|yên tử|fansipan|thác/i.test(env.vnActiveLmName));

      if (hasMountain) {
        // Grand 2-layer 3D Mountain Range rising high above the horizon + drifting cloud mist!
        ctx.fillStyle = weatherId === 'night' ? '#0f172a' : (weatherId === 'sunset' ? '#581c87' : '#334155');
        ctx.beginPath();
        ctx.moveTo(0, horizonY + 8);
        for (let x = 0; x <= W; x += 90) {
          const ph = 72 + ((x * 23 + env.vnSeg.provIdx * 31) % 62);
          ctx.lineTo(x + 45, horizonY - ph);
          ctx.lineTo(x + 90, horizonY - ph * 0.42);
        }
        ctx.lineTo(W, horizonY + 8);
        ctx.closePath();
        ctx.fill();

        // Closer lush emerald sculpted mountain ridge
        ctx.fillStyle = weatherId === 'night' ? '#081b15' : (terr === 'karst' ? '#115e59' : '#14532d');
        ctx.beginPath();
        ctx.moveTo(0, horizonY + 8);
        for (let x = 0; x <= W; x += 68) {
          const ph = 42 + ((x * 29 + env.vnSeg.provIdx * 17) % 48);
          ctx.lineTo(x + 34, horizonY - ph);
          ctx.lineTo(x + 68, horizonY - ph * 0.3);
        }
        ctx.lineTo(W, horizonY + 8);
        ctx.closePath();
        ctx.fill();

        // Soft drifting mountain clouds hugging the peaks
        ctx.fillStyle = weatherId === 'night' ? 'rgba(148, 163, 184, 0.14)' : 'rgba(255, 255, 255, 0.34)';
        for (let cl = 0; cl < 4; cl++) {
          const cxM = ((cl * 260 + timeSec * 12) % (W + 180)) - 90;
          ctx.beginPath();
          ctx.ellipse(cxM, horizonY - 46 - (cl % 2) * 22, 68, 13, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (terr === 'city') {
        ctx.fillStyle = weatherId === 'night' ? '#070b14' : '#334155';
        for (let x = 0; x < W; x += 48) {
          if (x > hRoad.left - 24 && x < hRoad.right + 16) continue;
          const bh = 38 + ((x * 37 + env.vnSeg.provIdx * 13) % 66);
          ctx.fillRect(x, horizonY - bh, 42, bh + 8);
          if (weatherId === 'night' || weatherId === 'sunset') {
            ctx.fillStyle = (x % 96 === 0) ? 'rgba(250, 204, 21, 0.65)' : 'rgba(56, 189, 248, 0.65)';
            for (let wy = horizonY - bh + 6; wy < horizonY - 6; wy += 9) {
              for (let wx = x + 5; wx < x + 36; wx += 9) {
                if ((wx + wy) % 3 !== 0) ctx.fillRect(wx, wy, 4, 5);
              }
            }
            ctx.fillStyle = weatherId === 'night' ? '#070b14' : '#334155';
          }
        }
      } else if (terr === 'sea' || terr === 'island' || terr === 'coast') {
        // Distant tropical island silhouettes rising out of the East Sea / Gulf of Thailand
        ctx.fillStyle = weatherId === 'night' ? '#0c2329' : '#0f766e';
        ctx.beginPath();
        ctx.moveTo(W * 0.08, horizonY + 4);
        ctx.quadraticCurveTo(W * 0.2, horizonY - 26, W * 0.34, horizonY + 4);
        ctx.moveTo(W * 0.66, horizonY + 4);
        ctx.quadraticCurveTo(W * 0.8, horizonY - 30, W * 0.94, horizonY + 4);
        ctx.fill();
      }
    }

    const rainAmt = lighting ? lighting.rainIntensity : (weatherId === 'rain' ? 1 : 0);
    const snowAccum = lighting ? lighting.snowAccum : (weatherId === 'snow' ? 1 : 0);
    const inTunnel = !!(env && env.inTunnel);
    const isSnow = !inTunnel && snowAccum > 0.05;
    const isNightOrRain = weatherId === 'night' || weatherId === 'sunset' || rainAmt > 0.1 || isSnow;

    // Distinct per-Sub-Zone / per-Vietnam-Province ground colors!
    const vnSeg = mapId === 'vietnam' && env ? env.vnSeg : null;
    const vnSpecial = mapId === 'vietnam' && env ? env.vnSpecialMode : null;
    const activeZone = map.zones && map.zones.length ? map.zones[zoneIdx % map.zones.length] : null;
    let baseG1 = vnSeg && vnSeg.ground ? vnSeg.ground[0] : (activeZone && activeZone.ground ? activeZone.ground : map.chaseGroundLeft);
    let baseG2 = vnSeg && vnSeg.ground ? vnSeg.ground[1] : (activeZone && activeZone.groundAlt ? activeZone.groundAlt : map.chaseGroundLeftAlt);
    if (vnSpecial === 'bridge') {
      baseG1 = '#0284c7';
      baseG2 = '#0369a1';
    } else if (vnSeg && vnSeg.terrain === 'coast') {
      // Golden coastal sand across land; right ocean is drawn seamlessly along perspective shore below!
      baseG1 = '#e2bd7f';
      baseG2 = '#d4ac6d';
    } else if (vnSeg && vnSeg.terrain === 'island') {
      // On islands (Phú Quốc, Thổ Châu, Côn Đảo, Trường Sa, Lý Sơn, Hoàng Sa): BOTH sides are real island land!
      baseG1 = '#3f6212';
      baseG2 = '#b48a54';
    } else if (vnSeg && (vnSeg.terrain === 'mekong' || vnSeg.terrain === 'red_river')) {
      // Expansive golden ripe rice paddy fields on BOTH sides!
      baseG1 = '#ca8a04';
      baseG2 = '#a16207';
    }

    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, H);
    groundGrad.addColorStop(0, baseG1);
    groundGrad.addColorStop(1, baseG2);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, W, groundH);

    // Golden Ripe Rice Paddy rows & irrigation dikes when driving through Mekong / Red River Delta!
    if (vnSeg && !vnSpecial && (vnSeg.terrain === 'mekong' || vnSeg.terrain === 'red_river')) {
      ctx.save();
      for (let r = 0; r < 14; r++) {
        const f = ((r / 14 + (scrollOffset * 0.0022)) % 1);
        const ry = horizonY + Math.pow(f, 1.85) * groundH;
        const rh = 3 + f * 18;
        ctx.fillStyle = r % 2 === 0 ? 'rgba(250, 204, 21, 0.32)' : 'rgba(101, 163, 13, 0.24)';
        ctx.fillRect(0, ry, W, rh);
        // Subtle green paddy bund/dike line
        ctx.fillStyle = 'rgba(22, 101, 52, 0.42)';
        ctx.fillRect(0, ry, W, 1 + f * 2);
      }
      ctx.restore();
    }

    // Open-Sea Causeway OR River Bridge: animated turquoise waves ONLY during actual sea crossing or bridge!
    if ((vnSeg && vnSeg.terrain === 'sea') || vnSpecial === 'bridge') {
      ctx.save();
      const waveCol = weatherId === 'night' ? 'rgba(125, 211, 252, 0.28)' : 'rgba(240, 249, 255, 0.48)';
      ctx.strokeStyle = waveCol;
      for (let wv = 0; wv < 14; wv++) {
        const f = ((wv / 14 + (scrollOffset * 0.0018)) % 1);
        const wy = horizonY + Math.pow(f, 1.8) * groundH;
        const ww = 18 + f * 95;
        ctx.lineWidth = 1 + f * 2.2;
        const lx = W * 0.12 + Math.sin(timeSec * 2 + wv) * 28 - f * 90;
        ctx.beginPath();
        ctx.moveTo(lx, wy);
        ctx.quadraticCurveTo(lx + ww * 0.5, wy - 3 * f, lx + ww, wy);
        ctx.stroke();
        const rx = W * 0.72 + Math.cos(timeSec * 2 + wv) * 28 + f * 75;
        ctx.beginPath();
        ctx.moveTo(rx, wy);
        ctx.quadraticCurveTo(rx + ww * 0.5, wy - 3 * f, rx + ww, wy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Subtle procedural terrain micro-texture so ground never looks flat
    const terrainGrain = getAsphaltPattern(ctx);
    if (terrainGrain) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.translate(0, (scrollOffset * 0.65) % 96);
      ctx.fillStyle = terrainGrain;
      ctx.fillRect(0, horizonY - 96, W, groundH + 192);
      ctx.restore();
    }

    // Smooth seasonal ground tint & gradual snow accumulation cover (giao mùa!)
    const seasonObj = SEASONS[seasonId];
    if (seasonObj && seasonObj.groundTint && snowAccum < 0.85) {
      ctx.save();
      ctx.globalAlpha = (lighting ? lighting.seasonMix : 1) * (1 - snowAccum);
      ctx.fillStyle = seasonObj.groundTint;
      ctx.fillRect(0, horizonY, W, groundH);
      ctx.restore();
    }
    if (snowAccum > 0.02) {
      ctx.save();
      ctx.globalAlpha = snowAccum;
      const snowG = ctx.createLinearGradient(0, horizonY, 0, H);
      snowG.addColorStop(0, '#cbd5e1');
      snowG.addColorStop(0.35, '#e2e8f0');
      snowG.addColorStop(1, '#f1f5f9');
      ctx.fillStyle = snowG;
      ctx.fillRect(0, horizonY, W, groundH);
      ctx.restore();
    }

    const sTop = evalRoadSlice(cam, 0);
    const sBot = evalRoadSlice(cam, 1);

    // Continuous beach ocean water on right side (smooth perspective shoreline, zero steering seam!)
    if (mapId === 'beach' || (vnSeg && !vnSpecial && vnSeg.terrain === 'coast')) {
      const shoreTop = sTop.right + 16;
      const shoreBot = sBot.right + 91;
      const seaGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      if (isSnow) {
        seaGrad.addColorStop(0, '#475569');
        seaGrad.addColorStop(1, '#1e3a5f');
      } else if (weatherId === 'night') {
        seaGrad.addColorStop(0, '#082f49');
        seaGrad.addColorStop(1, '#0c4a6e');
      } else {
        seaGrad.addColorStop(0, '#0369a1');
        seaGrad.addColorStop(0.5, '#0284c7');
        seaGrad.addColorStop(1, '#075985');
      }
      ctx.fillStyle = seaGrad;
      ctx.beginPath();
      ctx.moveTo(shoreTop, horizonY);
      ctx.lineTo(W + 100, horizonY);
      ctx.lineTo(W + 100, H);
      ctx.lineTo(shoreBot, H);
      ctx.closePath();
      ctx.fill();

      // Continuous white surf foam along shoreline
      ctx.fillStyle = isSnow ? 'rgba(241, 245, 249, 0.78)' : 'rgba(255, 255, 255, 0.58)';
      ctx.beginPath();
      ctx.moveTo(shoreTop - 3, horizonY);
      ctx.lineTo(shoreTop + 4, horizonY);
      ctx.lineTo(shoreBot + 10, H);
      ctx.lineTo(shoreBot - 9, H);
      ctx.closePath();
      ctx.fill();

      // Gentle sun/moon glints + sparkling diamond caustics on ocean
      if (weatherId !== 'rain' && !isSnow) {
        ctx.fillStyle = weatherId === 'night'
          ? 'rgba(254, 249, 195, 0.22)'
          : weatherId === 'sunset'
          ? 'rgba(251, 146, 60, 0.28)'
          : 'rgba(255, 255, 255, 0.26)';
        for (let g = 0; g < 12; g++) {
          const gt = Math.pow((g + 1) / 13, 1.7);
          const gy = horizonY + gt * groundH;
          const gShore = shoreTop + (shoreBot - shoreTop) * gt;
          const gx = gShore + 55 + gt * 115 + Math.sin(timeSec * 2.4 + g * 1.7) * 14;
          ctx.beginPath();
          ctx.ellipse(gx, gy, 10 + gt * 24, 1.5 + gt * 2, 0, 0, Math.PI * 2);
          ctx.fill();
          // Diamond sunlit sparkle twinkle
          if (Math.sin(timeSec * 6.5 + g * 2.9) > 0.55) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(gx + 18 * gt, gy, 1.4 + gt * 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = weatherId === 'night'
              ? 'rgba(254, 249, 195, 0.22)'
              : weatherId === 'sunset'
              ? 'rgba(251, 146, 60, 0.28)'
              : 'rgba(255, 255, 255, 0.26)';
          }
        }
      }
    }

    // Continuous sidewalks along urban maps & Vietnam Cities (TP.HCM, Đà Nẵng, Hải Phòng, Hà Nội)
    if (mapId === 'city' || mapId === 'old_town' || mapId === 'japan' || (vnSeg && !vnSpecial && vnSeg.terrain === 'city')) {
      const walkWTop = 10;
      const walkWBot = 140;
      const walkGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      if (isSnow) {
        walkGrad.addColorStop(0, '#cbd5e1');
        walkGrad.addColorStop(1, '#e2e8f0');
      } else if (mapId === 'old_town') {
        walkGrad.addColorStop(0, '#755639');
        walkGrad.addColorStop(1, '#5e432b');
      } else {
        walkGrad.addColorStop(0, '#334155');
        walkGrad.addColorStop(1, '#1e293b');
      }
      ctx.fillStyle = walkGrad;
      ctx.beginPath();
      ctx.moveTo(sTop.left - walkWTop, horizonY);
      ctx.lineTo(sTop.left, horizonY);
      ctx.lineTo(sBot.left, H);
      ctx.lineTo(sBot.left - walkWBot, H);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(sTop.right, horizonY);
      ctx.lineTo(sTop.right + walkWTop, horizonY);
      ctx.lineTo(sBot.right + walkWBot, H);
      ctx.lineTo(sBot.right, H);
      ctx.closePath();
      ctx.fill();
    }

    // Single continuous seamless asphalt road trapezoid with realistic perspective depth shading
    const roadGrad = ctx.createLinearGradient(0, horizonY, 0, H);
    if (isSnow) {
      roadGrad.addColorStop(0, '#475569');
      roadGrad.addColorStop(0.45, '#2b3544');
      roadGrad.addColorStop(1, '#1e2733');
    } else {
      roadGrad.addColorStop(0, weatherId === 'night' ? '#1e293b' : '#475569');
      roadGrad.addColorStop(0.32, map.roadColor);
      roadGrad.addColorStop(1, weatherId === 'night' ? '#090d16' : '#18202c');
    }
    ctx.fillStyle = roadGrad;
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.fill();

    // Procedural fine tarmac mineral grain texture + realistic driven-on tire-wear tracks per lane
    const grain = getAsphaltPattern(ctx);
    if (grain) {
      ctx.save();
      ctx.clip();
      ctx.translate(0, (scrollOffset * 0.9) % 96);
      ctx.fillStyle = grain;
      ctx.fillRect(0, horizonY - 96, W, groundH + 192);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.11)';
    for (let lane = 0; lane < 4; lane++) {
      const fA = (lane + 0.24) / 4;
      const fB = (lane + 0.36) / 4;
      const fC = (lane + 0.64) / 4;
      const fD = (lane + 0.76) / 4;
      ctx.beginPath();
      ctx.moveTo(sTop.left + sTop.roadW * fA, horizonY);
      ctx.lineTo(sTop.left + sTop.roadW * fB, horizonY);
      ctx.lineTo(sBot.left + sBot.roadW * fB, H);
      ctx.lineTo(sBot.left + sBot.roadW * fA, H);
      ctx.moveTo(sTop.left + sTop.roadW * fC, horizonY);
      ctx.lineTo(sTop.left + sTop.roadW * fD, horizonY);
      ctx.lineTo(sBot.left + sBot.roadW * fD, H);
      ctx.lineTo(sBot.left + sBot.roadW * fC, H);
      ctx.closePath();
      ctx.fill();
    }

    if (weatherId === 'rain') {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.fill();
    } else if (weatherId === 'night') {
      const refl =
        mapId === 'city'
          ? 'rgba(56, 189, 248, 0.06)'
          : mapId === 'old_town'
          ? 'rgba(251, 146, 60, 0.08)'
          : 'rgba(244, 114, 182, 0.05)';
      ctx.fillStyle = refl;
      ctx.fill();
    } else if (isSnow) {
      // Light powdery frost sheen on road + darker cleared tire tracks
      ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
      ctx.fill();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      for (let lane = 0; lane < 4; lane++) {
        const l1 = (lane + 0.28) / 4;
        const l2 = (lane + 0.72) / 4;
        ctx.beginPath();
        ctx.moveTo(sTop.left + sTop.roadW * l1, horizonY);
        ctx.lineTo(sTop.left + sTop.roadW * l2, horizonY);
        ctx.lineTo(sBot.left + sBot.roadW * l2, H);
        ctx.lineTo(sBot.left + sBot.roadW * l1, H);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Asphalt-grade Glossy Specular Road Reflections (sunset golden sheen / wet neon streaks)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.clip();
    if (weatherId === 'sunset' || (isChill && weatherId === 'day')) {
      const sunRefl = ctx.createLinearGradient(0, horizonY, 0, H);
      sunRefl.addColorStop(0, weatherId === 'sunset' ? 'rgba(251, 146, 60, 0.26)' : 'rgba(254, 240, 138, 0.12)');
      sunRefl.addColorStop(0.55, weatherId === 'sunset' ? 'rgba(249, 115, 22, 0.09)' : 'rgba(254, 240, 138, 0.04)');
      sunRefl.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sunRefl;
      ctx.beginPath();
      ctx.moveTo(sTop.centerX - sTop.roadW * 0.28, horizonY);
      ctx.lineTo(sTop.centerX + sTop.roadW * 0.28, horizonY);
      ctx.lineTo(sBot.centerX + sBot.roadW * 0.22, H);
      ctx.lineTo(sBot.centerX - sBot.roadW * 0.22, H);
      ctx.closePath();
      ctx.fill();
    } else if (weatherId === 'night' || weatherId === 'rain') {
      const leftColor = mapId === 'old_town'
        ? 'rgba(251, 146, 60, 0.22)'
        : mapId === 'japan'
        ? 'rgba(236, 72, 153, 0.22)'
        : 'rgba(56, 189, 248, 0.22)';
      const rightColor = mapId === 'old_town'
        ? 'rgba(250, 204, 21, 0.18)'
        : mapId === 'city'
        ? 'rgba(168, 85, 247, 0.20)'
        : 'rgba(56, 189, 248, 0.18)';
      const reflGradL = ctx.createLinearGradient(0, horizonY, 0, H);
      reflGradL.addColorStop(0, leftColor);
      reflGradL.addColorStop(0.75, 'rgba(0,0,0,0)');
      ctx.fillStyle = reflGradL;
      ctx.beginPath();
      ctx.moveTo(sTop.left, horizonY);
      ctx.lineTo(sTop.left + sTop.roadW * 0.24, horizonY);
      ctx.lineTo(sBot.left + sBot.roadW * 0.22, H);
      ctx.lineTo(sBot.left, H);
      ctx.closePath();
      ctx.fill();

      const reflGradR = ctx.createLinearGradient(0, horizonY, 0, H);
      reflGradR.addColorStop(0, rightColor);
      reflGradR.addColorStop(0.75, 'rgba(0,0,0,0)');
      ctx.fillStyle = reflGradR;
      ctx.beginPath();
      ctx.moveTo(sTop.right - sTop.roadW * 0.24, horizonY);
      ctx.lineTo(sTop.right, horizonY);
      ctx.lineTo(sBot.right, H);
      ctx.lineTo(sBot.right - sBot.roadW * 0.22, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Continuous smooth road shoulders / curbs
    const swTop = 3;
    const swBot = 15;
    ctx.fillStyle = isSnow ? '#f8fafc' : map.roadShoulder;
    ctx.beginPath();
    ctx.moveTo(sTop.left - swTop, horizonY);
    ctx.lineTo(sTop.left, horizonY);
    ctx.lineTo(sBot.left, H);
    ctx.lineTo(sBot.left - swBot, H);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sTop.right, horizonY);
    ctx.lineTo(sTop.right + swTop, horizonY);
    ctx.lineTo(sBot.right + swBot, H);
    ctx.lineTo(sBot.right, H);
    ctx.closePath();
    ctx.fill();

    // Solid crisp outer edge lines + soft ambient occlusion shadow along inner curbs
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.left + 4, horizonY);
    ctx.lineTo(sBot.left + 22, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(sTop.right - 4, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.right - 22, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isSnow ? '#e2e8f0' : map.edgeLine;
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.left + 1.2, horizonY);
    ctx.lineTo(sBot.left + 5, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sTop.right - 1.2, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.right - 5, H);
    ctx.closePath();
    ctx.fill();

    // Piled snowdrifts accumulated along both sides of the road in Snow weather
    if (isSnow) {
      const driftWTop = 10;
      const driftWBot = 62;
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(sTop.left - driftWTop, horizonY);
      ctx.lineTo(sTop.left + 2, horizonY);
      ctx.lineTo(sBot.left + 14, H);
      ctx.lineTo(sBot.left - driftWBot, H);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(sTop.right - 2, horizonY);
      ctx.lineTo(sTop.right + driftWTop, horizonY);
      ctx.lineTo(sBot.right + driftWBot, H);
      ctx.lineTo(sBot.right - 14, H);
      ctx.closePath();
      ctx.fill();

      // Bright top snowbank ridge
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(sTop.left - driftWTop * 0.7, horizonY);
      ctx.lineTo(sTop.left, horizonY);
      ctx.lineTo(sBot.left + 2, H);
      ctx.lineTo(sBot.left - driftWBot * 0.72, H);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(sTop.right, horizonY);
      ctx.lineTo(sTop.right + driftWTop * 0.7, horizonY);
      ctx.lineTo(sBot.right + driftWBot * 0.72, H);
      ctx.lineTo(sBot.right - 2, H);
      ctx.closePath();
      ctx.fill();
    }

    // Continuous smooth guardrails in Forest & Beach
    if (mapId === 'forest' || mapId === 'beach') {
      const railOffTop = 10;
      const railOffBot = 34;
      const railHTop = 5;
      const railHBot = 19;
      ctx.fillStyle = isSnow ? '#e2e8f0' : (mapId === 'forest' ? '#78350f' : '#94a3b8');
      ctx.beginPath();
      ctx.moveTo(sTop.left - railOffTop, horizonY - railHTop);
      ctx.lineTo(sTop.left - railOffTop + 2, horizonY - railHTop + 3);
      ctx.lineTo(sBot.left - railOffBot + 3, H - railHBot + 6);
      ctx.lineTo(sBot.left - railOffBot, H - railHBot);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(sTop.right + railOffTop, horizonY - railHTop);
      ctx.lineTo(sTop.right + railOffTop - 2, horizonY - railHTop + 3);
      ctx.lineTo(sBot.right + railOffBot - 3, H - railHBot + 6);
      ctx.lineTo(sBot.right + railOffBot, H - railHBot);
      ctx.closePath();
      ctx.fill();
    }

    // Perspective vertical dashed lane dividers, snowbank mounds & guardrail posts only (no horizontal bars!)
    const slices = 28;
    const cycle = (scrollOffset * 0.015) % 2;

    for (let i = 0; i < slices; i++) {
      const t1 = Math.pow(i / slices, 1.85);
      const t2 = Math.pow((i + 1) / slices, 1.85);
      const y1 = horizonY + t1 * groundH;
      const y2 = horizonY + t2 * groundH;

      const s1 = evalRoadSlice(cam, t1);
      const s2 = evalRoadSlice(cam, t2);

      const stripeIdx = Math.floor(i - cycle * 3);
      const isAlt = ((stripeIdx % 2) + 2) % 2 === 0;

      // Sculpted roadside snowbank mounds + twinkling frost crystals scaling smoothly with snowAccum (blocked in tunnel)
      if (!inTunnel && snowAccum > 0.08 && isAlt && i > 2) {
        const moundR = (5 + t1 * 26) * snowAccum;
        ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(1, snowAccum * 1.15)})`;
        ctx.beginPath();
        ctx.ellipse(s1.left - 8 - t1 * 24, y1, moundR * 1.4, moundR * 0.45, 0, 0, Math.PI * 2);
        ctx.ellipse(s1.right + 8 + t1 * 24, y1, moundR * 1.4, moundR * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        if (snowAccum > 0.4 && Math.sin(timeSec * 5 + i * 2.3) > 0.35) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(s1.left - 12 - t1 * 26, y1 - 2, 1.2 + t1 * 1.8, 0, Math.PI * 2);
          ctx.arc(s1.right + 12 + t1 * 26, y1 - 2, 1.2 + t1 * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Season-reactive road surface debris: Autumn fallen leaves / Spring petals along road edges (blocked in tunnel)
      if (!inTunnel && snowAccum < 0.3 && i > 5 && isAlt) {
        if (seasonId === 'autumn') {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(234, 88, 12, 0.72)' : 'rgba(245, 158, 11, 0.72)';
          const lr = 2 + t1 * 4.5;
          ctx.beginPath();
          ctx.ellipse(s1.left + 8 + t1 * 28, y1, lr * 1.3, lr * 0.5, 0.4, 0, Math.PI * 2);
          ctx.ellipse(s1.right - 8 - t1 * 28, y1 + 2, lr * 1.3, lr * 0.5, -0.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (seasonId === 'spring') {
          ctx.fillStyle = 'rgba(251, 207, 232, 0.65)';
          const pr = 1.6 + t1 * 3.2;
          ctx.beginPath();
          ctx.ellipse(s1.left + 10 + t1 * 24, y1, pr * 1.2, pr * 0.5, 0.3, 0, Math.PI * 2);
          ctx.ellipse(s1.right - 10 - t1 * 24, y1 + 2, pr * 1.2, pr * 0.5, -0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Warm/Neon Streetlight & Lantern Light Pools cast onto urban road edges at Night & Sunset!
      if (!inTunnel && (weatherId === 'night' || weatherId === 'sunset') && (mapId === 'city' || mapId === 'old_town' || mapId === 'japan') && i > 4 && i % 4 === 0) {
        const poolR = 14 + t1 * 48;
        ctx.fillStyle = mapId === 'old_town'
          ? 'rgba(251, 146, 60, 0.14)'
          : mapId === 'japan'
          ? 'rgba(244, 114, 182, 0.13)'
          : 'rgba(56, 189, 248, 0.14)';
        ctx.beginPath();
        ctx.ellipse(s1.left + poolR * 0.45, y1, poolR, poolR * 0.24, 0, 0, Math.PI * 2);
        ctx.ellipse(s1.right - poolR * 0.45, y1, poolR, poolR * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rain splash ripples on wet road surface scaling smoothly with rainIntensity (blocked inside tunnel!)
      if (!inTunnel && rainAmt > 0.08 && i > 7 && i % 3 === 0) {
        const ripPhase = (timeSec * 3.5 + i * 0.7) % 1;
        const rx = s1.left + s1.roadW * (0.18 + ((i * 37) % 64) / 100);
        ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - ripPhase) * 0.36 * rainAmt})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(rx, y1, (3 + ripPhase * 12) * (0.4 + t1), (1 + ripPhase * 3.5) * (0.4 + t1), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Guardrail vertical posts
      if ((mapId === 'forest' || mapId === 'beach') && i > 1 && isAlt) {
        const railOff1 = 10 + t1 * 24;
        const railH1 = 5 + t1 * 14;
        ctx.fillStyle = mapId === 'forest' ? '#451a03' : '#475569';
        ctx.fillRect(s1.left - railOff1 - 2, y1 - railH1, 3 + t1 * 4, railH1);
        ctx.fillRect(s1.right + railOff1 - 2, y1 - railH1, 3 + t1 * 4, railH1);
      }

      // Dashed 4-lane dividers & cat's-eye studs
      if (isAlt) {
        ctx.fillStyle = map.laneLine;
        for (let lane = 1; lane <= 3; lane++) {
          const frac = lane / 4;
          const cx1 = s1.left + s1.roadW * frac;
          const cx2 = s2.left + s2.roadW * frac;
          const dw1 = 1 + t1 * 4.5;
          const dw2 = 1 + t2 * 4.5;
          ctx.beginPath();
          ctx.moveTo(cx1 - dw1, y1);
          ctx.lineTo(cx1 + dw1, y1);
          ctx.lineTo(cx2 + dw2, y2);
          ctx.lineTo(cx2 - dw2, y2);
          ctx.closePath();
          ctx.fill();
        }
      } else if (isNightOrRain && i > 4) {
        const studCol = isSnow
          ? 'rgba(186, 230, 253, 0.85)'
          : mapId === 'city'
          ? 'rgba(56, 189, 248, 0.92)'
          : 'rgba(253, 224, 71, 0.92)';
        const haloCol = isSnow
          ? 'rgba(186, 230, 253, 0.22)'
          : mapId === 'city'
          ? 'rgba(56, 189, 248, 0.24)'
          : 'rgba(253, 224, 71, 0.22)';
        for (let lane = 1; lane <= 3; lane++) {
          const frac = lane / 4;
          const cx = s1.left + s1.roadW * frac;
          const cy = (y1 + y2) * 0.5;
          const r = 1 + t1 * 2.2;
          ctx.fillStyle = haloCol;
          ctx.beginPath();
          ctx.ellipse(cx, cy, r * 3.4, r * 1.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = studCol;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Horizon depth atmospheric fog blending ground into sky
    const fogGrad = ctx.createLinearGradient(0, horizonY - 8, 0, horizonY + 42);
    fogGrad.addColorStop(0, weather.skyBottom);
    fogGrad.addColorStop(0.35, weatherId === 'night' ? 'rgba(30, 27, 75, 0.45)' : isSnow ? 'rgba(241, 245, 249, 0.58)' : 'rgba(255, 255, 255, 0.35)');
    fogGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, horizonY - 8, W, 50);

    // Forest volumetric sunbeams
    if (mapId === 'forest' && (weatherId === 'day' || weatherId === 'sunset')) {
      ctx.save();
      ctx.fillStyle = weatherId === 'sunset' ? 'rgba(253, 186, 116, 0.08)' : 'rgba(254, 249, 195, 0.09)';
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.moveTo(120 + b * 240, 0);
        ctx.lineTo(220 + b * 240, 0);
        ctx.lineTo(420 + b * 240, H);
        ctx.lineTo(280 + b * 240, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawRoadProp(ctx, mapId, propType, x, y, scale, viewMode, weatherId, timeSec, side = -1, variant = 0, label = '') {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(scale) || scale <= 0) return;

    // Delegate Vietnam 34-Province Landmarks & Regional Crops directly to window.GameVietnam
    if (window.GameVietnam && typeof propType === 'string') {
      if (propType.startsWith('vn_lm:')) {
        window.GameVietnam.drawVietnamLandmark(ctx, propType.slice(6), x, y, scale, weatherId, timeSec, side, label);
        return;
      }
      if (propType.startsWith('vn_crop:')) {
        window.GameVietnam.drawVietnamCropProp(ctx, propType.slice(8), x, y, scale, weatherId, timeSec);
        return;
      }
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const isNight = weatherId === 'night' || weatherId === 'sunset';
    const outward = side < 0 ? -1 : 1; // points away from road
    const inward = -outward; // points toward road
    const vIdx = variant || 0;

    // Universal soft grounded ambient-occlusion contact shadow for 3D props
    if (viewMode !== 'topdown' && propType !== 'sailboat' && propType !== 'ocean_rock') {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.24)';
      ctx.beginPath();
      ctx.ellipse(outward * 6, 1.5, 24, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (propType === 'palm') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = 'rgba(0,0,0,0.24)';
        ctx.beginPath();
        ctx.ellipse(6, 7, 25, 25, 0, 0, Math.PI * 2);
        ctx.fill();
        for (let a = 0; a < 8; a++) {
          ctx.save();
          ctx.rotate((a * Math.PI * 2) / 8 + Math.sin(timeSec * 1.5 + x) * 0.05);
          ctx.fillStyle = a % 2 === 0 ? '#15803d' : '#16a34a';
          ctx.beginPath();
          ctx.ellipse(15, 0, 17, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.beginPath();
        ctx.ellipse(outward * 8, 2, 16, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 8.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(inward * 10, -40, inward * 4, -84);
        ctx.stroke();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.arc(inward * 4 - 3, -78, 4, 0, Math.PI * 2);
        ctx.arc(inward * 4 + 4, -77, 4, 0, Math.PI * 2);
        ctx.fill();

        const sway = Math.sin(timeSec * 2 + x * 0.02) * 0.06;
        for (let a = -3; a <= 3; a++) {
          ctx.save();
          ctx.translate(inward * 4, -84);
          ctx.rotate(a * 0.45 + sway);
          const fGrad = ctx.createLinearGradient(0, -5, 36, 5);
          fGrad.addColorStop(0, '#14532d');
          fGrad.addColorStop(0.55, a % 2 === 0 ? '#16a34a' : '#15803d');
          fGrad.addColorStop(1, '#4ade80');
          ctx.fillStyle = fGrad;
          ctx.beginPath();
          ctx.ellipse(20, 0, 23, 5.5, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    } else if (propType === 'umbrella') {
      const uy = viewMode === 'topdown' ? 0 : -24;
      if (viewMode === 'chase') {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-1.5, -26, 3, 26);
      }
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, uy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      for (let s = 0; s < 3; s++) {
        ctx.beginPath();
        ctx.moveTo(0, uy);
        ctx.arc(0, uy, 18, s * ((Math.PI * 2) / 3), s * ((Math.PI * 2) / 3) + 0.9);
        ctx.closePath();
        ctx.fill();
      }
    } else if (propType === 'surfboard') {
      ctx.save();
      ctx.rotate(viewMode === 'topdown' ? 0.45 : -0.18);
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.ellipse(0, viewMode === 'topdown' ? 0 : -17, 6.5, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-2, viewMode === 'topdown' ? -16 : -33, 4, 32);
      ctx.restore();
    } else if (propType === 'cliff_rock') {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-10, viewMode === 'topdown' ? -10 : -24);
      ctx.lineTo(8, viewMode === 'topdown' ? -8 : -20);
      ctx.lineTo(18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-8, viewMode === 'topdown' ? -12 : -26, 14, 4);
    } else if (propType === 'tiki') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#a16207';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-16, -30, 4, 30);
        ctx.fillRect(12, -30, 4, 30);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(-16, -12, 32, 12);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(-28, -28);
        ctx.lineTo(0, -52);
        ctx.lineTo(28, -28);
        ctx.closePath();
        ctx.fill();
        if (isNight) {
          ctx.fillStyle = '#fde047';
          ctx.fillRect(-18, -28, 36, 3);
        }
      }
    } else if (propType === 'lifeguard') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-18, -18, 36, 36);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-18, -5, 36, 10);
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-16, -24, 4, 24);
        ctx.fillRect(12, -24, 4, 24);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-18, -50, 36, 28);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(-12, -44, 24, 10);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(-22, -50);
        ctx.lineTo(0, -64);
        ctx.lineTo(22, -50);
        ctx.closePath();
        ctx.fill();
      }
    } else if (propType === 'beach_villa') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-26, -22, 52, 44);
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(-16, -12, 32, 24);
      } else {
        const fStart = outward * 10;
        const fEnd = outward * 96;
        const xMin = Math.min(fStart, fEnd);
        const xW = Math.abs(fEnd - fStart);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(xMin, -74, xW, 74);
        ctx.fillStyle = '#d4a373';
        ctx.beginPath();
        ctx.moveTo(fStart, 0);
        ctx.lineTo(fStart, -74);
        ctx.lineTo(inward * 12, -64);
        ctx.lineTo(inward * 12, -2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = isNight ? '#fde047' : '#38bdf8';
        ctx.fillRect(xMin + 12, -56, xW - 24, 20);
        ctx.fillRect(xMin + 12, -26, xW - 24, 20);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(xMin - 4, -76, xW + 8, 8);
      }
    } else if (propType === 'pine' || propType === 'oak' || propType === 'birch' || propType === 'autumn_tree') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.arc(5, 6, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle =
          propType === 'autumn_tree'
            ? '#d97706'
            : propType === 'birch'
            ? '#84cc16'
            : propType === 'pine'
            ? '#14532d'
            : '#15803d';
        ctx.beginPath();
        ctx.arc(0, 0, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle =
          propType === 'autumn_tree'
            ? '#fbbf24'
            : propType === 'birch'
            ? '#bef264'
            : '#22c55e';
        ctx.beginPath();
        ctx.arc(-4, -4, 13, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const treeBoost = 1 + vIdx * 0.12;
        ctx.save();
        ctx.scale(treeBoost, treeBoost);
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 18, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = propType === 'birch' ? '#e2e8f0' : '#5c3a21';
        ctx.fillRect(-5, -30, 10, 30);
        if (propType === 'birch') {
          ctx.fillStyle = '#334155';
          ctx.fillRect(-5, -22, 6, 2);
          ctx.fillRect(0, -14, 5, 2);
        }

        if (propType === 'pine') {
          const tiers = [
            { y: -24, w: 30, h: 34, c: '#14532d', hi: '#166534' },
            { y: -46, w: 24, h: 32, c: '#15803d', hi: '#22c55e' },
            { y: -68, w: 17, h: 30, c: '#16a34a', hi: '#4ade80' },
          ];
          for (const t of tiers) {
            ctx.fillStyle = t.c;
            ctx.beginPath();
            ctx.moveTo(-t.w, t.y);
            ctx.lineTo(0, t.y - t.h);
            ctx.lineTo(t.w, t.y);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = t.hi;
            ctx.beginPath();
            ctx.moveTo(-t.w * 0.55, t.y);
            ctx.lineTo(0, t.y - t.h);
            ctx.lineTo(0, t.y);
            ctx.closePath();
            ctx.fill();
          }
        } else {
          const baseCol =
            propType === 'autumn_tree' ? '#b45309' : propType === 'birch' ? '#65a30d' : '#15803d';
          const midCol =
            propType === 'autumn_tree' ? '#f59e0b' : propType === 'birch' ? '#a3e635' : '#22c55e';
          const hiCol =
            propType === 'autumn_tree' ? '#fde047' : '#bef264';
          ctx.fillStyle = baseCol;
          ctx.beginPath();
          ctx.arc(0, -54, 28, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = midCol;
          ctx.beginPath();
          ctx.arc(-8, -60, 17, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hiCol;
          ctx.beginPath();
          ctx.arc(-10, -64, 9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    } else if (propType === 'shrub_hedge') {
      ctx.fillStyle = mapId === 'old_town' ? '#15803d' : '#166534';
      ctx.beginPath();
      ctx.ellipse(0, viewMode === 'topdown' ? 0 : -8, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(-5, viewMode === 'topdown' ? -2 : -11, 10, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      if (mapId === 'old_town' || mapId === 'japan') {
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(5, viewMode === 'topdown' ? 2 : -10, 3, 0, Math.PI * 2);
        ctx.arc(-4, viewMode === 'topdown' ? -2 : -12, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'parked_car') {
      const pColors = ['#64748b', '#cbd5e1', '#1e3a8a', '#991b1b'];
      const pCol = pColors[vIdx % pColors.length];
      if (viewMode === 'topdown') {
        ctx.fillStyle = pCol;
        ctx.fillRect(-11, -20, 22, 40);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-8, -12, 16, 10);
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-17, -9, 7, 9);
        ctx.fillRect(10, -9, 7, 9);
        ctx.fillStyle = pCol;
        ctx.fillRect(-18, -22, 36, 16);
        ctx.fillRect(-13, -34, 26, 13);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-10, -31, 20, 9);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-16, -18, 6, 4);
        ctx.fillRect(10, -18, 6, 4);
      }
    } else if (propType === 'utility_pole') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#475569';
        ctx.fillRect(-2.5, -96, 5, 96);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-16, -88, 32, 3.5);
        ctx.fillRect(-13, -76, 26, 3);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(inward * 4 - 4, -68, 8, 12);
      }
    } else if (propType === 'fire_hydrant') {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-4, viewMode === 'topdown' ? -4 : -16, 8, viewMode === 'topdown' ? 8 : 16);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-5, viewMode === 'topdown' ? -1 : -13, 10, 3);
    } else if (propType === 'bollard_post') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-2.5, viewMode === 'topdown' ? -2.5 : -18, 5, viewMode === 'topdown' ? 5 : 18);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-2.5, viewMode === 'topdown' ? -1 : -15, 5, 4);
    } else if (propType === 'speed_sign') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-2, -46, 4, 46);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, -48, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('80', 0, -48);
      }
    } else if (propType === 'wildflower_patch') {
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.ellipse(0, viewMode === 'topdown' ? 0 : -5, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      const flCols = ['#fde047', '#f472b6', '#f8fafc', '#fb923c'];
      for (let f = 0; f < 5; f++) {
        ctx.fillStyle = flCols[(f + vIdx) % flCols.length];
        ctx.beginPath();
        ctx.arc(-10 + f * 5, viewMode === 'topdown' ? (f % 2) * 3 : -7 - (f % 2) * 3, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'palm_cluster') {
      const py = viewMode === 'topdown' ? 0 : -72;
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(-10, -4, 18, 0, Math.PI * 2);
        ctx.arc(10, 4, 16, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.quadraticCurveTo(inward * 6, -38, inward * 12, py);
        ctx.moveTo(8, 0);
        ctx.quadraticCurveTo(outward * 4, -32, outward * 8, py + 12);
        ctx.stroke();
        for (let t = 0; t < 2; t++) {
          const cx = t === 0 ? inward * 12 : outward * 8;
          const cy = t === 0 ? py : py + 12;
          for (let a = -2; a <= 2; a++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a * 0.5);
            ctx.fillStyle = a % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.beginPath();
            ctx.ellipse(17, 0, 19, 5, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    } else if (propType === 'jp_lantern_pole') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-2, -48, 4, 48);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(inward * 6, -42, 6, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        if (isNight) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.32)';
          ctx.beginPath();
          ctx.arc(inward * 6, -42, 20, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (propType === 'bush_fern') {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(-6, viewMode === 'topdown' ? 0 : -8, 12, 0, Math.PI * 2);
      ctx.arc(8, viewMode === 'topdown' ? 2 : -7, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(0, viewMode === 'topdown' ? -3 : -12, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (propType === 'cabin') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-26, -22, 52, 44);
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-30, -48, 60, 48);
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.moveTo(-36, -48);
        ctx.lineTo(0, -72);
        ctx.lineTo(36, -48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = isNight ? '#fde047' : '#94a3b8';
        ctx.fillRect(-18, -32, 14, 14);
        ctx.fillRect(6, -24, 14, 24);
      }
    } else if (propType === 'rock_flowers') {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.ellipse(0, viewMode === 'topdown' ? 0 : -7, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(-10, viewMode === 'topdown' ? 6 : -4, 3, 0, Math.PI * 2);
      ctx.arc(9, viewMode === 'topdown' ? -5 : -6, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (propType === 'ranger_sign') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-12, -5, 24, 10);
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-2, -32, 4, 32);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(-16, -38, 32, 16);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-11, -33, 22, 2);
      }
    } else if (propType === 'building' || propType === 'city_mall') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-32, -32, 64, 64);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.strokeRect(-32, -32, 64, 64);
        ctx.fillStyle = isNight ? '#38bdf8' : '#64748b';
        ctx.fillRect(4, -18, 16, 12);
      } else {
        // 3D Skyscraper with organic height/tone variation per variant
        const heights = [255, 210, 285, 195];
        const bColors = [
          ['#0f172a', '#1e293b', '#090d16'],
          ['#1e293b', '#334155', '#0f172a'],
          ['#172554', '#1e3a8a', '#090d16'],
          ['#27272a', '#3f3f46', '#18181b'],
        ];
        const pal = bColors[vIdx % bColors.length];
        const bH = propType === 'city_mall' ? 155 : heights[vIdx % heights.length];
        const fStart = outward * 14;
        const fEnd = outward * 124;
        const xMin = Math.min(fStart, fEnd);
        const xW = Math.abs(fEnd - fStart);

        const bGrad = ctx.createLinearGradient(xMin, -bH, xMin + xW, 0);
        bGrad.addColorStop(0, pal[0]);
        bGrad.addColorStop(0.5, pal[1]);
        bGrad.addColorStop(1, pal[2]);
        ctx.fillStyle = bGrad;
        ctx.fillRect(xMin, -bH, xW, bH);

        // Road-facing 3D side wall
        ctx.fillStyle = pal[2];
        ctx.beginPath();
        ctx.moveTo(fStart, 0);
        ctx.lineTo(fStart, -bH);
        ctx.lineTo(inward * 16, -bH + 22);
        ctx.lineTo(inward * 16, -4);
        ctx.closePath();
        ctx.fill();

        // Horizontal floor ledges + lit office windows
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        for (let ly = -bH + 28; ly < -36; ly += 28) {
          ctx.fillRect(xMin, ly, xW, 2);
        }
        // Rooftop water tank & antenna
        ctx.fillStyle = '#334155';
        ctx.fillRect(xMin + xW * 0.25, -bH - 14, 16, 14);
        ctx.fillRect(xMin + xW * 0.68, -bH - 22, 3, 22);

        ctx.fillStyle = isNight ? 'rgba(253, 224, 71, 0.82)' : '#475569';
        for (let wy = -bH + 16; wy < -42; wy += 14) {
          for (let wx = xMin + 10; wx < xMin + xW - 14; wx += 14) {
            if ((wx + wy + vIdx) % 5 !== 0) ctx.fillRect(wx, wy, 9, 8);
          }
          ctx.fillStyle = isNight ? 'rgba(56, 189, 248, 0.58)' : '#334155';
          ctx.fillRect(Math.min(fStart, inward * 12) + 3, wy + 5, 16, 7);
          ctx.fillStyle = isNight ? 'rgba(253, 224, 71, 0.82)' : '#475569';
        }

        // Ground-floor illuminated retail shopfront + neon sign + awning
        const awnings = ['#ec4899', '#0ea5e9', '#f59e0b', '#10b981'];
        const signs = ['CAFE', 'HOTEL', 'METRO', '24H'];
        ctx.fillStyle = propType === 'city_mall' ? '#0ea5e9' : '#1e40af';
        ctx.fillRect(xMin + 6, -34, xW - 12, 32);
        ctx.fillStyle = isNight ? '#fef08a' : '#bae6fd';
        ctx.fillRect(Math.min(fStart, inward * 14) + 2, -26, 22, 22);
        ctx.fillStyle = awnings[vIdx % awnings.length];
        ctx.fillRect(Math.min(fStart, inward * 16), -34, xW + 26, 6);
        ctx.fillStyle = '#090d16';
        ctx.fillRect(xMin + 16, -48, 44, 12);
        ctx.fillStyle = awnings[vIdx % awnings.length];
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(signs[vIdx % signs.length], xMin + 38, -39);
      }
    } else if (propType === 'bus_stop') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-10, -18, 20, 36);
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(-14, -36, 28, 36);
        ctx.fillStyle = isNight ? '#38bdf8' : '#7dd3fc';
        ctx.fillRect(-11, -32, 22, 24);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-18, -38, 36, 4);
      }
    } else if (propType === 'traffic_light') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-3, -3, 6, 6);
      } else {
        ctx.fillStyle = '#475569';
        ctx.fillRect(-2.5, -72, 5, 72);
        ctx.fillRect(Math.min(0, inward * 28), -72, 28, 4);
        ctx.fillStyle = '#090d16';
        ctx.fillRect(inward * 24 - 5, -70, 10, 22);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(inward * 24, -53, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'tree_planter') {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-10, viewMode === 'topdown' ? -10 : -8, 20, viewMode === 'topdown' ? 20 : 8);
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, viewMode === 'topdown' ? 0 : -24, 15, 0, Math.PI * 2);
      ctx.fill();
    } else if (propType === 'neon_board') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#06b6d4';
        ctx.fillRect(-14, -18, 28, 36);
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(-3, -44, 6, 44);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-25, -76, 50, 34);
        ctx.strokeStyle = isNight ? '#ec4899' : '#38bdf8';
        ctx.lineWidth = 3;
        ctx.strokeRect(-25, -76, 50, 34);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('24H', 0, -55);
      }
    } else if (propType === 'lamp') {
      const ly = viewMode === 'topdown' ? 0 : -64;
      const armTip = viewMode === 'topdown' ? 0 : inward * 26;
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-2.5, -68, 5, 68);
        ctx.beginPath();
        ctx.moveTo(0, -66);
        ctx.quadraticCurveTo(inward * 12, -74, armTip, -65);
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#94a3b8';
        ctx.stroke();
      }
      if (isNight) {
        const glow = ctx.createRadialGradient(armTip, ly, 2, armTip, ly, 38);
        glow.addColorStop(0, 'rgba(253, 224, 71, 0.9)');
        glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(armTip, ly, 38, 0, Math.PI * 2);
        ctx.fill();

        if (viewMode === 'chase') {
          ctx.fillStyle = 'rgba(253, 224, 71, 0.14)';
          ctx.beginPath();
          ctx.ellipse(armTip, 0, 34, 10, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (propType === 'old_house' || propType === 'old_temple') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(-28, -26, 56, 52);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-28, -2, 56, 4);
      } else {
        const heights = [68, 76, 62, 82];
        const walls = ['#f59e0b', '#eab308', '#d97706', '#f59e0b'];
        const hH = propType === 'old_temple' ? 88 : heights[vIdx % heights.length];
        const fStart = outward * 8;
        const fEnd = outward * 92;
        const xMin = Math.min(fStart, fEnd);
        const xW = Math.abs(fEnd - fStart);

        ctx.fillStyle = walls[vIdx % walls.length];
        ctx.fillRect(xMin, -hH, xW, hH);
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.moveTo(fStart, 0);
        ctx.lineTo(fStart, -hH);
        ctx.lineTo(inward * 12, -hH + 10);
        ctx.lineTo(inward * 12, -2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(xMin, -hH, 5, hH);
        ctx.fillRect(xMin + xW - 5, -hH, 5, hH);
        ctx.fillStyle = isNight ? '#fbbf24' : '#451a03';
        ctx.fillRect(xMin + xW * 0.35, -32, xW * 0.3, 32);
        ctx.fillStyle = isNight ? '#fde047' : '#92400e';
        ctx.fillRect(xMin + 14, -hH + 12, 16, 15);
        ctx.fillRect(xMin + xW - 30, -hH + 12, 16, 15);

        ctx.fillStyle = '#9a3412';
        ctx.beginPath();
        ctx.moveTo(xMin - 6, -hH);
        ctx.lineTo(xMin + xW * 0.5, -hH - 26);
        ctx.lineTo(xMin + xW + 6, -hH);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(Math.min(fStart, inward * 12), -35, xW + 20, 6);
        // Wooden shop signboard + mini lantern under eave
        ctx.fillStyle = '#451a03';
        ctx.fillRect(xMin + xW * 0.28, -46, 36, 11);
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(vIdx % 2 === 0 ? 'PHỞ' : 'TRÀ', xMin + xW * 0.28 + 18, -38);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(inward * 6, -24, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'cafe_table') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-10, -14, 20, 3);
        ctx.fillRect(-2, -14, 4, 14);
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(0, -26, 14, Math.PI, 0);
        ctx.fill();
      }
    } else if (propType === 'flower_wall') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(-16, -20, 32, 40);
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-22, -32, 44, 32);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(-6, -32, 14, 0, Math.PI * 2);
        ctx.arc(8, -28, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(-10, -34, 6, 0, Math.PI * 2);
        ctx.arc(4, -36, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'lantern') {
      const ly = viewMode === 'topdown' ? 0 : -46;
      const sway = Math.sin(timeSec * 3 + x) * 2;
      if (viewMode === 'chase') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-2, -54, 4, 54);
      }
      const colors = ['#ef4444', '#f59e0b', '#ec4899', '#14b8a6'];
      const lColor = colors[Math.abs(Math.round(x + y)) % colors.length];
      const glow = ctx.createRadialGradient(sway, ly, 2, sway, ly, 28);
      glow.addColorStop(0, 'rgba(251, 146, 60, 0.9)');
      glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sway, ly, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = lColor;
      ctx.beginPath();
      ctx.ellipse(sway, ly, 7.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(sway - 4, ly - 10, 8, 2);
      ctx.fillRect(sway - 4, ly + 8, 8, 2);
    } else if (propType === 'sakura') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = 'rgba(0,0,0,0.24)';
        ctx.beginPath();
        ctx.arc(5, 6, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f9a8d4';
        ctx.beginPath();
        ctx.arc(-5, -4, 14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const trunkG = ctx.createLinearGradient(-4, 0, 4, 0);
        trunkG.addColorStop(0, '#2e1e18');
        trunkG.addColorStop(0.5, '#5c3d30');
        trunkG.addColorStop(1, '#3b251d');
        ctx.fillStyle = trunkG;
        ctx.fillRect(-4, -34, 8, 34);
        // 3D sunlit radial-gradient sakura blossom canopy
        const skG = ctx.createRadialGradient(inward * 4 - 8, -62, 4, inward * 4, -52, 30);
        skG.addColorStop(0, '#fdf2f8');
        skG.addColorStop(0.38, '#f9a8d4');
        skG.addColorStop(0.78, '#ec4899');
        skG.addColorStop(1, '#9d174d');
        ctx.fillStyle = skG;
        ctx.beginPath();
        ctx.arc(inward * 4, -52, 28, 0, Math.PI * 2);
        ctx.arc(inward * 4 - 11, -56, 17, 0, Math.PI * 2);
        ctx.arc(inward * 4 + 11, -49, 16, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (propType === 'jp_building') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#27272a';
        ctx.fillRect(-26, -26, 52, 52);
      } else {
        const bHeights = [145, 168, 128, 185];
        const jH = bHeights[vIdx % bHeights.length];
        const fStart = outward * 10;
        const fEnd = outward * 96;
        const xMin = Math.min(fStart, fEnd);
        const xW = Math.abs(fEnd - fStart);

        ctx.fillStyle = vIdx % 2 === 0 ? '#18181b' : '#27272a';
        ctx.fillRect(xMin, -jH, xW, jH);
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.moveTo(fStart, 0);
        ctx.lineTo(fStart, -jH);
        ctx.lineTo(inward * 14, -jH + 14);
        ctx.lineTo(inward * 14, -4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = isNight ? '#fef08a' : '#7dd3fc';
        ctx.fillRect(xMin + 8, -28, xW - 16, 26);
        ctx.fillStyle = vIdx % 2 === 0 ? '#dc2626' : '#1d4ed8';
        for (let n = xMin + 8; n < xMin + xW - 12; n += 12) {
          ctx.fillRect(n, -30, 9, 12);
        }

        ctx.fillStyle = isNight ? '#fde047' : '#52525b';
        for (let wy = -jH + 16; wy < -48; wy += 24) {
          ctx.fillRect(xMin + 14, wy, xW - 28, 12);
        }
        const neonColors = ['#ec4899', '#38bdf8', '#f59e0b', '#22c55e'];
        const nc = neonColors[vIdx % neonColors.length];
        ctx.fillStyle = '#090d16';
        ctx.fillRect(inward * 10 - 8, -114, 16, 50);
        ctx.strokeStyle = nc;
        ctx.lineWidth = 2;
        ctx.strokeRect(inward * 10 - 8, -114, 16, 50);
        ctx.fillStyle = nc;
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('東', inward * 10, -97);
        ctx.fillText('京', inward * 10, -83);
        ctx.fillText('酒', inward * 10, -69);
      }
    } else if (propType === 'jp_sign') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#ec4899';
        ctx.fillRect(-10, -16, 20, 32);
      } else {
        ctx.fillStyle = '#18181b';
        ctx.fillRect(-13, -76, 26, 60);
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-13, -76, 26, 60);
        ctx.fillStyle = '#f9a8d4';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ラ', 0, -57);
        ctx.fillText('メ', 0, -41);
        ctx.fillText('ン', 0, -25);
      }
    } else if (propType === 'vending') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-12, -10, 24, 20);
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-12, -38, 24, 38);
        ctx.fillStyle = isNight ? '#7dd3fc' : '#0284c7';
        ctx.fillRect(-9, -34, 18, 20);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-7, -30, 4, 5);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(-1, -30, 4, 5);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-9, -11, 18, 4);
      }
    } else if (propType === 'torii') {
      if (viewMode === 'topdown') {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-22, -5, 44, 10);
      } else {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-18, -58, 6, 58);
        ctx.fillRect(12, -58, 6, 58);
        ctx.fillRect(-25, -62, 50, 6);
        ctx.fillRect(-19, -50, 38, 4);
        ctx.fillStyle = '#111827';
        ctx.fillRect(-26, -65, 52, 3.5);
        ctx.fillRect(-3, -57, 6, 7);
      }
    } else {
      drawExtraProp(ctx, propType, viewMode, isNight, timeSec, outward, inward, vIdx, x);
    }

    // Snow dusting & ground snow drift at prop base during Snow weather
    if (weatherId === 'snow' && propType !== 'sailboat' && propType !== 'ocean_rock') {
      ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, 1, 20, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      if (viewMode !== 'topdown') {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
        ctx.beginPath();
        ctx.ellipse(0, -48, 16, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  // --- Extra detailed roadside props (all maps) ---
  function drawExtraProp(ctx, propType, viewMode, isNight, timeSec, outward, inward, vIdx, worldX) {
    const td = viewMode === 'topdown';
    const ell = (cx, cy, rx, ry, rot = 0) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2);
      ctx.fill();
    };
    const circ = (cx, cy, r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.abs(r), 0, Math.PI * 2);
      ctx.fill();
    };
    const shadow = (w, h) => {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ell(0, 0, w, h);
    };

    if (propType === 'jp_house') {
      if (td) {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(-26, -24, 52, 48);
        ctx.fillStyle = '#374151';
        ctx.fillRect(-26, -2, 52, 4);
        return;
      }
      const hH = [62, 70, 58, 74][vIdx % 4];
      const fStart = outward * 8;
      const fEnd = outward * 88;
      const xMin = Math.min(fStart, fEnd);
      const xW = Math.abs(fEnd - fStart);
      const walls = ['#f5f5f4', '#e7e5e4', '#d6d3d1', '#fafaf9'];
      // Upper plaster storey
      ctx.fillStyle = walls[vIdx % 4];
      ctx.fillRect(xMin, -hH, xW, hH * 0.52);
      // Lower wooden lattice storey
      ctx.fillStyle = '#3f2a1d';
      ctx.fillRect(xMin, -hH * 0.48, xW, hH * 0.48);
      ctx.fillStyle = '#5b3a24';
      for (let n = xMin + 3; n < xMin + xW - 2; n += 5) ctx.fillRect(n, -hH * 0.48, 2, hH * 0.48);
      // Side face toward road
      ctx.fillStyle = '#a8a29e';
      ctx.beginPath();
      ctx.moveTo(fStart, 0);
      ctx.lineTo(fStart, -hH);
      ctx.lineTo(inward * 10, -hH + 9);
      ctx.lineTo(inward * 10, -2);
      ctx.closePath();
      ctx.fill();
      // Mid eave
      ctx.fillStyle = '#27272a';
      ctx.fillRect(xMin - 6, -hH * 0.5 - 5, xW + 12, 6);
      // Tiled top roof
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.moveTo(xMin - 9, -hH);
      ctx.lineTo(xMin + 6, -hH - 17);
      ctx.lineTo(xMin + xW - 6, -hH - 17);
      ctx.lineTo(xMin + xW + 9, -hH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 1;
      for (let r = 1; r < 4; r++) {
        ctx.beginPath();
        ctx.moveTo(xMin - 9 + r * 3.5, -hH - r * 4.2);
        ctx.lineTo(xMin + xW + 9 - r * 3.5, -hH - r * 4.2);
        ctx.stroke();
      }
      // Shoji windows
      ctx.fillStyle = isNight ? '#fde68a' : '#fef3c7';
      ctx.fillRect(xMin + 10, -hH + 8, xW * 0.3, hH * 0.28);
      ctx.fillRect(xMin + xW * 0.58, -hH + 8, xW * 0.3, hH * 0.28);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1;
      ctx.strokeRect(xMin + 10, -hH + 8, xW * 0.3, hH * 0.28);
      ctx.strokeRect(xMin + xW * 0.58, -hH + 8, xW * 0.3, hH * 0.28);
      // Noren curtain over door
      const noren = ['#1d4ed8', '#b91c1c', '#4d7c0f', '#7c2d12'][vIdx % 4];
      ctx.fillStyle = noren;
      ctx.fillRect(xMin + xW * 0.32, -hH * 0.46, xW * 0.36, 11);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(xMin + xW * 0.48, -hH * 0.46 + 3, 3, 5);
      // Hanging red lantern
      if (isNight) {
        ctx.fillStyle = 'rgba(248,113,113,0.35)';
        circ(inward * 4, -hH * 0.36, 11);
      }
      ctx.fillStyle = '#dc2626';
      ell(inward * 4, -hH * 0.36, 4, 5.5);
      // Potted plant at door
      ctx.fillStyle = '#78350f';
      ctx.fillRect(xMin + xW * 0.15, -8, 8, 8);
      ctx.fillStyle = '#15803d';
      circ(xMin + xW * 0.15 + 4, -11, 6);
    } else if (propType === 'bamboo') {
      if (td) {
        ctx.fillStyle = '#4d7c0f';
        circ(0, 0, 16);
        ctx.fillStyle = '#65a30d';
        circ(-4, -3, 10);
        return;
      }
      shadow(22, 5);
      for (let i = 0; i < 7; i++) {
        const bx = (i - 3) * 5;
        const h = 82 + ((i * 37 + vIdx * 13) % 34);
        const sway = Math.sin(timeSec * 1.4 + i + worldX * 0.01) * 2.5;
        ctx.fillStyle = i % 2 ? '#4d7c0f' : '#65a30d';
        ctx.beginPath();
        ctx.moveTo(bx - 1.6, 0);
        ctx.lineTo(bx + 1.6, 0);
        ctx.lineTo(bx + 1.2 + sway, -h);
        ctx.lineTo(bx - 1.2 + sway, -h);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#365314';
        for (let y = -12; y > -h; y -= 14) ctx.fillRect(bx - 2 + sway * (-y / h), y, 4, 1.5);
        ctx.fillStyle = i % 2 ? '#84cc16' : '#a3e635';
        ell(bx + 5 + sway, -h + 6, 8, 2.4, -0.5);
        ell(bx - 5 + sway, -h + 14, 8, 2.4, 0.5);
        ell(bx + 4 + sway * 0.7, -h * 0.6, 7, 2.2, -0.4);
      }
    } else if (propType === 'stone_lantern') {
      if (td) {
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(-7, -7, 14, 14);
        return;
      }
      shadow(12, 3);
      ctx.fillStyle = '#9ca3af';
      ctx.fillRect(-9, -6, 18, 6);
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(-3.5, -24, 7, 18);
      ctx.fillStyle = '#9ca3af';
      ctx.fillRect(-10, -28, 20, 4);
      ctx.fillStyle = '#78716c';
      ctx.fillRect(-7, -40, 14, 12);
      ctx.fillStyle = isNight ? '#fde047' : '#292524';
      ctx.fillRect(-4, -37, 8, 7);
      if (isNight) {
        ctx.fillStyle = 'rgba(253,224,71,0.25)';
        circ(0, -34, 14);
      }
      ctx.fillStyle = '#6b7280';
      ctx.beginPath();
      ctx.moveTo(-13, -40);
      ctx.lineTo(0, -50);
      ctx.lineTo(13, -40);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-2, -55, 4, 6);
    } else if (propType === 'banyan_tree') {
      if (td) {
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        circ(6, 6, 34);
        ctx.fillStyle = '#166534';
        circ(0, 0, 32);
        ctx.fillStyle = '#15803d';
        circ(-8, -6, 20);
        return;
      }
      shadow(46, 9);
      ctx.fillStyle = '#4a3728';
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-7, -58);
      ctx.lineTo(7, -58);
      ctx.lineTo(16, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#3b2a1e';
      ctx.fillRect(-3, -52, 3, 50);
      // Canopy
      const leafA = ['#14532d', '#166534', '#15803d'];
      [[-34, -70, 28], [30, -72, 30], [0, -92, 36], [-16, -104, 24], [18, -106, 24], [0, -66, 30]].forEach((c, i) => {
        ctx.fillStyle = leafA[i % 3];
        circ(c[0], c[1], c[2]);
      });
      ctx.fillStyle = 'rgba(132,204,22,0.35)';
      circ(-10, -100, 14);
      circ(16, -84, 12);
      // Hanging aerial roots
      ctx.strokeStyle = '#5b4636';
      ctx.lineWidth = 1.2;
      for (let r = -4; r <= 4; r++) {
        const rx = r * 9;
        ctx.beginPath();
        ctx.moveTo(rx, -60);
        ctx.lineTo(rx + Math.sin(timeSec + r) * 1.5, -60 + 24 + (Math.abs(r) % 3) * 9);
        ctx.stroke();
      }
    } else if (propType === 'pedestrian') {
      if (td) {
        ctx.fillStyle = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'][vIdx % 4];
        circ(0, 0, 5);
        ctx.fillStyle = '#1f2937';
        circ(0, 0, 3);
        return;
      }
      const walk = Math.sin(timeSec * 6 + worldX * 0.05 + vIdx);
      const shirt = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'][vIdx % 4];
      const pants = ['#1e293b', '#334155', '#1e3a8a', '#44403c'][vIdx % 4];
      shadow(8, 2.5);
      ctx.strokeStyle = pants;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(-walk * 4, -1);
      ctx.moveTo(0, -20);
      ctx.lineTo(walk * 4, -1);
      ctx.stroke();
      ctx.fillStyle = shirt;
      ctx.fillRect(-5, -36, 10, 17);
      ctx.strokeStyle = shirt;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-4.5, -34);
      ctx.lineTo(-5.5 + walk * 3, -22);
      ctx.moveTo(4.5, -34);
      ctx.lineTo(5.5 - walk * 3, -22);
      ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.fillStyle = '#f1c27d';
      circ(0, -41, 5);
      ctx.fillStyle = vIdx % 2 ? '#111827' : '#7c2d12';
      ctx.beginPath();
      ctx.arc(0, -42, 5.2, Math.PI, 0);
      ctx.fill();
      if (vIdx === 3) {
        // Umbrella / conical hat variant
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.moveTo(-10, -42);
        ctx.lineTo(0, -51);
        ctx.lineTo(10, -42);
        ctx.closePath();
        ctx.fill();
      }
    } else if (propType === 'street_vendor') {
      if (td) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-14, -9, 28, 18);
        return;
      }
      shadow(24, 4);
      // Cart body
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-20, -26, 34, 18);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-20, -26, 34, 5);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 6px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(vIdx % 2 ? 'BÁNH MÌ' : 'CÀ PHÊ', -3, -12);
      // Glass case with bread
      ctx.fillStyle = 'rgba(186,230,253,0.55)';
      ctx.fillRect(-18, -38, 30, 12);
      ctx.fillStyle = '#d97706';
      ell(-10, -30, 4, 2);
      ell(-2, -30, 4, 2);
      ell(6, -30, 4, 2);
      // Wheels
      ctx.fillStyle = '#111827';
      circ(-14, -5, 5);
      circ(8, -5, 5);
      // Umbrella
      ctx.fillStyle = '#78716c';
      ctx.fillRect(-1, -64, 2, 26);
      ctx.fillStyle = vIdx % 2 ? '#f97316' : '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(-26, -58);
      ctx.quadraticCurveTo(0, -78, 26, -58);
      ctx.closePath();
      ctx.fill();
      // Vendor with conical hat (nón lá)
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(18, -28, 8, 20);
      ctx.fillStyle = '#334155';
      ctx.fillRect(18, -9, 3, 9);
      ctx.fillRect(23, -9, 3, 9);
      ctx.fillStyle = '#f1c27d';
      circ(22, -32, 4);
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.moveTo(13, -32);
      ctx.lineTo(22, -42);
      ctx.lineTo(31, -32);
      ctx.closePath();
      ctx.fill();
    } else if (propType === 'parked_moto') {
      if (td) {
        ctx.fillStyle = ['#ef4444', '#0ea5e9', '#f8fafc', '#22c55e'][vIdx % 4];
        ctx.fillRect(-4, -12, 8, 24);
        return;
      }
      shadow(18, 3);
      const col = ['#ef4444', '#0ea5e9', '#f8fafc', '#22c55e'][vIdx % 4];
      ctx.fillStyle = '#111827';
      circ(-12, -6, 6);
      circ(13, -6, 6);
      ctx.fillStyle = '#9ca3af';
      circ(-12, -6, 2.5);
      circ(13, -6, 2.5);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(-16, -10);
      ctx.lineTo(-6, -20);
      ctx.lineTo(8, -20);
      ctx.lineTo(16, -10);
      ctx.lineTo(6, -8);
      ctx.lineTo(-8, -8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(-8, -24, 14, 4);
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(11, -18);
      ctx.lineTo(14, -30);
      ctx.lineTo(9, -31);
      ctx.stroke();
      ctx.fillStyle = isNight ? '#fef08a' : '#e5e7eb';
      circ(15, -27, 2);
    } else if (propType === 'flower_pot') {
      if (td) {
        ctx.fillStyle = '#b45309';
        circ(0, 0, 7);
        ctx.fillStyle = '#ec4899';
        circ(0, 0, 4);
        return;
      }
      shadow(10, 2.5);
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(-9, -14);
      ctx.lineTo(9, -14);
      ctx.lineTo(6, 0);
      ctx.lineTo(-6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-10, -16, 20, 3);
      ctx.fillStyle = '#15803d';
      circ(-4, -21, 6);
      circ(4, -22, 6);
      circ(0, -27, 6);
      const fl = ['#ec4899', '#f43f5e', '#facc15', '#a855f7'][vIdx % 4];
      ctx.fillStyle = fl;
      circ(-5, -24, 2.6);
      circ(3, -28, 2.6);
      circ(5, -20, 2.6);
      circ(-1, -31, 2.4);
    } else if (propType === 'news_kiosk') {
      if (td) {
        ctx.fillStyle = '#065f46';
        ctx.fillRect(-14, -12, 28, 24);
        return;
      }
      shadow(20, 4);
      ctx.fillStyle = '#065f46';
      ctx.fillRect(-18, -44, 36, 44);
      ctx.fillStyle = isNight ? '#fef9c3' : '#e2e8f0';
      ctx.fillRect(-14, -34, 28, 16);
      const mags = ['#ef4444', '#3b82f6', '#f59e0b', '#a855f7', '#22c55e'];
      for (let m = 0; m < 5; m++) {
        ctx.fillStyle = mags[(m + vIdx) % 5];
        ctx.fillRect(-13 + m * 5.4, -32, 4.4, 6);
        ctx.fillRect(-13 + m * 5.4, -25, 4.4, 6);
      }
      ctx.fillStyle = '#047857';
      ctx.beginPath();
      ctx.moveTo(-22, -44);
      ctx.lineTo(22, -44);
      ctx.lineTo(18, -52);
      ctx.lineTo(-18, -52);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NEWS', 0, -46);
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(-18, -14, 36, 3);
    } else if (propType === 'bike_rack') {
      if (td) {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-16, -3, 32, 6);
        return;
      }
      shadow(22, 3);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.lineTo(22, -2);
      ctx.stroke();
      const cols = ['#ef4444', '#0ea5e9', '#facc15'];
      for (let b = 0; b < 3; b++) {
        const bx = -14 + b * 14;
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(bx - 5, -7, 5, 0, Math.PI * 2);
        ctx.moveTo(bx + 10, -7);
        ctx.arc(bx + 5, -7, 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = cols[(b + vIdx) % 3];
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 5, -7);
        ctx.lineTo(bx - 1, -15);
        ctx.lineTo(bx + 4, -15);
        ctx.lineTo(bx + 5, -7);
        ctx.moveTo(bx - 1, -15);
        ctx.lineTo(bx, -7);
        ctx.stroke();
      }
    } else if (propType === 'trash_bin') {
      if (td) {
        ctx.fillStyle = '#15803d';
        circ(0, 0, 6);
        return;
      }
      shadow(9, 2.5);
      ctx.fillStyle = vIdx % 2 ? '#15803d' : '#1d4ed8';
      ctx.fillRect(-7, -22, 14, 22);
      ctx.fillStyle = vIdx % 2 ? '#166534' : '#1e3a8a';
      ctx.fillRect(-8.5, -25, 17, 4);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-3, -15, 6, 6);
    } else if (propType === 'beach_chair') {
      if (td) {
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(-6, -12, 12, 24);
        return;
      }
      shadow(18, 3);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-6, -10);
      ctx.lineTo(12, -10);
      ctx.lineTo(16, 0);
      ctx.moveTo(-6, -10);
      ctx.lineTo(-14, -24);
      ctx.stroke();
      const stripe = ['#f472b6', '#38bdf8', '#facc15', '#34d399'][vIdx % 4];
      ctx.fillStyle = stripe;
      ctx.beginPath();
      ctx.moveTo(-6, -11);
      ctx.lineTo(12, -11);
      ctx.lineTo(10, -14);
      ctx.lineTo(-7, -14);
      ctx.lineTo(-14, -25);
      ctx.lineTo(-11, -26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, -14, 3, 3);
      // Towel + drink
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(18, -3, 10, 3);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(22, -9, 3, 6);
    } else if (propType === 'coconut_stand') {
      if (td) {
        ctx.fillStyle = '#a16207';
        ctx.fillRect(-14, -12, 28, 24);
        return;
      }
      shadow(22, 4);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-18, -24, 36, 24);
      ctx.fillStyle = '#78350f';
      for (let p = -16; p < 18; p += 6) ctx.fillRect(p, -24, 2, 24);
      ctx.fillStyle = '#4d7c0f';
      for (let c = 0; c < 5; c++) circ(-12 + c * 6, -28, 3.6);
      ctx.fillStyle = '#65a30d';
      circ(-6, -33, 3.4);
      circ(4, -33, 3.4);
      ctx.fillStyle = '#5b3a24';
      ctx.fillRect(-17, -60, 2.5, 36);
      ctx.fillRect(14.5, -60, 2.5, 36);
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath();
      ctx.moveTo(-26, -56);
      ctx.lineTo(0, -70);
      ctx.lineTo(26, -56);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1;
      for (let s = -22; s <= 22; s += 4) {
        ctx.beginPath();
        ctx.moveTo(s, -56 - (22 - Math.abs(s)) * 0.6);
        ctx.lineTo(s, -53);
        ctx.stroke();
      }
    } else if (propType === 'sand_castle') {
      if (td) {
        ctx.fillStyle = '#e6c58b';
        circ(0, 0, 8);
        return;
      }
      ctx.fillStyle = '#d4a65a';
      ctx.fillRect(-12, -10, 24, 10);
      ctx.fillRect(-12, -16, 6, 6);
      ctx.fillRect(6, -16, 6, 6);
      ctx.fillRect(-4, -20, 8, 10);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-0.5, -28, 1, 8);
      ctx.beginPath();
      ctx.moveTo(0.5, -28);
      ctx.lineTo(6, -26);
      ctx.lineTo(0.5, -24);
      ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(16, -6, 7, 6);
    } else if (propType === 'fallen_log') {
      if (td) {
        ctx.fillStyle = '#5b3a24';
        ctx.fillRect(-18, -4, 36, 8);
        return;
      }
      shadow(24, 4);
      ctx.fillStyle = '#5b3a24';
      ctx.fillRect(-22, -12, 40, 11);
      ctx.fillStyle = '#7c5434';
      ell(18, -6.5, 4, 5.5);
      ctx.fillStyle = '#a16207';
      ell(18, -6.5, 2, 3);
      ctx.fillStyle = '#4d7c0f';
      ell(-12, -12, 8, 2.5);
      ell(4, -12, 6, 2);
      ctx.fillStyle = '#dc2626';
      circ(-4, -14, 2.4);
    } else if (propType === 'mushroom_patch') {
      if (td) {
        ctx.fillStyle = '#dc2626';
        circ(0, 0, 5);
        return;
      }
      ctx.fillStyle = '#166534';
      ell(0, -1, 16, 4);
      const caps = [[-8, 9], [0, 13], [8, 8], [4, 6]];
      caps.forEach((m, i) => {
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(m[0] - 1.5, -m[1], 3, m[1]);
        ctx.fillStyle = i % 2 ? '#b91c1c' : '#ea580c';
        ctx.beginPath();
        ctx.arc(m[0], -m[1], 5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#fef2f2';
        circ(m[0] - 2, -m[1] - 2, 0.9);
        circ(m[0] + 2, -m[1] - 3, 0.9);
      });
    } else if (propType === 'deer') {
      if (td) {
        ctx.fillStyle = '#a16207';
        ell(0, 0, 5, 10);
        return;
      }
      shadow(16, 3);
      const graze = Math.sin(timeSec * 0.8 + worldX) > 0.3 ? 8 : 0;
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-9, -18);
      ctx.lineTo(-10, 0);
      ctx.moveTo(-5, -18);
      ctx.lineTo(-4, 0);
      ctx.moveTo(7, -18);
      ctx.lineTo(6, 0);
      ctx.moveTo(10, -18);
      ctx.lineTo(11, 0);
      ctx.stroke();
      ctx.fillStyle = '#a16207';
      ell(0, -21, 13, 6);
      ctx.fillStyle = '#fef3c7';
      circ(-12, -22, 2.5);
      ctx.fillStyle = '#a16207';
      ctx.beginPath();
      ctx.moveTo(9, -24);
      ctx.lineTo(14, -34 + graze);
      ctx.lineTo(18, -32 + graze);
      ctx.lineTo(13, -20);
      ctx.closePath();
      ctx.fill();
      ell(18, -35 + graze, 4.5, 3);
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(17, -38 + graze);
      ctx.lineTo(15, -46 + graze);
      ctx.lineTo(12, -48 + graze);
      ctx.moveTo(15, -43 + graze);
      ctx.lineTo(19, -47 + graze);
      ctx.stroke();
    } else if (propType === 'sailboat') {
      if (td) {
        ctx.fillStyle = '#f8fafc';
        ell(0, 0, 8, 18);
        return;
      }
      const bob = Math.sin(timeSec * 2 + worldX * 0.03) * 2;
      // Water ripple
      ctx.fillStyle = 'rgba(224, 242, 254, 0.45)';
      ell(0, 1, 26, 4);
      // Hull
      ctx.fillStyle = vIdx % 2 === 0 ? '#f8fafc' : '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-20, -6 + bob);
      ctx.lineTo(20, -6 + bob);
      ctx.lineTo(14, 0 + bob);
      ctx.lineTo(-14, 0 + bob);
      ctx.closePath();
      ctx.fill();
      // Mast
      ctx.fillStyle = '#475569';
      ctx.fillRect(-1, -46 + bob, 2, 40);
      // Main sail
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(1, -44 + bob);
      ctx.lineTo(22, -10 + bob);
      ctx.lineTo(1, -10 + bob);
      ctx.closePath();
      ctx.fill();
      // Jib sail
      ctx.fillStyle = vIdx % 2 === 0 ? '#38bdf8' : '#facc15';
      ctx.beginPath();
      ctx.moveTo(-1, -40 + bob);
      ctx.lineTo(-15, -11 + bob);
      ctx.lineTo(-1, -11 + bob);
      ctx.closePath();
      ctx.fill();
    } else if (propType === 'ocean_rock') {
      if (td) {
        ctx.fillStyle = '#64748b';
        circ(0, 0, 12);
        return;
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ell(0, 0, 24, 5);
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-10, -18);
      ctx.lineTo(4, -22);
      ctx.lineTo(18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(-2, -16);
      ctx.lineTo(10, 0);
      ctx.closePath();
      ctx.fill();
    } else if (propType === 'beach_bar') {
      if (td) {
        ctx.fillStyle = '#92400e';
        ctx.fillRect(-20, -14, 40, 28);
        return;
      }
      shadow(28, 5);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-24, -22, 48, 22);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-26, -26, 52, 5);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-22, -58, 3, 36);
      ctx.fillRect(19, -58, 3, 36);
      // Thatched tiki roof
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath();
      ctx.moveTo(-32, -52);
      ctx.lineTo(0, -70);
      ctx.lineTo(32, -52);
      ctx.closePath();
      ctx.fill();
      // Warm hanging string bulbs under eaves
      for (let b = -20; b <= 20; b += 8) {
        ctx.fillStyle = isNight ? '#fef08a' : '#fde047';
        circ(b, -49, 2.2);
      }
      // Bar stools
      ctx.fillStyle = '#d97706';
      for (let s = -14; s <= 14; s += 14) {
        ctx.fillRect(s - 3, -12, 6, 3);
        ctx.fillRect(s - 1, -9, 2, 9);
      }
    } else if (propType === 'campsite') {
      if (td) {
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(-14, -12, 28, 24);
        return;
      }
      shadow(24, 5);
      // Glowing camping tent
      ctx.fillStyle = vIdx % 2 === 0 ? '#ea580c' : '#0284c7';
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.lineTo(-4, -30);
      ctx.lineTo(22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = isNight ? '#fde047' : '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(-4, -19);
      ctx.lineTo(4, 0);
      ctx.closePath();
      ctx.fill();
      // Campfire + warm flickering glow
      ctx.fillStyle = '#57534e';
      ell(24, -1, 7, 2.5);
      if (isNight) {
        ctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
        circ(24, -7, 16);
      }
      const fl = 4 + Math.sin(timeSec * 11 + worldX) * 2;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(20, -2);
      ctx.lineTo(24, -10 - fl);
      ctx.lineTo(28, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      circ(24, -5, 2.5);
    } else if (propType === 'glass_tower') {
      if (td) {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(-26, -26, 52, 52);
        return;
      }
      const gH = [155, 185, 138, 172][vIdx % 4];
      const fStart = outward * 10;
      const fEnd = outward * 98;
      const xMin = Math.min(fStart, fEnd);
      const xW = Math.abs(fEnd - fStart);
      const gGrad = ctx.createLinearGradient(xMin, -gH, xMin + xW, 0);
      gGrad.addColorStop(0, isNight ? '#0f172a' : '#0284c7');
      gGrad.addColorStop(0.5, isNight ? '#1e293b' : '#38bdf8');
      gGrad.addColorStop(1, isNight ? '#020617' : '#1e3a8a');
      ctx.fillStyle = gGrad;
      ctx.fillRect(xMin, -gH, xW, gH);
      // Diagonal sky reflection bands across glass curtain wall
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(xMin, -gH * 0.72);
      ctx.lineTo(xMin + xW, -gH * 0.92);
      ctx.lineTo(xMin + xW, -gH * 0.78);
      ctx.lineTo(xMin, -gH * 0.58);
      ctx.closePath();
      ctx.fill();
      // Horizontal floor mullion bars
      ctx.fillStyle = 'rgba(15, 23, 42, 0.42)';
      for (let fy = -gH + 16; fy < -26; fy += 16) {
        ctx.fillRect(xMin, fy, xW, 2);
      }
      // Illuminated warm lobby at street level
      ctx.fillStyle = isNight ? '#fef08a' : '#bae6fd';
      ctx.fillRect(xMin + 6, -22, xW - 12, 22);
      // Rooftop beacon
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(xMin, -gH, xW, 3);
    } else if (propType === 'cafe_storefront') {
      if (td) {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-20, -14, 40, 28);
        return;
      }
      const fStart = outward * 6;
      const fEnd = outward * 72;
      const xMin = Math.min(fStart, fEnd);
      const xW = Math.abs(fEnd - fStart);
      ctx.fillStyle = '#334155';
      ctx.fillRect(xMin, -54, xW, 54);
      // Warm glowing cafe glass window
      ctx.fillStyle = isNight ? '#fde68a' : '#fef3c7';
      ctx.fillRect(xMin + 6, -34, xW - 12, 26);
      // Striped red/white awning
      for (let a = 0; a < 6; a++) {
        ctx.fillStyle = a % 2 === 0 ? '#dc2626' : '#f8fafc';
        ctx.fillRect(xMin + 2 + a * ((xW - 4) / 6), -42, (xW - 4) / 6, 9);
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(xMin + 10, -52, xW - 20, 8);
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 6px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('COFFEE', xMin + xW * 0.5, -46);
    } else if (propType === 'cyclo') {
      if (td) {
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(-10, -14, 20, 28);
        return;
      }
      shadow(20, 3.5);
      // Traditional Vietnamese Xich Lo
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-11, -7, 7, 0, Math.PI * 2);
      ctx.moveTo(19, -7);
      ctx.arc(12, -7, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = vIdx % 2 === 0 ? '#1d4ed8' : '#b91c1c';
      ctx.fillRect(-14, -22, 18, 12);
      // Curved folded canopy
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-6, -22, 12, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(4, -14);
      ctx.lineTo(12, -24);
      ctx.stroke();
    } else if (propType === 'konbini') {
      if (td) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-26, -20, 52, 40);
        return;
      }
      const fStart = outward * 8;
      const fEnd = outward * 92;
      const xMin = Math.min(fStart, fEnd);
      const xW = Math.abs(fEnd - fStart);
      // Iconic Japanese 24h convenience store
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(xMin, -54, xW, 54);
      // Triple-color fascia sign (orange / green / red)
      ctx.fillStyle = '#f97316';
      ctx.fillRect(xMin - 2, -54, xW + 4, 4);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(xMin - 2, -50, xW + 4, 4);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(xMin - 2, -46, xW + 4, 4);
      // Bright glowing interior storefront
      ctx.fillStyle = isNight ? '#fef9c3' : '#e0f2fe';
      ctx.fillRect(xMin + 5, -36, xW - 10, 34);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(xMin + 10, -28, xW * 0.35, 6);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('24H MART', xMin + xW * 0.5, -38);
    } else if (propType === 'ferris_wheel') {
      if (td) {
        ctx.fillStyle = '#38bdf8';
        circ(0, 0, 18);
        return;
      }
      shadow(34, 6);
      const wy = -88;
      const wr = 44;
      // Support A-frame legs
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.lineTo(0, wy);
      ctx.lineTo(24, 0);
      ctx.stroke();
      // Rotating glowing outer rim + spokes + passenger gondolas
      ctx.strokeStyle = isNight ? '#38bdf8' : '#e2e8f0';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, wy, wr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = isNight ? 'rgba(236, 72, 153, 0.7)' : 'rgba(148, 163, 184, 0.7)';
      ctx.lineWidth = 1.4;
      const rot = timeSec * 0.35;
      const gColors = ['#ef4444', '#facc15', '#38bdf8', '#a855f7', '#22c55e', '#f97316'];
      for (let k = 0; k < 10; k++) {
        const a = rot + (k / 10) * Math.PI * 2;
        const gx = Math.cos(a) * wr;
        const gy = wy + Math.sin(a) * wr;
        ctx.beginPath();
        ctx.moveTo(0, wy);
        ctx.lineTo(gx, gy);
        ctx.stroke();
        ctx.fillStyle = gColors[k % gColors.length];
        ctx.fillRect(gx - 3.5, gy - 2, 7, 6);
      }
      ctx.fillStyle = '#fde047';
      circ(0, wy, 5);
    } else if (propType === 'waterfall_rock') {
      if (td) {
        ctx.fillStyle = '#475569';
        circ(0, 0, 22);
        return;
      }
      shadow(36, 6);
      // Tall mossy highland cliff rock
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(-36, 0);
      ctx.lineTo(-26, -68);
      ctx.lineTo(6, -78);
      ctx.lineTo(34, -54);
      ctx.lineTo(40, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#166534';
      ell(-8, -72, 22, 7);
      // Animated cascading white-cyan waterfall stream
      const wGrad = ctx.createLinearGradient(0, -68, 0, 0);
      wGrad.addColorStop(0, '#e0f2fe');
      wGrad.addColorStop(0.5, '#7dd3fc');
      wGrad.addColorStop(1, '#f8fafc');
      ctx.fillStyle = wGrad;
      ctx.fillRect(-8, -68, 16, 66);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      for (let s = 0; s < 4; s++) {
        const sy = -64 + ((timeSec * 85 + s * 17) % 62);
        ctx.fillRect(-5 + (s % 2) * 5, sy, 4, 9);
      }
      // Misty splash pool at base
      ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
      ell(0, -2, 22, 5.5);
    } else if (propType === 'billboard_led') {
      if (td) {
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(-16, -6, 32, 12);
        return;
      }
      shadow(22, 4);
      ctx.fillStyle = '#334155';
      ctx.fillRect(-4, -98, 8, 98);
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-38, -118, 76, 44);
      const neonCols = ['#38bdf8', '#ec4899', '#facc15', '#22c55e'];
      const ac = neonCols[(vIdx + Math.floor(timeSec * 0.5)) % neonCols.length];
      ctx.strokeStyle = ac;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-36, -116, 72, 40);
      // Animated LED graphic equalizer bars inside screen
      for (let b = 0; b < 8; b++) {
        const bh = 8 + Math.abs(Math.sin(timeSec * 4 + b * 0.9)) * 22;
        ctx.fillStyle = neonCols[(b + vIdx) % neonCols.length];
        ctx.fillRect(-30 + b * 8, -80 - bh, 5, bh);
      }
    } else if (propType === 'stone_bridge_arch') {
      if (td) {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-20, -10, 40, 20);
        return;
      }
      shadow(26, 4.5);
      // Ornate ancient mossy stone heritage gate with curved terracotta roof
      ctx.fillStyle = '#78716c';
      ctx.fillRect(-24, -46, 12, 46);
      ctx.fillRect(12, -46, 12, 46);
      ctx.fillRect(-24, -52, 48, 12);
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.moveTo(-32, -50);
      ctx.quadraticCurveTo(0, -72, 32, -50);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ell(0, -34, 4.5, 6);
    } else if (propType === 'shrine_bell') {
      if (td) {
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(-16, -16, 32, 32);
        return;
      }
      shadow(24, 4.5);
      // Traditional Japanese temple bell pavilion (Bonsho)
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-20, -48, 5, 48);
      ctx.fillRect(15, -48, 5, 48);
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.moveTo(-28, -46);
      ctx.quadraticCurveTo(0, -68, 28, -46);
      ctx.closePath();
      ctx.fill();
      // Suspended aged bronze temple bell
      ctx.fillStyle = '#3f6212';
      ctx.beginPath();
      ctx.moveTo(-8, -44);
      ctx.lineTo(8, -44);
      ctx.lineTo(11, -22);
      ctx.lineTo(-11, -22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#a16207';
      ctx.fillRect(-12, -24, 24, 3);
    } else if (propType === 'wind_turbine') {
      if (td) {
        ctx.fillStyle = '#f8fafc';
        circ(0, 0, 8);
        return;
      }
      shadow(14, 3);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(-1.8, -118);
      ctx.lineTo(1.8, -118);
      ctx.lineTo(4, 0);
      ctx.closePath();
      ctx.fill();
      // Rotating 3 aerodynamic blades
      ctx.save();
      ctx.translate(0, -118);
      ctx.rotate(timeSec * 1.6 + vIdx);
      ctx.fillStyle = '#f8fafc';
      for (let bl = 0; bl < 3; bl++) {
        ctx.rotate((Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.moveTo(-2, 0);
        ctx.lineTo(0, -40);
        ctx.lineTo(2.4, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#94a3b8';
      circ(0, 0, 3.5);
      ctx.restore();
    }
  }

  function drawOverheadArch(ctx, mapId, xLeft, xRight, y, scale, weatherId, timeSec) {
    // City overhead highway gantry signs removed per user request; keep festive Old Town lantern strings only
    if (mapId !== 'old_town') return;
    const span = xRight - xLeft;
    if (span < 40) return;

    ctx.save();
    if (mapId === 'old_town') {
      const postH = 185 * scale;
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = Math.max(1.2, 2.2 * scale);
      ctx.beginPath();
      ctx.moveTo(xLeft, y - postH);
      ctx.quadraticCurveTo(xLeft + span * 0.5, y - postH + 28 * scale, xRight, y - postH);
      ctx.stroke();

      const colors = ['#ef4444', '#f59e0b', '#ec4899', '#14b8a6', '#fde047'];
      const count = 7;
      for (let i = 1; i < count; i++) {
        const t = i / count;
        const lx = xLeft + span * t;
        const sag = 4 * t * (1 - t) * 28 * scale;
        const ly = y - postH + sag + 6 * scale;
        const r = Math.max(2.5, 6.5 * scale);
        if (weatherId === 'night' || weatherId === 'sunset') {
          ctx.fillStyle = 'rgba(251, 146, 60, 0.32)';
          ctx.beginPath();
          ctx.arc(lx, ly, r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = colors[(i + Math.floor(timeSec * 0.2)) % colors.length];
        ctx.beginPath();
        ctx.ellipse(lx, ly, r * 0.85, r * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawWeatherOverlay(ctx, W, H, mapId, weatherId, rainDrops, sakuraPetals, snowFlakes, isChill = false, env = null) {
    const lighting = env && env.lighting ? env.lighting : null;
    const seasonId = env && env.seasonId ? env.seasonId : (weatherId === 'snow' ? 'winter' : 'spring');
    const inTunnel = !!(env && env.inTunnel);
    const rainAmt = lighting ? lighting.rainIntensity : (weatherId === 'rain' ? 1 : 0);
    const snowAmt = lighting ? lighting.snowIntensity : (weatherId === 'snow' ? 1 : 0);
    const weather = WEATHERS[weatherId] || WEATHERS.day;

    // Inside a solid tunnel: block ALL exterior weather (no rain, no snow, no leaves, no sky tint!)
    if (inTunnel) {
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.42, W * 0.5, H * 0.5, Math.max(W, H) * 0.76);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(2, 6, 23, 0.35)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
      return;
    }

    if (lighting) {
      if (lighting.darkness > 0.02) {
        ctx.fillStyle = `rgba(2, 6, 23, ${lighting.darkness * 0.85})`;
        ctx.fillRect(0, 0, W, H);
      }
      if (lighting.warmGlow > 0.12) {
        ctx.fillStyle = `rgba(249, 115, 22, ${lighting.warmGlow * 0.25})`;
        ctx.fillRect(0, 0, W, H);
      }
    } else if (weather.ambientOverlay) {
      ctx.fillStyle = weather.ambientOverlay;
      ctx.fillRect(0, 0, W, H);
    }

    // Autumn drifting maple & golden leaves in Fall season!
    if (seasonId === 'autumn' && sakuraPetals) {
      const leafColors = ['#ea580c', '#d97706', '#dc2626', '#f59e0b'];
      for (let i = 0; i < sakuraPetals.length; i++) {
        const p = sakuraPetals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = leafColors[i % leafColors.length];
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (seasonId === 'spring' && mapId !== 'japan' && sakuraPetals) {
      // Gentle drifting spring blossoms across all maps in Spring
      ctx.fillStyle = 'rgba(251, 207, 232, 0.72)';
      for (let i = 0; i < Math.min(28, sakuraPetals.length); i++) {
        const p = sakuraPetals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (rainAmt > 0.02 && rainDrops && rainDrops.length > 0) {
      const count = Math.min(rainDrops.length, Math.max(4, Math.floor(rainDrops.length * rainAmt)));
      ctx.strokeStyle = `rgba(186, 230, 253, ${0.22 + 0.42 * rainAmt})`;
      ctx.lineWidth = 1.1 + 0.5 * rainAmt;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const d = rainDrops[i];
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 4, d.y + d.len * (0.7 + 0.4 * rainAmt));
      }
      ctx.stroke();
    }

    if (snowAmt > 0.02 && snowFlakes) {
      // Frosted cold winter edge vignette scaling smoothly with snow intensity
      const frostGrad = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.34, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      frostGrad.addColorStop(0, 'rgba(224, 242, 254, 0)');
      frostGrad.addColorStop(0.75, `rgba(224, 242, 254, ${0.08 * snowAmt})`);
      frostGrad.addColorStop(1, `rgba(241, 245, 249, ${0.34 * snowAmt})`);
      ctx.fillStyle = frostGrad;
      ctx.fillRect(0, 0, W, H);

      // Multi-depth realistic falling snowflakes scaling smoothly from flurries -> heavy snow -> light
      const count = Math.max(8, Math.floor(snowFlakes.length * snowAmt));
      for (let i = 0; i < count; i++) {
        const f = snowFlakes[i];
        const fa = f.alpha * Math.min(1, 0.35 + snowAmt * 0.8);
        if (f.layer === 2) {
          ctx.fillStyle = `rgba(255, 255, 255, ${fa * 0.38})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${fa})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (mapId === 'japan' && sakuraPetals) {
      ctx.fillStyle = 'rgba(249, 168, 212, 0.88)';
      for (let i = 0; i < sakuraPetals.length; i++) {
        const p = sakuraPetals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Soft ambient fireflies (forest night) or warm bokeh light motes (city / old_town night)
    if (weatherId === 'night' || weatherId === 'sunset') {
      const t = performance.now() * 0.0015;
      if (mapId === 'forest') {
        for (let i = 0; i < 16; i++) {
          const fx = (i * 173 + Math.sin(t + i) * 35) % W;
          const fy = H * 0.35 + ((i * 89 + Math.cos(t * 1.2 + i) * 24) % (H * 0.45));
          const a = 0.25 + 0.55 * Math.abs(Math.sin(t * 2 + i));
          ctx.fillStyle = `rgba(190, 242, 100, ${a})`;
          ctx.beginPath();
          ctx.arc(fx, fy, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mapId === 'city' || mapId === 'old_town') {
        for (let i = 0; i < 12; i++) {
          const bx = (i * 197 + 40) % W;
          const by = H * 0.25 + ((i * 71) % (H * 0.42));
          const a = 0.08 + 0.08 * Math.sin(t + i);
          ctx.fillStyle = mapId === 'old_town'
            ? `rgba(251, 146, 60, ${a})`
            : `rgba(56, 189, 248, ${a})`;
          ctx.beginPath();
          ctx.arc(bx, by, 14 + (i % 3) * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Poetic & cinematic Chill mode atmospheric light-leak + drifting bokeh orbs
    if (isChill) {
      const t = performance.now() * 0.0008;
      // Soft poetic warm light leak at top-left
      const leak = ctx.createRadialGradient(W * 0.12, H * 0.14, 10, W * 0.12, H * 0.14, W * 0.48);
      const leakColor = weatherId === 'night'
        ? 'rgba(129, 140, 248, 0.14)'
        : weatherId === 'snow'
        ? 'rgba(224, 242, 254, 0.16)'
        : mapId === 'japan'
        ? 'rgba(249, 168, 212, 0.16)'
        : 'rgba(253, 186, 116, 0.17)';
      leak.addColorStop(0, leakColor);
      leak.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = leak;
      ctx.fillRect(0, 0, W, H);

      // Floating dreamy bokeh light motes tailored to each map
      const bokehColor = mapId === 'japan'
        ? '249, 168, 212'
        : mapId === 'forest'
        ? '253, 224, 71'
        : mapId === 'city'
        ? '56, 189, 248'
        : mapId === 'old_town'
        ? '251, 146, 60'
        : '254, 240, 138';
      for (let i = 0; i < 14; i++) {
        const bx = ((i * 151 + Math.sin(t * 0.9 + i * 1.3) * 42) % (W + 40)) - 20;
        const by = ((i * 97 + Math.cos(t * 0.7 + i) * 30) % (H * 0.72)) + 24;
        const br = 8 + (i % 4) * 5;
        const ba = 0.06 + 0.07 * Math.abs(Math.sin(t * 1.4 + i));
        ctx.fillStyle = `rgba(${bokehColor}, ${ba})`;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Asphalt-style Anamorphic Lens Flare & Sun Glare Rings (Day & Sunset)
    if (weatherId === 'day' || weatherId === 'sunset') {
      ctx.save();
      const sunX = weatherId === 'sunset' ? W * 0.5 : W * 0.8;
      const sunY = weatherId === 'sunset' ? H * 0.28 : 56;
      const flareGrad = ctx.createLinearGradient(sunX - 240, sunY, sunX + 240, sunY);
      const flareCol = weatherId === 'sunset' ? '251, 146, 60' : '186, 230, 253';
      flareGrad.addColorStop(0, `rgba(${flareCol}, 0)`);
      flareGrad.addColorStop(0.5, `rgba(${flareCol}, ${isChill ? 0.34 : 0.22})`);
      flareGrad.addColorStop(1, `rgba(${flareCol}, 0)`);
      ctx.fillStyle = flareGrad;
      ctx.fillRect(sunX - 240, sunY - 2.5, 480, 5);

      // Diagonal circular lens-flare ghost rings toward center
      const dx = W * 0.5 - sunX;
      const dy = H * 0.5 - sunY;
      [0.35, 0.68, 1.15].forEach((t, idx) => {
        const fx = sunX + dx * t;
        const fy = sunY + dy * t;
        const fr = 12 + idx * 10;
        ctx.fillStyle = idx % 2 === 0
          ? `rgba(254, 215, 170, ${isChill ? 0.11 : 0.07})`
          : `rgba(125, 211, 252, ${isChill ? 0.09 : 0.06})`;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    const nowT = performance.now() * 0.001;

    // Living World: Forest night fireflies drifting warmly along edges
    if (mapId === 'forest' && lighting && lighting.nightFactor > 0.35 && !inTunnel) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let f = 0; f < 14; f++) {
        const side = f % 2 === 0 ? 0.04 + (f % 5) * 0.04 : 0.78 + (f % 5) * 0.04;
        const fx = W * side + Math.sin(nowT * 1.3 + f * 2.1) * 28;
        const fy = H * 0.34 + ((f * 61 + nowT * 14) % (H * 0.52));
        const pulse = 0.25 + 0.75 * Math.max(0, Math.sin(nowT * 3.8 + f * 1.7));
        const fg = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, 7.5);
        fg.addColorStop(0, `rgba(217, 249, 157, ${0.85 * pulse})`);
        fg.addColorStop(1, 'rgba(163, 230, 53, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Camera Lens / Windshield Raindrops beading & trickling during active rain
    const activeRain = lighting ? (lighting.rainIntensity || 0) : (weatherId === 'rain' ? 0.8 : 0);
    if (!inTunnel && activeRain > 0.22) {
      ctx.save();
      const dropCount = Math.min(16, Math.floor(activeRain * 18));
      const wiperPhase = Math.sin(nowT * 5.2);
      for (let d = 0; d < dropCount; d++) {
        const rx = ((d * 173 + 67) % (W - 80)) + 40;
        const ry = ((d * 97 + nowT * (28 + (d % 4) * 14)) % (H - 60)) + 20;
        // In cockpit view, drops inside the wiper sweep zone vanish cleanly as wiper passes!
        if (env && env.isCockpit && ry > H * 0.32 && rx > W * 0.16 && rx < W * 0.84) {
          if (Math.abs((rx / W - 0.5) * 2 - wiperPhase * 0.7) < 0.28) continue;
        }
        const rr = 3.2 + (d % 4) * 1.4;
        ctx.fillStyle = `rgba(224, 242, 254, ${0.14 * activeRain})`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.26 * activeRain})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rr * 0.85, rr * 1.25, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Tiny top-left refractive glint inside droplet
        ctx.fillStyle = `rgba(255, 255, 255, ${0.52 * activeRain})`;
        ctx.beginPath();
        ctx.arc(rx - rr * 0.25, ry - rr * 0.35, rr * 0.26, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Dramatic Storm Lightning Bolt & Sky Flash during heavy thunderstorms
    const flash = env && env.lightningFlash ? env.lightningFlash : 0;
    if (!inTunnel && flash > 0.04) {
      ctx.save();
      ctx.fillStyle = `rgba(224, 242, 254, ${flash * 0.38})`;
      ctx.fillRect(0, 0, W, H);
      if (flash > 0.35) {
        const bx = W * (0.22 + ((env.lightningSeed || 0.5) * 0.56));
        ctx.strokeStyle = `rgba(240, 249, 255, ${Math.min(1, flash * 1.2)})`;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx - 18, 52);
        ctx.lineTo(bx + 12, 98);
        ctx.lineTo(bx - 14, 152);
        ctx.lineTo(bx + 6, 205);
        ctx.stroke();
        // Branch fork
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bx + 12, 98);
        ctx.lineTo(bx + 42, 138);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Subtle cinematic film vignette around edges for realistic depth
    const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.42, W * 0.5, H * 0.5, Math.max(W, H) * 0.76);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, isChill ? 'rgba(15, 23, 42, 0.28)' : 'rgba(2, 6, 23, 0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function drawTunnelPortal(ctx, W, H, roadLeft, roadRight, y, scale, mapId, weatherId, timeSec) {
    // 3D approaching tunnel entrance portal sitting directly on the road ahead, growing as you drive toward it!
    const span = roadRight - roadLeft;
    if (span < 18 || !Number.isFinite(y)) return;
    ctx.save();
    const cx = (roadLeft + roadRight) * 0.5;
    const archRx = span * 0.54;
    const archRy = Math.max(24, span * 0.42);
    const wallW = Math.max(W, span * 2.6);
    const wallTopY = Math.min(y - archRy * 1.48, y - 40 * scale);

    // 1. Mountain cliff / overpass hillside rising behind the concrete tunnel portal
    const hillCol = mapId === 'forest'
      ? (weatherId === 'night' ? '#0f2419' : weatherId === 'snow' ? '#cbd5e1' : '#1e4620')
      : (weatherId === 'night' ? '#0f172a' : '#334155');
    ctx.fillStyle = hillCol;
    ctx.beginPath();
    ctx.moveTo(cx - wallW * 0.65, y + 6);
    ctx.quadraticCurveTo(cx - archRx * 1.1, wallTopY - 45 * scale, cx, wallTopY - 62 * scale);
    ctx.quadraticCurveTo(cx + archRx * 1.1, wallTopY - 45 * scale, cx + wallW * 0.65, y + 6);
    ctx.closePath();
    ctx.fill();

    // 2. Massive reinforced concrete tunnel facade wall with arched opening cut out
    const concGrad = ctx.createLinearGradient(0, wallTopY, 0, y);
    concGrad.addColorStop(0, '#475569');
    concGrad.addColorStop(0.5, '#334155');
    concGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = concGrad;
    ctx.beginPath();
    ctx.rect(cx - archRx * 1.38, wallTopY, archRx * 2.76, (y - wallTopY) + 4);
    ctx.ellipse(cx, y + 2, archRx, archRy, 0, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill('evenodd');

    // 3. Pitch-dark interior tunnel depth inside the arch (with faint inner LED lights beckoning!)
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, archRx, archRy, 0, Math.PI, 0, false);
    ctx.closePath();
    ctx.clip();
    const darkGrad = ctx.createRadialGradient(cx, y - archRy * 0.3, archRx * 0.1, cx, y - archRy * 0.2, archRx * 1.15);
    darkGrad.addColorStop(0, '#020617');
    darkGrad.addColorStop(0.75, '#090e1a');
    darkGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = darkGrad;
    ctx.fillRect(cx - archRx, y - archRy, archRx * 2, archRy + 4);
    // Faint inner ceiling lights receding into the dark tunnel mouth
    for (let k = 1; k <= 3; k++) {
      const f = k / 4;
      ctx.fillStyle = `rgba(254, 249, 195, ${0.55 - f * 0.12})`;
      ctx.fillRect(cx - archRx * (0.28 - f * 0.06), y - archRy * (0.9 - f * 0.16), archRx * (0.56 - f * 0.12), Math.max(1.5, 3 * scale));
    }
    ctx.restore();

    // 4. Reflective yellow-black hazard portal arch rim + overhead tunnel sign
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1.5, 4 * scale);
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, archRx, archRy, 0, Math.PI, 0, false);
    ctx.stroke();

    // Blinking amber entrance warning beacons on left & right of portal
    const blink = Math.sin(timeSec * 6) > 0;
    ctx.fillStyle = blink ? '#f59e0b' : '#78350f';
    ctx.beginPath();
    ctx.arc(cx - archRx * 1.12, y - archRy * 0.55, Math.max(2, 4.5 * scale), 0, Math.PI * 2);
    ctx.arc(cx + archRx * 1.12, y - archRy * 0.55, Math.max(2, 4.5 * scale), 0, Math.PI * 2);
    ctx.fill();

    // Top green highway tunnel name sign
    if (scale > 0.25) {
      const sw = archRx * 0.95;
      const sh = Math.max(10, 22 * scale);
      ctx.fillStyle = '#065f46';
      ctx.fillRect(cx - sw * 0.5, wallTopY + 5 * scale, sw, sh);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = Math.max(1, 1.5 * scale);
      ctx.strokeRect(cx - sw * 0.5, wallTopY + 5 * scale, sw, sh);
      ctx.fillStyle = '#f8fafc';
      ctx.font = `bold ${Math.max(7, Math.round(10 * scale))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('HẦM CAO TỐC', cx, wallTopY + 5 * scale + sh * 0.68);
    }

    ctx.restore();
  }

  function drawTunnelInterior(ctx, W, H, cam, progress, scrollOffset, weatherId) {
    // Solid opaque 3D highway tunnel shell (drawn BEFORE traffic so cars are inside, ZERO overlap with outside trees/sky!)
    if (progress <= 0 || progress >= 1) return;
    ctx.save();
    const horizonY = cam.horizonY;
    const sTop = evalRoadSlice(cam, 0);
    const sBot = evalRoadSlice(cam, 1);
    const cx = W * 0.5;

    // Entry is seamless right as portal swallows camera; exit expands the bright portal smoothly outward!
    const exitPhase = Math.max(0, (progress - 0.72) / 0.28); // last ~4.2s of 15s: exit portal approaches & expands!
    const exitEase = exitPhase * exitPhase;
    const wallAlpha = progress > 0.96 ? (1 - progress) / 0.04 : 1;

    ctx.globalAlpha = wallAlpha;

    // 1. Opaque solid concrete tunnel walls & vaulted ceiling (exit oval hole expands smoothly as you approach exit!)
    const wallGrad = ctx.createLinearGradient(0, 0, 0, H);
    wallGrad.addColorStop(0, '#090e1a');
    wallGrad.addColorStop(0.5, '#131c2e');
    wallGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = wallGrad;
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    // Cut out the road trapezoid
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    // Also cut out the growing oval tunnel exit portal so the REAL outdoor sky & horizon emerge ahead!
    const openRx = sTop.roadW * 0.52 + exitEase * W * 0.82;
    const openRy = 22 + exitEase * H * 0.95;
    ctx.moveTo(cx + openRx, horizonY + 4);
    ctx.ellipse(cx, horizonY + 4, openRx, openRy, 0, 0, Math.PI, true);
    ctx.closePath();
    ctx.fill('evenodd');

    // 2. Curved concrete structural ribs & overhead tunnel LED light panels zooming forward
    const ribCount = 7;
    const phase = (scrollOffset * 0.0045) % 1;
    for (let i = 0; i < ribCount; i++) {
      const t = Math.pow((i + phase) / ribCount, 1.85);
      // Skip ribs that are already past the expanding exit portal
      if (exitPhase > 0.05 && t < exitEase * 0.85) continue;
      const sl = evalRoadSlice(cam, t);
      const y = horizonY + t * (H - horizonY);
      const archRx = sl.roadW * 0.56;
      const archRy = 42 + t * 290;

      // Structural steel/concrete arch rib
      ctx.strokeStyle = `rgba(30, 41, 59, ${0.7 + t * 0.3})`;
      ctx.lineWidth = 4 + t * 14;
      ctx.beginPath();
      ctx.ellipse(sl.centerX, y, archRx, archRy, 0, Math.PI, 0, false);
      ctx.stroke();

      // Overhead glowing LED light strip on tunnel ceiling
      ctx.fillStyle = `rgba(254, 249, 195, ${0.45 + t * 0.5})`;
      const lw = 8 + t * 44;
      const lh = 2 + t * 5;
      ctx.fillRect(sl.centerX - lw * 0.5, y - archRy - lh * 0.5, lw, lh);

      // Amber roadside safety reflector tiles along tunnel base walls
      ctx.fillStyle = '#f59e0b';
      const rw = 3 + t * 10;
      const rh = 2 + t * 6;
      ctx.fillRect(sl.left - rw - 2, y - rh - 4, rw, rh);
      ctx.fillRect(sl.right + 2, y - rh - 4, rw, rh);
    }

    // 3. Soft glowing rim around the expanding tunnel exit opening
    ctx.strokeStyle = weatherId === 'night' ? 'rgba(99, 102, 241, 0.45)' : 'rgba(255, 250, 235, 0.55)';
    ctx.lineWidth = 3 + exitEase * 6;
    ctx.beginPath();
    ctx.ellipse(cx, horizonY + 4, openRx, openRy, 0, Math.PI, 0, false);
    ctx.stroke();

    // 4. Sunlit eye-adaptation burst flash right as you exit the tunnel
    if (progress > 0.92) {
      const flash = Math.sin(((progress - 0.92) / 0.08) * Math.PI) * 0.38;
      ctx.globalAlpha = 1;
      ctx.fillStyle = weatherId === 'night' ? `rgba(56, 189, 248, ${flash * 0.35})` : `rgba(255, 250, 235, ${flash})`;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  function drawCheckpointArch(ctx, roadLeft, roadRight, y, scale, timeSec) {
    if (!Number.isFinite(roadLeft) || !Number.isFinite(roadRight) || !Number.isFinite(y) || scale < 0.04) return;
    const roadW = Math.max(20, roadRight - roadLeft);
    const pillarW = Math.max(4, roadW * 0.048);
    const pillarH = Math.max(22, roadW * 0.42);
    const topY = y - pillarH;
    const pulse = 0.72 + 0.28 * Math.sin(timeSec * 8);

    ctx.save();
    // Sleek dark metallic gantry pillars
    const pGrad = ctx.createLinearGradient(roadLeft - pillarW, 0, roadLeft + pillarW, 0);
    pGrad.addColorStop(0, '#0f172a');
    pGrad.addColorStop(0.5, '#334155');
    pGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = pGrad;
    ctx.fillRect(roadLeft - pillarW, topY, pillarW, pillarH);
    ctx.fillRect(roadRight, topY, pillarW, pillarH);

    // Glowing vertical cyan LED strips on pillars
    ctx.fillStyle = `rgba(34, 211, 238, ${pulse})`;
    ctx.fillRect(roadLeft - pillarW * 0.35, topY + pillarH * 0.12, Math.max(1.5, pillarW * 0.28), pillarH * 0.78);
    ctx.fillRect(roadRight + pillarW * 0.08, topY + pillarH * 0.12, Math.max(1.5, pillarW * 0.28), pillarH * 0.78);

    // Overhead illuminated Checkpoint gantry banner
    const bannerH = Math.max(10, roadW * 0.115);
    const bGrad = ctx.createLinearGradient(roadLeft, topY, roadRight, topY + bannerH);
    bGrad.addColorStop(0, '#0c4a6e');
    bGrad.addColorStop(0.5, '#0284c7');
    bGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = bGrad;
    ctx.fillRect(roadLeft - pillarW, topY, roadW + pillarW * 2, bannerH);

    // Neon cyan top/bottom border rails
    ctx.fillStyle = `rgba(56, 189, 248, ${0.85 * pulse})`;
    ctx.fillRect(roadLeft - pillarW, topY, roadW + pillarW * 2, Math.max(1.5, bannerH * 0.14));
    ctx.fillStyle = `rgba(250, 204, 21, ${0.9 * pulse})`;
    ctx.fillRect(roadLeft - pillarW, topY + bannerH - Math.max(1.5, bannerH * 0.14), roadW + pillarW * 2, Math.max(1.5, bannerH * 0.14));

    if (roadW > 75) {
      ctx.fillStyle = '#fef9c3';
      ctx.font = `800 ${Math.max(8, Math.round(bannerH * 0.56))}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CHECKPOINT  +14s', (roadLeft + roadRight) * 0.5, topY + bannerH * 0.52);
    }

    // Glowing holographic cyan laser gate strip across road surface
    ctx.fillStyle = `rgba(34, 211, 238, ${0.32 * pulse})`;
    ctx.fillRect(roadLeft, y - Math.max(2, scale * 6), roadW, Math.max(3, scale * 9));
    ctx.restore();
  }

  function drawRoadSpecularSheen(ctx, W, H, horizonY, sTop, sBot, lighting, rainLevel, timeSec, mapId = 'beach', speedRatio = 0) {
    // High-end optical Fresnel sky/sun reflection sheen, asphalt wear, wet neon reflections & depth fog
    const wetness = Math.max(0, Math.min(1, rainLevel || 0));
    const sunsetAmt = lighting ? (lighting.sunsetFactor || 0) : 0;
    const nightAmt = lighting ? (lighting.nightFactor || 0) : 0;
    const sheenStrength = Math.min(0.42, 0.08 + wetness * 0.24 + sunsetAmt * 0.16 + nightAmt * 0.12);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.clip();

    // 1. Subtle realistic darker asphalt tire-wear tracks along each of the 4 lanes
    ctx.fillStyle = 'rgba(2, 6, 23, 0.11)';
    const topW = sTop.right - sTop.left;
    const botW = sBot.right - sBot.left;
    for (let lane = 0; lane < 4; lane++) {
      const u = (lane + 0.5) / 4;
      const tx = sTop.left + topW * u;
      const bx = sBot.left + botW * u;
      ctx.beginPath();
      ctx.moveTo(tx - topW * 0.06, horizonY);
      ctx.lineTo(tx + topW * 0.06, horizonY);
      ctx.lineTo(bx + botW * 0.075, H);
      ctx.lineTo(bx - botW * 0.075, H);
      ctx.closePath();
      ctx.fill();
    }

    // 2. Central glossy reflection ribbon from horizon down the road
    const cx = W * 0.5;
    const sheenGrad = ctx.createLinearGradient(cx, horizonY, cx, H);
    if (sunsetAmt > 0.35) {
      sheenGrad.addColorStop(0, `rgba(251, 146, 60, ${sheenStrength * 1.15})`);
      sheenGrad.addColorStop(0.45, `rgba(244, 114, 182, ${sheenStrength * 0.45})`);
      sheenGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
    } else if (nightAmt > 0.45) {
      sheenGrad.addColorStop(0, `rgba(56, 189, 248, ${sheenStrength * 0.95})`);
      sheenGrad.addColorStop(0.5, `rgba(129, 140, 248, ${sheenStrength * 0.35})`);
      sheenGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    } else {
      sheenGrad.addColorStop(0, `rgba(224, 242, 254, ${sheenStrength * 0.9})`);
      sheenGrad.addColorStop(0.5, `rgba(186, 230, 253, ${sheenStrength * 0.3})`);
      sheenGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    }
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // 3. Wet / Night Roadside Neon & Lantern Edge Reflections along left & right shoulders
    const edgeRefAmt = Math.min(0.45, wetness * 0.34 + nightAmt * 0.24);
    if (edgeRefAmt > 0.08) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const refColL = mapId === 'city' ? '56, 189, 248' : mapId === 'old_town' ? '251, 146, 60' : mapId === 'japan' ? '244, 114, 182' : '254, 240, 138';
      const refColR = mapId === 'city' ? '236, 72, 153' : mapId === 'beach' ? '56, 189, 248' : refColL;
      for (let i = 0; i < 6; i++) {
        const f = ((i / 6 + timeSec * 0.65) % 1);
        const y = horizonY + Math.pow(f, 1.85) * (H - horizonY);
        const curL = sTop.left + (sBot.left - sTop.left) * Math.pow(f, 1.85);
        const curR = sTop.right + (sBot.right - sTop.right) * Math.pow(f, 1.85);
        const rw = 8 + f * 48;
        const rh = 3 + f * 14;
        ctx.fillStyle = `rgba(${refColL}, ${edgeRefAmt * (0.35 + f * 0.65)})`;
        ctx.fillRect(curL + 3, y, rw, rh);
        ctx.fillStyle = `rgba(${refColR}, ${edgeRefAmt * (0.35 + f * 0.65)})`;
        ctx.fillRect(curR - rw - 3, y, rw, rh);
      }
      ctx.restore();
    }

    // 4. High-speed longitudinal asphalt surface motion streaks (> 500 speed)
    if (speedRatio > 0.55) {
      const mAlpha = Math.min(0.22, (speedRatio - 0.55) * 0.28);
      ctx.strokeStyle = `rgba(226, 232, 240, ${mAlpha})`;
      ctx.lineWidth = 1.3;
      for (let s = 0; s < 8; s++) {
        const u = 0.08 + ((s * 0.13 + Math.sin(s * 2.1) * 0.02) % 0.84);
        const f0 = ((s * 0.23 + timeSec * 2.6) % 0.82);
        const f1 = Math.min(1, f0 + 0.14);
        const y0 = horizonY + Math.pow(f0, 1.8) * (H - horizonY);
        const y1 = horizonY + Math.pow(f1, 1.8) * (H - horizonY);
        const x0 = (sTop.left + topW * u) + ((sBot.left + botW * u) - (sTop.left + topW * u)) * Math.pow(f0, 1.8);
        const x1 = (sTop.left + topW * u) + ((sBot.left + botW * u) - (sTop.left + topW * u)) * Math.pow(f1, 1.8);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    }

    // 5. Subtle rain-puddle shimmer glints near horizon when wet
    if (wetness > 0.15) {
      ctx.fillStyle = `rgba(224, 242, 254, ${wetness * 0.18})`;
      for (let i = 0; i < 6; i++) {
        const frac = ((i * 0.17 + (timeSec * 0.45)) % 1);
        const ry = horizonY + Math.pow(frac, 1.9) * (H - horizonY);
        const rw = 16 + frac * 110;
        const rx = cx + Math.sin(i * 2.4) * (15 + frac * 140);
        ctx.fillRect(rx - rw * 0.5, ry, rw, 1.2 + frac * 2.2);
      }
    }
    ctx.restore();

    // 6. Atmospheric Horizon Depth Fog Band (smooth aerial perspective blending distant hills/buildings into sky)
    ctx.save();
    const fogH = 44;
    const fogGrad = ctx.createLinearGradient(0, horizonY - fogH * 0.65, 0, horizonY + fogH * 0.55);
    const fogCol = sunsetAmt > 0.35
      ? '251, 146, 60'
      : nightAmt > 0.45
      ? '30, 41, 59'
      : '224, 242, 254';
    const fogPeak = sunsetAmt > 0.35 ? 0.24 : nightAmt > 0.45 ? 0.30 : 0.20;
    fogGrad.addColorStop(0, `rgba(${fogCol}, 0)`);
    fogGrad.addColorStop(0.52, `rgba(${fogCol}, ${fogPeak})`);
    fogGrad.addColorStop(1, `rgba(${fogCol}, 0)`);
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, horizonY - fogH * 0.65, W, fogH * 1.2);
    ctx.restore();

    // Volumetric atmospheric horizon light-bloom + diagonal sunbeams (crisp photographic depth!)
    if (wetness < 0.75) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const hBloom = ctx.createRadialGradient(W * 0.5, horizonY, 10, W * 0.5, horizonY, W * 0.48);
      if (sunsetAmt > 0.35) {
        hBloom.addColorStop(0, 'rgba(253, 186, 116, 0.28)');
        hBloom.addColorStop(0.5, 'rgba(244, 114, 182, 0.10)');
        hBloom.addColorStop(1, 'rgba(244, 114, 182, 0)');
      } else if (nightAmt > 0.45) {
        hBloom.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
        hBloom.addColorStop(0.5, 'rgba(99, 102, 241, 0.06)');
        hBloom.addColorStop(1, 'rgba(99, 102, 241, 0)');
      } else {
        hBloom.addColorStop(0, 'rgba(254, 249, 195, 0.22)');
        hBloom.addColorStop(0.5, 'rgba(224, 242, 254, 0.08)');
        hBloom.addColorStop(1, 'rgba(224, 242, 254, 0)');
      }
      ctx.fillStyle = hBloom;
      ctx.fillRect(0, horizonY - 90, W, 180);

      // Soft diagonal volumetric sun/moon shafts sweeping across upper sky
      if (nightAmt < 0.75) {
        const shaftAlpha = sunsetAmt > 0.35 ? 0.11 : 0.065;
        for (let s = 0; s < 3; s++) {
          const sx = W * (0.28 + s * 0.22) + Math.sin(timeSec * 0.25 + s) * 18;
          const sg = ctx.createLinearGradient(sx, 0, sx + 95, horizonY + 40);
          sg.addColorStop(0, sunsetAmt > 0.35 ? `rgba(253, 186, 116, ${shaftAlpha})` : `rgba(255, 255, 240, ${shaftAlpha})`);
          sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.moveTo(sx - 28, 0);
          ctx.lineTo(sx + 22, 0);
          ctx.lineTo(sx + 140, horizonY + 40);
          ctx.lineTo(sx + 52, horizonY + 40);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  function drawNightStreetlightPools(ctx, W, H, horizonY, sTop, sBot, scrollOffset, mapId, nightFactor) {
    if (!nightFactor || nightFactor < 0.35) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    ctx.clip();
    ctx.globalCompositeOperation = 'screen';

    const col = mapId === 'city'
      ? '56, 189, 248'
      : mapId === 'old_town'
      ? '251, 146, 60'
      : mapId === 'japan'
      ? '244, 114, 182'
      : '254, 240, 138';

    const poolCount = 4;
    const phase = (scrollOffset * 0.0022) % 1;
    for (let i = 0; i < poolCount; i++) {
      const t = Math.pow((i + phase) / poolCount, 1.9);
      const y = horizonY + t * (H - horizonY);
      const roadW = (sTop.right - sTop.left) + ((sBot.right - sBot.left) - (sTop.right - sTop.left)) * t;
      const cx = ((sTop.left + sTop.right) * 0.5) + (((sBot.left + sBot.right) * 0.5) - ((sTop.left + sTop.right) * 0.5)) * t;
      const rx = Math.max(18, roadW * 0.44);
      const ry = Math.max(6, 10 + t * 34);
      const a = nightFactor * (0.08 + t * 0.14);
      const g = ctx.createRadialGradient(cx, y, 2, cx, y, rx);
      g.addColorStop(0, `rgba(${col}, ${a})`);
      g.addColorStop(0.6, `rgba(${col}, ${a * 0.38})`);
      g.addColorStop(1, `rgba(${col}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Overhead Cable-Stayed / River Bridge Mode (driving UP & ACROSS Cầu Cần Thơ, Cầu Mỹ Thuận, Cầu Rồng, Cầu Bãi Cháy!)
  function drawVietnamBridgeOverlay(ctx, W, H, cam, scrollOffset, weatherId) {
    ctx.save();
    const horizonY = cam.horizonY;
    const sTop = evalRoadSlice(cam, 0);
    const sBot = evalRoadSlice(cam, 1);
    const isNight = weatherId === 'night';

    // 1. Continuous Elevated Concrete Bridge Deck Parapet Walls & Steel Guardrails along BOTH road edges!
    const wallCol = isNight ? '#334155' : '#cbd5e1';
    const railTopCol = isNight ? '#38bdf8' : '#f8fafc';
    // Left bridge parapet
    ctx.fillStyle = wallCol;
    ctx.beginPath();
    ctx.moveTo(sTop.left - 6, horizonY - 4);
    ctx.lineTo(sTop.left + 1, horizonY);
    ctx.lineTo(sBot.left + 4, H);
    ctx.lineTo(sBot.left - 36, H - 22);
    ctx.closePath();
    ctx.fill();
    // Right bridge parapet
    ctx.beginPath();
    ctx.moveTo(sTop.right - 1, horizonY);
    ctx.lineTo(sTop.right + 6, horizonY - 4);
    ctx.lineTo(sBot.right + 36, H - 22);
    ctx.lineTo(sBot.right - 4, H);
    ctx.closePath();
    ctx.fill();
    // Glowing top bridge handrail strips
    ctx.strokeStyle = railTopCol;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sTop.left - 6, horizonY - 4);
    ctx.lineTo(sBot.left - 36, H - 22);
    ctx.moveTo(sTop.right + 6, horizonY - 4);
    ctx.lineTo(sBot.right + 36, H - 22);
    ctx.stroke();

    // 2. Towering Cable-Stayed Bridge Pylons straddling the highway + Fans of Steel Suspension Cables!
    const pylonCount = 2;
    const phase = (scrollOffset * 0.0018) % 1;
    for (let i = 0; i < pylonCount; i++) {
      const t = Math.pow((i + phase) / pylonCount, 1.9);
      if (t < 0.05) continue;
      const sl = evalRoadSlice(cam, t);
      const y = horizonY + t * (H - horizonY);
      const pH = 95 + t * 380;
      const pW = 5 + t * 20;
      const deckOff = 4 + t * 26;

      // Sweeping diagonal steel suspension cables fanning forward & backward from tower top to deck rails!
      ctx.strokeStyle = isNight ? 'rgba(56, 189, 248, 0.58)' : 'rgba(241, 245, 249, 0.78)';
      ctx.lineWidth = Math.max(1, 2.2 * t);
      for (let c = 1; c <= 5; c++) {
        const cy = y - pH * (0.94 - c * 0.11);
        const fNear = Math.min(1, t + c * 0.09);
        const sNear = evalRoadSlice(cam, fNear);
        const yNear = horizonY + fNear * (H - horizonY);
        const dNear = 4 + fNear * 26;
        ctx.beginPath();
        ctx.moveTo(sl.left - deckOff, cy);
        ctx.lineTo(sNear.left - dNear, yNear - 10 * fNear);
        ctx.moveTo(sl.right + deckOff, cy);
        ctx.lineTo(sNear.right + dNear, yNear - 10 * fNear);
        ctx.stroke();
      }

      // Twin towering concrete A-frame pylons
      ctx.fillStyle = isNight ? '#475569' : '#f1f5f9';
      ctx.fillRect(sl.left - deckOff - pW, y - pH, pW, pH);
      ctx.fillRect(sl.right + deckOff, y - pH, pW, pH);
      // Overhead steel crossbeam portal connecting left & right towers
      ctx.fillStyle = isNight ? '#38bdf8' : '#cbd5e1';
      ctx.fillRect(sl.left - deckOff - pW, y - pH * 0.80, (sl.right - sl.left) + (deckOff + pW) * 2, Math.max(3, 10 * t));
      ctx.fillRect(sl.left - deckOff - pW, y - pH * 0.55, (sl.right - sl.left) + (deckOff + pW) * 2, Math.max(2, 6 * t));
    }
    ctx.restore();
  }

  // Approaching 3D Mountain Cave Mouth (jagged limestone cliff + hanging stalactites growing ahead before entry!)
  function drawVietnamCavePortal(ctx, W, H, roadLeft, roadRight, y, scale) {
    const span = roadRight - roadLeft;
    if (span < 16 || !Number.isFinite(y)) return;
    ctx.save();
    const cx = (roadLeft + roadRight) * 0.5;
    const archRx = span * 0.62;
    const archRy = Math.max(28, span * 0.52);
    const cliffW = Math.max(W * 1.1, span * 3.4);
    const peakY = Math.min(y - archRy * 1.85, y - 65 * scale);

    // Massive jagged karst limestone mountain rising above the cave entrance
    const cliffG = ctx.createLinearGradient(0, peakY, 0, y);
    cliffG.addColorStop(0, '#14532d');
    cliffG.addColorStop(0.28, '#3f3f46');
    cliffG.addColorStop(0.65, '#292524');
    cliffG.addColorStop(1, '#1c1917');
    ctx.fillStyle = cliffG;
    ctx.beginPath();
    ctx.moveTo(cx - cliffW * 0.6, y + 6);
    ctx.lineTo(cx - archRx * 1.9, y - archRy * 1.25);
    ctx.lineTo(cx - archRx * 0.9, peakY + 12 * scale);
    ctx.lineTo(cx, peakY - 14 * scale);
    ctx.lineTo(cx + archRx * 0.95, peakY + 8 * scale);
    ctx.lineTo(cx + archRx * 1.9, y - archRy * 1.15);
    ctx.lineTo(cx + cliffW * 0.6, y + 6);
    ctx.closePath();
    ctx.fill();

    // Jagged dark cavern mouth opening with hanging entrance stalactites!
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.moveTo(cx - archRx, y + 4);
    ctx.lineTo(cx - archRx * 0.92, y - archRy * 0.58);
    ctx.lineTo(cx - archRx * 0.48, y - archRy * 0.96);
    ctx.lineTo(cx + archRx * 0.08, y - archRy * 1.04);
    ctx.lineTo(cx + archRx * 0.55, y - archRy * 0.92);
    ctx.lineTo(cx + archRx * 0.94, y - archRy * 0.52);
    ctx.lineTo(cx + archRx, y + 4);
    ctx.closePath();
    ctx.fill();

    // Silhouetted hanging stalactites along the upper lip of the cave mouth
    ctx.fillStyle = '#44403c';
    for (let st = -3; st <= 3; st++) {
      const sx = cx + st * archRx * 0.24;
      const sy = y - archRy * (0.98 - Math.abs(st) * 0.09);
      const sl = (12 + (Math.abs(st * 7) % 14)) * scale;
      ctx.beginPath();
      ctx.moveTo(sx - 5 * scale, sy - 4);
      ctx.lineTo(sx + 5 * scale, sy - 4);
      ctx.lineTo(sx, sy + sl);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Photorealistic Phong Nha – Sơn Đoòng Limestone Cavern Interior (Jagged Rock Strata, Wet Stalactites, Skylight & Emerald River!)
  function drawVietnamCaveOverlay(ctx, W, H, cam, progress, scrollOffset, timeSec) {
    if (progress <= 0 || progress >= 1) return;
    ctx.save();
    const horizonY = cam.horizonY;
    const sTop = evalRoadSlice(cam, 0);
    const sBot = evalRoadSlice(cam, 1);
    const cx = W * 0.5;
    const exitPhase = Math.max(0, (progress - 0.74) / 0.26);
    const exitEase = exitPhase * exitPhase;
    const alpha = progress < 0.06 ? progress / 0.06 : (progress > 0.95 ? (1 - progress) / 0.05 : 1);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

    // 1. Deep multi-toned layered limestone rock cavern walls (warm bronze-stone to charcoal)
    const rockGrad = ctx.createRadialGradient(cx, horizonY + 10, 40, cx, H * 0.45, W * 0.78);
    rockGrad.addColorStop(0, '#0c0a09');
    rockGrad.addColorStop(0.45, '#1c1917');
    rockGrad.addColorStop(0.78, '#292524');
    rockGrad.addColorStop(1, '#171412');
    ctx.fillStyle = rockGrad;
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.moveTo(sTop.left, horizonY);
    ctx.lineTo(sTop.right, horizonY);
    ctx.lineTo(sBot.right, H);
    ctx.lineTo(sBot.left, H);
    ctx.closePath();
    // Jagged expanding sunlit cave exit opening ahead
    const openRx = sTop.roadW * 0.62 + exitEase * W * 0.85;
    const openRy = 30 + exitEase * H * 0.95;
    ctx.moveTo(cx + openRx, horizonY + 4);
    ctx.ellipse(cx, horizonY + 4, openRx, openRy, 0, 0, Math.PI, true);
    ctx.closePath();
    ctx.fill('evenodd');

    // 2. Sculpted jagged rock ribs, wet calcite stalactite clusters (thạch nhũ) & stalagmite columns (măng đá)!
    const layers = 7;
    const phase = (scrollOffset * 0.0038) % 1;
    for (let i = 0; i < layers; i++) {
      const t = Math.pow((i + phase) / layers, 1.85);
      if (exitPhase > 0.05 && t < exitEase * 0.85) continue;
      const sl = evalRoadSlice(cam, t);
      const y = horizonY + t * (H - horizonY);
      const archRx = sl.roadW * 0.60;
      const archRy = 52 + t * 310;

      // Rugged organic stone arch rib with uneven rocky contour
      ctx.strokeStyle = `rgba(68, 64, 60, ${0.42 + t * 0.48})`;
      ctx.lineWidth = 6 + t * 22;
      ctx.beginPath();
      for (let a = 0; a <= 12; a++) {
        const ang = Math.PI + (a / 12) * Math.PI;
        const jag = 1 + Math.sin(a * 3.1 + i * 2.4) * 0.07;
        const rx = sl.centerX + Math.cos(ang) * archRx * jag;
        const ry = y + Math.sin(ang) * archRy * jag;
        if (a === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.stroke();

      // Multi-tiered wet limestone stalactite clusters (thạch nhũ) with glistening mineral highlights!
      for (let st = -4; st <= 4; st++) {
        const ang = Math.PI + ((st + 4.5) / 9) * Math.PI;
        const sx = sl.centerX + Math.cos(ang) * archRx * 0.92;
        const sy = y + Math.sin(ang) * archRy * 0.96;
        const mainLen = (18 + Math.abs((st * 19 + i * 11) % 28)) * (0.35 + t * 1.55);
        const mainW = 5 + t * 14;
        // Warm calcite-shaded tapered stalactite icicle
        const stG = ctx.createLinearGradient(sx - mainW * 0.5, sy, sx + mainW * 0.5, sy + mainLen);
        stG.addColorStop(0, '#57534e');
        stG.addColorStop(0.5, (st + i) % 2 === 0 ? '#a8a29e' : '#d6b28d');
        stG.addColorStop(1, '#fef3c7');
        ctx.fillStyle = stG;
        ctx.beginPath();
        ctx.moveTo(sx - mainW * 0.5, sy - 6);
        ctx.lineTo(sx + mainW * 0.5, sy - 6);
        ctx.lineTo(sx + mainW * 0.16, sy + mainLen * 0.6);
        ctx.lineTo(sx, sy + mainLen);
        ctx.lineTo(sx - mainW * 0.18, sy + mainLen * 0.55);
        ctx.closePath();
        ctx.fill();
        // Smaller companion stalactite beside it
        ctx.beginPath();
        ctx.moveTo(sx + mainW * 0.35, sy - 4);
        ctx.lineTo(sx + mainW * 0.85, sy - 4);
        ctx.lineTo(sx + mainW * 0.58, sy + mainLen * 0.58);
        ctx.closePath();
        ctx.fill();
      }

      // Dramatic indirect cavern uplights (warm golden amber + emerald-turquoise Phong Nha glow!)
      const glowCol = i % 2 === 0 ? '245, 158, 11' : '20, 184, 166';
      const uG = ctx.createRadialGradient(sl.left - 12 - t * 22, y - 10 * t, 2, sl.left - 12 - t * 22, y - 10 * t, 18 + t * 44);
      uG.addColorStop(0, `rgba(${glowCol}, ${0.42 + t * 0.25})`);
      uG.addColorStop(1, `rgba(${glowCol}, 0)`);
      ctx.fillStyle = uG;
      ctx.beginPath();
      ctx.arc(sl.left - 12 - t * 22, y - 10 * t, 18 + t * 44, 0, Math.PI * 2);
      ctx.fill();

      const uGR = ctx.createRadialGradient(sl.right + 12 + t * 22, y - 10 * t, 2, sl.right + 12 + t * 22, y - 10 * t, 18 + t * 44);
      uGR.addColorStop(0, `rgba(${glowCol}, ${0.42 + t * 0.25})`);
      uGR.addColorStop(1, `rgba(${glowCol}, 0)`);
      ctx.fillStyle = uGR;
      ctx.beginPath();
      ctx.arc(sl.right + 12 + t * 22, y - 10 * t, 18 + t * 44, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted rising stalagmite columns (măng đá) along left & right cavern floor!
      ctx.fillStyle = '#78716c';
      const mgH = 26 + t * 72;
      const mgW = 10 + t * 22;
      ctx.beginPath();
      ctx.moveTo(sl.left - mgW * 1.4, y + 4);
      ctx.lineTo(sl.left - mgW * 0.75, y - mgH);
      ctx.lineTo(sl.left - mgW * 0.15, y + 4);
      ctx.moveTo(sl.right + mgW * 0.15, y + 4);
      ctx.lineTo(sl.right + mgW * 0.75, y - mgH);
      ctx.lineTo(sl.right + mgW * 1.4, y + 4);
      ctx.closePath();
      ctx.fill();
    }

    // 3. Dramatic Sơn Đoòng overhead skylight sunbeam shaft piercing through cavern ceiling + drifting cave mist!
    if (progress > 0.2 && progress < 0.78) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const beamX = cx + Math.sin(timeSec * 0.6) * 45;
      const bG = ctx.createLinearGradient(beamX, 0, beamX + 60, H * 0.72);
      bG.addColorStop(0, 'rgba(254, 249, 195, 0.22)');
      bG.addColorStop(0.6, 'rgba(186, 230, 253, 0.10)');
      bG.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = bG;
      ctx.beginPath();
      ctx.moveTo(beamX - 38, 0);
      ctx.lineTo(beamX + 38, 0);
      ctx.lineTo(beamX + 145, H * 0.75);
      ctx.lineTo(beamX - 85, H * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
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
    drawTopDownBackground,
    drawChaseSkyAndGround,
    drawRoadProp,
    drawOverheadArch,
    drawCheckpointArch,
    drawRoadSpecularSheen,
    drawNightStreetlightPools,
    drawVietnamBridgeOverlay,
    drawVietnamCavePortal,
    drawVietnamCaveOverlay,
    drawWeatherOverlay,
    drawTunnelPortal,
    drawTunnelOverlay: drawTunnelInterior,
    drawTunnelInterior,
  };
})();
