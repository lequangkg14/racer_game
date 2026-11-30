(function () {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = 900;
  const H = 640;
  // Crisp HiDPI / Retina pixel-density backing buffer (up to 2x sharp HD rendering!)
  const DPR = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
  if (canvas.width !== Math.round(W * DPR) || canvas.height !== Math.round(H * DPR)) {
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
  }
  if (ctx.imageSmoothingEnabled !== undefined) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  }

  // Lightweight downsampled offscreen buffer for true real-time Optical Bloom post-processing
  let bloomCanvas = null;
  let bloomCtx = null;
  try {
    if (typeof document !== 'undefined' && document.createElement) {
      bloomCanvas = document.createElement('canvas');
      bloomCanvas.width = 180;
      bloomCanvas.height = 128;
      bloomCtx = bloomCanvas.getContext('2d');
    }
  } catch {}

  const { MAPS, MAP_ORDER, WEATHERS, WEATHER_ORDER, SEASONS, SEASON_ORDER, evaluateDayLighting } = window.GameMaps;
  const { VEHICLES } = window.GameVehicles;
  const Audio = window.GameAudio;

  // Road constants
  const LANES = [-0.66, -0.22, 0.22, 0.66];
  const CAMERA_ORDER = ['topdown', 'chase', 'cockpit'];
  const Z_MAX = 1200;
  const Z_MIN = -180;
  const HORIZON_Y = 210;
  const PLAYER_CHASE_Y = 555;
  const ROAD_TOP_LEFT = 415;
  const ROAD_TOP_RIGHT = 485;
  const ROAD_BOTTOM_LEFT = 100;
  const ROAD_BOTTOM_RIGHT = 800;

  const TD_ROAD_LEFT = 220;
  const TD_ROAD_RIGHT = 680;
  const TD_PLAYER_Y = 515;

  const HIGH_SCORE_KEY = 'esp32_highway_racer_highscore_v1';
  const TOP_SCORES_KEY = 'esp32_highway_racer_top5_v1';
  const AUDIO_MIX_KEY = 'esp32_highway_racer_audiomix_v1';
  const GARAGE_KEY = 'esp32_highway_racer_garage_v1';

  const DEFAULT_GARAGE = {
    coins: 500,
    unlockedVehicles: ['sport', 'classic', 'moto', 'suv'],
    unlockedPaints: ['default', '#dc2626', '#1e293b', '#0284c7', '#eab308', '#f8fafc', '#9333ea'],
    nitroLv: 1,
    accelLv: 1,
    joySens: 1.0,
    joyDead: 0.08,
    twoWay: false,
    underglow: 'none',
  };

  function loadGarage() {
    try {
      const raw = JSON.parse(localStorage.getItem(GARAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return {
          ...DEFAULT_GARAGE,
          ...raw,
          unlockedVehicles: Array.isArray(raw.unlockedVehicles) ? raw.unlockedVehicles : [...DEFAULT_GARAGE.unlockedVehicles],
          unlockedPaints: Array.isArray(raw.unlockedPaints) ? raw.unlockedPaints : [...DEFAULT_GARAGE.unlockedPaints],
        };
      }
    } catch {}
    return {
      ...DEFAULT_GARAGE,
      unlockedVehicles: [...DEFAULT_GARAGE.unlockedVehicles],
      unlockedPaints: [...DEFAULT_GARAGE.unlockedPaints],
    };
  }

  const garage = loadGarage();
  function saveGarage() {
    try {
      localStorage.setItem(GARAGE_KEY, JSON.stringify(garage));
    } catch {}
  }

  // DOM elements
  const btnConnectSerial = document.getElementById('btnConnectSerial');
  const serialBadge = document.getElementById('serialBadge');
  const serialStatusText = document.getElementById('serialStatusText');
  const joyDot = document.getElementById('joyDot');
  const joySwBadge = document.getElementById('joySwBadge');
  const btnToggleCamera = document.getElementById('btnToggleCamera');
  const cameraBtnLabel = document.getElementById('cameraBtnLabel');
  const btnMute = document.getElementById('btnMute');
  const volumeSlider = document.getElementById('volumeSlider');
  const btnPause = document.getElementById('btnPause');
  const btnBackMenu = document.getElementById('btnBackMenu');

  const hud = document.getElementById('hud');
  const hudArcadeStats = document.getElementById('hudArcadeStats');
  const hudCheckpoint = document.getElementById('hudCheckpoint');
  const hudCheckpointTime = document.getElementById('hudCheckpointTime');
  const hudMission = document.getElementById('hudMission');
  const hudMissionText = document.getElementById('hudMissionText');
  const hudMissionReward = document.getElementById('hudMissionReward');
  const badgeCombo = document.getElementById('badgeCombo');
  const badgeWrongWay = document.getElementById('badgeWrongWay');
  const hudVietnamNote = document.getElementById('hudVietnamNote');
  const vnLandmarkPhoto = document.getElementById('vnLandmarkPhoto');
  const vnProvTitle = document.getElementById('vnProvTitle');
  const vnSubTitle = document.getElementById('vnSubTitle');
  const vnSpecialty = document.getElementById('vnSpecialty');
  const vnAgriculture = document.getElementById('vnAgriculture');
  const vnNextLandmark = document.getElementById('vnNextLandmark');
  const vnProgressFill = document.getElementById('vnProgressFill');
  const btnNextProvince = document.getElementById('btnNextProvince');
  const hudChillBanner = document.getElementById('hudChillBanner');
  const chillTrackName = document.getElementById('chillTrackName');
  const chillSpeedSlider = document.getElementById('chillSpeedSlider');
  const btnToggleAutoPilot = document.getElementById('btnToggleAutoPilot');
  const btnToggleAutoMusic = document.getElementById('btnToggleAutoMusic');
  const btnNextTrack = document.getElementById('btnNextTrack');
  const btnPhotoMode = document.getElementById('btnPhotoMode');
  const photoModeBar = document.getElementById('photoModeBar');
  const btnSavePhoto = document.getElementById('btnSavePhoto');
  const btnExitPhoto = document.getElementById('btnExitPhoto');
  const stageToast = document.getElementById('stageToast');
  const hudScore = document.getElementById('hudScore');
  const hudHighScore = document.getElementById('hudHighScore');
  const hudHearts = document.getElementById('hudHearts');
  const hudSpeed = document.getElementById('hudSpeed');
  const hudMapWeather = document.getElementById('hudMapWeather');
  const badgeNitro = document.getElementById('badgeNitro');
  const nitroBarFill = document.getElementById('nitroBarFill');
  const badgeShield = document.getElementById('badgeShield');
  const badgeSlow = document.getElementById('badgeSlow');
  const slowTimeText = document.getElementById('slowTimeText');
  const slowBarFill = document.getElementById('slowBarFill');

  const menuOverlay = document.getElementById('menuOverlay');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const menuHighScore = document.getElementById('menuHighScore');
  const menuCoins = document.getElementById('menuCoins');
  const cardHypercar = document.getElementById('cardHypercar');
  const hypercarLockTag = document.getElementById('hypercarLockTag');
  const chkTwoWay = document.getElementById('chkTwoWay');
  const joySensSlider = document.getElementById('joySensSlider');
  const joySensVal = document.getElementById('joySensVal');
  const joyDeadSlider = document.getElementById('joyDeadSlider');
  const joyDeadVal = document.getElementById('joyDeadVal');
  const btnUpgradeNitro = document.getElementById('btnUpgradeNitro');
  const nitroLvText = document.getElementById('nitroLvText');
  const nitroCostText = document.getElementById('nitroCostText');
  const btnUpgradeAccel = document.getElementById('btnUpgradeAccel');
  const accelLvText = document.getElementById('accelLvText');
  const accelCostText = document.getElementById('accelCostText');
  const finalScoreEl = document.getElementById('finalScore');
  const finalHighScoreEl = document.getElementById('finalHighScore');
  const finalDistanceEl = document.getElementById('finalDistance');
  const finalCoinsEarnedEl = document.getElementById('finalCoinsEarned');
  const topScoresList = document.getElementById('topScoresList');

  // Settings state
  const settings = {
    mode: 'arcade',
    map: 'beach',
    vehicle: 'sport',
    paint: 'default',
    season: 'spring',
    camera: 'topdown',
    autoPilot: false,
    twoWay: !!garage.twoWay,
    underglow: garage.underglow || 'none',
  };
  let chillBaseSpeed = 230;

  // Input state
  const keys = {};
  const serialState = {
    connected: false,
    port: null,
    reader: null,
    keepReading: false,
    x: 0,
    y: 0,
    sw: 0,
    prevSw: 0,
  };

  // Game runtime state
  let gameState = 'menu'; // 'menu' | 'playing' | 'paused' | 'gameover'
  let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);

  const world = {
    timeSec: 0,
    scrollOffset: 0,
    playerX: 0,
    playerTilt: 0,
    braking: false,
    baseSpeed: 280,
    effectiveSpeed: 280,
    score: 0,
    distance: 0,
    lives: 3,
    hasShield: false,
    slowMoTimer: 0,
    invulnTimer: 0,
    shakeTimer: 0,
    weatherTimer: 0,
    seasonTimer: 0,
    prevSeason: null,
    seasonTransition: 1,
    dayPhase: 0.14,
    isRaining: false,
    rainCycleTimer: 0,
    rainPhase: 'clear',
    cloudCover: 0,
    rainIntensity: 0,
    snowIntensity: 0,
    snowAccum: 0,
    snowWavePhase: 0,
    mapTimer: 0,
    roadCurve: 0,
    activeWeather: 'day',
    activeSeason: 'spring',
    activeMap: 'beach',
    prevMap: null,
    mapTransition: 1,
    zoneIdx: 0,
    zoneTimer: 0,
    tunnelTimer: 0,
    tunnelProgress: 0,
    tunnelState: 'none', // 'none' | 'approaching' | 'inside'
    tunnelPortalZ: 0,
    nitro: 35,
    nitroActive: false,
    prevGear: 1,
    combo: 0,
    comboTimer: 0,
    checkpointTimer: 28,
    checkpointZ: 1400,
    checkpointsPassed: 0,
    mission: null,
    missionIdx: 0,
    missionCooldown: 0,
    emergencyTimer: 18,
    diffTier: 0,
    lightningFlash: 0,
    lightningTimer: 10,
    lightningSeed: 0.5,
    gForcePitch: 0,
    prevBraking: false,
    screechCooldown: 0,
    turboCooldown: 0,
    sonicRings: [],
    vnDist: 0,
    vnSegIndex: -1,
    vnSpawnedLmIdx: -1,
    vnSpecialMode: null, // null | 'bridge' | 'cave'
    vnSpecialTimer: 0,
    vnSpecialDuration: 10,
    vnPendingMode: null,
    vnActiveLmName: '',
    photoMode: false,
    trafficSpawnTimer: 0.8,
    powerupSpawnTimer: 5.5,
    propSpawnAcc: 0,
    archSpawnAcc: 0,
    traffic: [],
    powerups: [],
    props: [],
    arches: [],
    particles: [],
    floatingTexts: [],
    rainDrops: [],
    sakuraPetals: [],
    snowFlakes: [],
  };

  const TRAFFIC_COLORS = ['#60a5fa', '#f472b6', '#a78bfa', '#fb923c', '#94a3b8', '#fde047', '#34d399'];

  // Initialize ambient particles
  function initWeatherParticles() {
    world.rainDrops = [];
    for (let i = 0; i < 110; i++) {
      world.rainDrops.push({
        x: Math.random() * W,
        y: Math.random() * H,
        len: 12 + Math.random() * 14,
        speed: 550 + Math.random() * 260,
      });
    }

    world.sakuraPetals = [];
    for (let i = 0; i < 54; i++) {
      world.sakuraPetals.push({
        x: Math.random() * W,
        y: Math.random() * H,
        size: 4 + Math.random() * 4.5,
        vx: -28 - Math.random() * 34,
        vy: 42 + Math.random() * 48,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 3,
      });
    }

    world.snowFlakes = [];
    for (let i = 0; i < 165; i++) {
      const layer = i < 75 ? 0 : i < 135 ? 1 : 2; // 0: far tiny, 1: mid, 2: near bokeh
      world.snowFlakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        layer,
        r: layer === 0 ? (1.1 + Math.random() * 1.1) : layer === 1 ? (2.1 + Math.random() * 1.6) : (3.6 + Math.random() * 2.2),
        vy: layer === 0 ? (42 + Math.random() * 26) : layer === 1 ? (75 + Math.random() * 42) : (120 + Math.random() * 55),
        vx: -14 - Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        swayAmp: layer === 0 ? 12 : layer === 1 ? 24 : 36,
        alpha: layer === 0 ? (0.45 + Math.random() * 0.25) : layer === 1 ? (0.68 + Math.random() * 0.22) : (0.78 + Math.random() * 0.2),
      });
    }
  }

  let toastTimerHandle = null;
  function showToast(message) {
    if (!stageToast) return;
    stageToast.textContent = message;
    stageToast.classList.remove('hidden');
    if (toastTimerHandle) clearTimeout(toastTimerHandle);
    toastTimerHandle = setTimeout(() => {
      stageToast.classList.add('hidden');
    }, 3000);
  }

  function getResolvedMapId() {
    if (gameState === 'menu') {
      return settings.map === 'auto' ? MAP_ORDER[0] : settings.map;
    }
    return world.activeMap || 'beach';
  }

  function initProps() {
    world.props = [];
    world.arches = [];
    const mapId = getResolvedMapId();
    const isDenseUrban = mapId === 'city' || mapId === 'old_town' || mapId === 'japan';
    const step = 44;
    for (let z = 0; z < Z_MAX; z += step) {
      spawnPropPairAt(z);
    }
    if (isDenseUrban) {
      world.arches.push({ z: 460 }, { z: 980 });
    }
  }

  function spawnPropPairAt(z) {
    let mapId = getResolvedMapId();
    // Gradual biome transition: during the last 6s before auto-switching, blend in upcoming map props!
    if (gameState === 'playing' && settings.map === 'auto' && world.mapTimer >= 34) {
      const blendRatio = Math.min(1, (world.mapTimer - 34) / 6);
      if (Math.random() < blendRatio) {
        const nextIdx = (MAP_ORDER.indexOf(mapId) + 1) % MAP_ORDER.length;
        mapId = MAP_ORDER[nextIdx];
      }
    }
    const map = MAPS[mapId] || MAPS.beach;
    // Dedicated Vietnam 34-Province Regional Crops, City Scenery, Rice Harvesters & Sea-Crossing Buoys spawner
    if (mapId === 'vietnam' && window.GameVietnam) {
      if (world.vnSpecialMode === 'bridge' || world.vnSpecialMode === 'cave') return;
      const vnState = window.GameVietnam.getSegmentAtDistance(world.vnDist);
      const seg = vnState.seg;
      const crops = seg.crops && seg.crops.length ? seg.crops : ['rice_paddy'];
      const pickCrop = () => 'vn_crop:' + crops[Math.floor(Math.random() * crops.length)];
      if (seg.terrain === 'sea') {
        if (Math.random() < 0.5) {
          world.props.push({ side: -1, layer: 'inner', type: 'vn_crop:sea_buoy', offset: 1.15, variant: 0, z });
          world.props.push({ side: 1, layer: 'inner', type: 'vn_crop:sea_buoy', offset: 1.15, variant: 0, z: z + 18 });
        }
      } else if (seg.terrain === 'city') {
        // Authentic City Skyline & Urban Props (just like City map!) for TP.HCM, Đà Nẵng, Hải Phòng, Hà Nội!
        const cMap = MAPS.city;
        const pickC = (arr) => arr[Math.floor(Math.random() * arr.length)];
        world.props.push({ side: -1, layer: 'inner', type: pickC(cMap.innerProps), offset: 1.10, variant: Math.floor(Math.random() * 4), z });
        world.props.push({ side: -1, layer: 'outer', type: pickC(cMap.outerProps), offset: 1.48 + Math.random() * 0.28, variant: Math.floor(Math.random() * 4), z: z + 16 });
        world.props.push({ side: 1, layer: 'inner', type: pickC(cMap.innerProps), offset: 1.10, variant: Math.floor(Math.random() * 4), z: z + 8 });
        world.props.push({ side: 1, layer: 'outer', type: pickC(cMap.outerProps), offset: 1.48 + Math.random() * 0.28, variant: Math.floor(Math.random() * 4), z: z + 24 });
        if (Math.random() < 0.7) {
          world.props.push({ side: -1, layer: 'far1', type: pickC(cMap.outerProps), offset: 2.3 + Math.random() * 1.4, variant: Math.floor(Math.random() * 4), z: z + 10 });
          world.props.push({ side: 1, layer: 'far1', type: pickC(cMap.outerProps), offset: 2.3 + Math.random() * 1.4, variant: Math.floor(Math.random() * 4), z: z + 20 });
        }
      } else if (seg.terrain === 'coast') {
        // Beach-style coastal layout: Left = Palms, Coastal Crops & Villas | Right = Ocean Sailboats & Surf!
        world.props.push({ side: -1, layer: 'inner', type: pickCrop(), offset: 1.14 + Math.random() * 0.14, variant: 0, z });
        world.props.push({ side: -1, layer: 'outer', type: Math.random() < 0.5 ? 'palm_cluster' : 'beach_villa', offset: 1.65 + Math.random() * 0.5, variant: 0, z: z + 18 });
        if (Math.random() < 0.45) {
          world.props.push({ side: 1, layer: 'inner', type: Math.random() < 0.6 ? 'umbrella' : 'surfboard', offset: 1.09, variant: 0, z: z + 10 });
        }
        if (Math.random() < 0.4) {
          world.props.push({ side: 1, layer: 'far1', type: 'sailboat', offset: 2.6 + Math.random() * 2.5, variant: 0, z: z + 16 });
        }
      } else {
        const isRiceRegion = seg.terrain === 'mekong' || seg.terrain === 'red_river';
        world.props.push({ side: -1, layer: 'inner', type: pickCrop(), offset: 1.14 + Math.random() * 0.14, variant: 0, z });
        world.props.push({ side: -1, layer: 'outer', type: (isRiceRegion && Math.random() < 0.24) ? 'vn_crop:may_gat_lua' : pickCrop(), offset: 1.7 + Math.random() * 0.65, variant: 0, z: z + 18 });
        world.props.push({ side: 1, layer: 'inner', type: pickCrop(), offset: 1.14 + Math.random() * 0.14, variant: 0, z: z + 10 });
        world.props.push({ side: 1, layer: 'outer', type: (isRiceRegion && Math.random() < 0.24) ? 'vn_crop:may_gat_lua' : pickCrop(), offset: 1.7 + Math.random() * 0.65, variant: 0, z: z + 26 });
        if (Math.random() < 0.7) {
          world.props.push({ side: -1, layer: 'far1', type: pickCrop(), offset: 2.6 + Math.random() * 1.8, variant: 0, z: z + 8 });
          world.props.push({ side: 1, layer: 'far1', type: pickCrop(), offset: 2.6 + Math.random() * 1.8, variant: 0, z: z + 16 });
        }
      }
      return;
    }

    const zone = map.zones && map.zones.length ? map.zones[world.zoneIdx % map.zones.length] : null;
    const innerPool = map.innerProps || map.propTypes;
    const midPool = map.midProps || innerPool;
    const outerPool = zone && zone.outer && Math.random() < 0.72 ? zone.outer : (map.outerProps || map.propTypes);
    const detailPool = zone && zone.detail && Math.random() < 0.72 ? zone.detail : (map.detailProps || innerPool);
    const chillScale = settings.mode === 'chill' ? 0.88 : 1.0;

    const pick = (pool) => pool[Math.floor(Math.random() * pool.length)];
    const randVar = () => Math.floor(Math.random() * 4);

    // Left 4-Layer Props (Detail, Inner, Mid, Outer)
    if (Math.random() < 0.88) {
      world.props.push({
        side: -1,
        layer: 'detail',
        type: pick(detailPool),
        offset: Math.max(1.04, (1.06 + Math.random() * 0.08) * chillScale),
        variant: randVar(),
        z: z + 6,
      });
    }
    world.props.push({
      side: -1,
      layer: 'inner',
      type: pick(innerPool),
      offset: Math.max(1.07, (1.09 + Math.random() * 0.09) * chillScale),
      variant: randVar(),
      z,
    });
    world.props.push({
      side: -1,
      layer: 'mid',
      type: pick(midPool),
      offset: Math.max(1.18, (1.26 + Math.random() * 0.14) * chillScale),
      variant: randVar(),
      z: z + 14,
    });
    world.props.push({
      side: -1,
      layer: 'outer',
      type: pick(outerPool),
      offset: Math.max(1.36, (1.58 + Math.random() * 0.34) * chillScale),
      variant: randVar(),
      z: z + 28,
    });

    // Right Props
    if (mapId === 'beach') {
      if (Math.random() < 0.82) {
        const shorePool = ['umbrella', 'surfboard', 'cliff_rock', 'shrub_hedge', 'beach_chair', 'sand_castle', 'pedestrian'];
        world.props.push({
          side: 1,
          layer: 'inner',
          type: pick(shorePool),
          offset: Math.max(1.06, (1.09 + Math.random() * 0.1) * chillScale),
          variant: randVar(),
          z: z + 22,
        });
      }
    } else {
      if (Math.random() < 0.88) {
        world.props.push({
          side: 1,
          layer: 'detail',
          type: pick(detailPool),
          offset: Math.max(1.04, (1.06 + Math.random() * 0.08) * chillScale),
          variant: randVar(),
          z: z + 24,
        });
      }
      world.props.push({
        side: 1,
        layer: 'inner',
        type: pick(innerPool),
        offset: Math.max(1.07, (1.09 + Math.random() * 0.09) * chillScale),
        variant: randVar(),
        z: z + 18,
      });
      world.props.push({
        side: 1,
        layer: 'mid',
        type: pick(midPool),
        offset: Math.max(1.18, (1.26 + Math.random() * 0.14) * chillScale),
        variant: randVar(),
        z: z + 32,
      });
      world.props.push({
        side: 1,
        layer: 'outer',
        type: pick(outerPool),
        offset: Math.max(1.36, (1.58 + Math.random() * 0.34) * chillScale),
        variant: randVar(),
        z: z + 44,
      });
    }

    // Wide far-field landscape layers (fills outer left & right terrain to screen edges in 3D/Cockpit)
    const farPool = mapId === 'beach'
      ? ['palm_cluster', 'beach_villa', 'tiki', 'umbrella', 'beach_chair', 'coconut_stand', 'palm']
      : mapId === 'forest'
      ? ['pine', 'oak', 'autumn_tree', 'birch', 'cabin', 'bush_fern', 'deer', 'rock_flowers']
      : outerPool;
    world.props.push({
      side: -1,
      layer: 'far1',
      type: pick(farPool),
      offset: 2.25 + Math.random() * 1.85,
      variant: randVar(),
      z: z + 10,
    });
    if (Math.random() < 0.85) {
      world.props.push({
        side: -1,
        layer: 'far2',
        type: pick(farPool),
        offset: 4.35 + Math.random() * 3.1,
        variant: randVar(),
        z: z + 30,
      });
    }

    if (mapId === 'beach') {
      // Lively ocean details on the far right (sailboats & rocky islets)
      if (Math.random() < 0.42) {
        world.props.push({
          side: 1,
          layer: 'far1',
          type: Math.random() < 0.68 ? 'sailboat' : 'ocean_rock',
          offset: 2.5 + Math.random() * 3.8,
          variant: randVar(),
          z: z + 16,
        });
      }
    } else {
      world.props.push({
        side: 1,
        layer: 'far1',
        type: pick(farPool),
        offset: 2.25 + Math.random() * 1.85,
        variant: randVar(),
        z: z + 20,
      });
      if (Math.random() < 0.85) {
        world.props.push({
          side: 1,
          layer: 'far2',
          type: pick(farPool),
          offset: 4.35 + Math.random() * 3.1,
          variant: randVar(),
          z: z + 38,
        });
      }
    }
  }

  // --- Option Card Wiring ---
  function wireOptionGroup(containerId, key) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll('.card-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        Audio.playClick();
        container.querySelectorAll('.card-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        settings[key] = btn.dataset.value;
        if (key === 'camera') {
          updateCameraButtonLabel();
        } else if (key === 'map' || key === 'mode') {
          initProps();
        }
      });
    });
  }

  function updateCameraButtonLabel() {
    const labels = {
      topdown: 'Trên xuống',
      chase: 'Sau lưng 3D',
      cockpit: 'Ghế lái',
    };
    cameraBtnLabel.textContent = labels[settings.camera] || 'Trên xuống';
  }

  function toggleCamera() {
    const idx = CAMERA_ORDER.indexOf(settings.camera);
    settings.camera = CAMERA_ORDER[(idx + 1) % CAMERA_ORDER.length];
    updateCameraButtonLabel();
    document.querySelectorAll('#cameraOptions .card-option').forEach((b) => {
      b.classList.toggle('selected', b.dataset.value === settings.camera);
    });
    Audio.playCameraSwitch();
    if (gameState === 'playing') {
      const names = {
        topdown: 'Từ trên xuống (2D)',
        chase: 'Sau lưng xe (3D)',
        cockpit: 'Ghế lái (Trong xe)',
      };
      showToast('🎥 Góc nhìn: ' + names[settings.camera]);
    }
  }

  // --- ESP32 Web Serial Connection ---
  async function connectSerial() {
    if (serialState.connected) {
      await disconnectSerial();
      return;
    }

    if (!('serial' in navigator)) {
      alert(
        'Trình duyệt này chưa hỗ trợ Web Serial API.\nVui lòng dùng Google Chrome hoặc Microsoft Edge, và mở qua http://localhost:8000 (hoặc chạy start_game.bat).'
      );
      return;
    }

    try {
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 115200 });
      serialState.port = port;
      serialState.connected = true;
      serialState.keepReading = true;
      updateSerialUI();
      readSerialLoop();
    } catch (err) {
      if (err && err.name !== 'NotFoundError') {
        console.warn('Serial connect error:', err);
        alert('Không thể kết nối ESP32: ' + err.message);
      }
    }
  }

  async function disconnectSerial() {
    serialState.keepReading = false;
    try {
      if (serialState.reader) {
        await serialState.reader.cancel();
      }
    } catch (_) {}
    try {
      if (serialState.port) {
        await serialState.port.close();
      }
    } catch (_) {}
    serialState.port = null;
    serialState.reader = null;
    serialState.connected = false;
    serialState.x = 0;
    serialState.y = 0;
    serialState.sw = 0;
    updateSerialUI();
    updateJoystickVisualizer();
  }

  async function readSerialLoop() {
    const decoder = new TextDecoderStream();
    const inputDone = serialState.port.readable.pipeTo(decoder.writable);
    const reader = decoder.readable.getReader();
    serialState.reader = reader;

    let buffer = '';
    try {
      while (serialState.keepReading) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) {
          buffer += value;
          const lines = buffer.split('\n');
          buffer = lines.pop();
          for (const line of lines) {
            parseSerialLine(line.trim());
          }
        }
      }
    } catch (err) {
      console.warn('Serial read ended:', err);
    } finally {
      reader.releaseLock();
      await inputDone.catch(() => {});
      if (serialState.connected) {
        await disconnectSerial();
      }
    }
  }

  function parseSerialLine(line) {
    if (!line) return;
    const parts = line.split(',');
    if (parts.length < 3) return;
    const rawX = Number(parts[0]);
    const rawY = Number(parts[1]);
    const rawSw = Number(parts[2]);
    if (Number.isNaN(rawX) || Number.isNaN(rawY) || Number.isNaN(rawSw)) return;

    serialState.x = Math.max(-1, Math.min(1, rawX / 100));
    serialState.y = Math.max(-1, Math.min(1, rawY / 100));
    const newSw = rawSw ? 1 : 0;

    if (newSw === 1 && serialState.prevSw === 0) {
      handleActionButton();
    }
    serialState.prevSw = newSw;
    serialState.sw = newSw;
    updateJoystickVisualizer();
  }

  function updateSerialUI() {
    if (serialState.connected) {
      btnConnectSerial.textContent = '🔌 Ngắt kết nối ESP32';
      btnConnectSerial.classList.remove('btn-primary');
      btnConnectSerial.classList.add('btn-connected');
      serialBadge.classList.add('connected');
      serialStatusText.textContent = 'ESP32 Đã kết nối';
    } else {
      btnConnectSerial.textContent = '🔌 Kết nối ESP32';
      btnConnectSerial.classList.add('btn-primary');
      btnConnectSerial.classList.remove('btn-connected');
      serialBadge.classList.remove('connected');
      serialStatusText.textContent = 'Chưa kết nối';
    }
  }

  function updateJoystickVisualizer() {
    const input = getControlInput();
    const px = 50 + input.steer * 36;
    const py = 50 - input.throttle * 36;
    joyDot.style.left = px + '%';
    joyDot.style.top = py + '%';
    joySwBadge.classList.toggle('active', serialState.sw === 1 || !!keys['Space'] || !!keys['KeyH']);
  }

  function getControlInput() {
    let kbSteer = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) kbSteer -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) kbSteer += 1;

    let kbThrottle = 0;
    if (keys['ArrowUp'] || keys['KeyW']) kbThrottle += 1;
    if (keys['ArrowDown'] || keys['KeyS']) kbThrottle -= 1;

    const dead = Math.max(0.02, Math.min(0.25, garage.joyDead || 0.08));
    const sens = Math.max(0.5, Math.min(2.0, garage.joySens || 1.0));
    const sx = Math.abs(serialState.x) > dead ? serialState.x * sens : kbSteer * sens;
    const sy = Math.abs(serialState.y) > dead ? serialState.y : kbThrottle;
    return {
      steer: Math.max(-1, Math.min(1, sx)),
      throttle: Math.max(-1, Math.min(1, sy)),
    };
  }

  function activateNitro() {
    if (gameState !== 'playing' || world.photoMode) return false;
    if (world.nitro >= 25 && !world.nitroActive) {
      world.nitroActive = true;
      Audio.playNitroBoost(settings.vehicle);
      world.sonicRings.push({ life: 0.45, maxLife: 0.45 });
      addFloatingText(world.playerX, 45, '🔥 NITRO BOOST!', '#38bdf8');
      return true;
    }
    return false;
  }

  function handleActionButton() {
    if (gameState === 'playing') {
      if (settings.mode !== 'chill' && activateNitro()) return;
      Audio.playHorn();
      addFloatingText(world.playerX, 40, '📣 BÍP BÍP!', '#fde047');
    } else if (gameState === 'gameover') {
      startGame();
    }
  }

  const MISSION_TEMPLATES = [
    { type: 'near_miss', target: 5, rewardPts: 500, rewardType: 'nitro', label: (c, t) => `Lách sát ${t} xe (${c}/${t})` },
    { type: 'high_speed', target: 8, rewardPts: 600, rewardType: 'shield', label: (c, t) => `Chạy >300 km/h trong ${t}s (${Math.floor(c)}/${t}s)` },
    { type: 'clean_dist', target: 1200, rewardPts: 700, rewardType: 'nitro', label: (c, t) => `Chạy ${t}m không va chạm (${Math.floor(c)}/${t}m)` },
  ];

  function createNextMission() {
    const tpl = MISSION_TEMPLATES[world.missionIdx % MISSION_TEMPLATES.length];
    world.missionIdx += 1;
    return { ...tpl, progress: 0 };
  }

  function completeCurrentMission() {
    if (!world.mission) return;
    const m = world.mission;
    world.score += m.rewardPts;
    if (m.rewardType === 'shield') {
      world.hasShield = true;
    } else {
      world.nitro = Math.min(100, world.nitro + 60);
    }
    Audio.playMissionComplete();
    showToast(`🎯 HOÀN THÀNH NHIỆM VỤ! +${m.rewardPts}đ ${m.rewardType === 'shield' ? '+ 🛡️ Khiên' : '+ 🔥 Nitro'}`);
    addFloatingText(world.playerX, 55, `🎯 +${m.rewardPts}đ!`, '#4ade80');
    world.mission = null;
    world.missionCooldown = 2.4;
  }

  function togglePhotoMode(forceOff = false) {
    if (forceOff) {
      world.photoMode = false;
    } else {
      if (gameState !== 'playing' || settings.mode !== 'chill') return;
      world.photoMode = !world.photoMode;
      Audio.playClick();
    }
    if (photoModeBar) photoModeBar.classList.toggle('hidden', !world.photoMode);
    if (hud && gameState === 'playing') hud.classList.toggle('hidden', world.photoMode);
  }

  function savePhotoPNG() {
    try {
      Audio.playCameraShutter();
      const link = document.createElement('a');
      link.download = `esp32-highway-racer-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('📸 Đã lưu ảnh PNG tuyệt đẹp!');
    } catch (e) {
      console.warn('Photo save error:', e);
    }
  }

  // --- Game Lifecycle ---
  function startGame() {
    Audio.ensureContext();
    const vehicle = VEHICLES[settings.vehicle] || VEHICLES.sport;

    world.timeSec = 0;
    world.scrollOffset = 0;
    world.playerX = 0;
    world.playerTilt = 0;
    world.braking = false;
    world.baseSpeed = settings.mode === 'chill' ? 245 : 285;
    world.effectiveSpeed = world.baseSpeed;
    world.score = 0;
    world.distance = 0;
    world.lives = vehicle.startLives;
    world.hasShield = false;
    world.slowMoTimer = 0;
    world.invulnTimer = 0;
    world.shakeTimer = 0;
    world.weatherTimer = 0;
    world.seasonTimer = 0;
    world.prevSeason = null;
    world.seasonTransition = 1;
    world.dayPhase = 0.14; // Start at fresh Morning (Nắng sáng), auto-cycles through all 7 stages
    world.isRaining = false;
    world.rainCycleTimer = 0;
    world.rainPhase = 'clear';
    world.cloudCover = 0;
    world.rainIntensity = 0;
    world.mapTimer = 0;
    world.roadCurve = 0;
    world.activeSeason = settings.season === 'auto' ? SEASON_ORDER[0] : settings.season;
    world.snowIntensity = world.activeSeason === 'winter' ? 0.25 : 0;
    world.snowAccum = world.activeSeason === 'winter' ? 0.55 : 0;
    world.snowWavePhase = 0;
    world.activeWeather = world.activeSeason === 'winter' ? 'snow' : 'day';
    world.activeMap = settings.map === 'auto' ? MAP_ORDER[0] : settings.map;
    world.prevMap = null;
    world.mapTransition = 1;
    world.zoneIdx = 0;
    world.zoneTimer = 0;
    world.tunnelTimer = 0;
    world.tunnelProgress = 0;
    world.tunnelState = 'none';
    world.tunnelPortalZ = 0;
    world.nitro = 40;
    world.nitroActive = false;
    world.prevGear = 1;
    world.trafficSpawnTimer = 0.9;
    world.powerupSpawnTimer = 4.5;
    world.propSpawnAcc = 0;
    world.archSpawnAcc = 0;
    world.combo = 0;
    world.comboTimer = 0;
    world.checkpointTimer = 28.0;
    world.checkpointZ = 1400;
    world.checkpointsPassed = 0;
    world.missionIdx = 0;
    world.mission = settings.mode === 'chill' ? null : createNextMission();
    world.missionCooldown = 0;
    world.emergencyTimer = 18 + Math.random() * 12;
    world.diffTier = 0;
    world.gForcePitch = 0;
    world.prevBraking = false;
    world.screechCooldown = 0;
    world.turboCooldown = 0;
    world.sonicRings = [];
    world.vnDist = 0;
    world.vnSegIndex = -1;
    world.vnSpawnedLmIdx = -1;
    world.vnSpecialMode = null;
    world.vnSpecialTimer = 0;
    world.vnPendingMode = null;
    world.vnActiveLmName = '';
    world.photoMode = false;
    if (photoModeBar) photoModeBar.classList.add('hidden');
    world.traffic = [];
    world.powerups = [];
    world.particles = [];
    world.floatingTexts = [];

    initWeatherParticles();
    initProps();

    gameState = 'playing';
    menuOverlay.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    gameOverOverlay.classList.add('hidden');
    hud.classList.remove('hidden');

    const isChill = settings.mode === 'chill';
    hudArcadeStats.classList.toggle('hidden', isChill);
    hudChillBanner.classList.toggle('hidden', !isChill);

    btnPause.disabled = false;
    btnBackMenu.disabled = false;

    Audio.startMusic(isChill ? 'chill' : 'arcade');
    Audio.startEngine(settings.vehicle);
    Audio.startAmbience();
    Audio.setRainAmbience(world.activeWeather === 'rain');
    if (typeof refreshPlaylistDropdown === 'function') refreshPlaylistDropdown();
    if (chillTrackName) {
      chillTrackName.textContent = Audio.getCurrentTrackName();
    }
    updateAutoMusicButtonUI();
    if (settings.map === 'auto') {
      showToast('🗺️ Tự đổi map: ' + (MAPS[world.activeMap] || MAPS.beach).name);
    }
    updateHUD();
  }

  function pauseGame() {
    if (gameState !== 'playing') return;
    gameState = 'paused';
    pauseOverlay.classList.remove('hidden');
    Audio.setRainAmbience(false);
    Audio.stopEngine();
    Audio.stopAmbience();
  }

  function resumeGame() {
    if (gameState !== 'paused') return;
    gameState = 'playing';
    pauseOverlay.classList.add('hidden');
    Audio.setRainAmbience(world.activeWeather === 'rain');
    Audio.startEngine(settings.vehicle);
    Audio.startAmbience();
  }

  function returnToMenu() {
    if (gameState === 'playing' && settings.mode === 'chill' && world.distance >= 100) {
      const chillCoins = Math.floor(world.distance / 100);
      if (chillCoins > 0) {
        garage.coins += chillCoins;
        saveGarage();
      }
    }
    togglePhotoMode(true);
    gameState = 'menu';
    Audio.stopMusic();
    Audio.stopEngine();
    Audio.stopAmbience();
    Audio.setRainAmbience(false);
    if (stageToast) stageToast.classList.add('hidden');
    hud.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    gameOverOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    btnPause.disabled = true;
    btnBackMenu.disabled = true;
    menuHighScore.textContent = Math.floor(highScore).toLocaleString('vi-VN');
    if (typeof updateGarageUI === 'function') updateGarageUI();
  }

  function triggerGameOver() {
    togglePhotoMode(true);
    gameState = 'gameover';
    Audio.stopMusic();
    Audio.stopEngine();
    Audio.stopAmbience();
    Audio.setRainAmbience(false);

    const roundedScore = Math.floor(world.score);
    if (roundedScore > highScore) {
      highScore = roundedScore;
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    }

    const earnedCoins = Math.max(10, Math.floor(roundedScore / 12));
    garage.coins += earnedCoins;
    saveGarage();
    if (finalCoinsEarnedEl) {
      finalCoinsEarnedEl.textContent = `🪙 +${earnedCoins.toLocaleString('vi-VN')} Xu nhận được (Tổng: ${garage.coins.toLocaleString('vi-VN')}🪙)`;
    }
    if (typeof updateGarageUI === 'function') updateGarageUI();

    finalScoreEl.textContent = roundedScore.toLocaleString('vi-VN');
    finalHighScoreEl.textContent = Math.floor(highScore).toLocaleString('vi-VN');
    finalDistanceEl.textContent = Math.floor(world.distance) + ' m';
    menuHighScore.textContent = Math.floor(highScore).toLocaleString('vi-VN');

    // Update & render Top 5 Leaderboard
    if (topScoresList) {
      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(TOP_SCORES_KEY) || '[]');
      } catch {
        list = [];
      }
      if (roundedScore > 0) {
        const mName = (MAPS[world.activeMap] || MAPS.beach).name;
        const vName = (VEHICLES[settings.vehicle] || VEHICLES.sport).name;
        list.push({ score: roundedScore, map: mName, vehicle: vName });
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 5);
        try {
          localStorage.setItem(TOP_SCORES_KEY, JSON.stringify(list));
        } catch {}
      }
      topScoresList.innerHTML = list.length
        ? list.map((e) => `<li><strong>${e.score.toLocaleString('vi-VN')}</strong> — ${e.vehicle} (${e.map})</li>`).join('')
        : '<li>Chưa có kỷ lục nào</li>';
    }

    gameOverOverlay.classList.remove('hidden');
    btnPause.disabled = true;
  }

  // --- Spawners & Particles ---
  function spawnTrafficCar(forceEmergency = false) {
    const laneIdx = Math.floor(Math.random() * LANES.length);
    const laneX = LANES[laneIdx];
    const isOncoming = !!settings.twoWay && laneIdx < 2;

    // Prevent overlapping spawns near Z_MAX
    const blocked = world.traffic.some(
      (c) => c.z > Z_MAX - 240 && Math.abs(c.x - laneX) < 0.36
    );
    if (blocked) return;

    // Also ensure we don't form an impossible 4-lane wall at the same Z band
    const nearTopCars = world.traffic.filter((c) => c.z > Z_MAX - 260);
    if (nearTopCars.length >= 3) return;

    const r = Math.random();
    let type = 'sedan';
    let width = 0.23;
    let relSpeed = 125 + Math.random() * 70;
    let color = TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];
    if (forceEmergency) {
      type = Math.random() < 0.55 ? 'ambulance' : 'police';
      width = type === 'ambulance' ? 0.26 : 0.24;
      relSpeed = 175 + Math.random() * 55;
      color = type === 'ambulance' ? '#f8fafc' : '#0f172a';
    } else if (r < 0.13) {
      type = 'truck';
      width = 0.28;
      relSpeed = 92 + Math.random() * 38;
    } else if (r < 0.23) {
      type = 'bus';
      width = 0.29;
      relSpeed = 88 + Math.random() * 36;
      color = ['#0284c7', '#16a34a', '#ea580c', '#2563eb'][Math.floor(Math.random() * 4)];
    } else if (r < 0.35) {
      type = 'van';
      width = 0.25;
      relSpeed = 110 + Math.random() * 52;
    } else if (r < 0.49) {
      type = 'suv';
      width = 0.26;
      relSpeed = 118 + Math.random() * 60;
    } else if (r < 0.60) {
      type = 'taxi';
      width = 0.23;
      relSpeed = 132 + Math.random() * 62;
      color = '#eab308';
    } else if (r < 0.68) {
      type = 'police';
      width = 0.24;
      relSpeed = 152 + Math.random() * 65;
      color = '#0f172a';
    } else if (r < 0.79) {
      type = 'sport_car';
      width = 0.24;
      relSpeed = 160 + Math.random() * 75;
      color = ['#ef4444', '#0ea5e9', '#facc15', '#a855f7', '#10b981'][Math.floor(Math.random() * 5)];
    } else if (r < 0.90) {
      type = 'motorbike';
      width = 0.14;
      relSpeed = 138 + Math.random() * 70;
    }
    world.traffic.push({
      x: laneX,
      z: Z_MAX,
      width,
      type,
      color,
      relSpeed,
      oncoming: isOncoming,
    });
    if (forceEmergency) {
      Audio.playDistantSiren();
      showToast(type === 'ambulance' ? '🚑 Xe cứu thương đang đi tới!' : '🚓 Xe cảnh sát tuần tra phía trước!');
    }
  }

  function spawnPowerup() {
    const laneX = LANES[Math.floor(Math.random() * LANES.length)];
    const blocked = world.traffic.some(
      (c) => c.z > Z_MAX - 170 && Math.abs(c.x - laneX) < 0.35
    );
    if (blocked) return;

    const r = Math.random();
    let type = 'slow';
    if (r < 0.42) type = 'double';
    else if (r < 0.78) type = 'shield';
    else type = 'life';

    world.powerups.push({
      x: laneX,
      z: Z_MAX,
      type,
    });
  }

  function spawnParticles(x, z, color, count) {
    for (let i = 0; i < count; i++) {
      world.particles.push({
        x,
        z,
        vx: (Math.random() - 0.5) * 2.2,
        vz: (Math.random() - 0.5) * 220,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 4 + Math.random() * 5,
        color,
      });
    }
  }

  function addFloatingText(x, z, text, color) {
    world.floatingTexts.push({
      x,
      z,
      text,
      color,
      life: 1.25,
      maxLife: 1.25,
    });
  }

  // --- Update Loop ---
  function update(dt) {
    if (gameState === 'playing' && world.photoMode) return;
    world.timeSec += dt;

    // Update ambient rain/sakura even in menu backdrop
    updateAmbientParticles(dt);

    if (gameState !== 'playing') return;

    const isChill = settings.mode === 'chill';
    const vehicle = VEHICLES[settings.vehicle] || VEHICLES.sport;
    const input = getControlInput();

    // Continuous automatic 7-stage Day/Night cycle (Bình minh -> Nắng sáng -> Trưa -> Chiều -> Hoàng hôn -> Tối -> Khuya)
    world.dayPhase = (world.dayPhase + dt / 105) % 1;

    // Season management with smooth 8-second Giao Mùa transition
    if (settings.season === 'auto') {
      if (world.seasonTransition < 1) {
        world.seasonTransition = Math.min(1, world.seasonTransition + dt / 8);
        if (world.seasonTransition >= 1) world.prevSeason = null;
      }
      world.seasonTimer += dt;
      if (world.seasonTimer >= 45) {
        world.seasonTimer = 0;
        const idx = SEASON_ORDER.indexOf(world.activeSeason);
        const prevObj = SEASONS[world.activeSeason] || SEASONS.spring;
        world.prevSeason = world.activeSeason;
        world.activeSeason = SEASON_ORDER[(idx + 1) % SEASON_ORDER.length];
        world.seasonTransition = 0;
        const nextObj = SEASONS[world.activeSeason] || SEASONS.spring;
        showToast(`${nextObj.icon} Giao mùa: ${prevObj.name} → ${nextObj.name}`);
      }
    } else {
      world.activeSeason = settings.season;
      world.prevSeason = null;
      world.seasonTransition = 1;
    }

    // Gradual Rain Lifecycle: Clear -> Gathering clouds (sky darkens) -> Light -> Heavy -> Fading -> Clearing
    if (world.activeSeason === 'winter') {
      world.rainPhase = 'clear';
      world.rainCycleTimer = 0;
      world.rainIntensity = Math.max(0, world.rainIntensity - dt / 4);
      world.cloudCover = Math.max(0, world.cloudCover - dt / 4);
      world.isRaining = false;
    } else {
      world.rainCycleTimer += dt;
      if (world.rainPhase === 'clear') {
        world.cloudCover = Math.max(0, world.cloudCover - dt / 4);
        world.rainIntensity = Math.max(0, world.rainIntensity - dt / 4);
        if (world.rainCycleTimer >= 24) {
          world.rainCycleTimer = 0;
          if (Math.random() < 0.55) {
            world.rainPhase = 'gathering';
            showToast('☁️ Trời bắt đầu kéo mây, sắp có mưa...');
          }
        }
      } else if (world.rainPhase === 'gathering') {
        world.cloudCover = Math.min(1, world.rainCycleTimer / 5);
        world.rainIntensity = 0;
        if (world.rainCycleTimer >= 5) {
          world.rainCycleTimer = 0;
          world.rainPhase = 'rising';
        }
      } else if (world.rainPhase === 'rising') {
        world.cloudCover = 1;
        world.rainIntensity = Math.min(1, world.rainCycleTimer / 7);
        if (world.rainCycleTimer >= 7) {
          world.rainCycleTimer = 0;
          world.rainPhase = 'heavy';
        }
      } else if (world.rainPhase === 'heavy') {
        world.cloudCover = 1;
        world.rainIntensity = 1;
        if (world.rainCycleTimer >= 10) {
          world.rainCycleTimer = 0;
          world.rainPhase = 'fading';
        }
      } else if (world.rainPhase === 'fading') {
        world.cloudCover = 1;
        world.rainIntensity = Math.max(0, 1 - world.rainCycleTimer / 7);
        if (world.rainCycleTimer >= 7) {
          world.rainCycleTimer = 0;
          world.rainPhase = 'clearing';
        }
      } else if (world.rainPhase === 'clearing') {
        world.rainIntensity = 0;
        world.cloudCover = Math.max(0, 1 - world.rainCycleTimer / 5);
        if (world.rainCycleTimer >= 5) {
          world.rainCycleTimer = 0;
          world.rainPhase = 'clear';
        }
      }
      world.isRaining = world.rainIntensity > 0.05;
    }

    // Gradual Snow Lifecycle in Winter (light flurries -> heavy -> light) & gradual melt during Winter -> Spring
    if (world.activeSeason === 'winter') {
      world.snowWavePhase += dt * 0.14;
      const targetSnow = 0.25 + 0.75 * (0.5 - 0.5 * Math.cos(world.snowWavePhase));
      world.snowIntensity += (targetSnow - world.snowIntensity) * Math.min(1, dt * 0.6);
      world.snowAccum = Math.min(1, world.snowAccum + dt / 9);
    } else {
      world.snowIntensity = Math.max(0, world.snowIntensity - dt / 5);
      world.snowAccum = Math.max(0, world.snowAccum - dt / 8);
    }

    const inSolidTunnelNow = (world.tunnelState === 'inside' && world.tunnelProgress < 0.96)
      || (world.activeMap === 'vietnam' && world.vnSpecialMode === 'cave' && world.vnSpecialTimer < world.vnSpecialDuration * 0.94);
    const curLighting = evaluateDayLighting(
      world.dayPhase,
      world.activeSeason,
      world.rainIntensity,
      world.cloudCover,
      world.snowIntensity,
      world.snowAccum,
      world.prevSeason,
      world.seasonTransition
    );
    world.activeWeather = curLighting.legacyWeatherId;
    Audio.setRainAmbience(curLighting.isRain && !inSolidTunnelNow);
    let ambMapId = world.activeMap;
    if (ambMapId === 'vietnam' && window.GameVietnam) {
      const vt = window.GameVietnam.getSegmentAtDistance(world.vnDist).seg.terrain;
      ambMapId = (vt === 'sea' || vt === 'island' || vt === 'coast') ? 'beach'
        : vt === 'city' ? 'city'
        : (vt === 'mountain' || vt === 'highlands' || vt === 'karst') ? 'forest'
        : 'old_town';
    }
    Audio.updateAmbience(ambMapId, world.activeSeason, curLighting.isNight, inSolidTunnelNow);

    // Straight highway (curves disabled per user request)
    world.roadCurve = 0;

    // Auto map cycle with smooth gradual 6.5-second scenic biome transition
    if (settings.map === 'auto') {
      if (world.mapTransition < 1) {
        world.mapTransition = Math.min(1, world.mapTransition + dt / 6.5);
        if (world.mapTransition >= 1) world.prevMap = null;
      }
      world.mapTimer += dt;
      if (world.mapTimer >= 40) {
        world.mapTimer = 0;
        const idx = MAP_ORDER.indexOf(world.activeMap);
        const prevName = (MAPS[world.activeMap] || MAPS.beach).name;
        world.prevMap = world.activeMap;
        world.activeMap = MAP_ORDER[(idx + 1) % MAP_ORDER.length];
        world.mapTransition = 0;
        if (world.activeMap === 'city' || world.activeMap === 'old_town') {
          world.arches.push({ z: Z_MAX });
        }
        const nextName = (MAPS[world.activeMap] || MAPS.beach).name;
        showToast('🌅 Chuyển cảnh: ' + prevName + ' → ' + nextName);
      }
    } else {
      world.activeMap = settings.map;
      world.prevMap = null;
      world.mapTransition = 1;
    }

    // Sub-zone scenic district progression within each map (~18s per district)
    world.zoneTimer += dt;
    if (world.zoneTimer >= 18) {
      world.zoneTimer = 0;
      const activeMapObj = MAPS[world.activeMap];
      if (activeMapObj && activeMapObj.zones && activeMapObj.zones.length > 1) {
        world.zoneIdx = (world.zoneIdx + 1) % activeMapObj.zones.length;
        if (world.mapTransition >= 1) {
          showToast('📍 Khu vực: ' + activeMapObj.zones[world.zoneIdx].name);
        }
      }
    }

    // Scenic highway tunnel 3-stage sequence: Approaching 3D portal -> 15s weather-sealed Inside -> Expanding sunlit Exit!
    if (world.tunnelState === 'approaching') {
      world.tunnelPortalZ -= world.effectiveSpeed * dt * 1.05;
      if (world.tunnelPortalZ <= 35) {
        world.tunnelState = 'inside';
        world.tunnelProgress = 0.001;
        world.tunnelPortalZ = 0;
      }
    } else if (world.tunnelState === 'inside') {
      world.tunnelProgress += dt / 15.0;
      if (world.tunnelProgress >= 1) {
        world.tunnelState = 'none';
        world.tunnelProgress = 0;
        world.tunnelTimer = 0;
      }
    } else if (world.activeMap === 'city' || world.activeMap === 'forest' || world.activeMap === 'japan') {
      world.tunnelTimer += dt;
      if (world.tunnelTimer >= 30 && world.mapTransition >= 1) {
        world.tunnelTimer = 0;
        world.tunnelState = 'approaching';
        world.tunnelPortalZ = Z_MAX;
        showToast('🚇 Sắp đi vào đường hầm cao tốc...');
      }
    }

    // Timers
    if (world.invulnTimer > 0) world.invulnTimer = Math.max(0, world.invulnTimer - dt);
    if (world.shakeTimer > 0) world.shakeTimer = Math.max(0, world.shakeTimer - dt);
    if (world.slowMoTimer > 0) world.slowMoTimer = Math.max(0, world.slowMoTimer - dt);
    if (world.lightningFlash > 0) world.lightningFlash = Math.max(0, world.lightningFlash - dt * 3.8);
    if (world.rainIntensity > 0.65 && world.tunnelState !== 'inside') {
      world.lightningTimer -= dt;
      if (world.lightningTimer <= 0) {
        world.lightningTimer = 9 + Math.random() * 9;
        world.lightningFlash = 1.0;
        world.lightningSeed = Math.random();
        setTimeout(() => { if (gameState === 'playing') Audio.playThunder(); }, 340);
      }
    }
    if (world.comboTimer > 0) {
      world.comboTimer = Math.max(0, world.comboTimer - dt);
      if (world.comboTimer <= 0) world.combo = 0;
    }

    // Nitro boost energy & drain (improved by Garage Nitro Level)
    const nitroDrainRate = Math.max(18, 32 - ((garage.nitroLv || 1) - 1) * 5);
    if (world.nitroActive) {
      world.nitro = Math.max(0, world.nitro - nitroDrainRate * dt);
      if (world.nitro <= 0) world.nitroActive = false;
    } else if (!isChill) {
      world.nitro = Math.min(100, world.nitro + (2.2 + ((garage.nitroLv || 1) - 1) * 0.7) * dt);
    }

    // Cruise-hold speed calculation: Forward accelerates & holds speed, Backward slows down to score-scaled minimum speed!
    const accelMult = 1 + ((garage.accelLv || 1) - 1) * 0.16;
    if (isChill) {
      if (input.throttle > 0.1) {
        chillBaseSpeed = Math.min(820, chillBaseSpeed + input.throttle * 260 * accelMult * dt);
        if (chillSpeedSlider) chillSpeedSlider.value = String(Math.round(chillBaseSpeed));
      } else if (input.throttle < -0.1) {
        chillBaseSpeed = Math.max(110, chillBaseSpeed + input.throttle * 300 * dt);
        if (chillSpeedSlider) chillSpeedSlider.value = String(Math.round(chillBaseSpeed));
      }
      world.baseSpeed = chillBaseSpeed;
      world.braking = input.throttle < -0.15 && chillBaseSpeed > 112;
    } else {
      // Scales progressively all the way past 150,000+ points so high-score runs stay intensely challenging!
      const minSpeed = Math.min(1320, 270 + Math.sqrt(world.score) * 2.15 + world.score * 0.0025);
      const maxSpeed = 1820;
      if (input.throttle > 0.1) {
        world.baseSpeed = Math.min(maxSpeed, world.baseSpeed + input.throttle * 380 * accelMult * dt);
      } else if (input.throttle < -0.1) {
        world.baseSpeed = Math.max(minSpeed, world.baseSpeed + input.throttle * 460 * dt);
      }
      if (world.baseSpeed < minSpeed) {
        world.baseSpeed = minSpeed;
      }
      world.braking = input.throttle < -0.15 && world.baseSpeed > minSpeed + 2;

      // Difficulty Tier milestone alerts
      const tiers = [
        { score: 15000, label: '⚡ CẤP ĐỘ KHÓ 2: CAO TỐC TĂNG TỐC!' },
        { score: 40000, label: '🔥 CẤP ĐỘ KHÓ 3: SIÊU TỐC ĐỘ — XE LẠNG LÁCH!' },
        { score: 80000, label: '💥 CẤP ĐỘ KHÓ 4: BÃO TỐC ĐỘ — CỰC HẠN PHẢN XẠ!' },
        { score: 120000, label: '💀 CẤP ĐỘ KHÓ 5: ĐỊA NGỤC SIÊU THANH (120K+)!' },
        { score: 180000, label: '👑 CẤP ĐỘ TỐI THƯỢNG: THẦN TỐC 180K+!' },
      ];
      if (world.diffTier < tiers.length && world.score >= tiers[world.diffTier].score) {
        showToast(tiers[world.diffTier].label);
        Audio.playCheckpoint();
        world.diffTier += 1;
      }
    }

    const nitroMult = world.nitroActive ? 1.42 : 1.0;
    const unSlowedSpeed = world.baseSpeed * vehicle.topSpeedMult * nitroMult;
    world.effectiveSpeed = unSlowedSpeed;

    // Subtle exhaust gear shift pop when accelerating up through D1-D8
    const curGear = Math.max(1, Math.min(8, Math.ceil((world.effectiveSpeed * 0.42) / 85)));
    if (curGear > world.prevGear) {
      Audio.playGearShift(settings.vehicle);
    }
    world.prevGear = curGear;

    const engSpeedRatio = Math.min(1.4, world.effectiveSpeed / 1050);
    const engRpmRatio = Math.min(1, 0.22 + (world.effectiveSpeed % 190) / 195 + (world.nitroActive ? 0.35 : 0));
    Audio.updateEngine(settings.vehicle, engSpeedRatio, engRpmRatio, world.nitroActive, world.braking);
    if (Audio.updateRoadSurfaceAudio) {
      Audio.updateRoadSurfaceAudio(engSpeedRatio, world.rainIntensity, world.tunnelState === 'inside');
    }
    Audio.setSpeedFactor(world.effectiveSpeed / 300);

    // Dynamic G-Force pitch, Turbo Blow-Off on braking from high speed, & Tire Screech on hard cornering
    const targetPitch = world.nitroActive ? 5.5 : (world.braking ? -4.5 : (input.throttle > 0.2 ? 2.5 : 0));
    world.gForcePitch += (targetPitch - world.gForcePitch) * Math.min(1, dt * 8);
    if (world.screechCooldown > 0) world.screechCooldown -= dt;
    if (world.turboCooldown > 0) world.turboCooldown -= dt;
    if (world.braking && !world.prevBraking && world.effectiveSpeed > 520 && world.turboCooldown <= 0 && (settings.vehicle === 'sport' || settings.vehicle === 'hypercar')) {
      world.turboCooldown = 2.2;
      if (Audio.playTurboBlowOff) Audio.playTurboBlowOff(settings.vehicle);
    }
    world.prevBraking = world.braking;
    if (Math.abs(world.playerTilt) > 0.68 && world.effectiveSpeed > 660 && world.screechCooldown <= 0) {
      world.screechCooldown = 1.6;
      if (Audio.playTireScreech) Audio.playTireScreech(world.playerTilt * 0.5);
    }
    for (let i = world.sonicRings.length - 1; i >= 0; i--) {
      world.sonicRings[i].life -= dt;
      if (world.sonicRings[i].life <= 0) world.sonicRings.splice(i, 1);
    }

    // Steering (supports Chill Auto-Pilot AI + high-speed agility scaling for 700+ km/h weaving)
    let steerCmd = input.steer;
    if (isChill && settings.autoPilot && Math.abs(input.steer) < 0.08) {
      let bestLaneX = LANES[0];
      let bestScore = -1e9;
      for (const lx of LANES) {
        let minThreatZ = 9999;
        for (const car of world.traffic) {
          if (car.z < -30 || car.z > 620) continue;
          const cx = car.targetX !== undefined ? car.targetX : car.x;
          if (Math.abs(car.x - lx) < 0.28 || Math.abs(cx - lx) < 0.28) {
            if (car.z < minThreatZ) minThreatZ = car.z;
          }
        }
        // Prefer staying near current lane when safely clear to keep ride silky smooth
        const distPenalty = Math.abs(lx - world.playerX) * 140;
        const laneScore = Math.min(minThreatZ, 520) - distPenalty;
        if (laneScore > bestScore) {
          bestScore = laneScore;
          bestLaneX = lx;
        }
      }
      steerCmd = Math.max(-0.72, Math.min(0.72, (bestLaneX - world.playerX) * 2.6));
    }

    const speedAgility = 1 + Math.min(0.48, Math.max(0, world.effectiveSpeed - 600) / 1500);
    const steerSpeed = 1.65 * vehicle.handling * speedAgility;
    world.playerX += steerCmd * steerSpeed * dt;
    world.playerX = Math.max(-0.84, Math.min(0.84, world.playerX));
    world.playerTilt += (steerCmd - world.playerTilt) * Math.min(1, dt * 12);

    // Road scroll & scoring
    const distDelta = (world.effectiveSpeed * dt) / 10;
    world.scrollOffset += world.effectiveSpeed * dt * 1.15;
    world.distance += distDelta;

    // Vietnam 34-Province South->North Journey, Sea Crossings, Bridges, Caves & Per-Landmark Real Photos
    const curMapIdVN = getResolvedMapId();
    if (curMapIdVN === 'vietnam' && window.GameVietnam) {
      if (world.vnPendingMode) {
        world.vnPendingMode.z -= world.effectiveSpeed * dt * 1.05;
        if (world.vnPendingMode.z <= 120) {
          world.vnSpecialMode = world.vnPendingMode.mode;
          world.vnSpecialTimer = 0;
          world.vnSpecialDuration = world.vnPendingMode.mode === 'cave' ? 11.0 : 9.5;
          // Clear ahead land props when driving onto a river bridge so trees/harvesters never float on water!
          if (world.vnSpecialMode === 'bridge') {
            world.props = world.props.filter((pr) => pr.layer === 'landmark' || pr.z < 20);
          }
          showToast(world.vnPendingMode.mode === 'bridge'
            ? `🌉 Đang chạy lên ${world.vnPendingMode.name}!`
            : `🦇 Đang chạy vào lòng hang thạch nhũ: ${world.vnPendingMode.name}!`);
          world.vnPendingMode = null;
        }
      }
      if (world.vnSpecialMode) {
        world.vnSpecialTimer += dt;
        if (world.vnSpecialTimer >= world.vnSpecialDuration) {
          world.vnSpecialMode = null;
          world.vnSpecialTimer = 0;
        }
      }
      // Pause route progression while driving inside a cave or across a bridge so NO landmarks are ever skipped behind cave walls!
      if (!world.vnSpecialMode && !world.vnPendingMode) {
        world.vnDist += distDelta * 0.62;
      }
      const vn = window.GameVietnam.getSegmentAtDistance(world.vnDist);
      const seg = vn.seg;
      if (vn.segIndex !== world.vnSegIndex) {
        world.vnSegIndex = vn.segIndex;
        world.vnSpawnedLmIdx = -1;
        world.vnSpecialMode = null;
        world.vnPendingMode = null;
        world.vnSpecialTimer = 0;
        world.vnActiveLmName = '';
        if (seg.terrain === 'sea') {
          showToast(`🌊 ${seg.sub}`);
        } else {
          showToast(`🇻🇳 [${seg.provIdx}/34] ${seg.provName} — ${seg.sub}`);
        }
        Audio.playCheckpoint();
        if (vnLandmarkPhoto && window.GameVietnam.fetchLandmarkPhoto) {
          vnLandmarkPhoto.classList.add('hidden');
          const curSegSnap = vn.segIndex;
          const firstLm = seg.landmarks && seg.landmarks[0] ? seg.landmarks[0].name : '';
          window.GameVietnam.fetchLandmarkPhoto(seg, (url) => {
            if (world.vnSegIndex === curSegSnap && !world.vnActiveLmName && vnLandmarkPhoto) {
              if (url) {
                vnLandmarkPhoto.src = url;
                vnLandmarkPhoto.classList.remove('hidden');
              } else {
                vnLandmarkPhoto.classList.add('hidden');
              }
            }
          }, firstLm);
        }
      }
      // Spawn each landmark spaced comfortably apart beside the road + switch to THAT EXACT landmark's real photo!
      const lms = seg.landmarks || [];
      if (lms.length > 0 && !world.vnSpecialMode && !world.vnPendingMode) {
        const slotDist = Math.max(150, seg.dist / lms.length);
        const curLmIdx = Math.floor((vn.localDist + slotDist * 0.55) / slotDist);
        if (curLmIdx < lms.length && curLmIdx > world.vnSpawnedLmIdx) {
          world.vnSpawnedLmIdx = curLmIdx;
          const lm = lms[curLmIdx];
          world.vnActiveLmName = lm.name;
          const lmSide = lm.side || 1;
          world.props = world.props.filter((pr) => !(pr.side === lmSide && pr.layer !== 'landmark' && Math.abs(pr.z - (Z_MAX - 60)) < 130));
          world.props.push({
            side: lmSide,
            layer: 'landmark',
            type: 'vn_lm:' + lm.visual,
            label: lm.name,
            offset: 1.15,
            variant: 0,
            z: Z_MAX - 60,
          });
          // Immediately clear stale photo & load THIS EXACT landmark's real photo!
          if (vnLandmarkPhoto && window.GameVietnam.fetchLandmarkPhoto) {
            vnLandmarkPhoto.classList.add('hidden');
            const targetLmName = lm.name;
            window.GameVietnam.fetchLandmarkPhoto(seg, (url) => {
              if (world.vnActiveLmName === targetLmName && vnLandmarkPhoto) {
                if (url) {
                  vnLandmarkPhoto.src = url;
                  vnLandmarkPhoto.title = targetLmName;
                  vnLandmarkPhoto.classList.remove('hidden');
                } else {
                  vnLandmarkPhoto.classList.add('hidden');
                }
              }
            }, lm.name);
          }
          // Queue bridge/cave transition to trigger smoothly right as car actually reaches it!
          if (lm.mode === 'bridge' || lm.mode === 'cave') {
            world.vnPendingMode = { mode: lm.mode, z: Z_MAX - 60, name: lm.name };
          }
          showToast(`📍 Sắp đến: ${lm.name} (${seg.provName})`);
        }
      }
      // Sea-crossing white ocean spray behind tires when driving across sea to islands!
      if (seg.terrain === 'sea' && world.particles.length < 75 && Math.random() < 0.65) {
        world.particles.push({
          x: world.playerX + (Math.random() < 0.5 ? -0.1 : 0.1),
          z: -16,
          vx: (Math.random() - 0.5) * 0.7,
          vz: -160 - Math.random() * 80,
          life: 0.28,
          maxLife: 0.28,
          size: 4.5,
          color: 'rgba(224, 242, 254, 0.85)',
        });
      }
      // Update persistent Vietnam Province Note HUD
      if (hudVietnamNote) {
        hudVietnamNote.classList.remove('hidden');
        if (vnProvTitle) vnProvTitle.textContent = `🇻🇳 [${seg.provIdx}/34] ${seg.provName}`;
        if (vnSubTitle) vnSubTitle.textContent = seg.sub;
        if (vnSpecialty) vnSpecialty.textContent = `🍜 Đặc sản: ${seg.specialty}`;
        if (vnAgriculture) vnAgriculture.textContent = `🌾 Đặc trưng: ${seg.agriculture}`;
        if (vnNextLandmark) {
          const aheadLm = world.props.find((p) => p.layer === 'landmark' && p.z > -15);
          if (aheadLm && aheadLm.label) {
            vnNextLandmark.textContent = `📍 Đang đi qua: ${aheadLm.label}`;
          } else if (world.vnSpawnedLmIdx + 1 < lms.length) {
            vnNextLandmark.textContent = `📍 Sắp tới: ${lms[world.vnSpawnedLmIdx + 1].name}`;
          } else {
            const allSegs = window.GameVietnam.FLAT_SEGMENTS;
            const nextSeg = allSegs[(vn.segIndex + 1) % allSegs.length];
            vnNextLandmark.textContent = nextSeg
              ? `🛣️ Tiếp theo: ${nextSeg.provName} (${nextSeg.sub})`
              : `🛣️ Đang tiến sang chặng tiếp theo...`;
          }
        }
        if (vnProgressFill) {
          const pct = Math.max(2, Math.min(100, (vn.totalWrapped / window.GameVietnam.TOTAL_VIETNAM_DIST) * 100));
          vnProgressFill.style.width = `${pct.toFixed(1)}%`;
        }
      }
    } else if (hudVietnamNote) {
      hudVietnamNote.classList.add('hidden');
    }

    const isWrongWay = !!settings.twoWay && world.playerX < -0.04;
    const scoreMult = (world.slowMoTimer > 0 ? 2 : 1) * (isWrongWay ? 2 : 1);
    if (!isChill) {
      world.score += (unSlowedSpeed * dt) * 0.14 * scoreMult;
    }

    // Checkpoint Rush countdown & arch crossing
    if (settings.mode === 'checkpoint') {
      world.checkpointTimer -= dt;
      world.checkpointZ -= world.effectiveSpeed * dt * 0.52;
      if (world.checkpointZ <= 0) {
        world.checkpointsPassed += 1;
        world.checkpointTimer = Math.min(45, world.checkpointTimer + 14);
        world.checkpointZ = 1450 + Math.min(400, world.checkpointsPassed * 60);
        world.score += 400;
        Audio.playCheckpoint();
        showToast(`⏱️ VƯỢT TRẠM #${world.checkpointsPassed}! +14s (+400đ)`);
        addFloatingText(world.playerX, 55, '⏱️ +14s CHECKPOINT!', '#22d3ee');
      }
      if (world.checkpointTimer <= 0) {
        world.checkpointTimer = 0;
        showToast('⏱️ Hết giờ Vượt Trạm!');
        triggerGameOver();
        return;
      }
    }

    // Mini Missions progress (Arcade & Checkpoint)
    if (!isChill) {
      if (!world.mission) {
        world.missionCooldown -= dt;
        if (world.missionCooldown <= 0) {
          world.mission = createNextMission();
        }
      } else {
        const kmh = world.effectiveSpeed * 0.42;
        if (world.mission.type === 'high_speed' && kmh >= 300) {
          world.mission.progress += dt;
        } else if (world.mission.type === 'clean_dist') {
          world.mission.progress += distDelta;
        }
        if (world.mission.progress >= world.mission.target) {
          completeCurrentMission();
        }
      }
    }

    // Random Road Events: periodic emergency vehicle pass
    world.emergencyTimer -= dt;
    if (world.emergencyTimer <= 0) {
      world.emergencyTimer = 24 + Math.random() * 14;
      spawnTrafficCar(true);
    }

    // Roadside props & overhead arches scrolling
    const activeMapId = getResolvedMapId();
    const isDenseUrban = activeMapId === 'city' || activeMapId === 'old_town' || activeMapId === 'japan';
    const propSpacing = 44;
    world.propSpawnAcc += world.effectiveSpeed * dt;
    if (world.propSpawnAcc >= propSpacing) {
      world.propSpawnAcc = 0;
      spawnPropPairAt(Z_MAX);
    }
    for (let i = world.props.length - 1; i >= 0; i--) {
      world.props[i].z -= world.effectiveSpeed * dt * 1.05;
      if (world.props[i].z < Z_MIN) {
        world.props.splice(i, 1);
      }
    }

    world.archSpawnAcc += world.effectiveSpeed * dt;
    if (world.archSpawnAcc >= 520) {
      world.archSpawnAcc = 0;
      if (isDenseUrban) {
        world.arches.push({ z: Z_MAX });
      }
    }
    for (let i = world.arches.length - 1; i >= 0; i--) {
      world.arches[i].z -= world.effectiveSpeed * dt * 1.05;
      if (world.arches[i].z < Z_MIN) {
        world.arches.splice(i, 1);
      }
    }

    // Spawn traffic (scales density & staggered chicane waves aggressively up past 100k+ points!)
    const diffFactor = isChill ? 0 : Math.min(1, world.score / 110000);
    world.trafficSpawnTimer -= dt;
    if (world.trafficSpawnTimer <= 0) {
      if (isChill) {
        if (world.traffic.length < 3) {
          spawnTrafficCar();
        }
        world.trafficSpawnTimer = 2.1 + Math.random() * 1.4;
      } else {
        spawnTrafficCar();
        // High-score staggered chicane wave (always guarantees >= 1 open lane!)
        if (world.score > 12000 && Math.random() < (0.18 + diffFactor * 0.45)) {
          spawnTrafficCar();
        }
        const minGap = Math.max(0.16, 1.05 - (world.baseSpeed - 270) / 1050 - diffFactor * 0.34);
        const maxGap = Math.max(0.28, 1.55 - (world.baseSpeed - 270) / 900 - diffFactor * 0.48);
        world.trafficSpawnTimer = minGap + Math.random() * (maxGap - minGap);
      }
    }

    // Spawn power-ups (Arcade mode only)
    if (!isChill) {
      world.powerupSpawnTimer -= dt;
      if (world.powerupSpawnTimer <= 0) {
        spawnPowerup();
        world.powerupSpawnTimer = 6.5 + Math.random() * 4.5;
      }
    }

    // Update traffic & check collisions (tight visual-accurate hitboxes per camera view)
    const playerHalfW = vehicle.width * 0.45;
    const isTopDown = settings.camera === 'topdown';
    const playerHalfZ = isTopDown
      ? (settings.vehicle === 'moto' ? 30 : 36)
      : (settings.vehicle === 'moto' ? 16 : 20);

    for (let i = world.traffic.length - 1; i >= 0; i--) {
      const car = world.traffic[i];
      // Oncoming traffic approaches much faster than same-direction traffic!
      const approachSpeed = car.oncoming
        ? (world.effectiveSpeed + car.relSpeed * 1.15)
        : Math.max(90, world.effectiveSpeed - car.relSpeed);
      car.z -= approachSpeed * dt;

      if (car.z < Z_MIN) {
        world.traffic.splice(i, 1);
        continue;
      }

      // 3D Spatial Stereo Car-Pass Doppler Whoosh when blasting past traffic!
      if (!car.whooshed && car.z < 18 && car.z > -35 && world.effectiveSpeed > 320) {
        car.whooshed = true;
        if (Audio.playCarWhoosh) {
          const pan = Math.max(-0.9, Math.min(0.9, (car.x - world.playerX) * 1.15));
          const sz = (car.type === 'truck' || car.type === 'bus') ? 1.55 : (car.type === 'motorbike' ? 0.65 : 1.0);
          Audio.playCarWhoosh(pan, sz, Math.min(1.2, world.effectiveSpeed / 950));
        }
      }

      // Smart Traffic AI: aggressive lane-weaving at high score/speed!
      if (!car.oncoming && !car.laneChecked && car.z < 920 && car.z > 420 && car.type !== 'truck' && car.type !== 'bus') {
        car.laneChecked = true;
        const weaveChance = isChill ? 0.14 : (0.24 + diffFactor * 0.34);
        if (Math.random() < weaveChance) {
          const curIdx = LANES.reduce((bi, lx, idx) => (Math.abs(lx - car.x) < Math.abs(LANES[bi] - car.x) ? idx : bi), 0);
          const dir = Math.random() < 0.5 ? -1 : 1;
          const targetIdx = curIdx + dir;
          const minLaneIdx = settings.twoWay ? 2 : 0;
          if (targetIdx >= minLaneIdx && targetIdx < LANES.length) {
            const tx = LANES[targetIdx];
            const occupied = world.traffic.some((o) => o !== car && Math.abs(o.x - tx) < 0.3 && Math.abs(o.z - car.z) < 200);
            if (!occupied) {
              car.turnSignal = dir;
              car.signalTimer = Math.max(0.52, 1.1 - diffFactor * 0.52);
              car.targetX = tx;
            }
          }
        }
      }
      if (car.turnSignal) {
        if (car.signalTimer > 0) {
          car.signalTimer -= dt;
        } else if (car.targetX !== undefined) {
          const dx = car.targetX - car.x;
          const weaveLatSpd = 0.58 + diffFactor * 0.52;
          if (Math.abs(dx) < 0.015) {
            car.x = car.targetX;
            car.turnSignal = 0;
          } else {
            car.x += Math.sign(dx) * Math.min(Math.abs(dx), weaveLatSpd * dt);
          }
        }
      }

      const carHalfW = car.width * 0.45;
      const isLarge = car.type === 'truck' || car.type === 'bus';
      const carHalfZ = isTopDown
        ? (isLarge ? 52 : car.type === 'motorbike' ? 26 : 36)
        : (isLarge ? 28 : car.type === 'motorbike' ? 14 : 18);

      const hitX = Math.abs(world.playerX - car.x) < playerHalfW + carHalfW;
      const hitZ = isTopDown
        ? Math.abs(car.z) < playerHalfZ + carHalfZ
        : (car.z < playerHalfZ + carHalfZ && car.z > -24);

      // Near-Miss Combo Streak & Nitro charge! (Escalates x2 -> x5 within 4s!)
      if (!car.nearMissed && !hitX && hitZ && Math.abs(world.playerX - car.x) < playerHalfW + carHalfW + 0.19) {
        car.nearMissed = true;
        if (!isChill) {
          world.combo = Math.min(5, (world.comboTimer > 0 ? world.combo : 0) + 1);
          world.comboTimer = 4.0;
          const pts = 120 * world.combo * scoreMult;
          world.score += pts;
          const nitroGain = 24 + world.combo * 5 + ((garage.nitroLv || 1) - 1) * 4;
          world.nitro = Math.min(100, world.nitro + nitroGain);
          if (world.combo > 1) Audio.playComboChime(world.combo);
          else Audio.playNearMiss();
          const comboTxt = world.combo > 1 ? ` x${world.combo}` : '';
          addFloatingText(world.playerX, 42, `⚡ LÁCH SÁT${comboTxt} +${pts}!`, world.combo >= 3 ? '#fb923c' : (scoreMult > 1 ? '#fde047' : '#38bdf8'));
          // Near-Miss friction spark burst between player & passed car!
          const sparkX = (world.playerX + car.x) * 0.5;
          spawnParticles(sparkX, 12, '#fde047', 6);
          spawnParticles(sparkX, 12, '#fb923c', 5);
          if (world.mission && world.mission.type === 'near_miss') {
            world.mission.progress += 1;
            if (world.mission.progress >= world.mission.target) {
              completeCurrentMission();
            }
          }
        }
      }

      if (hitX && hitZ) {
        if (isChill) {
          // Gentle nudge in Chill mode, never Game Over
          Audio.playGentleBump();
          const pushDir = world.playerX >= car.x ? 1 : -1;
          world.playerX = Math.max(-0.84, Math.min(0.84, world.playerX + pushDir * 0.25));
          car.z -= 85;
          spawnParticles(car.x, 10, '#cbd5e1', 8);
        } else if (world.invulnTimer <= 0) {
          world.combo = 0;
          world.comboTimer = 0;
          if (world.mission && world.mission.type === 'clean_dist') {
            world.mission.progress = 0;
          }
          if (world.hasShield) {
            world.hasShield = false;
            world.invulnTimer = 1.25;
            world.shakeTimer = 0.25;
            Audio.playShieldBreak();
            spawnParticles(world.playerX, 0, '#fbbf24', 22);
            addFloatingText(world.playerX, 35, '🛡️ VỠ KHIÊN!', '#fde68a');
            world.traffic.splice(i, 1);
          } else {
            world.lives -= 1;
            world.invulnTimer = 1.8;
            world.shakeTimer = 0.4;
            Audio.playCrash();
            spawnParticles(world.playerX, 0, '#fb7185', 26);
            addFloatingText(world.playerX, 35, '💥 -1 MẠNG', '#fb7185');
            world.traffic.splice(i, 1);

            if (world.lives <= 0) {
              triggerGameOver();
              return;
            }
          }
        }
      }
    }

    // Update power-ups
    for (let i = world.powerups.length - 1; i >= 0; i--) {
      const item = world.powerups[i];
      item.z -= world.effectiveSpeed * dt;

      if (item.z < Z_MIN) {
        world.powerups.splice(i, 1);
        continue;
      }

      const hitX = Math.abs(world.playerX - item.x) < playerHalfW + 0.14;
      const hitZ = Math.abs(item.z) < 62;
      if (hitX && hitZ) {
        if (item.type === 'double' || item.type === 'slow') {
          world.slowMoTimer = 8.0; // Reused timer for 8s x2 Score!
          Audio.playPickupSlow();
          spawnParticles(item.x, 0, '#fde047', 18);
          addFloatingText(item.x, 40, '✨ x2 ĐIỂM (8s)!', '#fde047');
        } else if (item.type === 'shield') {
          world.hasShield = true;
          Audio.playPickupShield();
          spawnParticles(item.x, 0, '#fbbf24', 16);
          addFloatingText(item.x, 40, '🛡️ KHIÊN BẢO VỆ', '#fde68a');
        } else if (item.type === 'life') {
          world.lives = Math.min(5, world.lives + 1);
          Audio.playPickupLife();
          spawnParticles(item.x, 0, '#fb7185', 16);
          addFloatingText(item.x, 40, '❤️ +1 MẠNG', '#fda4af');
        }
        world.powerups.splice(i, 1);
      }
    }

    // Wet tire spray (rain), winter snow wake & high-speed cornering tire smoke
    if (world.particles.length < 75 && world.effectiveSpeed > 300) {
      const inRain = world.rainIntensity > 0.22 && world.tunnelState !== 'inside';
      const inSnow = world.snowAccum > 0.35 && world.tunnelState !== 'inside';
      const hardTurn = (Math.abs(world.playerTilt) > 0.58 && world.effectiveSpeed > 680) || (world.braking && world.effectiveSpeed > 420);
      if ((inRain || inSnow || hardTurn) && Math.random() < 0.55) {
        const col = inRain ? 'rgba(224, 242, 254, 0.72)' : inSnow ? 'rgba(248, 250, 252, 0.85)' : 'rgba(203, 213, 225, 0.55)';
        const tireOff = settings.vehicle === 'moto' ? 0 : (Math.random() < 0.5 ? -0.09 : 0.09);
        world.particles.push({
          x: world.playerX + tireOff,
          z: -16,
          vx: (Math.random() - 0.5) * 0.45 - world.playerTilt * 0.3,
          vz: -140 - Math.random() * 90,
          life: 0.24 + Math.random() * 0.14,
          maxLife: 0.38,
          size: inRain ? 3.5 : 4.8,
          color: col,
        });
      }
    }

    // Particles
    for (let i = world.particles.length - 1; i >= 0; i--) {
      const p = world.particles[i];
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.life -= dt;
      if (p.life <= 0) world.particles.splice(i, 1);
    }

    // Floating texts
    for (let i = world.floatingTexts.length - 1; i >= 0; i--) {
      const ft = world.floatingTexts[i];
      ft.z += 55 * dt;
      ft.life -= dt;
      if (ft.life <= 0) world.floatingTexts.splice(i, 1);
    }

    updateHUD();
  }

  function updateAmbientParticles(dt) {
    const activeSeason = gameState === 'playing' ? world.activeSeason : (settings.season === 'auto' ? 'spring' : settings.season);
    const activeWeather = gameState === 'playing' ? world.activeWeather : (activeSeason === 'winter' ? 'snow' : 'day');
    if (activeWeather === 'rain') {
      for (const d of world.rainDrops) {
        d.x -= 130 * dt;
        d.y += d.speed * dt;
        if (d.y > H) {
          d.y = -20;
          d.x = Math.random() * (W + 120);
        }
        if (d.x < -20) d.x = W + 20;
      }
    } else if (activeSeason === 'winter' || activeWeather === 'snow') {
      for (const f of world.snowFlakes) {
        f.phase += dt * (1.2 + f.layer * 0.45);
        f.x += (f.vx + Math.sin(f.phase) * f.swayAmp) * dt;
        f.y += f.vy * dt;
        if (f.y > H + 12) {
          f.y = -12;
          f.x = Math.random() * (W + 60);
        }
        if (f.x < -20) f.x = W + 16;
        if (f.x > W + 24) f.x = -16;
      }
    }

    if (getResolvedMapId() === 'japan' || activeSeason === 'spring' || activeSeason === 'autumn') {
      for (const p of world.sakuraPetals) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        if (p.y > H + 10) {
          p.y = -10;
          p.x = Math.random() * (W + 150);
        }
        if (p.x < -15) p.x = W + 15;
      }
    }
  }

  function updateHUD() {
    const mapId = getResolvedMapId();
    const mapName = (MAPS[mapId] || MAPS.beach).name;
    const seasonObj = SEASONS[world.activeSeason] || SEASONS.spring;
    const lighting = evaluateDayLighting(
      world.dayPhase,
      world.activeSeason,
      world.rainIntensity,
      world.cloudCover,
      world.snowIntensity,
      world.snowAccum,
      world.prevSeason,
      world.seasonTransition
    );
    const wxTag = world.rainIntensity > 0.55
      ? ' • 🌧️ Mưa to'
      : world.rainIntensity > 0.08
      ? ' • 🌦️ Mưa nhẹ'
      : world.cloudCover > 0.45
      ? ' • ☁️ Kéo mây'
      : world.snowIntensity > 0.65
      ? ' • ❄️ Tuyết dày'
      : '';
    hudMapWeather.textContent = `${mapName} • ${seasonObj.icon} ${seasonObj.name} • ${lighting.stageName}${wxTag}`;

    const kmh = Math.round(world.effectiveSpeed * 0.42);
    hudSpeed.textContent = `${kmh} km/h`;

    if (settings.mode === 'arcade') {
      const sc = Math.floor(world.score);
      hudScore.textContent = sc.toLocaleString('vi-VN');
      hudHighScore.textContent = Math.max(sc, Math.floor(highScore)).toLocaleString('vi-VN');
      hudHearts.textContent = '❤️'.repeat(Math.max(0, world.lives));

      if (badgeNitro) {
        badgeNitro.classList.remove('hidden');
        badgeNitro.classList.toggle('ready', world.nitro >= 25 || world.nitroActive);
      }
      if (nitroBarFill) {
        nitroBarFill.style.width = `${Math.round(world.nitro)}%`;
      }
      badgeShield.classList.toggle('hidden', !world.hasShield);
      const showDouble = world.slowMoTimer > 0;
      badgeSlow.classList.toggle('hidden', !showDouble);
      if (showDouble) {
        slowTimeText.textContent = world.slowMoTimer.toFixed(1);
        slowBarFill.style.width = `${Math.min(100, (world.slowMoTimer / 8.0) * 100)}%`;
      }
      // Checkpoint timer pill
      if (hudCheckpoint) {
        const isCp = settings.mode === 'checkpoint';
        hudCheckpoint.classList.toggle('hidden', !isCp);
        if (isCp && hudCheckpointTime) {
          hudCheckpointTime.textContent = world.checkpointTimer.toFixed(1) + 's';
          hudCheckpoint.classList.toggle('urgent', world.checkpointTimer < 7);
        }
      }
      // Combo badge
      if (badgeCombo) {
        const showCombo = world.combo >= 2 && world.comboTimer > 0;
        badgeCombo.classList.toggle('hidden', !showCombo);
        if (showCombo) badgeCombo.textContent = `🔥 COMBO x${world.combo}`;
      }
      // Wrong-way 2x indicator
      if (badgeWrongWay) {
        const showWW = !!settings.twoWay && world.playerX < -0.04;
        badgeWrongWay.classList.toggle('hidden', !showWW);
      }
      // Mini Mission pill
      if (hudMission) {
        const hasM = !!world.mission;
        hudMission.classList.toggle('hidden', !hasM);
        if (hasM) {
          if (hudMissionText) hudMissionText.textContent = world.mission.label(world.mission.progress, world.mission.target);
          if (hudMissionReward) hudMissionReward.textContent = `+${world.mission.rewardPts}đ`;
        }
      }
    } else {
      if (badgeNitro) badgeNitro.classList.add('hidden');
      badgeShield.classList.add('hidden');
      badgeSlow.classList.add('hidden');
      if (hudCheckpoint) hudCheckpoint.classList.add('hidden');
      if (badgeCombo) badgeCombo.classList.add('hidden');
      if (badgeWrongWay) badgeWrongWay.classList.add('hidden');
      if (hudMission) hudMission.classList.add('hidden');
    }
  }

  // --- Projection & Rendering ---
  function get3DCameraParams(viewMode) {
    const isCockpit = viewMode === 'cockpit';
    const isChill = settings.mode === 'chill';
    const horizonY = isCockpit ? 385 : 212;
    const playerY = isCockpit ? 580 : 558;
    // Dynamic speed-driven FOV stretch for blistering hypersonic sensation!
    const speedFov = gameState === 'playing'
      ? Math.max(0, Math.min(1, (world.effectiveSpeed - 480) / 1200)) + (world.nitroActive ? 0.22 : 0)
      : 0;
    const d = (isCockpit ? 128 : 205) * (1 - speedFov * 0.14);
    const topW = (isCockpit ? 86 : (isChill ? 96 : 76)) * (1 - speedFov * 0.1);
    const botW = (isCockpit ? 1380 : (isChill ? 860 : 760)) * (1 + speedFov * 0.12);
    const camX = isCockpit ? world.playerX : world.playerX * 0.32;
    const topCenterX = W * 0.5;
    const botCenterX = W * 0.5 - camX * (botW * 0.46);
    const curvePx = world.roadCurve * (isCockpit ? 145 : 135);
    return {
      isCockpit,
      horizonY,
      playerY,
      d,
      topW,
      botW,
      camX,
      camShiftX: -camX * 65 - world.roadCurve * 35,
      topCenterX,
      botCenterX,
      curvePx,
      roadTopLeft: topCenterX - topW * 0.5,
      roadTopRight: topCenterX + topW * 0.5,
      roadBottomLeft: botCenterX - botW * 0.5,
      roadBottomRight: botCenterX + botW * 0.5,
    };
  }

  function project3D(x, z, cam) {
    const minFactor = cam.d / (Z_MAX + cam.d);
    const factor = cam.d / (Math.max(-90, z) + cam.d);
    const norm = (factor - minFactor) / (1 - minFactor);
    const y = cam.horizonY + norm * (cam.playerY - cam.horizonY);
    const fracY = (y - cam.horizonY) / (H - cam.horizonY);
    const roadW = cam.topW + (cam.botW - cam.topW) * fracY;
    const baseCenter = cam.topCenterX + (cam.botCenterX - cam.topCenterX) * fracY;
    const curveShift = (cam.curvePx || 0) * Math.pow(Math.max(0, 1 - fracY), 3.2);
    const centerX = baseCenter + curveShift;
    const roadLeft = centerX - roadW * 0.5;
    const roadRight = centerX + roadW * 0.5;
    const screenX = centerX + x * (roadW * 0.46);
    const scale = cam.isCockpit
      ? Math.max(0.12, 0.16 + 1.12 * fracY)
      : Math.max(0.1, 0.14 + 0.92 * fracY);
    return { x: screenX, y, roadLeft, roadRight, roadW, scale };
  }

  function projectTopDown(x, z) {
    const innerW = TD_ROAD_RIGHT - TD_ROAD_LEFT - 36;
    const centerX = (TD_ROAD_LEFT + TD_ROAD_RIGHT) * 0.5;
    return {
      x: centerX + x * (innerW * 0.5),
      y: TD_PLAYER_Y - z * 0.56,
      roadW: innerW,
      scale: 1,
    };
  }

  function drawPowerup(ctx, type, x, y, scale) {
    const r = Math.max(6, 20 * scale);
    ctx.save();
    ctx.translate(x, y);

    const pulse = 1 + Math.sin(world.timeSec * 6) * 0.08;
    ctx.scale(pulse, pulse);

    if (type === 'double' || type === 'slow') {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.30)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#a21caf';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = Math.max(1.8, 2.8 * scale);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = `900 ${Math.max(10, Math.round(r * 0.95))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('2X', 0, 1);
    } else if (type === 'shield') {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = Math.max(1.5, 2.5 * scale);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.max(10, Math.round(r * 1.05))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🛡️', 0, 1);
    } else {
      ctx.fillStyle = 'rgba(251, 113, 133, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#be123c';
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = Math.max(1.5, 2.5 * scale);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.max(10, Math.round(r * 1.05))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️', 0, 1);
    }

    ctx.restore();
  }

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.save();

    const activeSeasonId = gameState === 'playing'
      ? world.activeSeason
      : (settings.season === 'auto' ? 'spring' : settings.season);
    const activeMapId = getResolvedMapId();
    const inCaveNow = activeMapId === 'vietnam' && world.vnSpecialMode === 'cave' && world.vnSpecialTimer < world.vnSpecialDuration * 0.94;
    const inSolidTunnel = (world.tunnelState === 'inside' && world.tunnelProgress < 0.96) || inCaveNow;
    const lighting = evaluateDayLighting(
      world.dayPhase,
      activeSeasonId,
      gameState === 'playing' ? world.rainIntensity : 0,
      gameState === 'playing' ? world.cloudCover : 0,
      gameState === 'playing' ? world.snowIntensity : (activeSeasonId === 'winter' ? 0.5 : 0),
      gameState === 'playing' ? world.snowAccum : (activeSeasonId === 'winter' ? 0.8 : 0),
      world.prevSeason,
      world.seasonTransition
    );
    const activeWeatherId = lighting.legacyWeatherId;
    const weather = {
      ...(WEATHERS[activeWeatherId] || WEATHERS.day),
      headlights: lighting.headlights || inSolidTunnel,
      headlightAlpha: Math.max(lighting.headlightAlpha || 0, inSolidTunnel ? 0.85 : 0),
    };
    const viewMode = settings.camera;
    const vehicle = VEHICLES[settings.vehicle] || VEHICLES.sport;
    const isChill = settings.mode === 'chill';
    const isCockpit = viewMode === 'cockpit';
    const sunOffsetX = Math.cos(world.dayPhase * Math.PI * 2) * 0.85;
    const vnSeg = activeMapId === 'vietnam' && window.GameVietnam
      ? window.GameVietnam.getSegmentAtDistance(world.vnDist).seg
      : null;
    const env = {
      lighting,
      seasonId: activeSeasonId,
      zoneIdx: world.zoneIdx,
      inTunnel: inSolidTunnel,
      isCockpit,
      vnSeg,
      vnSpecialMode: activeMapId === 'vietnam' ? world.vnSpecialMode : null,
      vnActiveLmName: activeMapId === 'vietnam' ? world.vnActiveLmName : '',
      lightningFlash: world.lightningFlash || 0,
      lightningSeed: world.lightningSeed || 0.5,
    };
    const cam3D = viewMode === 'topdown' ? null : get3DCameraParams(viewMode);
    const cockpitBobY = 0;

    const mapTransitionObj =
      world.mapTransition < 1 && world.prevMap
        ? { fromMapId: world.prevMap, progress: world.mapTransition }
        : null;

    if (viewMode === 'topdown') {
      window.GameMaps.drawTopDownBackground(
        ctx,
        W,
        H,
        TD_ROAD_LEFT,
        TD_ROAD_RIGHT,
        activeMapId,
        activeWeatherId,
        world.scrollOffset,
        world.timeSec,
        mapTransitionObj,
        env
      );

      // Roadside props
      for (const prop of world.props) {
        if (prop.layer === 'far1' || prop.layer === 'far2') continue;
        const p = projectTopDown(prop.side * prop.offset, prop.z);
        if (p.x < -90 || p.x > W + 90) continue;
        window.GameMaps.drawRoadProp(
          ctx,
          activeMapId,
          prop.type,
          p.x,
          p.y,
          prop.layer === 'landmark' ? 0.85 : 1,
          'topdown',
          activeWeatherId,
          world.timeSec,
          prop.side,
          prop.variant || 0,
          prop.label || ''
        );
      }

      // Two-Way double yellow center divider in Top-Down
      if (settings.twoWay) {
        const cx = (TD_ROAD_LEFT + TD_ROAD_RIGHT) * 0.5;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(cx - 5, 0, 3, H);
        ctx.fillRect(cx + 2, 0, 3, H);
      }

      // Checkpoint gate line in Top-Down
      if (settings.mode === 'checkpoint' && world.checkpointZ >= Z_MIN && world.checkpointZ <= Z_MAX) {
        const cp = projectTopDown(0, world.checkpointZ);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.32)';
        ctx.fillRect(TD_ROAD_LEFT, cp.y - 10, TD_ROAD_RIGHT - TD_ROAD_LEFT, 20);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(TD_ROAD_LEFT, cp.y - 2, TD_ROAD_RIGHT - TD_ROAD_LEFT, 4);
      }

      // Power-ups
      for (const item of world.powerups) {
        const p = projectTopDown(item.x, item.z);
        drawPowerup(ctx, item.type, p.x, p.y, 1);
      }

      // Traffic cars
      for (const car of world.traffic) {
        const p = projectTopDown(car.x, car.z);
        const cw = car.width * (p.roadW * 0.5);
        const ch =
          car.type === 'bus'
            ? 136
            : car.type === 'truck'
            ? 122
            : car.type === 'van' || car.type === 'ambulance'
            ? 94
            : car.type === 'motorbike'
            ? 62
            : 84;
        window.GameVehicles.drawTrafficVehicle(
          ctx,
          car.type,
          car.color,
          p.x,
          p.y,
          cw,
          ch,
          'topdown',
          weather.headlights,
          world.timeSec,
          car.turnSignal || 0,
          !!car.oncoming,
          sunOffsetX
        );
      }

      // Player vehicle
      const pp = projectTopDown(world.playerX, 0);
      const pw = vehicle.width * (pp.roadW * 0.5);
      const ph = settings.vehicle === 'moto' ? 72 : 88;
      window.GameVehicles.drawPlayerVehicle(
        ctx,
        settings.vehicle,
        pp.x,
        pp.y,
        pw,
        ph,
        'topdown',
        {
          tilt: world.playerTilt,
          hasShield: world.hasShield,
          invulnBlink: world.invulnTimer > 0,
          headlightsOn: weather.headlights,
          headlightAlpha: weather.headlightAlpha || 0.7,
          braking: world.braking,
          paintColor: settings.paint,
          nitroActive: world.nitroActive,
          sunOffsetX,
          underglow: settings.underglow,
          timeSec: world.timeSec,
        }
      );
    } else {
      // CHASE 3D & COCKPIT FIRST-PERSON VIEW (steady camera, no dizzy tilt/shake)
      ctx.save();

      window.GameMaps.drawChaseSkyAndGround(
        ctx,
        W,
        H,
        cam3D,
        activeMapId,
        activeWeatherId,
        world.scrollOffset,
        world.timeSec,
        isChill,
        mapTransitionObj,
        env
      );

      // Two-Way Highway double yellow center divider in 3D/Cockpit
      if (settings.twoWay) {
        const sTopC = { left: cam3D.roadTopLeft, right: cam3D.roadTopRight, cx: cam3D.topCenterX };
        const sBotC = { left: cam3D.roadBottomLeft, right: cam3D.roadBottomRight, cx: cam3D.botCenterX };
        ctx.save();
        ctx.fillStyle = '#facc15';
        [-1, 1].forEach((side) => {
          const topOff = side * 1.4;
          const botOff = side * 6.5;
          ctx.beginPath();
          ctx.moveTo(sTopC.cx + topOff - 0.8, cam3D.horizonY);
          ctx.lineTo(sTopC.cx + topOff + 0.8, cam3D.horizonY);
          ctx.lineTo(sBotC.cx + botOff + 3.0, H);
          ctx.lineTo(sBotC.cx + botOff - 3.0, H);
          ctx.closePath();
          ctx.fill();
        });
        ctx.restore();
      }

      // Optical Fresnel specular reflection sheen + moving night streetlight pools across asphalt
      if (!inSolidTunnel && window.GameMaps.drawRoadSpecularSheen) {
        window.GameMaps.drawRoadSpecularSheen(
          ctx,
          W,
          H,
          cam3D.horizonY,
          { left: cam3D.roadTopLeft, right: cam3D.roadTopRight },
          { left: cam3D.roadBottomLeft, right: cam3D.roadBottomRight },
          lighting,
          lighting.rainIntensity || 0,
          world.timeSec,
          activeMapId,
          world.effectiveSpeed / 1000
        );
      }
      if (!inSolidTunnel && window.GameMaps.drawNightStreetlightPools && lighting.nightFactor > 0.35) {
        window.GameMaps.drawNightStreetlightPools(
          ctx,
          W,
          H,
          cam3D.horizonY,
          { left: cam3D.roadTopLeft, right: cam3D.roadTopRight },
          { left: cam3D.roadBottomLeft, right: cam3D.roadBottomRight },
          world.scrollOffset,
          activeMapId,
          lighting.nightFactor
        );
      }

      // Solid opaque 3D tunnel walls OR Vietnam Stalactite Limestone Cave OR Overhead River Bridge!
      if (world.tunnelState === 'inside' && world.tunnelProgress > 0 && window.GameMaps.drawTunnelInterior) {
        window.GameMaps.drawTunnelInterior(ctx, W, H, cam3D, world.tunnelProgress, world.scrollOffset, activeWeatherId);
      } else if (activeMapId === 'vietnam' && world.vnSpecialMode === 'cave' && window.GameMaps.drawVietnamCaveOverlay) {
        const caveProg = Math.max(0.01, Math.min(0.99, world.vnSpecialTimer / Math.max(1, world.vnSpecialDuration)));
        window.GameMaps.drawVietnamCaveOverlay(ctx, W, H, cam3D, caveProg, world.scrollOffset, world.timeSec);
      } else if (activeMapId === 'vietnam' && world.vnSpecialMode === 'bridge' && window.GameMaps.drawVietnamBridgeOverlay) {
        window.GameMaps.drawVietnamBridgeOverlay(ctx, W, H, cam3D, world.scrollOffset, activeWeatherId);
      }

      // Collect all 3D entities and depth-sort from far (high z) to near (low z)
      const zMinRender = isCockpit ? 12 : -40;
      const renderables = [];
      if (settings.mode === 'checkpoint' && world.checkpointZ >= zMinRender && world.checkpointZ <= Z_MAX) {
        renderables.push({ kind: 'checkpoint', z: world.checkpointZ, data: null });
      }
      if (!inSolidTunnel && world.vnSpecialMode !== 'cave') {
        for (const prop of world.props) {
          if (prop.z < zMinRender || prop.z > Z_MAX) continue;
          // Hide outdoor props beyond the approaching tunnel mountain facade OR approaching Vietnam cave cliff!
          if (world.tunnelState === 'approaching' && prop.z > world.tunnelPortalZ - 20) continue;
          if (activeMapId === 'vietnam' && world.vnPendingMode && world.vnPendingMode.mode === 'cave' && prop.z > world.vnPendingMode.z - 20) continue;
          renderables.push({ kind: 'prop', z: prop.z, data: prop });
        }
        for (const arch of world.arches) {
          if (arch.z < zMinRender || arch.z > Z_MAX) continue;
          if (world.tunnelState === 'approaching' && arch.z > world.tunnelPortalZ - 20) continue;
          renderables.push({ kind: 'arch', z: arch.z, data: arch });
        }
      }
      if (world.tunnelState === 'approaching' && world.tunnelPortalZ >= zMinRender && world.tunnelPortalZ <= Z_MAX) {
        renderables.push({ kind: 'tunnel_portal', z: world.tunnelPortalZ, data: null });
      }
      if (activeMapId === 'vietnam' && world.vnPendingMode && world.vnPendingMode.mode === 'cave' && world.vnPendingMode.z >= zMinRender && world.vnPendingMode.z <= Z_MAX) {
        renderables.push({ kind: 'vn_cave_portal', z: world.vnPendingMode.z, data: null });
      }
      for (const item of world.powerups) {
        if (item.z < zMinRender || item.z > Z_MAX) continue;
        renderables.push({ kind: 'powerup', z: item.z, data: item });
      }
      for (const car of world.traffic) {
        if (car.z < zMinRender || car.z > Z_MAX) continue;
        renderables.push({ kind: 'traffic', z: car.z, data: car });
      }

      renderables.sort((a, b) => b.z - a.z);

      const propScaleBoost = isCockpit ? (isChill ? 1.72 : 1.62) : (isChill ? 1.32 : 1.18);
      for (const r of renderables) {
        if (r.kind === 'prop') {
          const prop = r.data;
          const p = project3D(prop.side * prop.offset, prop.z, cam3D);
          if (p.x < -420 || p.x > W + 420) continue;
          // Smooth aerial perspective fade-in near horizon (keep Vietnam landmarks crisp & clear!)
          const fadeA = (prop.layer !== 'landmark' && prop.z > 900) ? Math.max(0.05, 1 - (prop.z - 900) / (Z_MAX - 900)) : 1;
          if (fadeA < 0.99) ctx.globalAlpha = fadeA;
          window.GameMaps.drawRoadProp(
            ctx,
            activeMapId,
            prop.type,
            p.x,
            p.y,
            p.scale * propScaleBoost,
            'chase',
            activeWeatherId,
            world.timeSec,
            prop.side,
            prop.variant || 0,
            prop.label || ''
          );
          if (fadeA < 0.99) ctx.globalAlpha = 1;
        } else if (r.kind === 'vn_cave_portal') {
          const p = project3D(0, r.z, cam3D);
          if (window.GameMaps.drawVietnamCavePortal) {
            window.GameMaps.drawVietnamCavePortal(ctx, W, H, p.roadLeft, p.roadRight, p.y, p.scale);
          }
        } else if (r.kind === 'tunnel_portal') {
          const p = project3D(0, r.z, cam3D);
          if (window.GameMaps.drawTunnelPortal) {
            window.GameMaps.drawTunnelPortal(
              ctx,
              W,
              H,
              p.roadLeft,
              p.roadRight,
              p.y,
              p.scale,
              activeMapId,
              activeWeatherId,
              world.timeSec
            );
          }
        } else if (r.kind === 'checkpoint') {
          const p = project3D(0, r.z, cam3D);
          if (window.GameMaps.drawCheckpointArch) {
            window.GameMaps.drawCheckpointArch(ctx, p.roadLeft, p.roadRight, p.y, p.scale, world.timeSec);
          }
        } else if (r.kind === 'arch') {
          const p = project3D(0, r.data.z, cam3D);
          window.GameMaps.drawOverheadArch(
            ctx,
            activeMapId,
            p.roadLeft,
            p.roadRight,
            p.y,
            p.scale,
            activeWeatherId,
            world.timeSec
          );
        } else if (r.kind === 'powerup') {
          const item = r.data;
          const p = project3D(item.x, item.z, cam3D);
          drawPowerup(ctx, item.type, p.x, p.y - 16 * p.scale, p.scale * 1.1);
        } else if (r.kind === 'traffic') {
          const car = r.data;
          const p = project3D(car.x, car.z, cam3D);
          const cw = car.width * (p.roadW * 0.46);
          const ch = (
            car.type === 'bus'
              ? (isCockpit ? 235 : 112)
              : car.type === 'truck'
              ? (isCockpit ? 220 : 105)
              : car.type === 'van' || car.type === 'ambulance'
              ? (isCockpit ? 164 : 82)
              : car.type === 'suv'
              ? (isCockpit ? 156 : 79)
              : car.type === 'sport_car'
              ? (isCockpit ? 124 : 66)
              : car.type === 'motorbike'
              ? (isCockpit ? 126 : 64)
              : (isCockpit ? 142 : 74)
          ) * p.scale;
          const drawCarY = isCockpit ? p.y - ch * 0.48 : p.y - ch * 0.2;
          // Night Traffic Motion Light Trails (Cyberpunk / Tokyo Highway ribbon glow at speed!)
          if ((lighting.nightFactor > 0.35 || inSolidTunnel) && world.effectiveSpeed > 380 && cw > 8) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            const tLen = Math.min(72, (world.effectiveSpeed / 1200) * 58 * p.scale);
            const tCol = car.oncoming ? '224, 242, 254' : '255, 42, 75';
            [-cw * 0.34, cw * 0.34].forEach((ox) => {
              const lx = p.x + ox;
              const ly = drawCarY + ch * 0.06;
              const lg = ctx.createLinearGradient(lx, ly, lx, ly + tLen);
              lg.addColorStop(0, `rgba(${tCol}, 0.48)`);
              lg.addColorStop(1, `rgba(${tCol}, 0)`);
              ctx.strokeStyle = lg;
              ctx.lineWidth = Math.max(1.4, cw * 0.08);
              ctx.beginPath();
              ctx.moveTo(lx, ly);
              ctx.lineTo(lx, ly + tLen);
              ctx.stroke();
            });
            ctx.restore();
          }
          // Real-time glossy under-car asphalt light reflection (intensifies in rain/sunset/night!)
          const refBoost = (lighting.rainIntensity || 0) * 0.45 + (lighting.nightFactor || 0) * 0.35 + (lighting.sunsetFactor || 0) * 0.22 + (inSolidTunnel ? 0.35 : 0.14);
          if (refBoost > 0.12 && cw > 10) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            const ry = drawCarY + ch * 0.46;
            const refRad = Math.max(8, cw * 0.72);
            const rGrad = ctx.createRadialGradient(p.x, ry, 2, p.x, ry + ch * 0.14, refRad);
            if (car.oncoming) {
              rGrad.addColorStop(0, `rgba(224, 242, 254, ${Math.min(0.65, refBoost * 0.85)})`);
              rGrad.addColorStop(0.55, `rgba(186, 230, 253, ${Math.min(0.32, refBoost * 0.38)})`);
              rGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
            } else if (car.type === 'police' || car.type === 'ambulance') {
              const flashRed = Math.floor(world.timeSec * 8) % 2 === 0;
              rGrad.addColorStop(0, flashRed ? `rgba(239, 68, 68, ${Math.min(0.6, refBoost * 0.75)})` : `rgba(59, 130, 246, ${Math.min(0.6, refBoost * 0.75)})`);
              rGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
            } else {
              rGrad.addColorStop(0, `rgba(255, 42, 75, ${Math.min(0.55, refBoost * 0.68)})`);
              rGrad.addColorStop(0.55, `rgba(220, 38, 38, ${Math.min(0.24, refBoost * 0.3)})`);
              rGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
            }
            ctx.fillStyle = rGrad;
            ctx.beginPath();
            ctx.ellipse(p.x, ry + ch * 0.12, refRad, Math.max(4, ch * 0.22), 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          window.GameVehicles.drawTrafficVehicle(
            ctx,
            car.type,
            car.color,
            p.x,
            drawCarY,
            cw,
            ch,
            'chase',
            weather.headlights,
            world.timeSec,
            car.turnSignal || 0,
            !!car.oncoming,
            sunOffsetX
          );
        }
      }

      if (!isCockpit) {
        // Exterior player vehicle in Chase 3D view + Asphalt-style glowing taillight ribbons at high speed!
        const pp = project3D(world.playerX, 0, cam3D);
        const pw = vehicle.width * (pp.roadW * 0.46);
        const ph = (settings.vehicle === 'moto' ? 74 : 78) * pp.scale;

        if (gameState === 'playing' && (world.effectiveSpeed > 520 || world.nitroActive)) {
          const trailInt = Math.min(1, (world.effectiveSpeed - 480) / 520 + (world.nitroActive ? 0.45 : 0));
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const tailY = pp.y - ph * 0.12;
          const tailLen = 36 + trailInt * 88;
          [-pw * 0.34, pw * 0.34].forEach((ox) => {
            const tx = pp.x + ox;
            const tg = ctx.createLinearGradient(tx, tailY, tx - world.playerTilt * 24, tailY + tailLen);
            tg.addColorStop(0, world.nitroActive ? `rgba(56, 189, 248, ${0.58 * trailInt})` : `rgba(255, 42, 75, ${0.52 * trailInt})`);
            tg.addColorStop(1, 'rgba(255, 42, 75, 0)');
            ctx.strokeStyle = tg;
            ctx.lineWidth = Math.max(2, pw * 0.085);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tx, tailY);
            ctx.lineTo(tx - world.playerTilt * 24, tailY + tailLen);
            ctx.stroke();
          });
          ctx.restore();
        }

        // Under-car glossy asphalt reflection for player vehicle (crimson taillights / cyan-violet Nitro plasma!)
        {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const pRefY = pp.y + ph * 0.32;
          const pRefR = pw * (world.nitroActive ? 1.05 : 0.76);
          const pGrad = ctx.createRadialGradient(pp.x, pRefY, 3, pp.x, pRefY + ph * 0.14, pRefR);
          if (world.nitroActive) {
            pGrad.addColorStop(0, 'rgba(56, 189, 248, 0.58)');
            pGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.28)');
            pGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          } else {
            const pRefA = (world.braking ? 0.52 : 0.22) + (lighting.rainIntensity || 0) * 0.32 + (lighting.nightFactor || 0) * 0.25;
            pGrad.addColorStop(0, `rgba(255, 42, 75, ${Math.min(0.68, pRefA)})`);
            pGrad.addColorStop(1, 'rgba(255, 42, 75, 0)');
          }
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.ellipse(pp.x, pRefY + ph * 0.1, pRefR, ph * 0.24, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        const lightSweep = (lighting.nightFactor > 0.35 || inSolidTunnel)
          ? Math.pow(Math.max(0, Math.sin(world.scrollOffset * 0.015)), 4)
          : 0;
        window.GameVehicles.drawPlayerVehicle(
          ctx,
          settings.vehicle,
          pp.x,
          pp.y - ph * 0.15 + (world.gForcePitch || 0),
          pw,
          ph,
          'chase',
          {
            tilt: world.playerTilt,
            hasShield: world.hasShield,
            invulnBlink: world.invulnTimer > 0,
            headlightsOn: weather.headlights,
            headlightAlpha: weather.headlightAlpha || 0.7,
            braking: world.braking,
            speedRatio: Math.min(1, world.effectiveSpeed / 650),
            timeSec: world.timeSec,
            paintColor: settings.paint,
            nitroActive: world.nitroActive,
            sunOffsetX,
            underglow: settings.underglow,
            isSunset: !!lighting.isSunset,
            lightSweep,
          }
        );

        // Expanding Sonic Boom Shockwave Ring on Nitro ignition!
        for (const sr of world.sonicRings) {
          const prog = 1 - sr.life / sr.maxLife;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - prog) * 0.65})`;
          ctx.lineWidth = Math.max(1.5, 5 * (1 - prog));
          ctx.beginPath();
          ctx.ellipse(pp.x, pp.y, pw * (0.65 + prog * 1.9), ph * (0.45 + prog * 1.4), 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      } else if (weather.headlights) {
        window.GameVehicles.drawCockpitHeadlights(ctx, W, H, weather.headlightAlpha || 0.7);
      }
      ctx.restore();
    }

    // Particles
    for (const pt of world.particles) {
      const p = viewMode === 'topdown' ? projectTopDown(pt.x, pt.z) : project3D(pt.x, pt.z, cam3D);
      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, pt.size * p.scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Weather tint, rain, snow, sakura/autumn leaves, poetic Chill & cinematic vignette
    window.GameMaps.drawWeatherOverlay(
      ctx,
      W,
      H,
      activeMapId,
      activeWeatherId,
      world.rainDrops,
      world.sakuraPetals,
      world.snowFlakes,
      isChill,
      env
    );

    // Cockpit dashboard, hood, rotating steering wheel & wipers on top of exterior weather
    if (isCockpit) {
      const speedKmh = Math.round(world.effectiveSpeed * 0.42);
      const rpmRatio = Math.min(1, 0.22 + (world.effectiveSpeed % 160) / 170 + (world.effectiveSpeed > 520 ? 0.3 : 0));
      const curveSteer = Math.max(-1, Math.min(1, world.playerTilt + world.roadCurve * 0.18));
      const rearTraffic = world.traffic
        .filter((c) => c.z < 0 && c.z > -180)
        .map((c) => ({ dx: c.x - world.playerX, z: c.z, oncoming: !!c.oncoming }));
      window.GameVehicles.drawCockpitInterior(ctx, W, H, settings.vehicle, {
        steer: curveSteer,
        speedKmh,
        rpmRatio,
        headlightsOn: weather.headlights,
        braking: world.braking,
        hasShield: world.hasShield,
        doubleScoreActive: world.slowMoTimer > 0,
        isRain: !inSolidTunnel && (lighting.rainIntensity > 0.08 || lighting.snowIntensity > 0.08),
        isNight: !!lighting.isNight,
        isSunset: !!lighting.isSunset,
        nitroActive: world.nitroActive,
        rearTraffic,
        timeSec: world.timeSec,
        bobY: cockpitBobY * 0.5,
        paintColor: settings.paint,
      });
    }

    // Asphalt-style radial hypersonic warp streaks + Mach shockwave glow at extreme speeds
    if (gameState === 'playing' && world.effectiveSpeed > 440) {
      const intensity = Math.min(1.4, (world.effectiveSpeed - 440) / 560);
      const isMach = world.effectiveSpeed > 1150 || world.nitroActive;
      const streakCount = isMach ? 24 : 16;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.lineWidth = isMach ? 2.6 : 2;
      for (let i = 0; i < streakCount; i++) {
        const ang = (i / streakCount) * Math.PI * 2 + Math.sin(world.timeSec * 4 + i) * 0.04;
        const r1 = Math.min(W, H) * (0.45 - Math.min(0.11, intensity * 0.075));
        const r2 = Math.max(W, H) * 0.80;
        const grad = ctx.createLinearGradient(
          W * 0.5 + Math.cos(ang) * r1,
          H * 0.5 + Math.sin(ang) * r1,
          W * 0.5 + Math.cos(ang) * r2,
          H * 0.5 + Math.sin(ang) * r2
        );
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        const col = isMach && i % 2 === 0
          ? `rgba(56, 189, 248, ${Math.min(0.45, 0.28 * intensity)})`
          : isMach && i % 3 === 0
          ? `rgba(244, 114, 182, ${Math.min(0.34, 0.2 * intensity)})`
          : `rgba(255, 255, 255, ${Math.min(0.34, 0.2 * intensity)})`;
        grad.addColorStop(1, col);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + Math.cos(ang) * r1, H * 0.5 + Math.sin(ang) * r1);
        ctx.lineTo(W * 0.5 + Math.cos(ang) * r2, H * 0.5 + Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // x2 Score subtle golden edge aura
    if (world.slowMoTimer > 0 && gameState === 'playing') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.42)';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, W - 8, H - 8);
    }

    // Floating pickup texts
    for (const ft of world.floatingTexts) {
      const p = viewMode === 'topdown' ? projectTopDown(ft.x, ft.z) : project3D(ft.x, ft.z, cam3D);
      const drawY = isCockpit ? Math.min(p.y, 240) : p.y;
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = '800 18px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090d16';
      ctx.fillText(ft.text, p.x + 1.5, drawY + 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, p.x, drawY);
      ctx.restore();
    }

    ctx.restore();

    // True real-time Optical Bloom + Filmic Contrast & Color Grading Post-Processing Pass
    if (bloomCtx && bloomCanvas && typeof ctx.drawImage === 'function') {
      try {
        bloomCtx.clearRect(0, 0, bloomCanvas.width, bloomCanvas.height);
        bloomCtx.drawImage(canvas, 0, 0, bloomCanvas.width, bloomCanvas.height);
        ctx.save();
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

        // 1. Soft Optical Highlight Bloom (screen blend)
        ctx.globalCompositeOperation = 'screen';
        const bloomAlpha = world.nitroActive
          ? 0.38
          : lighting.isNight || lighting.isSunset
          ? 0.30
          : isChill
          ? 0.25
          : 0.20;
        ctx.globalAlpha = bloomAlpha;
        if ('filter' in ctx) ctx.filter = 'blur(8px) brightness(1.16) saturate(1.18)';
        ctx.drawImage(bloomCanvas, 0, 0, W, H);
        if ('filter' in ctx) ctx.filter = 'none';

        // 2. Subtle Filmic Micro-Contrast & Color Grading (soft-light blend)
        ctx.globalCompositeOperation = 'soft-light';
        ctx.globalAlpha = lighting.isNight ? 0.16 : 0.12;
        const gradeGrad = ctx.createLinearGradient(0, 0, 0, H);
        if (lighting.isSunset) {
          gradeGrad.addColorStop(0, '#fb923c');
          gradeGrad.addColorStop(0.55, '#c084fc');
          gradeGrad.addColorStop(1, '#1e1b4b');
        } else if (lighting.isNight) {
          gradeGrad.addColorStop(0, '#38bdf8');
          gradeGrad.addColorStop(0.5, '#1e293b');
          gradeGrad.addColorStop(1, '#020617');
        } else {
          gradeGrad.addColorStop(0, '#fef9c3');
          gradeGrad.addColorStop(0.55, '#bae6fd');
          gradeGrad.addColorStop(1, '#0f172a');
        }
        ctx.fillStyle = gradeGrad;
        ctx.fillRect(0, 0, W, H);

        // 3. Dynamic High-Speed Peripheral Lens Vignette
        const speedVig = gameState === 'playing' ? Math.min(0.32, Math.max(0, (world.effectiveSpeed - 650) / 1400) * 0.28) : 0;
        if (speedVig > 0.02) {
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          const vg = ctx.createRadialGradient(W * 0.5, H * 0.52, W * 0.32, W * 0.5, H * 0.52, W * 0.68);
          vg.addColorStop(0, 'rgba(0, 0, 0, 0)');
          vg.addColorStop(1, world.nitroActive ? `rgba(14, 165, 233, ${speedVig * 0.85})` : `rgba(2, 6, 23, ${speedVig})`);
          ctx.fillStyle = vg;
          ctx.fillRect(0, 0, W, H);
        }

        ctx.restore();
      } catch {}
    }
  }

  // --- Main Loop ---
  let lastTs = performance.now();
  let frameErrorCount = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    try {
      update(dt);
      render();
    } catch (err) {
      // Never let a single bad frame freeze or blank out the whole game loop
      if (frameErrorCount++ < 5) console.error('Frame error:', err);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  // --- Event Listeners ---
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }

    const wasDown = !!keys[e.code];
    keys[e.code] = true;

    if (!wasDown) {
      if (e.code === 'KeyV') {
        toggleCamera();
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        if (gameState === 'playing') pauseGame();
        else if (gameState === 'paused') resumeGame();
      } else if (e.code === 'KeyM') {
        Audio.setMuted(!Audio.muted);
        btnMute.textContent = Audio.muted ? '🔇' : '🔊';
      } else if (e.code === 'KeyN') {
        if (gameState === 'playing' && settings.mode === 'chill') {
          Audio.nextChillTrack();
        }
      } else if (e.code === 'KeyT') {
        if (gameState === 'playing' && settings.mode === 'chill') {
          toggleAutoPilot();
        }
      } else if (e.code === 'KeyC') {
        if (gameState === 'playing' && settings.mode === 'chill') {
          togglePhotoMode();
        }
      } else if (e.code === 'KeyG') {
        if (gameState === 'playing' && getResolvedMapId() === 'vietnam' && window.GameVietnam) {
          skipToNextVietnamProvince();
        }
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        activateNitro();
      } else if (e.code === 'BracketLeft' || e.code === 'BracketRight') {
        if (gameState === 'playing' && settings.mode === 'chill') {
          const delta = e.code === 'BracketRight' ? 30 : -30;
          chillBaseSpeed = Math.max(110, Math.min(680, chillBaseSpeed + delta));
          if (chillSpeedSlider) chillSpeedSlider.value = String(chillBaseSpeed);
          showToast('🚗 Tốc độ Chill: ' + Math.round(chillBaseSpeed * 0.42) + ' km/h');
        }
      } else if (e.code === 'Space' || e.code === 'KeyH') {
        handleActionButton();
      }
    }
    updateJoystickVisualizer();
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    updateJoystickVisualizer();
  });

  btnConnectSerial.addEventListener('click', connectSerial);
  btnToggleCamera.addEventListener('click', toggleCamera);

  btnMute.addEventListener('click', () => {
    Audio.ensureContext();
    Audio.setMuted(!Audio.muted);
    btnMute.textContent = Audio.muted ? '🔇' : '🔊';
  });

  volumeSlider.addEventListener('input', (e) => {
    Audio.ensureContext();
    const vol = Number(e.target.value) / 100;
    Audio.setVolume(vol);
    if (Audio.muted && vol > 0) {
      Audio.setMuted(false);
      btnMute.textContent = '🔊';
    }
  });

  // 4-Channel Audio Mixer popover wiring (Music, Engine/Exhaust, Nitro, SFX)
  const btnAudioMixer = document.getElementById('btnAudioMixer');
  const btnCloseMixer = document.getElementById('btnCloseMixer');
  const audioMixerPanel = document.getElementById('audioMixerPanel');
  const musicVolSlider = document.getElementById('musicVolSlider');
  const engineVolSlider = document.getElementById('engineVolSlider');
  const nitroVolSlider = document.getElementById('nitroVolSlider');
  const ambientVolSlider = document.getElementById('ambientVolSlider');
  const sfxVolSlider = document.getElementById('sfxVolSlider');
  const musicVolVal = document.getElementById('musicVolVal');
  const engineVolVal = document.getElementById('engineVolVal');
  const nitroVolVal = document.getElementById('nitroVolVal');
  const ambientVolVal = document.getElementById('ambientVolVal');
  const sfxVolVal = document.getElementById('sfxVolVal');

  function saveAudioMix() {
    try {
      localStorage.setItem(AUDIO_MIX_KEY, JSON.stringify({
        music: musicVolSlider ? Number(musicVolSlider.value) : 65,
        engine: engineVolSlider ? Number(engineVolSlider.value) : 60,
        nitro: nitroVolSlider ? Number(nitroVolSlider.value) : 80,
        ambient: ambientVolSlider ? Number(ambientVolSlider.value) : 65,
        sfx: sfxVolSlider ? Number(sfxVolSlider.value) : 85,
      }));
    } catch {}
  }

  function applyAudioMixFromStorage() {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_MIX_KEY) || 'null');
      if (saved) {
        if (musicVolSlider && typeof saved.music === 'number') musicVolSlider.value = String(saved.music);
        if (engineVolSlider && typeof saved.engine === 'number') engineVolSlider.value = String(saved.engine);
        if (nitroVolSlider && typeof saved.nitro === 'number') nitroVolSlider.value = String(saved.nitro);
        if (ambientVolSlider && typeof saved.ambient === 'number') ambientVolSlider.value = String(saved.ambient);
        if (sfxVolSlider && typeof saved.sfx === 'number') sfxVolSlider.value = String(saved.sfx);
      }
    } catch {}
    if (musicVolSlider) {
      Audio.setMusicVolume(Number(musicVolSlider.value) / 100);
      if (musicVolVal) musicVolVal.textContent = musicVolSlider.value + '%';
    }
    if (engineVolSlider) {
      Audio.setEngineVolume(Number(engineVolSlider.value) / 100);
      if (engineVolVal) engineVolVal.textContent = engineVolSlider.value + '%';
    }
    if (nitroVolSlider) {
      Audio.setNitroVolume(Number(nitroVolSlider.value) / 100);
      if (nitroVolVal) nitroVolVal.textContent = nitroVolSlider.value + '%';
    }
    if (ambientVolSlider) {
      Audio.setAmbientVolume(Number(ambientVolSlider.value) / 100);
      if (ambientVolVal) ambientVolVal.textContent = ambientVolSlider.value + '%';
    }
    if (sfxVolSlider) {
      Audio.setSfxVolume(Number(sfxVolSlider.value) / 100);
      if (sfxVolVal) sfxVolVal.textContent = sfxVolSlider.value + '%';
    }
  }

  if (btnAudioMixer && audioMixerPanel) {
    btnAudioMixer.addEventListener('click', () => {
      Audio.ensureContext();
      audioMixerPanel.classList.toggle('hidden');
    });
  }
  if (btnCloseMixer && audioMixerPanel) {
    btnCloseMixer.addEventListener('click', () => {
      audioMixerPanel.classList.add('hidden');
    });
  }
  if (musicVolSlider) {
    musicVolSlider.addEventListener('input', (e) => {
      Audio.ensureContext();
      Audio.setMusicVolume(Number(e.target.value) / 100);
      if (musicVolVal) musicVolVal.textContent = e.target.value + '%';
      saveAudioMix();
    });
  }
  if (engineVolSlider) {
    engineVolSlider.addEventListener('input', (e) => {
      Audio.ensureContext();
      Audio.setEngineVolume(Number(e.target.value) / 100);
      if (engineVolVal) engineVolVal.textContent = e.target.value + '%';
      saveAudioMix();
    });
  }
  if (nitroVolSlider) {
    nitroVolSlider.addEventListener('input', (e) => {
      Audio.ensureContext();
      Audio.setNitroVolume(Number(e.target.value) / 100);
      if (nitroVolVal) nitroVolVal.textContent = e.target.value + '%';
      saveAudioMix();
    });
  }
  if (ambientVolSlider) {
    ambientVolSlider.addEventListener('input', (e) => {
      Audio.ensureContext();
      Audio.setAmbientVolume(Number(e.target.value) / 100);
      if (ambientVolVal) ambientVolVal.textContent = e.target.value + '%';
      saveAudioMix();
    });
  }
  if (sfxVolSlider) {
    sfxVolSlider.addEventListener('input', (e) => {
      Audio.ensureContext();
      Audio.setSfxVolume(Number(e.target.value) / 100);
      if (sfxVolVal) sfxVolVal.textContent = e.target.value + '%';
      saveAudioMix();
    });
  }
  applyAudioMixFromStorage();

  btnPause.addEventListener('click', () => {
    if (gameState === 'playing') pauseGame();
    else if (gameState === 'paused') resumeGame();
  });

  function updateAutoMusicButtonUI() {
    if (!btnToggleAutoMusic) return;
    const enabled = Audio.getAutoSwitchMusic();
    btnToggleAutoMusic.textContent = enabled ? '🔁 Tự đổi: Bật' : '🔂 Lặp bài';
    btnToggleAutoMusic.classList.toggle('active', enabled);
  }

  function updateAutoPilotButtonUI() {
    if (!btnToggleAutoPilot) return;
    btnToggleAutoPilot.textContent = settings.autoPilot ? '🤖 Tự lái: Bật' : '🤖 Tự lái: Tắt';
    btnToggleAutoPilot.classList.toggle('active', settings.autoPilot);
  }

  function toggleAutoPilot() {
    settings.autoPilot = !settings.autoPilot;
    updateAutoPilotButtonUI();
    Audio.playClick();
    showToast(settings.autoPilot ? '🤖 Chế độ Tự động lái: BẬT (Gạt tay để can thiệp)' : '🤖 Chế độ Tự động lái: TẮT');
  }

  if (btnToggleAutoPilot) {
    btnToggleAutoPilot.addEventListener('click', toggleAutoPilot);
  }

  // Paint customizer & Garage unlock wiring
  const paintContainer = document.getElementById('paintOptions');
  function updateGarageUI() {
    if (menuCoins) menuCoins.textContent = Math.floor(garage.coins).toLocaleString('vi-VN');
    const hyperUnlocked = garage.unlockedVehicles.includes('hypercar');
    if (hypercarLockTag) hypercarLockTag.classList.toggle('hidden', hyperUnlocked);
    if (cardHypercar) cardHypercar.classList.toggle('locked', !hyperUnlocked);

    if (paintContainer) {
      paintContainer.querySelectorAll('.paint-dot.special-paint').forEach((btn) => {
        const val = btn.dataset.value;
        const unlocked = garage.unlockedPaints.includes(val);
        btn.classList.toggle('locked', !unlocked);
      });
    }

    const nitroCost = garage.nitroLv >= 3 ? 'MAX' : (150 * garage.nitroLv) + '🪙';
    const accelCost = garage.accelLv >= 3 ? 'MAX' : (150 * garage.accelLv) + '🪙';
    if (nitroLvText) nitroLvText.textContent = String(garage.nitroLv);
    if (nitroCostText) nitroCostText.textContent = nitroCost;
    if (btnUpgradeNitro) btnUpgradeNitro.disabled = garage.nitroLv >= 3;
    if (accelLvText) accelLvText.textContent = String(garage.accelLv);
    if (accelCostText) accelCostText.textContent = accelCost;
    if (btnUpgradeAccel) btnUpgradeAccel.disabled = garage.accelLv >= 3;

    if (chkTwoWay) chkTwoWay.checked = !!settings.twoWay;
    if (joySensSlider) joySensSlider.value = String(garage.joySens || 1.0);
    if (joySensVal) joySensVal.textContent = Number(garage.joySens || 1.0).toFixed(1) + 'x';
    if (joyDeadSlider) joyDeadSlider.value = String(garage.joyDead || 0.08);
    if (joyDeadVal) joyDeadVal.textContent = Math.round((garage.joyDead || 0.08) * 100) + '%';
  }

  if (paintContainer) {
    paintContainer.querySelectorAll('.paint-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value || 'default';
        const cost = Number(btn.dataset.cost || 0);
        if (cost > 0 && !garage.unlockedPaints.includes(val)) {
          if (garage.coins >= cost) {
            garage.coins -= cost;
            garage.unlockedPaints.push(val);
            saveGarage();
            Audio.playMissionComplete();
            showToast(`🎨 Đã mở khóa màu sơn đặc biệt! (-${cost}🪙)`);
            updateGarageUI();
          } else {
            Audio.playGentleBump();
            showToast(`🔒 Cần ${cost}🪙 để mở khóa màu sơn này (Hiện có ${garage.coins}🪙)`);
            return;
          }
        } else {
          Audio.playClick();
        }
        paintContainer.querySelectorAll('.paint-dot').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        settings.paint = val;
      });
    });
  }

  if (btnUpgradeNitro) {
    btnUpgradeNitro.addEventListener('click', () => {
      if (garage.nitroLv >= 3) return;
      const cost = 150 * garage.nitroLv;
      if (garage.coins >= cost) {
        garage.coins -= cost;
        garage.nitroLv += 1;
        saveGarage();
        Audio.playMissionComplete();
        showToast(`🔥 Nâng cấp Bình Nitro lên Lv.${garage.nitroLv}!`);
        updateGarageUI();
      } else {
        Audio.playGentleBump();
        showToast(`🔒 Cần ${cost}🪙 để nâng cấp Bình Nitro!`);
      }
    });
  }

  if (btnUpgradeAccel) {
    btnUpgradeAccel.addEventListener('click', () => {
      if (garage.accelLv >= 3) return;
      const cost = 150 * garage.accelLv;
      if (garage.coins >= cost) {
        garage.coins -= cost;
        garage.accelLv += 1;
        saveGarage();
        Audio.playMissionComplete();
        showToast(`⚡ Nâng cấp Tăng tốc lên Lv.${garage.accelLv}!`);
        updateGarageUI();
      } else {
        Audio.playGentleBump();
        showToast(`🔒 Cần ${cost}🪙 để nâng cấp Tăng tốc!`);
      }
    });
  }

  if (chkTwoWay) {
    chkTwoWay.addEventListener('change', (e) => {
      Audio.playClick();
      settings.twoWay = !!e.target.checked;
      garage.twoWay = settings.twoWay;
      saveGarage();
    });
  }

  if (joySensSlider) {
    joySensSlider.addEventListener('input', (e) => {
      garage.joySens = Number(e.target.value) || 1.0;
      if (joySensVal) joySensVal.textContent = garage.joySens.toFixed(1) + 'x';
      saveGarage();
    });
  }

  if (joyDeadSlider) {
    joyDeadSlider.addEventListener('input', (e) => {
      garage.joyDead = Number(e.target.value) || 0.08;
      if (joyDeadVal) joyDeadVal.textContent = Math.round(garage.joyDead * 100) + '%';
      saveGarage();
    });
  }

  if (btnPhotoMode) btnPhotoMode.addEventListener('click', () => togglePhotoMode());
  if (btnSavePhoto) btnSavePhoto.addEventListener('click', savePhotoPNG);
  if (btnExitPhoto) btnExitPhoto.addEventListener('click', () => togglePhotoMode(true));

  function skipToNextVietnamProvince() {
    if (!window.GameVietnam || getResolvedMapId() !== 'vietnam') return;
    const cur = window.GameVietnam.getSegmentAtDistance(world.vnDist);
    world.vnDist = window.GameVietnam.getNextProvinceStartDist(cur.seg.provIdx) + 1;
    world.vnSegIndex = -1;
    world.vnSpawnedLmIdx = -1;
    Audio.playClick();
  }
  if (btnNextProvince) {
    btnNextProvince.addEventListener('click', skipToNextVietnamProvince);
  }

  // Underglow Neon selector wiring
  const underglowContainer = document.getElementById('underglowOptions');
  if (underglowContainer) {
    underglowContainer.querySelectorAll('.paint-dot').forEach((btn) => {
      btn.classList.toggle('selected', (btn.dataset.value || 'none') === settings.underglow);
      btn.addEventListener('click', () => {
        Audio.playClick();
        underglowContainer.querySelectorAll('.paint-dot').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        settings.underglow = btn.dataset.value || 'none';
        garage.underglow = settings.underglow;
        saveGarage();
      });
    });
  }

  // Direct Music Playlist selector wiring (10 Chill Lo-Fi / 10 Arcade Synthwave tracks)
  const musicPlaylistSelect = document.getElementById('musicPlaylistSelect');
  function refreshPlaylistDropdown() {
    if (!musicPlaylistSelect || !Audio.getTrackList) return;
    const mode = settings.mode === 'chill' ? 'chill' : 'arcade';
    const tracks = Audio.getTrackList(mode);
    if (!Array.isArray(tracks)) return;
    const curIdx = Audio.getCurrentTrackIndex(mode);
    musicPlaylistSelect.innerHTML = tracks
      .map((t) => `<option value="${t.index}">${mode === 'chill' ? '🎧' : '⚡'} ${t.index + 1}. ${t.name}</option>`)
      .join('');
    musicPlaylistSelect.value = String(curIdx);
  }
  if (musicPlaylistSelect) {
    refreshPlaylistDropdown();
    musicPlaylistSelect.addEventListener('change', (e) => {
      Audio.ensureContext();
      const mode = settings.mode === 'chill' ? 'chill' : 'arcade';
      const idx = Number(e.target.value) || 0;
      const name = Audio.selectTrack(mode, idx);
      if (chillTrackName && mode === 'chill') chillTrackName.textContent = name;
      showToast('🎼 Đang phát: ' + name);
    });
  }

  btnBackMenu.addEventListener('click', returnToMenu);
  if (chillSpeedSlider) {
    chillSpeedSlider.addEventListener('input', (e) => {
      chillBaseSpeed = Math.max(110, Math.min(680, Number(e.target.value) || 230));
    });
  }
  if (btnToggleAutoMusic) {
    btnToggleAutoMusic.addEventListener('click', () => {
      Audio.playClick();
      const enabled = Audio.toggleAutoSwitchMusic();
      updateAutoMusicButtonUI();
      if (gameState === 'playing' && settings.mode === 'chill') {
        showToast(enabled ? '🔁 Tự động đổi nhạc (~1 phút/bài)' : '🔂 Đang lặp lại bài hiện tại');
      }
    });
  }
  if (btnNextTrack) {
    btnNextTrack.addEventListener('click', () => {
      if (gameState === 'playing' && settings.mode === 'chill') {
        Audio.playClick();
        Audio.nextChillTrack();
      }
    });
  }
  Audio.setOnTrackChange((trackName) => {
    if (chillTrackName) chillTrackName.textContent = trackName;
    if (gameState === 'playing' && settings.mode === 'chill') {
      showToast('🎵 Đang phát: ' + trackName);
    }
  });
  document.getElementById('btnStartGame').addEventListener('click', startGame);
  document.getElementById('btnResume').addEventListener('click', resumeGame);
  document.getElementById('btnPauseCamera').addEventListener('click', toggleCamera);
  document.getElementById('btnPauseMenu').addEventListener('click', returnToMenu);
  document.getElementById('btnRestart').addEventListener('click', startGame);
  document.getElementById('btnGameOverMenu').addEventListener('click', returnToMenu);

  // Boot
  wireOptionGroup('modeOptions', 'mode');
  wireOptionGroup('mapOptions', 'map');
  wireOptionGroup('vehicleOptions', 'vehicle');
  wireOptionGroup('seasonOptions', 'season');
  wireOptionGroup('cameraOptions', 'camera');

  // Intercept Hypercar click to unlock with 450 coins if locked
  if (cardHypercar) {
    cardHypercar.addEventListener('click', (e) => {
      if (!garage.unlockedVehicles.includes('hypercar')) {
        if (garage.coins >= 450) {
          garage.coins -= 450;
          garage.unlockedVehicles.push('hypercar');
          saveGarage();
          Audio.playMissionComplete();
          showToast('⚡ Đã mở khóa Siêu xe F1 V10! (-450🪙)');
          updateGarageUI();
        } else {
          e.stopImmediatePropagation();
          Audio.playGentleBump();
          showToast(`🔒 Cần 450🪙 để mở khóa Siêu xe F1 (Hiện có ${garage.coins}🪙)`);
          // Revert visual selection back to current vehicle
          const vCont = document.getElementById('vehicleOptions');
          if (vCont) {
            vCont.querySelectorAll('.card-option').forEach((b) => {
              b.classList.toggle('selected', b.dataset.value === settings.vehicle);
            });
          }
        }
      }
    }, true);
  }

  menuHighScore.textContent = Math.floor(highScore).toLocaleString('vi-VN');
  updateGarageUI();
  updateCameraButtonLabel();
  updateAutoMusicButtonUI();
  updateAutoPilotButtonUI();
  initWeatherParticles();
  initProps();
  requestAnimationFrame(frame);
})();
