// Maquetas animadas del caso de estudio de Vector (layouts/proyectos/vector.html).
// - Dibuja los calendarios de entrenos (datos de ejemplo).
// - «Tu día»: la flecha avanza según se cumplen objetivos.
// - Plan de carrera: cuatro escenarios con su aviso a pantalla completa, en bucle o a mano.
// - Compartir con foto: el estudio pasa por las cuatro plantillas y las piezas se deslizan a su sitio.
// - Inglés: la lección se resuelve sola (elige, comprueba, sigue) y el widget cambia de phrasal verb.
// - Modo esfera del reloj: la hora con los trazos «a rotulador» de la app, redibujada cada «minuto».
// Las animaciones solo corren con la maqueta a la vista y se quedan quietas con «reducir movimiento».
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Llama a tick() cada `ms` solo mientras `el` está en pantalla.
  function whileVisible(el, ms, tick) {
    if (reduce) return { restart: function () {} };
    var timer = null, visible = !('IntersectionObserver' in window);
    function start() { stop(); if (visible) timer = setInterval(tick, ms); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.25 }).observe(el);
    } else { start(); }
    return { restart: start };
  }

  // ---- Calendarios: 4 semanas (2 anteriores, la actual y la siguiente)
  var DAYS = [26, 27, 28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
  var KIND = { 2: 'gym', 4: 'run', 9: 'run', 10: 'gym', 11: 'both', 13: 'run', 16: 'gym', 17: 'today', 20: 'plan', 23: 'plan', 25: 'plan', 27: 'plan' };
  var TODAY = 17;
  [].forEach.call(document.querySelectorAll('[data-vx-cal]'), function (el) {
    el.getAttribute('data-vx-cal').split(',').forEach(function (label) {
      var d = document.createElement('div'); d.className = 'vx-cal__wd'; d.textContent = label; el.appendChild(d);
    });
    DAYS.forEach(function (n, i) {
      var d = document.createElement('div');
      d.className = 'vx-cal__d' + (KIND[i] ? ' is-' + KIND[i] : (i < TODAY ? ' is-past' : ''));
      d.textContent = n; el.appendChild(d);
    });
  });

  // ---- «Tu día»
  var day = document.querySelector('[data-vx-day]');
  if (day) {
    var STEPS = [{ n: 2, f: 0.42 }, { n: 3, f: 0.58 }, { n: 4, f: 0.71 }, { n: 5, f: 0.86 }, { n: 6, f: 1 }];
    var step = 0;
    var done = day.querySelector('[data-vx-done]'), bar = day.querySelector('[data-vx-daybar]'), chips = day.querySelector('[data-vx-chips]').children;
    whileVisible(day, 2400, function () {
      step = (step + 1) % STEPS.length;
      var s = STEPS[step];
      done.textContent = s.n;
      bar.style.setProperty('--f', s.f);
      for (var k = 0; k < chips.length; k++) chips[k].classList.toggle('is-on', k < s.n);
    });
  }

  // ---- Plan de carrera: el reloj y, encima, el aviso a pantalla completa de cada escenario
  var run = document.querySelector('[data-vx-run]');
  if (run) {
    var scenarios = [];
    try { scenarios = JSON.parse(run.getAttribute('data-vx-run')) || []; } catch (e) { scenarios = []; }
    var hrLabel = run.getAttribute('data-vx-hr') || '';
    var q = function (sel) { return run.querySelector(sel); };
    var buttons = run.querySelectorAll('[data-vx-scn]');
    var banner = q('[data-vx-banner]'), bannerTimer = null, current = 0;
    // Los iconos del reloj (SF Symbols), dibujados a mano.
    var ICONS = {
      up: 'M12 3l7 8h-4.5v10h-5V11H5z',
      down: 'M12 21l-7-8h4.5V3h5v10H19z',
      heart: 'M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3.1A4.6 4.6 0 0 1 20 10c0 5.8-8 11-8 11z',
      flag: 'M5 3h2v18H5zM8 4h11l-2.5 4.5L19 13H8z'
    };
    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function icon(name) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', ICONS[name] || ''); svg.appendChild(path);
      return svg;
    }
    function value(b) {
      var v = el('div', 'vx-banner__v', b.value);
      if (b.unit) v.appendChild(el('small', null, b.unit));
      return v;
    }
    function chips(b) {
      var row = el('div', 'vx-banner__chips');
      (b.chips || []).forEach(function (c) { var s = el('span'); s.appendChild(icon(c.icon)); s.appendChild(document.createTextNode(c.v)); row.appendChild(s); });
      return row;
    }
    function fill(b) {
      banner.textContent = '';
      banner.className = 'vx-banner is-' + (b.tone || 'neutral') + (b.kind === 'summary' ? ' vx-banner--sum' : '');
      if (b.kind === 'summary') {
        var top = el('div', 'vx-banner__top', b.title); top.appendChild(el('small', null, b.corner || '')); banner.appendChild(top);
        var mid = el('div', 'vx-banner__mid'); mid.appendChild(value(b));
        if (b.note) mid.appendChild(el('div', 'vx-banner__n', b.note));
        banner.appendChild(mid); banner.appendChild(chips(b));
      } else {
        if (b.icon) banner.appendChild(icon(b.icon));
        banner.appendChild(el('div', 'vx-banner__h', b.headline));
        if (b.value) banner.appendChild(value(b));
        if (b.chips) banner.appendChild(chips(b));
        if (b.footnote) banner.appendChild(el('div', 'vx-banner__f', b.footnote));
      }
    }
    function show(i, withBanner) {
      var s = scenarios[i]; if (!s) return;
      current = i;
      q('[data-vx-pace]').textContent = s.pace;
      q('[data-vx-hrv]').textContent = s.hr;
      q('[data-vx-zone]').textContent = hrLabel + ' · ' + s.zone;
      var delta = q('[data-vx-delta]'); delta.textContent = s.delta; delta.classList.toggle('is-good', !!s.good);
      for (var k = 0; k < buttons.length; k++) buttons[k].setAttribute('aria-pressed', String(k === i));
      clearTimeout(bannerTimer); banner.classList.remove('is-on');
      if (s.banner && withBanner) {
        fill(s.banner);
        // Un fotograma después, para que se vea la transición.
        requestAnimationFrame(function () { banner.classList.add('is-on'); });
        if (!reduce) bannerTimer = setTimeout(function () { banner.classList.remove('is-on'); }, 3400);
      }
    }
    var loop = whileVisible(run, 5200, function () { show((current + 1) % scenarios.length, true); });
    [].forEach.call(buttons, function (b, i) {
      b.addEventListener('click', function () { show(i, true); loop.restart(); });
    });
  }
  // ---- Compartir con foto: el estudio. Cada plantilla dice el fondo, la pieza seleccionada y,
  // por pieza, [x, y, escala] en el lienzo (las que no salen, quitadas). Al cambiar, la guía del
  // centro se enciende (la cifra cae en ella).
  var studio = document.querySelector('[data-vx-studio]');
  if (studio) {
    var presets = {};
    try { presets = JSON.parse(studio.getAttribute('data-vx-studio')) || {}; } catch (e) { presets = {}; }
    var svg = studio.querySelector('svg');
    var pieces = studio.querySelectorAll('[data-pc]'), bgs = studio.querySelectorAll('[data-bg]');
    var presetButtons = studio.querySelectorAll('[data-vx-preset]');
    var presetNames = [].map.call(presetButtons, function (b) { return b.getAttribute('data-vx-preset'); });
    var shownPreset = 0, flashTimer = null;
    function applyPreset(i) {
      var p = presets[presetNames[i]]; if (!p) return;
      var before = studio.querySelectorAll('[data-pc]:not(.is-off)').length, after = Object.keys(p.pcs).length;
      [].forEach.call(pieces, function (g) {
        var name = g.getAttribute('data-pc'), v = p.pcs[name];
        if (v) g.style.transform = 'translate(' + v[0] + 'px,' + v[1] + 'px) scale(' + v[2] + ')';
        g.classList.toggle('is-off', !v);
        g.classList.toggle('is-sel', name === p.sel);
      });
      // La cifra de detrás y la de delante se mueven juntas: así, al cambiar de una a otra, se funden
      // en el mismo sitio.
      [].forEach.call(pieces, function (g) {
        var twin = g.getAttribute('data-twin'), v = twin && p.pcs[twin];
        if (v && !p.pcs[g.getAttribute('data-pc')]) g.style.transform = 'translate(' + v[0] + 'px,' + v[1] + 'px) scale(' + v[2] + ')';
      });
      [].forEach.call(bgs, function (b) { b.classList.toggle('is-on', b.getAttribute('data-bg') === p.bg); });
      for (var k = 0; k < presetButtons.length; k++) presetButtons[k].setAttribute('aria-pressed', String(k === i));
      shownPreset = i;
      if (reduce) return;
      clearTimeout(flashTimer);
      svg.classList.add('is-guide');
      // La papelera, cuando se quitan varias piezas de golpe (al pasar a «Mínima»).
      svg.classList.toggle('is-trash', before - after >= 3);
      flashTimer = setTimeout(function () { svg.classList.remove('is-guide', 'is-trash'); }, 1100);
    }
    var studioLoop = whileVisible(studio, 3600, function () { applyPreset((shownPreset + 1) % presetNames.length); });
    [].forEach.call(presetButtons, function (b, i) {
      b.addEventListener('click', function () { applyPreset(i); studioLoop.restart(); });
    });
  }

  // ---- Inglés: la lección. Por ejercicio: se ve, se elige la respuesta, se comprueba y se pasa al
  // siguiente; la barra de arriba avanza.
  var lesson = document.querySelector('[data-vx-lesson]');
  if (lesson) {
    var exercises = lesson.querySelectorAll('[data-vx-ex]');
    var prog = lesson.querySelector('[data-vx-lprog]');
    var exIndex = 0, beat = 0;
    function setProgress(f) { prog.style.setProperty('--f', f); }
    function resetExercise(ex) {
      ex.classList.remove('is-picked', 'is-checked');
      [].forEach.call(ex.querySelectorAll('.vx-opt'), function (o) { o.classList.remove('is-sel', 'is-ok'); });
      var gap = ex.querySelector('[data-vx-gap]'); if (gap) gap.textContent = '_____';
    }
    function showExercise(i) {
      [].forEach.call(exercises, function (ex, k) { ex.classList.toggle('is-on', k === i); });
      resetExercise(exercises[i]);
      setProgress(0.12 + 0.28 * i);
    }
    // Un paso cada 900 ms: 0 se ve, 2 elige, 3 comprueba, 6 siguiente.
    whileVisible(lesson, 900, function () {
      beat++;
      var ex = exercises[exIndex];
      var answer = ex.querySelectorAll('.vx-opt')[+ex.getAttribute('data-answer')];
      if (beat === 2) {
        ex.classList.add('is-picked');
        answer.classList.add('is-sel');
        var gap = ex.querySelector('[data-vx-gap]'); if (gap) gap.textContent = answer.textContent;
      } else if (beat === 3) {
        ex.classList.add('is-checked');
        answer.classList.add('is-ok');
        setProgress(0.12 + 0.28 * (exIndex + 1));
      } else if (beat >= 6) {
        beat = 0;
        exIndex = (exIndex + 1) % exercises.length;
        showExercise(exIndex);
      }
    });
  }

  // ---- Widget de inglés: un phrasal verb distinto «cada hora».
  var phr = document.querySelector('[data-vx-phr]');
  if (phr) {
    var cards = [];
    try { cards = JSON.parse(phr.getAttribute('data-vx-phr')) || []; } catch (e) { cards = []; }
    var phrIndex = 0, phrNumber = 7;
    var phrV = phr.querySelector('[data-vx-phrv]'), phrM = phr.querySelector('[data-vx-phrm]'), phrN = phr.querySelector('[data-vx-phrn]');
    whileVisible(phr, 3400, function () {
      if (!cards.length) return;
      phr.classList.add('is-fading');
      setTimeout(function () {
        phrIndex = (phrIndex + 1) % cards.length;
        phrNumber = phrNumber % 24 + 1;
        phrV.textContent = cards[phrIndex][0];
        phrM.textContent = cards[phrIndex][1];
        phrN.textContent = phrNumber + '/24';
        phr.classList.remove('is-fading');
      }, 260);
    });
  }

  // ---- Modo esfera (DoodleFaceView.swift + DoodleGlyphs.swift): los mismos trazos y el mismo
  // temblor «a rotulador», con un generador con semilla para que cada minuto se dibuje distinto.
  var face = document.querySelector('[data-vx-doodle]');
  if (face) {
    var faceData = {};
    try { faceData = JSON.parse(face.getAttribute('data-vx-doodle')) || {}; } catch (e) { faceData = {}; }
    var NS = 'http://www.w3.org/2000/svg';
    var FW = 184, FH = 228;
    // Dígitos: caja de 0,6 de ancho por 1 de alto. Un punto repetido es una esquina.
    function loop(cx, cy, rx, ry, n, a0) {
      n = n || 10; a0 = a0 == null ? -Math.PI / 2 : a0;
      var out = [];
      for (var k = 0; k <= n; k++) { var a = a0 + 2 * Math.PI * k / n; out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
      return out;
    }
    var GLYPHS = {
      '0': [loop(0.30, 0.50, 0.27, 0.48)],
      '1': [[[0.12, 0.20], [0.36, 0.02], [0.36, 0.02], [0.33, 1.00]]],
      '2': [[[0.04, 0.24], [0.12, 0.07], [0.30, 0.00], [0.48, 0.06], [0.56, 0.22], [0.50, 0.42], [0.30, 0.66], [0.04, 0.97], [0.04, 0.97], [0.58, 0.96]]],
      '3': [[[0.04, 0.12], [0.20, 0.01], [0.42, 0.02], [0.54, 0.16], [0.48, 0.34], [0.30, 0.45], [0.24, 0.47], [0.24, 0.47], [0.44, 0.53], [0.56, 0.70], [0.52, 0.88], [0.34, 0.99], [0.14, 0.98], [0.02, 0.86]]],
      '4': [[[0.42, 0.02], [0.00, 0.66], [0.00, 0.66], [0.60, 0.66]], [[0.44, 0.32], [0.42, 1.00]]],
      '5': [[[0.54, 0.02], [0.12, 0.03], [0.12, 0.03], [0.07, 0.43], [0.07, 0.43], [0.26, 0.37], [0.46, 0.43], [0.57, 0.60], [0.55, 0.82], [0.40, 0.97], [0.18, 1.00], [0.02, 0.90]]],
      '6': [[[0.48, 0.02], [0.26, 0.14], [0.10, 0.38], [0.03, 0.64], [0.08, 0.88], [0.26, 1.00], [0.46, 0.95], [0.57, 0.78], [0.52, 0.60], [0.34, 0.52], [0.14, 0.58], [0.05, 0.72]]],
      '7': [[[0.02, 0.03], [0.58, 0.02], [0.58, 0.02], [0.40, 0.42], [0.24, 1.00]]],
      '8': [loop(0.30, 0.25, 0.20, 0.23, 9), loop(0.30, 0.73, 0.27, 0.27)],
      '9': [loop(0.30, 0.28, 0.25, 0.27, 9, 0).concat([[0.54, 0.60], [0.50, 1.00]])],
      '-': [[[0.10, 0.55], [0.50, 0.53]]]
    };
    var ICONS = {
      heart: [[[0.50, 0.30], [0.38, 0.12], [0.18, 0.10], [0.05, 0.28], [0.10, 0.50], [0.50, 0.92], [0.50, 0.92], [0.90, 0.50], [0.95, 0.28], [0.82, 0.10], [0.62, 0.12], [0.50, 0.30]]],
      shoe: [[[0.05, 0.86], [0.08, 0.35], [0.08, 0.35], [0.32, 0.45], [0.50, 0.56], [0.78, 0.62], [0.93, 0.72], [0.95, 0.86], [0.95, 0.86], [0.05, 0.86]],
        [[0.30, 0.47], [0.24, 0.62]], [[0.42, 0.53], [0.36, 0.66]]]
    };
    var PALETTE = ['#FF9F0A', '#30D158', '#FF375F', '#64D2FF', '#BF5AF2', '#FFD60A', '#FF453A', '#0A84FF'];
    function narrow(c) { return c === ':' || c === '.' || c === ','; }
    function glyphWidth(c) { return c === ':' ? 0.3 : (c === '.' || c === ',') ? 0.22 : 0.6; }
    function advance(c) { return glyphWidth(c) + (narrow(c) ? 0 : 0.12); }
    function textWidth(t) {
      var w = 0; for (var i = 0; i < t.length; i++) w += advance(t[i]);
      return t.length ? w - (narrow(t[t.length - 1]) ? 0 : 0.12) : 0;
    }
    function rng(seed) {   // mulberry32
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        var t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function uni(r, lo, hi) { return lo + (hi - lo) * r(); }
    function jitter(strokes, amount, cx, cy, r) {
      var angle = uni(r, -0.07, 0.07), scale = uni(r, 0.95, 1.05), ca = Math.cos(angle), sa = Math.sin(angle);
      return strokes.map(function (stroke) {
        var out = [], last = null;
        stroke.forEach(function (p) {
          if (last && p[0] === last[0] && p[1] === last[1] && out.length) { out.push(out[out.length - 1]); return; }
          var x = p[0] + uni(r, -amount, amount), y = p[1] + uni(r, -amount, amount);
          var dx = (x - cx) * scale, dy = (y - cy) * scale;
          out.push([cx + dx * ca - dy * sa, cy + dx * sa + dy * ca]);
          last = p;
        });
        return out;
      });
    }
    function smooth(pts) {
      var d = 'M' + pts[0][0].toFixed(2) + ' ' + pts[0][1].toFixed(2);
      if (pts.length < 3) return d + ' L' + pts[pts.length - 1][0].toFixed(2) + ' ' + pts[pts.length - 1][1].toFixed(2);
      for (var i = 1; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        d += ' Q' + a[0].toFixed(2) + ' ' + a[1].toFixed(2) + ' ' + ((a[0] + b[0]) / 2).toFixed(2) + ' ' + ((a[1] + b[1]) / 2).toFixed(2);
      }
      var z = pts[pts.length - 1];
      return d + ' L' + z[0].toFixed(2) + ' ' + z[1].toFixed(2);
    }
    function node(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      (parent || face).appendChild(e);
      return e;
    }
    function strokePath(d, color, width) {
      node('path', { d: d, fill: 'none', stroke: color, 'stroke-width': width.toFixed(2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    }
    function dot(x, y, rad, color) { node('circle', { cx: x.toFixed(2), cy: y.toFixed(2), r: rad.toFixed(2), fill: color }); }
    // Texto dibujado: `tint` null = un color vivo por carácter, nunca dos iguales seguidos.
    function doodle(text, cx, cy, h, tint, lineWidth, r) {
      var x = cx - textWidth(text) * h / 2, top = cy - h / 2, prev = -1;
      for (var i = 0; i < text.length; i++) {
        var c = text[i], color = tint;
        if (!tint) { var idx = Math.floor(r() * PALETTE.length); if (idx === prev) idx = (idx + 1) % PALETTE.length; prev = idx; color = PALETTE[idx]; }
        if (c === ':') {
          var dcx = x + 0.3 * h / 2;
          [0.36, 0.70].forEach(function (dy) { dot(dcx + uni(r, -0.02, 0.02) * h, top + dy * h, h * 0.05, color); });
        } else if (c === '.' || c === ',') {
          dot(x + 0.11 * h, top + 0.92 * h, h * 0.065, color);
          if (c === ',') strokePath('M' + (x + 0.14 * h) + ' ' + (top + 0.95 * h) + ' L' + (x + 0.06 * h) + ' ' + (top + 1.12 * h), color, lineWidth);
        } else if (GLYPHS[c]) {
          jitter(GLYPHS[c], 0.04, 0.3, 0.5, r).forEach(function (s) {
            strokePath(smooth(s.map(function (p) { return [x + p[0] * h, top + p[1] * h]; })), color, lineWidth);
          });
        }
        x += advance(c) * h;
      }
    }
    function label(text, x, y, size, color, anchor) {
      var t = node('text', { x: x.toFixed(2), y: y.toFixed(2), fill: color, 'font-size': size.toFixed(2), 'text-anchor': anchor || 'middle', 'class': 'vx-doodle__t' });
      t.textContent = text;
      return t;
    }
    function value(text, unit, cx, cy, h, r) {
      var unitSize = h * 0.62, unitWidth = unit.length * unitSize * 0.62, gap = h * 0.2;
      var valueWidth = textWidth(text) * h, left = cx - (valueWidth + gap + unitWidth) / 2;
      doodle(text, left + valueWidth / 2, cy, h, '#fff', h * 0.1, r);
      label(unit, left + valueWidth + gap, cy + h * 0.18 + unitSize * 0.35, unitSize, '#fff', 'start');
    }
    function iconItem(icon, text, cx, cy, h, r) {
      var size = h * 0.95, spacing = h * 0.25, tw = textWidth(text) * h, left = cx - (size + spacing + tw) / 2, top = cy - size / 2;
      jitter(ICONS[icon], 0.03, 0.5, 0.5, r).forEach(function (s) {
        strokePath(smooth(s.map(function (p) { return [left + p[0] * size, top + p[1] * size]; })), '#FF453A', h * 0.11);
      });
      doodle(text, left + size + spacing + tw / 2, cy, h, '#fff', h * 0.11, r);
    }
    // Arco pegado al borde, con su tirador. Grados: 0 = derecha, 90 = abajo.
    function gauge(a0, a1, progress, color) {
      var cx = FW / 2, cy = FH / 2, rx = FW * 0.46, ry = FH * 0.46, lw = FW * 0.028;
      function pt(t) { var a = (a0 + (a1 - a0) * t) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }
      function arc(t0, t1) { var d = ''; for (var k = 0; k <= 24; k++) { var p = pt(t0 + (t1 - t0) * k / 24); d += (k ? ' L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2); } return d; }
      strokePath(arc(0, 1), 'rgba(255,255,255,.22)', lw);
      strokePath(arc(0, progress), color, lw);
      var knob = pt(progress);
      dot(knob[0], knob[1], lw * 0.95, color); dot(knob[0], knob[1], lw * 0.42, '#000');
    }
    var minute = 0;
    function drawFace() {
      while (face.firstChild) face.removeChild(face.firstChild);
      var r = rng(0x2545F491 ^ (minute * 2654435761));
      // La hora (10:08, 10:09…), con la altura del caso más ancho («00:00»).
      var parts = String(faceData.time || '10:08').split(':');
      var total = (+parts[0]) * 60 + (+parts[1]) + minute;
      var time = Math.floor(total / 60) % 24 + ':' + ('0' + total % 60).slice(-2);
      var th = Math.min(FW * 0.86 / textWidth('00:00'), FH * 0.23), cy = FH * 0.5;
      doodle(time, FW / 2, cy, th, null, th * 0.075, r);
      var vh = FH * 0.06;
      gauge(200, 225, 0.62, '#fff');
      value(faceData.km || '', 'km', FW * 0.35, FH * 0.22, vh, r);
      label(faceData.km_prev || '', FW * 0.35, FH * 0.30 + 3.6, 10.5, '#999');
      gauge(340, 315, 0.58, '#fff');
      value(faceData.money || '', '€', FW * 0.65, FH * 0.22, vh, r);
      label(faceData.days || '', FW * 0.65, FH * 0.30 + 3.6, 10.5, '#999');
      var rowH = FH * 0.062, rowY = cy + th / 2 + FH * 0.075;
      iconItem('shoe', faceData.steps || '', FW * 0.33, rowY, rowH, r);
      iconItem('heart', faceData.hr || '', FW * 0.67, rowY, rowH, r);
      // El phrasal verb de la hora, curvado por abajo.
      var R = FH * 0.43 - 4, span = 0.9, ax = FW / 2, ay = FH / 2;
      var p0 = [ax + R * Math.cos(Math.PI / 2 + span), ay + R * Math.sin(Math.PI / 2 + span)];
      var p1 = [ax + R * Math.cos(Math.PI / 2 - span), ay + R * Math.sin(Math.PI / 2 - span)];
      var defs = node('defs', {});
      node('path', { id: 'vxDoodleArc', d: 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A' + R + ' ' + R + ' 0 0 0 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) }, defs);
      var curved = node('text', { 'class': 'vx-doodle__t vx-doodle__arc', 'font-size': '11.5', fill: 'rgba(255,255,255,.92)' });
      var tp = node('textPath', { href: '#vxDoodleArc', startOffset: '50%', 'text-anchor': 'middle' }, curved);
      tp.textContent = faceData.phrase || '';
    }
    drawFace();
    whileVisible(face, 2600, function () { minute++; drawFace(); });
  }
})();
