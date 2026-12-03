(function () {
  'use strict';

  var canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  var root = document.documentElement;
  var motionToggle = document.getElementById('motion-toggle');

  function unavailable() {
    canvas.setAttribute('data-canvas-unavailable', 'true');
    root.dataset.motion = 'paused';
    if (!motionToggle) return;
    motionToggle.disabled = true;
    motionToggle.textContent = '动态不可用';
    motionToggle.setAttribute('aria-pressed', 'true');
    motionToggle.title = '当前浏览器无法绘制球体。';
  }

  var ctx;
  try {
    ctx = canvas.getContext('2d', { alpha: true });
  } catch (error) {
    unavailable();
    return;
  }
  if (!ctx) {
    unavailable();
    return;
  }

  // Every point is part of the same small, deterministic chemical-space model.
  // Nothing is fetched, and no particle state is stored outside this page.
  var TAU = Math.PI * 2;
  var palette = {
    mint: [126, 184, 207],
    cyan: [86, 154, 186],
    blue: [154, 184, 220],
    orange: [211, 182, 128]
  };
  var themePalettes = {
    ink: {
      mint: [126, 184, 207],
      cyan: [86, 154, 186],
      blue: [154, 184, 220],
      orange: [211, 182, 128]
    },
    abyss: {
      mint: [171, 225, 255],
      cyan: [112, 196, 250],
      blue: [165, 161, 252],
      orange: [233, 244, 255]
    }
  };
  var theme = 'ink';
  var points = [];
  var molecules = [];
  var orbits = [];
  var width = 0;
  var height = 0;
  var scale = 0;
  var dpr = 1;
  var frame = 0;
  var previousTime = null;
  var renderBudget = 0;
  var renderInterval = 1 / 30;
  var elapsed = 0;
  var inView = true;
  var userPaused = false;
  var pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reducedMotion = motionQuery.matches;

  function rgba(color, opacity) {
    return 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + opacity + ')';
  }

  function applyTheme(value) {
    theme = value === 'abyss' ? 'abyss' : 'ink';
    Object.keys(palette).forEach(function (key) {
      // Points and molecular fragments retain these same array references.
      for (var channel = 0; channel < 3; channel += 1) {
        palette[key][channel] = themePalettes[theme][key][channel];
      }
    });
  }

  function drawParticle(x, y, size) {
    if (theme === 'abyss') {
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, TAU);
      ctx.fill();
    }
  }

  applyTheme(document.documentElement.dataset.theme);

  function normalize(p) {
    var length = Math.hypot(p.x, p.y, p.z);
    return { x: p.x / length, y: p.y / length, z: p.z / length };
  }

  function cross(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x
    };
  }

  // Fibonacci sampling creates an even surface instead of a noisy star field.
  var goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < 282; i += 1) {
    var y = 1 - (i / 281) * 2;
    var radius = Math.sqrt(1 - y * y);
    var angle = i * goldenAngle;
    points.push({
      x: Math.cos(angle) * radius,
      y: y,
      z: Math.sin(angle) * radius,
      size: i % 13 === 0 ? 2.15 : (i % 3 === 0 ? 1.5 : 1.1),
      color: i % 47 === 0 ? palette.orange : (i % 5 === 0 ? palette.blue : palette.mint),
      emphasis: i % 13 === 0
    });
  }

  // A few inner shells make the center read as a volume, not a flat disc.
  for (var j = 0; j < 62; j += 1) {
    var innerY = 1 - (j / 61) * 2;
    var innerRadius = Math.sqrt(1 - innerY * innerY);
    var shell = j % 3 === 0 ? 0.48 : 0.73;
    points.push({
      x: Math.cos(j * goldenAngle) * innerRadius * shell,
      y: innerY * shell,
      z: Math.sin(j * goldenAngle) * innerRadius * shell,
      size: 1,
      color: palette.cyan,
      inner: true
    });
  }

  // Tangent-plane molecular fragments share the globe's rotation and depth.
  var clusterCenters = [
    [0.45, -0.37, 0.82], [-0.57, 0.52, 0.64], [0.77, 0.4, 0.45],
    [-0.8, -0.43, 0.36], [0.05, 0.87, -0.48], [0.5, -0.66, -0.56],
    [-0.59, 0.1, -0.8]
  ];
  clusterCenters.forEach(function (coordinates, index) {
    var normal = normalize({ x: coordinates[0], y: coordinates[1], z: coordinates[2] });
    var tangent = normalize(cross(normal, { x: 0, y: 1, z: 0 }));
    var bitangent = cross(normal, tangent);
    var nodes = [];
    var rotation = index * 0.62;
    for (var vertex = 0; vertex < 6; vertex += 1) {
      var a = rotation + vertex * TAU / 6;
      var u = Math.cos(a) * 0.13;
      var v = Math.sin(a) * 0.13;
      var node = normalize({
        x: normal.x + tangent.x * u + bitangent.x * v,
        y: normal.y + tangent.y * u + bitangent.y * v,
        z: normal.z + tangent.z * u + bitangent.z * v
      });
      node.x *= 1.015;
      node.y *= 1.015;
      node.z *= 1.015;
      nodes.push(node);
    }
    var branch = normalize({
      x: normal.x + tangent.x * 0.27,
      y: normal.y + tangent.y * 0.27,
      z: normal.z + tangent.z * 0.27
    });
    nodes.push(branch);
    molecules.push({ nodes: nodes, color: index === 3 ? palette.orange : palette.mint });
  });

  // Two continuous orbital planes and a dotted equatorial band.
  function makeOrbit(radius, inclination, phase, dotted) {
    var samples = [];
    for (var n = 0; n <= 180; n += 1) {
      var a = n / 180 * TAU;
      var x = Math.cos(a) * radius;
      var z = Math.sin(a) * radius;
      samples.push({
        x: x * Math.cos(phase) - z * Math.sin(inclination) * Math.sin(phase),
        y: x * Math.sin(phase) + z * Math.sin(inclination) * Math.cos(phase),
        z: z * Math.cos(inclination)
      });
    }
    orbits.push({ samples: samples, dotted: dotted });
  }
  makeOrbit(1.48, 0.16, -0.27, false);
  makeOrbit(1.32, 0.95, 0.8, false);
  makeOrbit(1.15, -0.2, -0.15, true);

  function transform(p, yaw, tilt) {
    var cy = Math.cos(yaw);
    var sy = Math.sin(yaw);
    var ct = Math.cos(tilt);
    var st = Math.sin(tilt);
    var x = p.x * cy + p.z * sy;
    var z = -p.x * sy + p.z * cy;
    var y = p.y * ct - z * st;
    z = p.y * st + z * ct;
    var perspective = 4.8 / (4.8 - z);
    return {
      x: width * 0.5 + x * scale * perspective,
      y: height * 0.52 + y * scale * perspective,
      z: z,
      perspective: perspective,
      depth: Math.max(0, Math.min(1, (z + 1.5) / 3))
    };
  }

  function drawOrbit(orbit, projected, front) {
    ctx.lineWidth = 0.75;
    for (var k = 1; k < projected.length; k += 1) {
      var a = projected[k - 1];
      var b = projected[k];
      if ((a.z + b.z >= 0) !== front) continue;
      if (orbit.dotted) {
        if (k % 3 !== 0) continue;
        ctx.fillStyle = rgba(palette.cyan, front ? 0.48 : 0.13);
        drawParticle(b.x, b.y, 1.3);
      } else {
        ctx.strokeStyle = rgba(palette.cyan, front ? 0.2 + b.depth * 0.08 : 0.09);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  function drawMolecule(molecule, yaw, tilt, front) {
    var nodes = molecule.nodes.map(function (p) { return transform(p, yaw, tilt); });
    var averageZ = nodes.reduce(function (sum, p) { return sum + p.z; }, 0) / nodes.length;
    if ((averageZ >= 0) !== front) return;
    var alpha = front ? 0.46 : 0.11;
    ctx.strokeStyle = rgba(molecule.color, alpha);
    ctx.lineWidth = front ? 0.85 : 0.65;
    ctx.beginPath();
    nodes.slice(0, 6).forEach(function (p, index) {
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[6].x, nodes[6].y);
    ctx.stroke();
    nodes.forEach(function (p, index) {
      var size = (index === 0 ? 2.1 : 1.5) * p.perspective;
      ctx.fillStyle = rgba(molecule.color, front ? 0.85 : 0.22);
      drawParticle(p.x, p.y, size);
    });
  }

  function drawScene() {
    if (!width || !height) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    var yaw = 0.38 + elapsed * 0.075 + pointer.x * 0.15;
    var tilt = -0.15 + pointer.y * 0.1;
    var centerX = width * 0.5;
    var centerY = height * 0.52;

    // Soft light lives behind the point cloud; the CSS owns the panel's ground.
    var glow = ctx.createRadialGradient(centerX, centerY, scale * 0.14, centerX, centerY, scale * 1.2);
    glow.addColorStop(0, rgba(palette.cyan, 0.075));
    glow.addColorStop(0.68, rgba(palette.cyan, 0.035));
    glow.addColorStop(1, rgba(palette.cyan, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    var projectedOrbits = orbits.map(function (orbit) {
      return orbit.samples.map(function (p) { return transform(p, yaw * 0.22, tilt); });
    });
    orbits.forEach(function (orbit, index) { drawOrbit(orbit, projectedOrbits[index], false); });
    molecules.forEach(function (molecule) { drawMolecule(molecule, yaw, tilt, false); });

    var projectedPoints = points.map(function (p) {
      var projected = transform(p, yaw, tilt);
      projected.source = p;
      return projected;
    });
    projectedPoints.sort(function (a, b) { return a.z - b.z; });
    projectedPoints.forEach(function (p) {
      var source = p.source;
      var alpha = source.inner ? 0.1 + p.depth * 0.2 : 0.13 + Math.pow(p.depth, 1.5) * 0.8;
      var size = source.size * p.perspective * (0.8 + p.depth * 0.3);
      if (source.emphasis && p.z > 0) {
        ctx.fillStyle = rgba(source.color, alpha * 0.08);
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 3.4, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgba(source.color, alpha * 0.12);
        drawParticle(p.x, p.y, size * 2);
      }
      ctx.fillStyle = rgba(source.color, alpha);
      drawParticle(p.x, p.y, size);
    });

    molecules.forEach(function (molecule) { drawMolecule(molecule, yaw, tilt, true); });
    orbits.forEach(function (orbit, index) { drawOrbit(orbit, projectedOrbits[index], true); });

    // A traveling node on each orbital path makes their orientation legible.
    orbits.slice(0, 2).forEach(function (orbit, index) {
      var step = Math.floor(((elapsed * (0.025 + index * 0.008) + 0.13 + index * 0.43) % 1) * 180);
      var p = projectedOrbits[index][step];
      var color = index === 0 ? palette.orange : palette.mint;
      var dotGlow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 9);
      dotGlow.addColorStop(0, rgba(color, 0.3));
      dotGlow.addColorStop(1, rgba(color, 0));
      ctx.fillStyle = dotGlow;
      ctx.fillRect(p.x - 9, p.y - 9, 18, 18);
      ctx.fillStyle = rgba(color, p.z > 0 ? 0.95 : 0.4);
      drawParticle(p.x, p.y, 3.2);
    });
  }

  function canAnimate() {
    return !userPaused && !reducedMotion && inView && !document.hidden && width > 0 && height > 0;
  }

  function updateMotionControl() {
    // This state also pauses CSS water motion, including when the hero is away.
    root.dataset.motion = canAnimate() ? 'running' : 'paused';
    if (!motionToggle) return;
    motionToggle.disabled = reducedMotion;
    motionToggle.setAttribute('aria-pressed', String(userPaused || reducedMotion));
    motionToggle.textContent = reducedMotion ? '已减弱动态' : (userPaused ? '继续动态' : '暂停动态');
    motionToggle.title = reducedMotion ? '跟随系统减弱动态设置，球体与水纹保持静止。' :
      (userPaused ? '继续球体与背景水纹动态。' : '暂停球体与背景水纹动态。');
  }

  function tick(time) {
    frame = 0;
    if (!canAnimate()) {
      previousTime = null;
      renderBudget = 0;
      return;
    }
    var delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    elapsed += delta;
    var easing = 1 - Math.exp(-delta * 6);
    pointer.x += (pointer.targetX - pointer.x) * easing;
    pointer.y += (pointer.targetY - pointer.y) * easing;
    // Keep time continuous while limiting expensive canvas painting to 30 fps.
    renderBudget += delta;
    if (renderBudget >= renderInterval) {
      renderBudget %= renderInterval;
      drawScene();
    }
    frame = window.requestAnimationFrame(tick);
  }

  function updatePlayback() {
    updateMotionControl();
    if (canAnimate()) {
      if (!frame) frame = window.requestAnimationFrame(tick);
    } else {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = null;
      renderBudget = 0;
      // Pausing retains a complete composition, including a first reduced frame.
      if (inView && !document.hidden) drawScene();
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = Math.max(0, rect.width);
    height = Math.max(0, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    scale = Math.min(width / 3.65, height / 2.85);
    var pixelWidth = Math.round(width * dpr);
    var pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    // Sizing clears a canvas. Always restore its static image before playback.
    if (inView && !document.hidden) drawScene();
    updatePlayback();
  }

  canvas.addEventListener('pointermove', function (event) {
    if (!canAnimate() || !pointerQuery.matches || event.pointerType === 'touch') return;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.targetX = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.targetY = (event.clientY - rect.top) / rect.height - 0.5;
  }, { passive: true });

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      if (reducedMotion) return;
      userPaused = !userPaused;
      // Native button activation gives mouse, touch and keyboard instant feedback.
      updatePlayback();
    });
  }
  canvas.addEventListener('pointerleave', function () {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }, { passive: true });

  function onMotionChange(event) {
    reducedMotion = event.matches;
    pointer.x = pointer.y = pointer.targetX = pointer.targetY = 0;
    updatePlayback();
  }
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
  else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

  document.addEventListener('visibilitychange', updatePlayback);
  window.addEventListener('radar-theme-change', function (event) {
    applyTheme(event.detail && event.detail.theme || document.documentElement.dataset.theme);
    if (inView && !document.hidden) drawScene();
  });
  // Resize remains useful for device-pixel-ratio changes, too.
  window.addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) {
    var resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  }
  if ('IntersectionObserver' in window) {
    var intersectionObserver = new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      updatePlayback();
    }, { threshold: 0 });
    intersectionObserver.observe(canvas);
  }

  resize();
}());
