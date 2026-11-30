(function () {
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
    },
  };

  function adjustHex(hex, amt) {
    if (!hex || typeof hex !== 'string') return '#334155';
    if (hex === 'chrome') return amt >= 0 ? '#f8fafc' : '#64748b';
    if (hex === 'rainbow') return amt >= 0 ? '#38bdf8' : '#a855f7';
    if (hex === 'matte_neon') return amt >= 0 ? '#22d3ee' : '#0f172a';
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + amt));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (num & 255) + amt));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function makeMetallicGrad(ctx, x0, y0, x1, y1, baseHex) {
    // 7-stop automotive clearcoat metallic paint shader + special Garage finishes
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    if (baseHex === 'chrome') {
      g.addColorStop(0, '#334155');
      g.addColorStop(0.18, '#cbd5e1');
      g.addColorStop(0.36, '#ffffff');
      g.addColorStop(0.50, '#94a3b8');
      g.addColorStop(0.68, '#f8fafc');
      g.addColorStop(0.86, '#64748b');
      g.addColorStop(1, '#1e293b');
      return g;
    }
    if (baseHex === 'rainbow') {
      g.addColorStop(0, '#ec4899');
      g.addColorStop(0.22, '#f59e0b');
      g.addColorStop(0.45, '#10b981');
      g.addColorStop(0.68, '#38bdf8');
      g.addColorStop(0.88, '#a855f7');
      g.addColorStop(1, '#f43f5e');
      return g;
    }
    if (baseHex === 'matte_neon') {
      g.addColorStop(0, '#22d3ee');
      g.addColorStop(0.08, '#0f172a');
      g.addColorStop(0.5, '#1e293b');
      g.addColorStop(0.92, '#0f172a');
      g.addColorStop(1, '#38bdf8');
      return g;
    }
    g.addColorStop(0, adjustHex(baseHex, -62));
    g.addColorStop(0.16, adjustHex(baseHex, -12));
    g.addColorStop(0.32, adjustHex(baseHex, 34));
    g.addColorStop(0.46, adjustHex(baseHex, 68));
    g.addColorStop(0.54, adjustHex(baseHex, 18));
    g.addColorStop(0.82, adjustHex(baseHex, -22));
    g.addColorStop(1, adjustHex(baseHex, -66));
    return g;
  }

  function fillRoundRect(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
  }

  function drawGlassWithGlare(ctx, x, y, w, h, r) {
    const glassGrad = ctx.createLinearGradient(x, y, x, y + h);
    glassGrad.addColorStop(0, '#1e3a5f');
    glassGrad.addColorStop(0.35, '#0f172a');
    glassGrad.addColorStop(0.75, '#1e293b');
    glassGrad.addColorStop(1, '#020617');
    ctx.fillStyle = glassGrad;
    fillRoundRect(ctx, x, y, w, h, r);

    // Crisp double diagonal sky reflection glare streaks + top bezel highlight
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.12, y);
    ctx.lineTo(x + w * 0.32, y);
    ctx.lineTo(x + w * 0.12, y + h);
    ctx.lineTo(x - w * 0.06, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.42, y);
    ctx.lineTo(x + w * 0.50, y);
    ctx.lineTo(x + w * 0.30, y + h);
    ctx.lineTo(x + w * 0.22, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawSideMirrors(ctx, w, y, color) {
    ctx.fillStyle = adjustHex(color, -25);
    fillRoundRect(ctx, -w * 0.57, y, w * 0.1, w * 0.08, 2);
    fillRoundRect(ctx, w * 0.47, y, w * 0.1, w * 0.08, 2);
  }

  function drawHeadlightConesTopDown(ctx, w, h, alpha) {
    ctx.save();
    const beamH = h * 3.0;
    const drawBeam = (bx) => {
      const grad = ctx.createLinearGradient(bx, -h * 0.45, bx, -h * 0.45 - beamH);
      grad.addColorStop(0, `rgba(254, 249, 195, ${0.62 * alpha})`);
      grad.addColorStop(0.45, `rgba(254, 243, 199, ${0.22 * alpha})`);
      grad.addColorStop(1, 'rgba(254, 249, 195, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(bx - 3.5, -h * 0.46);
      ctx.lineTo(bx - w * 0.65, -h * 0.46 - beamH);
      ctx.lineTo(bx + w * 0.65, -h * 0.46 - beamH);
      ctx.lineTo(bx + 3.5, -h * 0.46);
      ctx.closePath();
      ctx.fill();
    };
    drawBeam(-w * 0.3);
    drawBeam(w * 0.3);
    ctx.restore();
  }

  function drawHeadlightConesChase(ctx, w, h, alpha) {
    ctx.save();
    const beamH = h * 2.5;
    const grad = ctx.createLinearGradient(0, -h * 0.25, 0, -h * 0.25 - beamH);
    grad.addColorStop(0, `rgba(254, 249, 195, ${0.46 * alpha})`);
    grad.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-w * 0.38, -h * 0.22);
    ctx.lineTo(-w * 1.25, -h * 0.25 - beamH);
    ctx.lineTo(w * 1.25, -h * 0.25 - beamH);
    ctx.lineTo(w * 0.38, -h * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawShieldAura(ctx, w, h) {
    const t = performance.now() * 0.004;
    const rx = w * 0.84 + Math.sin(t) * 2.5;
    const ry = h * 0.68 + Math.cos(t) * 2.5;
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.92)';
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.68)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx + 4, ry + 4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawPlayerVehicle(ctx, vehicleId, x, y, w, h, viewMode, opts) {
    const baseV = VEHICLES[vehicleId] || VEHICLES.sport;
    const o = opts || {};
    const v = o.paintColor && o.paintColor !== 'default' ? { ...baseV, color: o.paintColor } : baseV;

    if (o.invulnBlink && Math.floor(performance.now() / 85) % 2 === 0) {
      return;
    }

    ctx.save();
    ctx.translate(x, y);
    const tiltAngle = (o.tilt || 0) * (viewMode === 'topdown' ? 0.14 : 0.1);
    ctx.rotate(tiltAngle);

    const hlAlpha = o.headlightAlpha || 0.7;
    const sunShift = (o.sunOffsetX || 0) * w * 0.28;

    if (viewMode === 'topdown') {
      if (o.headlightsOn) {
        drawHeadlightConesTopDown(ctx, w, h, hlAlpha);
      }

      // Soft sun-directional ambient occlusion ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      fillRoundRect(ctx, -w / 2 + 4 + sunShift, -h / 2 + 5, w, h, 10);

      // Customizable Underglow Neon Aura (Top-Down)
      if (o.underglow && o.underglow !== 'none') {
        const ugCol = o.underglow === 'rainbow'
          ? `hsl(${Math.floor(((o.timeSec || 0) * 110) % 360)}, 95%, 60%)`
          : o.underglow;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.shadowColor = ugCol;
        ctx.shadowBlur = 18;
        ctx.strokeStyle = ugCol;
        ctx.lineWidth = 4;
        ctx.strokeRect(-w * 0.48, -h * 0.46, w * 0.96, h * 0.92);
        ctx.restore();
      }

      if (vehicleId === 'moto') {
        // Front & rear rubber tires
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.22, -h * 0.49, w * 0.44, h * 0.22, 4);
        fillRoundRect(ctx, -w * 0.26, h * 0.27, w * 0.52, h * 0.22, 4);

        // Dual chrome exhaust pipes
        ctx.fillStyle = '#94a3b8';
        fillRoundRect(ctx, -w * 0.4, h * 0.18, w * 0.14, h * 0.28, 2);
        fillRoundRect(ctx, w * 0.26, h * 0.18, w * 0.14, h * 0.28, 2);

        // Metallic bike fairing + fuel tank
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.36, 0, w * 0.36, 0, v.color);
        fillRoundRect(ctx, -w * 0.36, -h * 0.35, w * 0.72, h * 0.66, 8);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.06, -h * 0.33, w * 0.12, h * 0.26);

        // Front windshield fairing
        drawGlassWithGlare(ctx, -w * 0.24, -h * 0.38, w * 0.48, h * 0.12, 4);

        // Handlebars & grips
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-w * 0.56, -h * 0.21, w * 1.12, 3.5);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.58, -h * 0.22, w * 0.14, 5);
        ctx.fillRect(w * 0.44, -h * 0.22, w * 0.14, 5);

        // Rider leather jacket + arms + helmet with glossy visor
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.46, -h * 0.06, w * 0.92, h * 0.28, 8);
        ctx.fillStyle = '#334155';
        fillRoundRect(ctx, -w * 0.38, -h * 0.02, w * 0.76, h * 0.16, 5);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, h * 0.04, w * 0.29, 0, Math.PI * 2);
        ctx.fill();
        // Helmet visor
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(0, h * 0.01, w * 0.23, Math.PI * 1.15, Math.PI * 1.85);
        ctx.fill();

        // Tail LED
        ctx.fillStyle = o.braking ? '#ff1e42' : '#ef4444';
        ctx.fillRect(-w * 0.16, h * 0.43, w * 0.32, 3.5);
      } else {
        // 4 Wide Tires with subtle rim glint
        ctx.fillStyle = '#090d16';
        const ww = w * 0.16;
        const wh = h * 0.2;
        fillRoundRect(ctx, -w / 2 - 2.5, -h * 0.35, ww, wh, 3);
        fillRoundRect(ctx, w / 2 - ww + 2.5, -h * 0.35, ww, wh, 3);
        fillRoundRect(ctx, -w / 2 - 2.5, h * 0.15, ww, wh, 3);
        fillRoundRect(ctx, w / 2 - ww + 2.5, h * 0.15, ww, wh, 3);

        // Side-view mirrors
        drawSideMirrors(ctx, w, -h * 0.2, v.color);

        // Metallic main chassis
        ctx.fillStyle = makeMetallicGrad(ctx, -w / 2, 0, w / 2, 0, v.color);
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, vehicleId === 'classic' ? 14 : 9);

        // Subtle hood & side contour lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.3, -h * 0.44);
        ctx.lineTo(-w * 0.26, -h * 0.26);
        ctx.moveTo(w * 0.3, -h * 0.44);
        ctx.lineTo(w * 0.26, -h * 0.26);
        ctx.stroke();

        if (vehicleId === 'sport') {
          // Twin racing stripes + hood vent
          ctx.fillStyle = v.accent;
          ctx.fillRect(-w * 0.13, -h * 0.49, w * 0.085, h * 0.98);
          ctx.fillRect(w * 0.045, -h * 0.49, w * 0.085, h * 0.98);
          ctx.fillStyle = '#0f172a';
          fillRoundRect(ctx, -w * 0.14, -h * 0.39, w * 0.28, h * 0.07, 2);

          // Dual chrome exhausts
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(-w * 0.28, h * 0.47, w * 0.1, 4);
          ctx.fillRect(w * 0.18, h * 0.47, w * 0.1, 4);
        } else if (vehicleId === 'classic') {
          // Chrome hood ornament line + front/rear chrome bumpers
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(-1.5, -h * 0.47, 3, h * 0.22);
          fillRoundRect(ctx, -w * 0.44, -h * 0.51, w * 0.88, 3.5, 2);
          fillRoundRect(ctx, -w * 0.44, h * 0.475, w * 0.88, 3.5, 2);
          // Cream roof
          ctx.fillStyle = v.accent;
          fillRoundRect(ctx, -w * 0.37, -h * 0.14, w * 0.74, h * 0.38, 8);
        } else if (vehicleId === 'suv') {
          // Roof panel + crossbars + spare tire peeking at rear
          ctx.fillStyle = adjustHex(v.color, 18);
          fillRoundRect(ctx, -w * 0.39, -h * 0.16, w * 0.78, h * 0.52, 6);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.strokeRect(-w * 0.33, -h * 0.12, w * 0.66, h * 0.42);
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(-w * 0.33, h * 0.02, w * 0.66, 2.5);
          ctx.fillRect(-w * 0.33, h * 0.16, w * 0.66, 2.5);
          ctx.fillStyle = '#0f172a';
          fillRoundRect(ctx, -w * 0.18, h * 0.46, w * 0.36, 5, 2);
        } else if (vehicleId === 'hypercar') {
          // Front F1 carbon aero splitter + central dorsal fin + neon aero edge accents
          ctx.fillStyle = '#090d16';
          fillRoundRect(ctx, -w * 0.54, -h * 0.52, w * 1.08, h * 0.1, 2);
          ctx.fillStyle = v.accent;
          ctx.fillRect(-w * 0.52, -h * 0.51, w * 1.04, 2.2);
          // Sculpted sidepod intakes
          ctx.fillStyle = '#0f172a';
          fillRoundRect(ctx, -w * 0.44, -h * 0.12, w * 0.14, h * 0.34, 3);
          fillRoundRect(ctx, w * 0.3, -h * 0.12, w * 0.14, h * 0.34, 3);
          // Central F1 dorsal shark-fin spine
          ctx.fillStyle = v.accent;
          ctx.fillRect(-1.5, -h * 0.44, 3, h * 0.86);
        }

        // Front & rear windshields with glare
        drawGlassWithGlare(ctx, -w * 0.36, -h * 0.25, w * 0.72, h * 0.16, 4);
        drawGlassWithGlare(ctx, -w * 0.32, h * 0.19, w * 0.64, h * 0.12, 3);

        // Carbon-fiber rear wing for Sport / Hypercar (over rear deck)
        if (vehicleId === 'sport' || vehicleId === 'hypercar') {
          ctx.fillStyle = '#0f172a';
          const wingW = vehicleId === 'hypercar' ? w * 1.12 : w * 0.98;
          fillRoundRect(ctx, -wingW / 2, h * 0.38, wingW, h * 0.1, 2);
          ctx.fillStyle = vehicleId === 'hypercar' ? v.accent : '#334155';
          ctx.fillRect(-wingW * 0.48, h * 0.40, wingW * 0.96, 2.2);
        }

        // Headlights
        ctx.fillStyle = o.headlightsOn ? '#fef9c3' : '#e2e8f0';
        fillRoundRect(ctx, -w * 0.4, -h * 0.495, w * 0.2, 4.5, 1.5);
        fillRoundRect(ctx, w * 0.2, -h * 0.495, w * 0.2, 4.5, 1.5);

        // LED Taillights
        ctx.fillStyle = o.braking ? '#ff1e42' : '#dc2626';
        fillRoundRect(ctx, -w * 0.4, h * 0.45, w * 0.22, 4, 1.5);
        fillRoundRect(ctx, w * 0.18, h * 0.45, w * 0.22, 4, 1.5);
      }
    } else {
      // CHASE 3D VIEW (detailed rear perspective)
      if (o.headlightsOn) {
        drawHeadlightConesChase(ctx, w, h, hlAlpha);
      }

      // Sun-directional ground shadow (leans left/right with sun angle!)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
      ctx.beginPath();
      ctx.ellipse(sunShift, h * 0.46, w * (0.58 + Math.abs(o.sunOffsetX || 0) * 0.14), h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Customizable Underglow Neon Pool directly on asphalt beneath player car (Chase 3D)
      if (o.underglow && o.underglow !== 'none') {
        const ugCol = o.underglow === 'rainbow'
          ? `hsl(${Math.floor(((o.timeSec || 0) * 110) % 360)}, 95%, 60%)`
          : o.underglow;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const ug = ctx.createRadialGradient(0, h * 0.44, 3, 0, h * 0.44, w * 0.78);
        ug.addColorStop(0, ugCol);
        ug.addColorStop(0.55, ugCol);
        ug.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.globalAlpha = o.headlightsOn ? 0.62 : 0.36;
        ctx.fillStyle = ug;
        ctx.beginPath();
        ctx.ellipse(0, h * 0.45, w * 0.74, h * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (vehicleId === 'moto') {
        // Wide rear sport tire
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.22, h * 0.06, w * 0.44, h * 0.4, 7);
        // Dual exhaust cans
        ctx.fillStyle = '#94a3b8';
        fillRoundRect(ctx, -w * 0.4, h * 0.08, w * 0.13, h * 0.24, 3);
        fillRoundRect(ctx, w * 0.27, h * 0.08, w * 0.13, h * 0.24, 3);
        // Fairing
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.36, 0, w * 0.36, 0, v.color);
        fillRoundRect(ctx, -w * 0.36, -h * 0.18, w * 0.72, h * 0.4, 10);
        // Rider jacket + shoulders + glossy helmet
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.42, -h * 0.35, w * 0.84, h * 0.34, 10);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-w * 0.28, -h * 0.31, w * 0.56, 4);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, -h * 0.43, w * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(-w * 0.16, -h * 0.44, w * 0.32, 3);

        ctx.fillStyle = o.braking ? '#ff1e42' : '#ef4444';
        fillRoundRect(ctx, -w * 0.15, h * 0.01, w * 0.3, 5, 2);
      } else {
        // Rear tires with inner wheel arches
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.49, h * 0.19, w * 0.19, h * 0.29, 4);
        fillRoundRect(ctx, w * 0.3, h * 0.19, w * 0.19, h * 0.29, 4);

        // Side mirrors
        drawSideMirrors(ctx, w, -h * 0.2, v.color);

        // Cabin / roof with metallic shading + glossy clearcoat sky-reflection arc
        const cabinH = vehicleId === 'suv' ? h * 0.52 : h * 0.42;
        const cabinBase = vehicleId === 'classic' ? v.accent : v.color;
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.38, 0, w * 0.38, 0, cabinBase);
        fillRoundRect(ctx, -w * 0.38, -cabinH * 0.9, w * 0.76, cabinH, 9);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        fillRoundRect(ctx, -w * 0.31, -cabinH * 0.87, w * 0.62, cabinH * 0.1, 4);

        // Rear glass with glare
        drawGlassWithGlare(ctx, -w * 0.31, -cabinH * 0.74, w * 0.62, cabinH * 0.52, 5);

        // Lower metallic body + rear bumper + diffuser
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.5, 0, w * 0.5, 0, v.color);
        fillRoundRect(ctx, -w * 0.5, -h * 0.08, w, h * 0.44, 8);

        ctx.fillStyle = vehicleId === 'classic' ? '#cbd5e1' : '#1e293b';
        fillRoundRect(ctx, -w * 0.48, h * 0.24, w * 0.96, h * 0.12, 4);

        // Dual chrome exhaust tips + Asphalt-style Nitro Boost Flames at high speed
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(-w * 0.31, h * 0.31, w * 0.055, 0, Math.PI * 2);
        ctx.arc(w * 0.31, h * 0.31, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(-w * 0.31, h * 0.31, w * 0.032, 0, Math.PI * 2);
        ctx.arc(w * 0.31, h * 0.31, w * 0.032, 0, Math.PI * 2);
        ctx.fill();

        const spd = o.speedRatio || 0;
        if ((spd > 0.52 || o.nitroActive) && !o.braking) {
          const fl = o.nitroActive ? 1.45 : (spd - 0.5) * 2.2;
          const flick = 0.8 + 0.35 * Math.sin((o.timeSec || 0) * 42);
          const fLen = h * (0.16 + 0.32 * fl) * flick;
          [-w * 0.31, w * 0.31].forEach((ex) => {
            const fGrad = ctx.createLinearGradient(ex, h * 0.31, ex, h * 0.31 + fLen);
            fGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
            fGrad.addColorStop(0.45, (o.nitroActive || spd > 0.78) ? 'rgba(56, 189, 248, 0.92)' : 'rgba(251, 146, 60, 0.82)');
            fGrad.addColorStop(0.8, o.nitroActive ? 'rgba(168, 85, 247, 0.55)' : 'rgba(56, 189, 248, 0.25)');
            fGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = fGrad;
            ctx.beginPath();
            ctx.moveTo(ex - w * 0.045, h * 0.31);
            ctx.lineTo(ex + w * 0.045, h * 0.31);
            ctx.lineTo(ex, h * 0.31 + fLen);
            ctx.closePath();
            ctx.fill();
          });
        }

        // Glossy clearcoat specular highlight strip + dynamic environment-mapped reflection sweep!
        const reflShift = -(o.tilt || 0) * w * 0.18;
        ctx.fillStyle = o.isSunset ? 'rgba(253, 186, 116, 0.36)' : 'rgba(255, 255, 255, 0.28)';
        fillRoundRect(ctx, -w * 0.38 + reflShift, -h * 0.06, w * 0.76, h * 0.045, 2);
        // Overhead streetlight / tunnel ceiling reflection sweeping smoothly across roof & rear deck!
        if (o.lightSweep && o.lightSweep > 0.05) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = `rgba(224, 242, 254, ${o.lightSweep * 0.34})`;
          const sy = -cabinH * 0.85 + (1 - o.lightSweep) * (cabinH + h * 0.22);
          fillRoundRect(ctx, -w * 0.34, sy, w * 0.68, h * 0.06, 2);
          ctx.restore();
        }
        ctx.strokeStyle = o.nitroActive ? 'rgba(125, 211, 252, 0.65)' : 'rgba(255, 255, 255, 0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, -h * 0.075);
        ctx.lineTo(w * 0.46, -h * 0.075);
        ctx.stroke();
        // Subtle alloy wheel lip / brake caliper glint + rear license plate + diffuser fins + High-Mount Third Brake Strip (CHMSL)
        ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
        ctx.fillRect(-w * 0.48, h * 0.26, 2.2, h * 0.14);
        ctx.fillRect(w * 0.46, h * 0.26, 2.2, h * 0.14);
        // Rear metallic license plate & vertical carbon diffuser strakes
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, -w * 0.11, h * 0.11, w * 0.22, h * 0.085, 1.5);
        ctx.fillStyle = '#0f172a';
        for (let df = -2; df <= 2; df++) {
          ctx.fillRect(df * w * 0.075 - 0.8, h * 0.26, 1.6, h * 0.09);
        }
        if (o.braking) {
          ctx.fillStyle = '#ff1e42';
          fillRoundRect(ctx, -w * 0.14, -cabinH * 0.72, w * 0.28, 3.2, 1.5);
        }

        if (vehicleId === 'sport' || vehicleId === 'hypercar') {
          // Racing stripes + raised carbon spoiler with struts
          ctx.fillStyle = v.accent;
          ctx.fillRect(-w * 0.12, -h * 0.08, w * 0.08, h * 0.32);
          ctx.fillRect(w * 0.04, -h * 0.08, w * 0.08, h * 0.32);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-w * 0.3, -h * 0.14, 4, h * 0.07);
          ctx.fillRect(w * 0.3 - 4, -h * 0.14, 4, h * 0.07);
          const spW = vehicleId === 'hypercar' ? w * 1.18 : w * 1.04;
          fillRoundRect(ctx, -spW / 2, -h * 0.21, spW, h * 0.075, 2);
          if (vehicleId === 'hypercar') {
            // Twin-deck F1 upper DRS wing + glowing central F1 rain/LED pulse light
            ctx.fillStyle = v.accent;
            ctx.fillRect(-spW * 0.48, -h * 0.21, spW * 0.96, 2.5);
            ctx.fillStyle = '#090d16';
            ctx.fillRect(-spW / 2, -h * 0.23, 3.5, h * 0.14);
            ctx.fillRect(spW / 2 - 3.5, -h * 0.23, 3.5, h * 0.14);
            ctx.fillStyle = Math.floor((o.timeSec || 0) * 6) % 2 === 0 ? '#ff2a4b' : '#fca5a5';
            ctx.fillRect(-w * 0.04, h * 0.26, w * 0.08, h * 0.06);
          }
        } else if (vehicleId === 'suv') {
          // Roof rack + rear spare tire with tread & alloy hub
          ctx.fillStyle = '#334155';
          ctx.fillRect(-w * 0.34, -cabinH * 0.96, w * 0.68, 3);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(0, h * 0.09, w * 0.18, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#cbd5e1';
          ctx.beginPath();
          ctx.arc(0, h * 0.09, w * 0.09, 0, Math.PI * 2);
          ctx.fill();
        }

        // License plate
        if (vehicleId !== 'suv') {
          ctx.fillStyle = '#f8fafc';
          fillRoundRect(ctx, -w * 0.13, h * 0.1, w * 0.26, h * 0.1, 2);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-w * 0.09, h * 0.14, w * 0.18, 2);
        }

        // Glowing LED Taillights + Asphalt horizontal light-streak bloom
        ctx.fillStyle = o.braking ? '#ff1e42' : '#ef4444';
        if (o.braking || o.headlightsOn) {
          ctx.shadowColor = '#ef4444';
          ctx.shadowBlur = o.braking ? 16 : 9;
        }
        if (vehicleId === 'classic') {
          ctx.beginPath();
          ctx.arc(-w * 0.36, h * 0.06, w * 0.075, 0, Math.PI * 2);
          ctx.arc(w * 0.36, h * 0.06, w * 0.075, 0, Math.PI * 2);
          ctx.fill();
        } else {
          fillRoundRect(ctx, -w * 0.45, -h * 0.01, w * 0.22, h * 0.12, 3);
          fillRoundRect(ctx, w * 0.23, -h * 0.01, w * 0.22, h * 0.12, 3);
        }
        ctx.shadowBlur = 0;

        // Ground red brake/tail reflection pool on glossy asphalt
        const poolAlpha = o.braking ? 0.34 : o.headlightsOn ? 0.2 : 0.1;
        ctx.fillStyle = `rgba(239, 68, 68, ${poolAlpha})`;
        ctx.beginPath();
        ctx.ellipse(0, h * 0.48, w * 0.56, h * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (o.hasShield) {
      drawShieldAura(ctx, w, h);
    }

    ctx.restore();
  }

  function drawTrafficVehicle(ctx, type, color, x, y, w, h, viewMode, headlightsOn, timeSec = 0, turnSignal = 0, oncoming = false, sunOffsetX = 0) {
    ctx.save();
    ctx.translate(x, y);

    const flash = Math.floor(timeSec * 8) % 2 === 0;
    const blinkTurn = turnSignal !== 0 && Math.floor(timeSec * 5) % 2 === 0;
    const sunShift = (sunOffsetX || 0) * w * 0.26;

    if (viewMode === 'topdown') {
      if (oncoming) {
        ctx.rotate(Math.PI);
        // Oncoming xenon headlight beams shining toward player
        drawHeadlightConesTopDown(ctx, w, h, headlightsOn ? 0.95 : 0.42);
      }
      // Soft sun-directional grounded drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      fillRoundRect(ctx, -w / 2 + 3.5 + sunShift, -h / 2 + 4.5, w, h, type === 'motorbike' ? 6 : 8);

      if (type === 'motorbike') {
        // Slim scooter/motorbike with helmeted rider in topdown
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.22, -h * 0.48, w * 0.44, h * 0.26, 3);
        fillRoundRect(ctx, -w * 0.22, h * 0.22, w * 0.44, h * 0.26, 3);
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.36, 0, w * 0.36, 0, color);
        fillRoundRect(ctx, -w * 0.36, -h * 0.36, w * 0.72, h * 0.72, 6);
        // Handlebars
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.54, -h * 0.18);
        ctx.lineTo(w * 0.54, -h * 0.18);
        ctx.stroke();
        // Rider shoulders + helmet
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.44, -h * 0.08, w * 0.88, h * 0.26, 6);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, -h * 0.02, Math.max(4, w * 0.28), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.18, -h * 0.12, w * 0.36, h * 0.06);
        ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#ef4444';
        ctx.fillRect(-w * 0.16, h * 0.42, w * 0.32, 3.5);
        ctx.restore();
        return;
      }

      // Wheels
      ctx.fillStyle = '#090d16';
      fillRoundRect(ctx, -w / 2 - 2, -h * 0.34, w * 0.15, h * 0.18, 3);
      fillRoundRect(ctx, w / 2 - w * 0.15 + 2, -h * 0.34, w * 0.15, h * 0.18, 3);
      fillRoundRect(ctx, -w / 2 - 2, h * 0.16, w * 0.15, h * 0.18, 3);
      fillRoundRect(ctx, w / 2 - w * 0.15 + 2, h * 0.16, w * 0.15, h * 0.18, 3);

      if (type === 'truck') {
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.45, 0, w * 0.45, 0, color);
        fillRoundRect(ctx, -w * 0.45, -h * 0.48, w * 0.9, h * 0.26, 6);
        drawGlassWithGlare(ctx, -w * 0.36, -h * 0.41, w * 0.72, h * 0.12, 3);
        drawSideMirrors(ctx, w * 0.95, -h * 0.36, color);

        const trailerGrad = ctx.createLinearGradient(-w * 0.48, 0, w * 0.48, 0);
        trailerGrad.addColorStop(0, '#cbd5e1');
        trailerGrad.addColorStop(0.5, '#f8fafc');
        trailerGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = trailerGrad;
        fillRoundRect(ctx, -w * 0.48, -h * 0.2, w * 0.96, h * 0.68, 4);
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
        ctx.lineWidth = 1.2;
        for (let ry = -h * 0.1; ry < h * 0.42; ry += 12) {
          ctx.beginPath();
          ctx.moveTo(-w * 0.44, ry);
          ctx.lineTo(w * 0.44, ry);
          ctx.stroke();
        }
      } else if (type === 'bus') {
        drawSideMirrors(ctx, w * 1.02, -h * 0.42, color);
        ctx.fillStyle = makeMetallicGrad(ctx, -w / 2, 0, w / 2, 0, color);
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, 7);
        drawGlassWithGlare(ctx, -w * 0.42, -h * 0.44, w * 0.84, h * 0.11, 3);
        drawGlassWithGlare(ctx, -w * 0.4, h * 0.34, w * 0.8, h * 0.09, 3);
        // Roof AC units
        ctx.fillStyle = '#e2e8f0';
        fillRoundRect(ctx, -w * 0.3, -h * 0.2, w * 0.6, h * 0.16, 4);
        fillRoundRect(ctx, -w * 0.28, h * 0.06, w * 0.56, h * 0.14, 4);
      } else if (type === 'police') {
        drawSideMirrors(ctx, w, -h * 0.18, '#0f172a');
        ctx.fillStyle = '#0f172a';
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, 9);
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, -w * 0.44, -h * 0.18, w * 0.88, h * 0.36, 4);
        drawGlassWithGlare(ctx, -w * 0.36, -h * 0.27, w * 0.72, h * 0.14, 3);
        drawGlassWithGlare(ctx, -w * 0.32, h * 0.17, w * 0.64, h * 0.12, 3);
        // Flashing lightbar
        ctx.fillStyle = flash ? '#ef4444' : '#3b82f6';
        ctx.fillRect(-w * 0.32, -h * 0.05, w * 0.3, 5);
        ctx.fillStyle = flash ? '#3b82f6' : '#ef4444';
        ctx.fillRect(w * 0.02, -h * 0.05, w * 0.3, 5);
      } else if (type === 'taxi') {
        drawSideMirrors(ctx, w, -h * 0.18, '#eab308');
        ctx.fillStyle = makeMetallicGrad(ctx, -w / 2, 0, w / 2, 0, '#eab308');
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, 9);
        drawGlassWithGlare(ctx, -w * 0.35, -h * 0.25, w * 0.7, h * 0.15, 3);
        drawGlassWithGlare(ctx, -w * 0.32, h * 0.16, w * 0.64, h * 0.12, 3);
        ctx.fillStyle = '#fef08a';
        fillRoundRect(ctx, -w * 0.2, -h * 0.04, w * 0.4, 7, 2);
      } else if (type === 'sport_car') {
        drawSideMirrors(ctx, w, -h * 0.16, color);
        ctx.fillStyle = makeMetallicGrad(ctx, -w / 2, 0, w / 2, 0, color);
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, 11);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(-w * 0.06, -h * 0.48, w * 0.12, h * 0.96);
        drawGlassWithGlare(ctx, -w * 0.36, -h * 0.22, w * 0.72, h * 0.17, 4);
        drawGlassWithGlare(ctx, -w * 0.3, h * 0.14, w * 0.6, h * 0.12, 3);
        // Carbon rear wing
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.48, h * 0.38, w * 0.96, 5, 2);
      } else if (type === 'ambulance') {
        drawSideMirrors(ctx, w, -h * 0.25, '#f8fafc');
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, 7);
        // Red medical stripe & roof cross
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-w * 0.5, -h * 0.04, w, h * 0.09);
        ctx.fillRect(-w * 0.06, h * 0.08, w * 0.12, h * 0.22);
        ctx.fillRect(-w * 0.16, h * 0.14, w * 0.32, h * 0.1);
        drawGlassWithGlare(ctx, -w * 0.38, -h * 0.36, w * 0.76, h * 0.16, 3);
        // Flashing red/white roof bar
        ctx.fillStyle = flash ? '#ef4444' : '#ffffff';
        fillRoundRect(ctx, -w * 0.32, -h * 0.16, w * 0.3, 5, 2);
        ctx.fillStyle = flash ? '#ffffff' : '#ef4444';
        fillRoundRect(ctx, w * 0.02, -h * 0.16, w * 0.3, 5, 2);
      } else {
        drawSideMirrors(ctx, w, -h * 0.18, color);
        ctx.fillStyle = makeMetallicGrad(ctx, -w / 2, 0, w / 2, 0, color);
        fillRoundRect(ctx, -w / 2, -h / 2, w, h, type === 'van' ? 7 : 10);

        if (type === 'van') {
          drawGlassWithGlare(ctx, -w * 0.38, -h * 0.32, w * 0.76, h * 0.16, 3);
          drawGlassWithGlare(ctx, -w * 0.36, h * 0.24, w * 0.72, h * 0.14, 3);
        } else if (type === 'suv') {
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2;
          ctx.strokeRect(-w * 0.32, -h * 0.12, w * 0.64, h * 0.4);
          drawGlassWithGlare(ctx, -w * 0.36, -h * 0.25, w * 0.72, h * 0.16, 4);
          drawGlassWithGlare(ctx, -w * 0.32, h * 0.2, w * 0.64, h * 0.12, 3);
        } else {
          drawGlassWithGlare(ctx, -w * 0.35, -h * 0.25, w * 0.7, h * 0.16, 4);
          drawGlassWithGlare(ctx, -w * 0.32, h * 0.16, w * 0.64, h * 0.13, 3);
        }
      }

      ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#dc2626';
      ctx.fillRect(-w * 0.38, h * 0.45, w * 0.2, 4);
      ctx.fillRect(w * 0.18, h * 0.45, w * 0.2, 4);
    } else if (oncoming) {
      // CHASE 3D / COCKPIT ONCOMING FRONT-VIEW (Headlights shining toward player!)
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.ellipse(0, h * 0.45, w * 0.62, h * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Front tires
      ctx.fillStyle = '#090d16';
      fillRoundRect(ctx, -w * 0.48, h * 0.19, w * 0.19, h * 0.27, 3);
      fillRoundRect(ctx, w * 0.29, h * 0.19, w * 0.19, h * 0.27, 3);

      const isTall = type === 'truck' || type === 'bus' || type === 'van' || type === 'ambulance';
      const cabH = isTall ? h * 0.56 : h * 0.38;
      const bodyCol = type === 'ambulance' ? '#f8fafc' : (type === 'police' ? '#0f172a' : color);

      drawSideMirrors(ctx, w, -h * 0.16, bodyCol);
      ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.4, 0, w * 0.4, 0, type === 'police' ? '#f8fafc' : bodyCol);
      fillRoundRect(ctx, -w * 0.4, -cabH * 0.9, w * 0.8, cabH, 7);
      drawGlassWithGlare(ctx, -w * 0.33, -cabH * 0.76, w * 0.66, cabH * 0.56, 4);

      // Emergency roof lightbar for oncoming police / ambulance
      if (type === 'police' || type === 'ambulance') {
        const cL = type === 'police' ? (flash ? '#ef4444' : '#3b82f6') : (flash ? '#ef4444' : '#ffffff');
        const cR = type === 'police' ? (flash ? '#3b82f6' : '#ef4444') : (flash ? '#ffffff' : '#ef4444');
        ctx.fillStyle = cL;
        fillRoundRect(ctx, -w * 0.28, -cabH * 1.02, w * 0.26, h * 0.08, 2);
        ctx.fillStyle = cR;
        fillRoundRect(ctx, w * 0.02, -cabH * 1.02, w * 0.26, h * 0.08, 2);
      }

      // Hood & front grille
      ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.5, 0, w * 0.5, 0, bodyCol);
      fillRoundRect(ctx, -w * 0.5, -h * 0.06, w, h * 0.4, 7);
      ctx.fillStyle = '#0f172a';
      fillRoundRect(ctx, -w * 0.24, h * 0.06, w * 0.48, h * 0.16, 3);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-w * 0.21, h * 0.11);
      ctx.lineTo(w * 0.21, h * 0.11);
      ctx.moveTo(-w * 0.21, h * 0.17);
      ctx.lineTo(w * 0.21, h * 0.17);
      ctx.stroke();

      // Front bumper & plate
      ctx.fillStyle = '#1e293b';
      fillRoundRect(ctx, -w * 0.48, h * 0.24, w * 0.96, h * 0.1, 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-w * 0.11, h * 0.26, w * 0.22, h * 0.06);

      // Bright Xenon Headlights + radial glare halos shining toward player
      const hlGlow = headlightsOn ? 0.65 : 0.34;
      [-w * 0.36, w * 0.36].forEach((hx) => {
        const rg = ctx.createRadialGradient(hx, h * 0.08, 1, hx, h * 0.08, Math.max(8, w * 0.36));
        rg.addColorStop(0, `rgba(254, 249, 195, ${hlGlow})`);
        rg.addColorStop(0.45, `rgba(224, 242, 254, ${hlGlow * 0.42})`);
        rg.addColorStop(1, 'rgba(224, 242, 254, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(hx, h * 0.08, Math.max(8, w * 0.36), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#fefce8';
      fillRoundRect(ctx, -w * 0.45, h * 0.03, w * 0.18, h * 0.1, 2);
      fillRoundRect(ctx, w * 0.27, h * 0.03, w * 0.18, h * 0.1, 2);

      ctx.restore();
      return;
    } else {
      // CHASE 3D / COCKPIT REAR-VIEW (High-Detail Realistic Vehicles with sun-directional 2-layer AO shadow)
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(sunShift, h * 0.46, w * (0.64 + Math.abs(sunOffsetX || 0) * 0.14), h * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.52)';
      ctx.beginPath();
      ctx.ellipse(sunShift * 0.4, h * 0.44, w * 0.50, h * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();

      if (headlightsOn) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
        ctx.beginPath();
        ctx.ellipse(0, h * 0.48, w * 0.5, h * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (type === 'motorbike') {
        // Rear tire + mudguard + exhaust
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.16, h * 0.08, w * 0.32, h * 0.38, 4);
        ctx.fillStyle = '#475569';
        fillRoundRect(ctx, w * 0.16, h * 0.16, w * 0.11, h * 0.2, 2);
        // Bike tail fairing
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.28, 0, w * 0.28, 0, color);
        fillRoundRect(ctx, -w * 0.26, -h * 0.08, w * 0.52, h * 0.24, 5);
        // License plate
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.11, h * 0.08, w * 0.22, h * 0.1);
        // Handlebars & wing mirrors
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = Math.max(1.2, w * 0.06);
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, -h * 0.22);
        ctx.lineTo(w * 0.48, -h * 0.22);
        ctx.stroke();
        // Rider jacket & legs
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.34, -h * 0.36, w * 0.68, h * 0.32, 7);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-w * 0.28, -h * 0.06, w * 0.14, h * 0.24);
        ctx.fillRect(w * 0.14, -h * 0.06, w * 0.14, h * 0.24);
        // Glossy helmet with rear reflective strip
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, -h * 0.46, Math.max(4, w * 0.24), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = color;
        ctx.fillRect(-w * 0.16, -h * 0.5, w * 0.32, h * 0.06);
        // Glowing taillight
        ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#ef4444';
        fillRoundRect(ctx, -w * 0.16, -h * 0.04, w * 0.32, h * 0.09, 2);
        ctx.restore();
        return;
      }

      // Rear tires
      ctx.fillStyle = '#090d16';
      fillRoundRect(ctx, -w * 0.48, h * 0.19, w * 0.19, h * 0.27, 3);
      fillRoundRect(ctx, w * 0.29, h * 0.19, w * 0.19, h * 0.27, 3);

      if (type === 'truck') {
        // Dual inner rear wheels + mudflaps
        ctx.fillStyle = '#0f172a';
        fillRoundRect(ctx, -w * 0.45, h * 0.22, w * 0.16, h * 0.22, 2);
        fillRoundRect(ctx, w * 0.29, h * 0.22, w * 0.16, h * 0.22, 2);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.47, h * 0.28, w * 0.18, h * 0.12);
        ctx.fillRect(w * 0.29, h * 0.28, w * 0.18, h * 0.12);

        const trailerGrad = ctx.createLinearGradient(-w * 0.48, 0, w * 0.48, 0);
        trailerGrad.addColorStop(0, '#cbd5e1');
        trailerGrad.addColorStop(0.5, '#f8fafc');
        trailerGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = trailerGrad;
        fillRoundRect(ctx, -w * 0.48, -h * 0.62, w * 0.96, h * 0.9, 5);

        // Cargo double-door frame, locking bars & hinges
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-w * 0.43, -h * 0.56, w * 0.86, h * 0.72);
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.56);
        ctx.lineTo(0, h * 0.16);
        ctx.moveTo(-w * 0.08, -h * 0.54);
        ctx.lineTo(-w * 0.08, h * 0.14);
        ctx.moveTo(w * 0.08, -h * 0.54);
        ctx.lineTo(w * 0.08, h * 0.14);
        ctx.stroke();

        // Top clearance marker lights
        ctx.fillStyle = headlightsOn ? '#fb923c' : '#dc2626';
        ctx.fillRect(-w * 0.42, -h * 0.6, w * 0.08, 3);
        ctx.fillRect(-w * 0.04, -h * 0.6, w * 0.08, 3);
        ctx.fillRect(w * 0.34, -h * 0.6, w * 0.08, 3);

        // Reflective red-white chevron safety bumper
        ctx.fillStyle = color;
        fillRoundRect(ctx, -w * 0.48, h * 0.18, w * 0.96, h * 0.14, 3);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-w * 0.38, h * 0.22, w * 0.14, 4);
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.14, 4);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.24, h * 0.22, w * 0.14, 4);
        ctx.fillRect(w * 0.1, h * 0.22, w * 0.14, 4);
      } else if (type === 'bus') {
        drawSideMirrors(ctx, w * 1.04, -h * 0.25, '#1e293b');
        // Roof AC pod
        ctx.fillStyle = '#e2e8f0';
        fillRoundRect(ctx, -w * 0.32, -h * 0.68, w * 0.64, h * 0.1, 4);
        // Tall bus body
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.48, 0, w * 0.48, 0, color);
        fillRoundRect(ctx, -w * 0.48, -h * 0.6, w * 0.96, h * 0.92, 7);
        // Panoramic rear tinted window
        drawGlassWithGlare(ctx, -w * 0.4, -h * 0.52, w * 0.8, h * 0.34, 4);
        // Illuminated LED route display inside top window
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.24, -h * 0.5, w * 0.48, h * 0.09);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-w * 0.18, -h * 0.47, w * 0.36, h * 0.035);
        // Sleek metallic side-to-side stripe + engine vent slats
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.48, -h * 0.1, w * 0.96, h * 0.07);
        ctx.fillStyle = '#1e293b';
        for (let v = 0; v < 3; v++) {
          ctx.fillRect(-w * 0.26, h * 0.04 + v * (h * 0.045), w * 0.52, 2);
        }
        // Bumper + license plate
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.48, h * 0.22, w * 0.96, h * 0.12, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.12, h * 0.24, w * 0.24, h * 0.07);
        // Vertical bus LED taillights
        ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#ef4444';
        fillRoundRect(ctx, -w * 0.45, -h * 0.02, w * 0.1, h * 0.22, 2);
        fillRoundRect(ctx, w * 0.35, -h * 0.02, w * 0.1, h * 0.22, 2);
        ctx.restore();
        return;
      } else if (type === 'police') {
        drawSideMirrors(ctx, w, -h * 0.18, '#0f172a');
        // Roof lightbar with red/blue flashing glow
        if (headlightsOn || true) {
          ctx.fillStyle = flash ? 'rgba(239, 68, 68, 0.35)' : 'rgba(59, 130, 246, 0.35)';
          ctx.beginPath();
          ctx.arc(-w * 0.16, -h * 0.42, w * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = flash ? 'rgba(59, 130, 246, 0.35)' : 'rgba(239, 68, 68, 0.35)';
          ctx.beginPath();
          ctx.arc(w * 0.16, -h * 0.42, w * 0.24, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = flash ? '#ef4444' : '#3b82f6';
        fillRoundRect(ctx, -w * 0.28, -h * 0.44, w * 0.26, h * 0.08, 2);
        ctx.fillStyle = flash ? '#3b82f6' : '#ef4444';
        fillRoundRect(ctx, w * 0.02, -h * 0.44, w * 0.26, h * 0.08, 2);
        // Cabin & body
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, -w * 0.38, -h * 0.37, w * 0.76, h * 0.36, 7);
        drawGlassWithGlare(ctx, -w * 0.31, -h * 0.31, w * 0.62, h * 0.22, 4);
        ctx.fillStyle = '#0f172a';
        fillRoundRect(ctx, -w * 0.5, -h * 0.06, w, h * 0.4, 7);
        // White trunk accent + license plate + dual exhaust
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.28, -h * 0.02, w * 0.56, h * 0.05);
        ctx.fillRect(-w * 0.12, h * 0.09, w * 0.24, h * 0.09);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-w * 0.36, h * 0.29, w * 0.1, h * 0.05);
        ctx.fillRect(w * 0.26, h * 0.29, w * 0.1, h * 0.05);
      } else if (type === 'ambulance') {
        drawSideMirrors(ctx, w, -h * 0.24, '#f8fafc');
        // Tall medical box body + flashing red/white lightbar
        ctx.fillStyle = flash ? '#ef4444' : '#ffffff';
        fillRoundRect(ctx, -w * 0.32, -h * 0.6, w * 0.3, h * 0.09, 2);
        ctx.fillStyle = flash ? '#ffffff' : '#ef4444';
        fillRoundRect(ctx, w * 0.02, -h * 0.6, w * 0.3, h * 0.09, 2);
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.48, 0, w * 0.48, 0, '#f8fafc');
        fillRoundRect(ctx, -w * 0.48, -h * 0.52, w * 0.96, h * 0.84, 6);
        drawGlassWithGlare(ctx, -w * 0.38, -h * 0.44, w * 0.34, h * 0.24, 3);
        drawGlassWithGlare(ctx, w * 0.04, -h * 0.44, w * 0.34, h * 0.24, 3);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-w * 0.48, -h * 0.12, w * 0.96, h * 0.09);
        ctx.fillRect(-w * 0.04, h * 0.02, w * 0.08, h * 0.18);
        ctx.fillRect(-w * 0.12, h * 0.07, w * 0.24, h * 0.08);
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.48, h * 0.22, w * 0.96, h * 0.12, 3);
      } else if (type === 'taxi') {
        drawSideMirrors(ctx, w, -h * 0.18, '#eab308');
        // Illuminated TAXI roof sign
        ctx.fillStyle = '#fef08a';
        fillRoundRect(ctx, -w * 0.16, -h * 0.44, w * 0.32, h * 0.09, 2);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.1, -h * 0.41, w * 0.2, h * 0.03);
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.38, 0, w * 0.38, 0, '#eab308');
        fillRoundRect(ctx, -w * 0.38, -h * 0.36, w * 0.76, h * 0.36, 7);
        drawGlassWithGlare(ctx, -w * 0.3, -h * 0.3, w * 0.6, h * 0.21, 4);
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.5, 0, w * 0.5, 0, '#eab308');
        fillRoundRect(ctx, -w * 0.5, -h * 0.06, w, h * 0.4, 7);
        // Checkered taxi trim
        for (let c = 0; c < 8; c++) {
          ctx.fillStyle = c % 2 === 0 ? '#0f172a' : '#f8fafc';
          ctx.fillRect(-w * 0.4 + c * (w * 0.1), h * 0.15, w * 0.1, h * 0.05);
        }
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.46, h * 0.22, w * 0.92, h * 0.12, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.12, h * 0.05, w * 0.24, h * 0.08);
      } else if (type === 'sport_car') {
        drawSideMirrors(ctx, w, -h * 0.14, color);
        // Sleek low coupe greenhouse
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.36, 0, w * 0.36, 0, color);
        fillRoundRect(ctx, -w * 0.36, -h * 0.3, w * 0.72, h * 0.28, 8);
        drawGlassWithGlare(ctx, -w * 0.28, -h * 0.25, w * 0.56, h * 0.17, 4);
        // Wide sculpted rear haunches
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.52, 0, w * 0.52, 0, color);
        fillRoundRect(ctx, -w * 0.52, -h * 0.06, w * 1.04, h * 0.38, 8);
        // Carbon wing spoiler
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-w * 0.34, -h * 0.14, w * 0.06, h * 0.1);
        ctx.fillRect(w * 0.28, -h * 0.14, w * 0.06, h * 0.1);
        fillRoundRect(ctx, -w * 0.5, -h * 0.19, w, h * 0.065, 2);
        // Aggressive rear diffuser + quad chrome exhausts
        ctx.fillStyle = '#090d16';
        fillRoundRect(ctx, -w * 0.46, h * 0.2, w * 0.92, h * 0.14, 3);
        ctx.fillStyle = '#cbd5e1';
        [-0.36, -0.26, 0.22, 0.32].forEach((ex) => {
          ctx.beginPath();
          ctx.arc(w * ex, h * 0.27, Math.max(1.5, w * 0.035), 0, Math.PI * 2);
          ctx.fill();
        });
        // Full-width glowing LED tail strip
        ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#ef4444';
        fillRoundRect(ctx, -w * 0.46, 0, w * 0.92, h * 0.085, 2);
        ctx.restore();
        return;
      } else {
        // Detailed Sedan / SUV / Van
        drawSideMirrors(ctx, w, -h * 0.18, color);
        const roofH = type === 'van' ? h * 0.48 : type === 'suv' ? h * 0.44 : h * 0.36;
        if (type === 'suv') {
          // Roof rails
          ctx.fillStyle = '#475569';
          ctx.fillRect(-w * 0.32, -roofH - h * 0.05, w * 0.06, h * 0.06);
          ctx.fillRect(w * 0.26, -roofH - h * 0.05, w * 0.06, h * 0.06);
        }
        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.38, 0, w * 0.38, 0, color);
        fillRoundRect(ctx, -w * 0.38, -roofH, w * 0.76, roofH, 7);
        drawGlassWithGlare(ctx, -w * 0.3, -roofH * 0.82, w * 0.6, roofH * 0.56, 4);

        // Rear windshield wiper on SUV / Van
        if (type === 'suv' || type === 'van') {
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, -roofH * 0.3);
          ctx.lineTo(w * 0.16, -roofH * 0.48);
          ctx.stroke();
        }

        ctx.fillStyle = makeMetallicGrad(ctx, -w * 0.5, 0, w * 0.5, 0, color);
        fillRoundRect(ctx, -w * 0.5, -h * 0.06, w, h * 0.4, 7);
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, -w * 0.46, h * 0.22, w * 0.92, h * 0.12, 3);

        // Chrome emblem + license plate + dual exhausts
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(0, h * 0.02, Math.max(1.5, w * 0.03), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w * 0.12, h * 0.08, w * 0.24, h * 0.09);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-w * 0.36, h * 0.27, w * 0.08, h * 0.045);
        ctx.fillRect(w * 0.28, h * 0.27, w * 0.08, h * 0.045);

        if (type === 'suv') {
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(0, h * 0.08, w * 0.14, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      if (headlightsOn) {
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 7;
      }
      ctx.fillStyle = headlightsOn ? '#ff2a4b' : '#ef4444';
      fillRoundRect(ctx, -w * 0.44, 0, w * 0.19, h * 0.11, 2);
      fillRoundRect(ctx, w * 0.25, 0, w * 0.19, h * 0.11, 2);
      // Amber turn signal inner accent + active lane-change blinker halo
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-w * 0.31, h * 0.02, w * 0.05, h * 0.06);
      ctx.fillRect(w * 0.26, h * 0.02, w * 0.05, h * 0.06);
      ctx.shadowBlur = 0;

      if (blinkTurn) {
        const sx = turnSignal < 0 ? -w * 0.42 : w * 0.42;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.beginPath();
        ctx.arc(sx, h * 0.04, Math.max(5, w * 0.16), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(sx, h * 0.04, Math.max(2.5, w * 0.07), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawCockpitHeadlights(ctx, W, H, alpha) {
    ctx.save();
    // Soft realistic low-angle headlight glow pools hugging the asphalt below horizon
    const poolL = ctx.createRadialGradient(W * 0.34, H * 0.78, 12, W * 0.30, H * 0.73, W * 0.24);
    poolL.addColorStop(0, `rgba(254, 249, 195, ${0.32 * alpha})`);
    poolL.addColorStop(0.5, `rgba(254, 249, 195, ${0.12 * alpha})`);
    poolL.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = poolL;
    ctx.beginPath();
    ctx.ellipse(W * 0.31, H * 0.75, W * 0.22, H * 0.08, -0.08, 0, Math.PI * 2);
    ctx.fill();

    const poolR = ctx.createRadialGradient(W * 0.66, H * 0.78, 12, W * 0.70, H * 0.73, W * 0.24);
    poolR.addColorStop(0, `rgba(254, 249, 195, ${0.32 * alpha})`);
    poolR.addColorStop(0.5, `rgba(254, 249, 195, ${0.12 * alpha})`);
    poolR.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = poolR;
    ctx.beginPath();
    ctx.ellipse(W * 0.69, H * 0.75, W * 0.22, H * 0.08, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCockpitInterior(ctx, W, H, vehicleId, opts) {
    const baseV = VEHICLES[vehicleId] || VEHICLES.sport;
    const o = opts || {};
    const v = o.paintColor && o.paintColor !== 'default' ? { ...baseV, color: o.paintColor } : baseV;
    const steer = o.steer || 0;
    const speedKmh = Math.round(o.speedKmh || 0);
    const rpmRatio = Math.max(0.12, Math.min(1, o.rpmRatio || 0.4));
    const bobY = o.bobY || 0;
    const timeSec = o.timeSec || 0;
    // Crisp high-speed / Nitro micro-vibration for visceral cockpit immersion
    const vibAmp = o.nitroActive ? 2.1 : (speedKmh > 320 ? Math.min(1.6, (speedKmh - 320) / 380) : 0);
    const vibX = vibAmp > 0 ? Math.sin(timeSec * 68) * vibAmp : 0;
    const vibY = vibAmp > 0 ? Math.cos(timeSec * 82) * vibAmp * 0.8 : 0;

    ctx.save();
    ctx.translate(vibX, bobY + vibY);

    if (vehicleId === 'moto') {
      // Motorcycle First-Person Cockpit
      // Side mirrors on stalks
      const drawMirror = (mx, dir) => {
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(mx, H * 0.76);
        ctx.lineTo(mx + dir * 54, H * 0.65);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        fillRoundRect(ctx, mx + dir * 54 - 46, H * 0.59, 92, 42, 14);
        const mGrad = ctx.createLinearGradient(0, H * 0.59, 0, H * 0.66);
        mGrad.addColorStop(0, '#38bdf8');
        mGrad.addColorStop(0.55, '#1e293b');
        mGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = mGrad;
        fillRoundRect(ctx, mx + dir * 54 - 41, H * 0.60, 82, 32, 11);
      };
      drawMirror(W * 0.24, -1);
      drawMirror(W * 0.76, 1);

      // Tinted aerodynamic windscreen dome
      const screenGrad = ctx.createLinearGradient(0, H * 0.62, 0, H * 0.85);
      screenGrad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      screenGrad.addColorStop(1, 'rgba(15, 23, 42, 0.65)');
      ctx.fillStyle = screenGrad;
      ctx.beginPath();
      ctx.moveTo(W * 0.25, H);
      ctx.quadraticCurveTo(W * 0.5, H * 0.54, W * 0.75, H);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Steering handlebars + brake/clutch levers
      ctx.save();
      ctx.translate(W * 0.5, H * 0.89);
      ctx.rotate(steer * 0.32);

      // Fairing nose
      ctx.fillStyle = makeMetallicGrad(ctx, -180, 0, 180, 0, v.color);
      ctx.beginPath();
      ctx.moveTo(-180, 90);
      ctx.quadraticCurveTo(0, -45, 180, 90);
      ctx.closePath();
      ctx.fill();

      // Metal handlebar bar
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-250, 22);
      ctx.lineTo(-95, -18);
      ctx.lineTo(95, -18);
      ctx.lineTo(250, 22);
      ctx.stroke();

      // Rubber grips & levers
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(-258, 24);
      ctx.lineTo(-175, 4);
      ctx.moveTo(175, 4);
      ctx.lineTo(258, 24);
      ctx.stroke();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-185, 20);
      ctx.lineTo(-245, 34);
      ctx.moveTo(185, 20);
      ctx.lineTo(245, 34);
      ctx.stroke();

      // Digital Moto TFT Dash
      ctx.fillStyle = '#090d16';
      fillRoundRect(ctx, -78, -58, 156, 74, 12);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(-72, -52, 144, 62);

      // RPM bar
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-62, -44, 124, 9);
      ctx.fillStyle = rpmRatio > 0.82 ? '#ef4444' : '#38bdf8';
      ctx.fillRect(-62, -44, 124 * rpmRatio, 9);

      // Speed readout
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 28px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(speedKmh), 0, -8);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Segoe UI", sans-serif';
      ctx.fillText('KM/H', 0, 5);

      ctx.restore();
    } else {
      // Car Cockpit (Sport / Classic / SUV) — realistic sedan/coupe scale inside one lane
      const hoodTopY = H * 0.79;
      const dashTopY = H * 0.835;

      // Subtle glass reflection sheen across corners of windshield
      ctx.save();
      const glassSheen = ctx.createLinearGradient(0, 0, W * 0.45, dashTopY);
      glassSheen.addColorStop(0, 'rgba(224, 242, 254, 0.055)');
      glassSheen.addColorStop(0.45, 'rgba(224, 242, 254, 0)');
      ctx.fillStyle = glassSheen;
      ctx.fillRect(0, 0, W, dashTopY);
      ctx.restore();

      // Subtle rain droplets on glass & sweeping windshield wipers
      if (o.isRain) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.28)';
        for (let i = 0; i < 28; i++) {
          const rx = (i * 157 + 23) % W;
          const ry = (i * 97 + Math.sin(timeSec * 3 + i) * 6) % (dashTopY - 25);
          ctx.beginPath();
          ctx.arc(rx, ry, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sleek Car Hood proportioned to a normal highway lane
      ctx.fillStyle = makeMetallicGrad(ctx, W * 0.2, 0, W * 0.8, 0, v.color);
      ctx.beginPath();
      ctx.moveTo(W * 0.16, dashTopY + 10);
      ctx.lineTo(W * 0.25, hoodTopY);
      ctx.quadraticCurveTo(W * 0.5, hoodTopY - 8, W * 0.75, hoodTopY);
      ctx.lineTo(W * 0.84, dashTopY + 10);
      ctx.closePath();
      ctx.fill();

      // Hood specular highlight edge
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(W * 0.25, hoodTopY);
      ctx.quadraticCurveTo(W * 0.5, hoodTopY - 8, W * 0.75, hoodTopY);
      ctx.stroke();

      // Subtle Supercar Holographic Windshield HUD Projection above driver dash
      ctx.save();
      const hudX = W * 0.34;
      const hudY = hoodTopY - 22;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
      ctx.font = '800 18px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(speedKmh), hudX, hudY);
      ctx.font = '700 8px "Segoe UI", sans-serif';
      ctx.fillStyle = 'rgba(186, 230, 253, 0.34)';
      ctx.fillText('KM/H • HUD', hudX, hudY + 10);
      ctx.restore();

      // Hood details per car
      if (vehicleId === 'sport') {
        ctx.fillStyle = v.accent;
        ctx.beginPath();
        ctx.moveTo(W * 0.435, dashTopY);
        ctx.lineTo(W * 0.452, hoodTopY - 5);
        ctx.lineTo(W * 0.48, hoodTopY - 5);
        ctx.lineTo(W * 0.47, dashTopY);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(W * 0.53, dashTopY);
        ctx.lineTo(W * 0.52, hoodTopY - 5);
        ctx.lineTo(W * 0.548, hoodTopY - 5);
        ctx.lineTo(W * 0.565, dashTopY);
        ctx.closePath();
        ctx.fill();
      } else if (vehicleId === 'classic') {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(W * 0.495, hoodTopY - 6, 4, dashTopY - hoodTopY + 8);
      } else if (vehicleId === 'suv') {
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(W * 0.28, dashTopY);
        ctx.lineTo(W * 0.31, hoodTopY);
        ctx.moveTo(W * 0.72, dashTopY);
        ctx.lineTo(W * 0.69, hoodTopY);
        ctx.stroke();
      }

      // Animated windshield wipers when raining
      if (o.isRain) {
        const sweep = (Math.sin(timeSec * 5.2) + 1) * 0.5;
        const angle = -0.15 - sweep * 1.15;
        const drawWiper = (px) => {
          ctx.save();
          ctx.translate(px, dashTopY + 4);
          ctx.rotate(angle);
          ctx.strokeStyle = '#090d16';
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-195, -24);
          ctx.stroke();
          ctx.restore();
        };
        drawWiper(W * 0.42);
        drawWiper(W * 0.74);
      }

      // Exterior Side-View Mirrors tucked neatly at lower A-pillar corners
      const drawSideWingMirror = (mx, dir) => {
        ctx.save();
        const my = H * 0.745;
        ctx.fillStyle = '#090d16';
        ctx.fillRect(dir < 0 ? 0 : mx + 14, my + 9, 12, 7);
        const shellGrad = ctx.createLinearGradient(0, my, 0, my + 24);
        shellGrad.addColorStop(0, '#1e293b');
        shellGrad.addColorStop(0.5, '#0f172a');
        shellGrad.addColorStop(1, '#020617');
        ctx.fillStyle = shellGrad;
        fillRoundRect(ctx, mx - 22, my, 44, 24, 8);
        ctx.fillStyle = v.color;
        ctx.globalAlpha = 0.7;
        fillRoundRect(ctx, mx - 18, my + 1.5, 36, 2, 1);
        ctx.globalAlpha = 1;
        const mGrad = ctx.createLinearGradient(0, my + 4, 0, my + 20);
        mGrad.addColorStop(0, o.headlightsOn ? '#1e1b4b' : '#38bdf8');
        mGrad.addColorStop(0.55, '#334155');
        mGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = mGrad;
        fillRoundRect(ctx, mx - 18, my + 4, 36, 16, 5);
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      };
      drawSideWingMirror(26, -1);
      drawSideWingMirror(W - 26, 1);

      // Slim realistic Roof Headliner & A-Pillars
      ctx.fillStyle = '#0b101b';
      ctx.fillRect(0, -10, W, 20);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(28, 0);
      ctx.lineTo(10, dashTopY + 12);
      ctx.lineTo(0, dashTopY + 12);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W - 28, 0);
      ctx.lineTo(W - 10, dashTopY + 12);
      ctx.lineTo(W, dashTopY + 12);
      ctx.closePath();
      ctx.fill();

      // Rearview mirror top-center
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(W * 0.5 - 3, 10, 6, 9);
      fillRoundRect(ctx, W * 0.5 - 56, 19, 112, 24, 7);
      const rmGrad = ctx.createLinearGradient(0, 21, 0, 41);
      rmGrad.addColorStop(0, o.headlightsOn ? '#1e1b4b' : '#38bdf8');
      rmGrad.addColorStop(0.5, '#334155');
      rmGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = rmGrad;
      fillRoundRect(ctx, W * 0.5 - 51, 22, 102, 18, 5);

      // Sleek Curved Dashboard
      const dashGrad = ctx.createLinearGradient(0, dashTopY, 0, H + 15);
      dashGrad.addColorStop(0, '#1e293b');
      dashGrad.addColorStop(0.25, '#0f172a');
      dashGrad.addColorStop(1, '#05080f');
      ctx.fillStyle = dashGrad;
      ctx.beginPath();
      ctx.moveTo(0, dashTopY + 10);
      ctx.quadraticCurveTo(W * 0.34, dashTopY - 18, W * 0.52, dashTopY + 2);
      ctx.quadraticCurveTo(W * 0.78, dashTopY - 2, W, dashTopY + 12);
      ctx.lineTo(W, H + 20);
      ctx.lineTo(0, H + 20);
      ctx.closePath();
      ctx.fill();

      // Ambient dashboard LED accent strip
      const accentColor =
        vehicleId === 'sport' ? '#ef4444' : vehicleId === 'classic' ? '#fbbf24' : '#38bdf8';
      ctx.save();
      ctx.strokeStyle = accentColor;
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(W * 0.04, dashTopY + 22);
      ctx.quadraticCurveTo(W * 0.5, dashTopY + 12, W * 0.96, dashTopY + 22);
      ctx.stroke();
      ctx.restore();

      // Instrument Cluster on driver side (cx = W * 0.34)
      const cx = W * 0.34;
      const cy = H * 0.892;
      ctx.fillStyle = '#05080f';
      fillRoundRect(ctx, cx - 104, cy - 36, 208, 70, 19);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Top RPM shift-light LED pips
      for (let p = 0; p < 7; p++) {
        const active = rpmRatio > (p + 1) / 8;
        ctx.fillStyle = !active ? '#1e293b' : p < 3 ? '#22c55e' : p < 5 ? '#facc15' : '#ef4444';
        ctx.fillRect(cx - 34 + p * 10, cy - 29, 7, 3.5);
      }

      // Tachometer RPM arc + Gear indicator (D1-D6)
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(cx - 56, cy + 5, 23, Math.PI * 0.8, Math.PI * 2.2);
      ctx.stroke();
      ctx.strokeStyle = rpmRatio > 0.82 ? '#ef4444' : accentColor;
      ctx.beginPath();
      ctx.arc(cx - 56, cy + 5, 23, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * rpmRatio));
      ctx.stroke();
      const gear = Math.max(1, Math.min(8, Math.ceil(speedKmh / 62)));
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 11px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('D' + gear, cx - 56, cy + 9);

      // Digital Speedometer
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 22px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(speedKmh), cx + 16, cy + 7);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 9px "Segoe UI", sans-serif';
      ctx.fillText('KM/H', cx + 16, cy + 19);

      if (o.headlightsOn) {
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('💡', cx + 72, cy - 5);
      }
      if (o.braking) {
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('BRAKE', cx + 72, cy + 13);
      }

      // Center Infotainment Screen
      ctx.fillStyle = '#090d16';
      fillRoundRect(ctx, W * 0.56, dashTopY + 30, 126, 58, 8);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(W * 0.56 + 3, dashTopY + 33, 120, 52);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 11px "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(v.name.toUpperCase(), W * 0.56 + 10, dashTopY + 50);
      ctx.fillStyle = o.hasShield ? '#fde047' : '#94a3b8';
      ctx.font = '600 10px "Segoe UI", sans-serif';
      ctx.fillText(o.hasShield ? '🛡️ KHIÊN: BẬT' : '🛡️ KHIÊN: KHÔNG', W * 0.56 + 10, dashTopY + 66);
      ctx.fillStyle = o.doubleScoreActive ? '#fde047' : '#64748b';
      ctx.fillText(o.doubleScoreActive ? '✨ x2 ĐIỂM: BẬT' : '⚙️ DRIVE: AUTO', W * 0.56 + 10, dashTopY + 80);

      // Rotating Steering Wheel
      const wx = cx;
      const wy = H * 0.962;
      const wr = 92;
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(steer * 1.15);

      ctx.strokeStyle = vehicleId === 'classic' ? '#cbd5e1' : '#334155';
      ctx.lineWidth = vehicleId === 'classic' ? 8 : 14;
      ctx.beginPath();
      ctx.moveTo(-wr + 8, 0);
      ctx.lineTo(wr - 8, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, wr - 8);
      ctx.stroke();

      ctx.strokeStyle = vehicleId === 'classic' ? '#92400e' : '#0f172a';
      ctx.lineWidth = 17;
      ctx.beginPath();
      ctx.arc(0, 0, wr, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = vehicleId === 'classic' ? '#b45309' : '#334155';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, wr - 5, 0, Math.PI * 2);
      ctx.stroke();

      if (vehicleId === 'sport') {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 17;
        ctx.beginPath();
        ctx.arc(0, 0, wr, -Math.PI * 0.54, -Math.PI * 0.46);
        ctx.stroke();
      }

      // Subtle glowing neon rim highlight on steering spoke for premium supercar cockpit feel
      ctx.strokeStyle = o.headlightsOn ? 'rgba(56, 189, 248, 0.45)' : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-wr + 16, 0);
      ctx.lineTo(-24, 0);
      ctx.moveTo(24, 0);
      ctx.lineTo(wr - 16, 0);
      ctx.stroke();

      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ESP32', 0, 0);

      ctx.restore();

      // Live Central Rear-View Mirror (shows sky/sunset/night behind car + passing cars receding!)
      ctx.save();
      const mw = 176;
      const mh = 44;
      const mx = W * 0.5 - mw * 0.5;
      const my = 18;
      // Mirror mounting stalk
      ctx.fillStyle = '#090d16';
      ctx.fillRect(W * 0.5 - 6, 0, 12, my + 2);
      // Sleek matte bezel
      ctx.fillStyle = '#0f172a';
      fillRoundRect(ctx, mx - 5, my - 4, mw + 10, mh + 8, 12);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Mirror glass clip
      ctx.beginPath();
      ctx.rect(mx, my, mw, mh);
      ctx.clip();
      const skyGrad = ctx.createLinearGradient(0, my, 0, my + mh * 0.52);
      if (o.isNight) {
        skyGrad.addColorStop(0, '#020617');
        skyGrad.addColorStop(1, '#1e293b');
      } else if (o.isSunset) {
        skyGrad.addColorStop(0, '#7c2d12');
        skyGrad.addColorStop(1, '#fb923c');
      } else {
        skyGrad.addColorStop(0, '#0284c7');
        skyGrad.addColorStop(1, '#bae6fd');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(mx, my, mw, mh * 0.52);
      // Receding highway behind car
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx, my + mh * 0.52, mw, mh * 0.48);
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(W * 0.5 - 12, my + mh * 0.52);
      ctx.lineTo(W * 0.5 + 12, my + mh * 0.52);
      ctx.lineTo(mx + mw * 0.86, my + mh);
      ctx.lineTo(mx + mw * 0.14, my + mh);
      ctx.closePath();
      ctx.fill();
      // Live rear traffic headlight dots receding in mirror!
      if (Array.isArray(o.rearTraffic)) {
        for (const rt of o.rearTraffic) {
          const depth = Math.max(0.05, Math.min(1, 1 - Math.abs(rt.z) / 180));
          const rx = W * 0.5 - (rt.dx || 0) * (34 + depth * 36);
          const ry = my + mh * (0.56 + depth * 0.34);
          const dotR = 1.4 + depth * 2.2;
          ctx.fillStyle = rt.oncoming ? '#ef4444' : '#fef9c3';
          ctx.beginPath();
          ctx.arc(rx - dotR * 1.4, ry, dotR, 0, Math.PI * 2);
          ctx.arc(rx + dotR * 1.4, ry, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Subtle mirror glass reflection streak
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(mx, my, mw, mh * 0.22);
      ctx.restore();
    }

    // Subtle protective shield glow along windshield edge
    if (o.hasShield) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, W - 8, H - 8);
    }

    ctx.restore();
  }

  window.GameVehicles = {
    VEHICLES,
    drawPlayerVehicle,
    drawTrafficVehicle,
    drawCockpitHeadlights,
    drawCockpitInterior,
  };
})();
