/* Strategic Chaos Steps — interactive simulators: maps, learning dynamics, bifurcations, control.
   Charts are plain SVG/canvas so the app works offline with no libraries. */
var W = (function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  // ---------- small helpers ----------
  function h(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function s(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function fmt(x, d) {
    if (!isFinite(x)) return "–";
    d = d == null ? 2 : d;
    var r = Number(x.toFixed(d));
    return String(r);
  }
  function frac(x) {
    // show simple fractions where exact
    for (var den = 1; den <= 12; den++) {
      var num = Math.round(x * den);
      if (Math.abs(num / den - x) < 1e-9) return den === 1 ? String(num) : num + "/" + den;
    }
    return fmt(x, 3);
  }
  function slider(label, min, max, step, val, onInput, unit) {
    var wrap = h("label", { class: "sl" });
    var top = h("div", { class: "sl-top" });
    var name = h("span", null, label);
    var out = h("b", null, fmt(val, 2) + (unit || ""));
    top.appendChild(name); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () {
      out.textContent = fmt(+inp.value, 2) + (unit || "");
      onInput(+inp.value);
    });
    wrap.appendChild(top); wrap.appendChild(inp);
    wrap.set = function (v) { inp.value = v; out.textContent = fmt(v, 2) + (unit || ""); };
    return wrap;
  }
  function numInput(val, onChange) {
    var i = h("input", { type: "number", step: "any", value: val, class: "num", inputmode: "decimal" });
    i.addEventListener("input", function () { var v = parseFloat(i.value); if (isFinite(v)) onChange(v); });
    return i;
  }
  var PAL = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)", "var(--c7)"];

  // ---------- line chart ----------
  function niceTicks(min, max, n) {
    var span = max - min || 1, step = Math.pow(10, Math.floor(Math.log10(span / n)));
    var err = span / n / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var t = [], v = Math.ceil(min / step) * step;
    for (; v <= max + step * 1e-6; v += step) t.push(Number(v.toFixed(10)));
    return t;
  }
  /* opts: {xMin,xMax,yMin,yMax,xLabel,yLabel,series:[{name,color,pts,dash,width}],
            dots:[{x,y,color,label}], vlines:[{x,label,color}], hlines:[{y,label,color}], area:{pts,color}} */
  function lineChart(opts) {
    var Wd = 360, Ht = 230, L = 44, Rm = 12, T = 12, B = 40;
    var svg = s("svg", { viewBox: "0 0 " + Wd + " " + Ht, class: "chart", role: "img" });
    var x0 = opts.xMin, x1 = opts.xMax, y0 = opts.yMin, y1 = opts.yMax;
    if (y0 === undefined || y1 === undefined) {
      var ys = [];
      opts.series.forEach(function (se) { se.pts.forEach(function (p) { if (isFinite(p[1])) ys.push(p[1]); }); });
      (opts.dots || []).forEach(function (d) { ys.push(d.y); });
      y0 = y0 !== undefined ? y0 : Math.min.apply(null, ys);
      y1 = y1 !== undefined ? y1 : Math.max.apply(null, ys);
      var pad = (y1 - y0) * 0.08 || 1; if (opts.yMin === undefined) y0 -= pad; if (opts.yMax === undefined) y1 += pad;
    }
    function X(x) { return L + (x - x0) / (x1 - x0) * (Wd - L - Rm); }
    function Y(y) { return T + (1 - (y - y0) / (y1 - y0)) * (Ht - T - B); }
    var g = s("g", {});
    niceTicks(y0, y1, 5).forEach(function (t) {
      g.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(t), y2: Y(t), class: "grid" }));
      g.appendChild(s("text", { x: L - 5, y: Y(t) + 3, class: "tick", "text-anchor": "end" }, fmt(t, 2)));
    });
    niceTicks(x0, x1, 6).forEach(function (t) {
      g.appendChild(s("line", { x1: X(t), x2: X(t), y1: T, y2: Ht - B, class: "grid" }));
      g.appendChild(s("text", { x: X(t), y: Ht - B + 13, class: "tick", "text-anchor": "middle" }, fmt(t, 2)));
    });
    g.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Ht - B, y2: Ht - B, class: "axis" }));
    g.appendChild(s("line", { x1: L, x2: L, y1: T, y2: Ht - B, class: "axis" }));
    if (opts.xLabel) g.appendChild(s("text", { x: (L + Wd - Rm) / 2, y: Ht - 6, class: "alabel", "text-anchor": "middle" }, opts.xLabel));
    if (opts.yLabel) g.appendChild(s("text", { x: 11, y: (T + Ht - B) / 2, class: "alabel", "text-anchor": "middle", transform: "rotate(-90 11 " + ((T + Ht - B) / 2) + ")" }, opts.yLabel));
    svg.appendChild(g);
    var clipId = "c" + Math.random().toString(36).slice(2);
    var defs = s("defs", {}); var cp = s("clipPath", { id: clipId });
    cp.appendChild(s("rect", { x: L, y: T, width: Wd - L - Rm, height: Ht - T - B })); defs.appendChild(cp); svg.appendChild(defs);
    var plot = s("g", { "clip-path": "url(#" + clipId + ")" });
    if (opts.area) {
      var d = opts.area.pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join("");
      d += "L" + X(opts.area.pts[opts.area.pts.length - 1][0]) + "," + Y(y0) + "L" + X(opts.area.pts[0][0]) + "," + Y(y0) + "Z";
      plot.appendChild(s("path", { d: d, fill: opts.area.color, opacity: 0.15 }));
    }
    (opts.vlines || []).forEach(function (v) {
      plot.appendChild(s("line", { x1: X(v.x), x2: X(v.x), y1: T, y2: Ht - B, stroke: v.color || "var(--muted)", "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
    });
    (opts.hlines || []).forEach(function (v) {
      plot.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(v.y), y2: Y(v.y), stroke: v.color || "var(--muted)", "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
    });
    opts.series.forEach(function (se, i) {
      var d = "", pen = false;
      se.pts.forEach(function (p) {
        if (!isFinite(p[1])) { pen = false; return; }
        d += (pen ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); pen = true;
      });
      plot.appendChild(s("path", { d: d, fill: "none", stroke: se.color || PAL[i], "stroke-width": se.width || 2.5, "stroke-dasharray": se.dash || "", "stroke-linejoin": "round" }));
    });
    (opts.dots || []).forEach(function (dt) {
      plot.appendChild(s("circle", { cx: X(dt.x), cy: Y(dt.y), r: 5, fill: dt.color || "var(--accent)", stroke: "var(--card)", "stroke-width": 2 }));
    });
    svg.appendChild(plot);
    (opts.vlines || []).forEach(function (v) { if (v.label) svg.appendChild(s("text", { x: X(v.x) + 4, y: T + 11, class: "vlabel" }, v.label)); });
    (opts.dots || []).forEach(function (dt) { if (dt.label) svg.appendChild(s("text", { x: X(dt.x) + 8, y: Y(dt.y) - 7, class: "vlabel" }, dt.label)); });
    var wrap = h("div", { class: "chartwrap" });
    wrap.appendChild(svg);
    var named = opts.series.filter(function (se) { return se.name; });
    if (named.length) {
      var lg = h("div", { class: "legend" });
      named.forEach(function (se) {
        var i = opts.series.indexOf(se);
        lg.appendChild(h("span", null, '<i style="background:' + (se.color || PAL[i]) + '"></i>' + se.name));
      });
      wrap.appendChild(lg);
    }
    return wrap;
  }

  // ---------- bar chart ----------
  /* opts: {cats:[], series:[{name,color,values}], yLabel, yMax, horizontal, fmt} */
  function barChart(opts) {
    var n = opts.cats.length, m = opts.series.length;
    var Wd = 360, Ht = opts.height || 230, L = 44, Rm = 10, T = 14, B = 46;
    var svg = s("svg", { viewBox: "0 0 " + Wd + " " + Ht, class: "chart" });
    var all = []; opts.series.forEach(function (se) { all = all.concat(se.values); });
    var y0 = Math.min(0, Math.min.apply(null, all)), y1 = opts.yMax || Math.max.apply(null, all) * 1.12 || 1;
    function Y(y) { return T + (1 - (y - y0) / (y1 - y0)) * (Ht - T - B); }
    niceTicks(y0, y1, 5).forEach(function (t) {
      svg.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(t), y2: Y(t), class: "grid" }));
      svg.appendChild(s("text", { x: L - 5, y: Y(t) + 3, class: "tick", "text-anchor": "end" }, fmt(t, 2)));
    });
    svg.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(0), y2: Y(0), class: "axis" }));
    var gw = (Wd - L - Rm) / n, bw = Math.min(34, gw * 0.8 / m);
    opts.cats.forEach(function (c, i) {
      var gx = L + gw * i + (gw - bw * m) / 2;
      opts.series.forEach(function (se, j) {
        var v = se.values[i], yy = Y(Math.max(v, 0)), hh = Math.abs(Y(v) - Y(0));
        svg.appendChild(s("rect", { x: gx + j * bw, y: yy, width: bw - 2, height: Math.max(hh, 0.5), rx: 3, fill: se.color || PAL[j] }));
        if (opts.labels !== false) svg.appendChild(s("text", { x: gx + j * bw + (bw - 2) / 2, y: (v >= 0 ? yy - 3 : yy + hh + 10), class: "blabel", "text-anchor": "middle" }, opts.fmt ? opts.fmt(v) : fmt(v, 1)));
      });
      var lines = String(c).split("\n");
      lines.forEach(function (ln, k) {
        svg.appendChild(s("text", { x: L + gw * i + gw / 2, y: Ht - B + 14 + k * 12, class: "tick", "text-anchor": "middle" }, ln));
      });
    });
    if (opts.yLabel) svg.appendChild(s("text", { x: 11, y: (T + Ht - B) / 2, class: "alabel", "text-anchor": "middle", transform: "rotate(-90 11 " + ((T + Ht - B) / 2) + ")" }, opts.yLabel));
    var wrap = h("div", { class: "chartwrap" });
    wrap.appendChild(svg);
    if (m > 1 || opts.legend) {
      var lg = h("div", { class: "legend" });
      opts.series.forEach(function (se, j) { lg.appendChild(h("span", null, '<i style="background:' + (se.color || PAL[j]) + '"></i>' + se.name)); });
      wrap.appendChild(lg);
    }
    return wrap;
  }

  // ---------- 2×2 game analysis ----------

  // ---------- shared helpers for the simulators ----------
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#888"; }
  function info() { return h("div", { class: "winfo" }); }
  function pill(kind, text) { return "<span class='pill " + kind + "'>" + text + "</span>"; }
  function seq(n, f) { var a = []; for (var i = 0; i < n; i++) a.push(f(i)); return a; }
  function chartBox() { return h("div"); }
  function put(box, node) { box.innerHTML = ""; box.appendChild(node); }
  function select(label, options, cur, onPick) {
    var row = h("div", { class: "wrow" }, "<span class='lbl'>" + label + "</span>");
    var sel = h("select", { class: "sel" });
    options.forEach(function (o) { var op = h("option", { value: o[0] }, o[1]); if (o[0] === cur) op.selected = true; sel.appendChild(op); });
    sel.addEventListener("change", function () { onPick(sel.value); });
    row.appendChild(sel); return row;
  }
  function buttons(list) {
    var row = h("div", { class: "btnrow" });
    list.forEach(function (b) { var x = h("button", { class: "btn ghost" }, b[0]); x.onclick = b[1]; row.appendChild(x); });
    return row;
  }
  // canvas with a math coordinate frame
  function canvasPlot(o) {
    var cv = h("canvas", { class: "plot", width: 720, height: o.height || 440 });
    var ctx = cv.getContext("2d"), Wd = cv.width, Ht = cv.height, L = 70, R = 16, T = 18, B = 56;
    var f = {
      cv: cv, ctx: ctx,
      X: function (x) { return L + (x - o.xMin) / (o.xMax - o.xMin) * (Wd - L - R); },
      Y: function (y) { return T + (1 - (y - o.yMin) / (o.yMax - o.yMin)) * (Ht - T - B); },
      clear: function () {
        ctx.clearRect(0, 0, Wd, Ht);
        ctx.font = "20px system-ui, sans-serif"; ctx.lineWidth = 1;
        ctx.strokeStyle = css("--line"); ctx.fillStyle = css("--muted");
        niceTicks(o.yMin, o.yMax, 5).forEach(function (t) { var y = f.Y(t); ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(Wd - R, y); ctx.stroke(); ctx.textAlign = "right"; ctx.fillText(fmt(t, 2), L - 8, y + 6); });
        niceTicks(o.xMin, o.xMax, 6).forEach(function (t) { var x = f.X(t); ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, Ht - B); ctx.stroke(); ctx.textAlign = "center"; ctx.fillText(fmt(t, 2), x, Ht - B + 24); });
        ctx.strokeStyle = css("--muted"); ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, Ht - B); ctx.lineTo(Wd - R, Ht - B); ctx.stroke();
        ctx.textAlign = "center"; if (o.xLabel) ctx.fillText(o.xLabel, (L + Wd - R) / 2, Ht - 8);
        if (o.yLabel) { ctx.save(); ctx.translate(20, (T + Ht - B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.yLabel, 0, 0); ctx.restore(); }
      },
      dot: function (x, y, color, r) { ctx.fillStyle = color; ctx.fillRect(f.X(x) - (r || 1), f.Y(y) - (r || 1), 2 * (r || 1), 2 * (r || 1)); },
      path: function (pts, color, w) {
        ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.beginPath();
        pts.forEach(function (p, i) { if (i) ctx.lineTo(f.X(p[0]), f.Y(p[1])); else ctx.moveTo(f.X(p[0]), f.Y(p[1])); });
        ctx.stroke(); ctx.lineWidth = 1;
      },
      mark: function (x, y, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(f.X(x), f.Y(y), 7, 0, 7); ctx.fill(); }
    };
    return f;
  }

  // ---------- 1. Logistic map: time series, cobweb, sensitivity ----------
  function logistic(el, o) {
    var r = o.r || 3.2, x0 = 0.2, eps = 1e-6;
    el.appendChild(h("div", { class: "wtitle" }, "Logistic map  x(t+1) = r·x(t)·(1 − x(t))"));
    el.appendChild(slider("Growth parameter r", 2.5, 4, 0.01, r, function (v) { r = v; draw(); }));
    el.appendChild(slider("Starting value x(0)", 0.01, 0.99, 0.01, x0, function (v) { x0 = v; draw(); }));
    el.appendChild(buttons([["r = 2.8 (fixed point)", function () { set(2.8); }], ["r = 3.2 (period 2)", function () { set(3.2); }], ["r = 3.5 (period 4)", function () { set(3.5); }], ["r = 3.9 (chaos)", function () { set(3.9); }]]));
    var c1 = chartBox(), c2 = chartBox(), inf = info();
    el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    var sl = el.querySelectorAll(".sl");
    function set(v) { r = v; sl[0].set(v); draw(); }
    function draw() {
      var a = [x0], b = [x0 + eps];
      for (var t = 0; t < 60; t++) { a.push(r * a[t] * (1 - a[t])); b.push(r * b[t] * (1 - b[t])); }
      put(c1, lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: 1, xLabel: "time step t", yLabel: "x(t)",
        series: [{ name: "x(0) = " + fmt(x0, 2), pts: a.map(function (v, i) { return [i, v]; }) }, { name: "x(0) + 0.000001", pts: b.map(function (v, i) { return [i, v]; }), dash: "5 4", color: "var(--c2)" }] }));
      // cobweb
      var cw = [[x0, 0]], x = x0;
      for (var k = 0; k < 40; k++) { var y = r * x * (1 - x); cw.push([x, y]); cw.push([y, y]); x = y; }
      put(c2, lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "x(t)", yLabel: "x(t+1)",
        series: [{ name: "map f(x)", pts: seq(101, function (i) { var u = i / 100; return [u, r * u * (1 - u)]; }), color: "var(--c3)" }, { name: "diagonal", pts: [[0, 0], [1, 1]], color: "var(--muted)", dash: "4 3", width: 1.5 }, { name: "cobweb", pts: cw, color: "var(--c1)", width: 1.5 }] }));
      // Lyapunov exponent
      var z = 0.3, sum = 0;
      for (var i = 0; i < 500; i++) z = r * z * (1 - z);
      for (i = 0; i < 4000; i++) { z = r * z * (1 - z); sum += Math.log(Math.abs(r * (1 - 2 * z)) + 1e-300); }
      var lam = sum / 4000, xs = 1 - 1 / r, slope = 2 - r;
      inf.innerHTML = "Fixed point x* = 1 − 1/r = <b>" + fmt(xs, 3) + "</b>, slope f′(x*) = 2 − r = <b>" + fmt(slope, 2) + "</b> → " +
        (Math.abs(slope) < 1 ? pill("good", "stable (|f′| < 1)") : pill("bad", "unstable (|f′| > 1)")) +
        "<br>Lyapunov exponent λ ≈ <b>" + fmt(lam, 3) + "</b> → " + (lam > 0.005 ? pill("bad", "chaotic: nearby starts separate") : pill("good", "regular: nearby starts stay together")) +
        "<br>Gap between the two runs at t = 60: <b>" + fmt(Math.abs(a[60] - b[60]), 6) + "</b> (started 0.000001 apart).";
    }
    draw();
  }

  // ---------- 2. Stability of a 2-D linear map ----------
  function stability(el, o) {
    var M = [[0.9, -0.4], [0.3, 0.8]];
    el.appendChild(h("div", { class: "wtitle" }, "Linear map  z(t+1) = J·z(t): the eigenvalues decide everything"));
    var names = [["J11", 0, 0], ["J12", 0, 1], ["J21", 1, 0], ["J22", 1, 1]];
    names.forEach(function (nm) { el.appendChild(slider(nm[0], -2, 2, 0.05, M[nm[1]][nm[2]], function (v) { M[nm[1]][nm[2]] = v; draw(); })); });
    var c1 = chartBox(), c2 = chartBox(), inf = info();
    el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    function draw() {
      var tr = M[0][0] + M[1][1], det = M[0][0] * M[1][1] - M[0][1] * M[1][0], disc = tr * tr / 4 - det, ev;
      if (disc >= 0) ev = [[tr / 2 + Math.sqrt(disc), 0], [tr / 2 - Math.sqrt(disc), 0]];
      else ev = [[tr / 2, Math.sqrt(-disc)], [tr / 2, -Math.sqrt(-disc)]];
      var mod = ev.map(function (e) { return Math.hypot(e[0], e[1]); }), rho = Math.max(mod[0], mod[1]);
      put(c1, lineChart({ xMin: -2.2, xMax: 2.2, yMin: -1.6, yMax: 1.6, xLabel: "real part", yLabel: "imaginary part",
        series: [{ name: "unit circle |λ| = 1", pts: seq(121, function (i) { var a = i / 120 * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; }), color: "var(--muted)", dash: "4 3", width: 1.5 }],
        dots: ev.map(function (e, i) { return { x: e[0], y: e[1], color: mod[i] < 1 ? "var(--good)" : "var(--bad)", label: "λ" + (i + 1) }; }) }));
      var z = [1, 0.5], pts = [[0, z[0]]];
      for (var t = 1; t <= 40; t++) { z = [M[0][0] * z[0] + M[0][1] * z[1], M[1][0] * z[0] + M[1][1] * z[1]]; pts.push([t, Math.max(-6, Math.min(6, z[0]))]); }
      put(c2, lineChart({ xMin: 0, xMax: 40, yMin: -3, yMax: 3, xLabel: "time step t", yLabel: "deviation z₁(t)", series: [{ name: "deviation from equilibrium", pts: pts }] }));
      var dom = mod[0] >= mod[1] ? ev[0] : ev[1];
      var kind = disc < 0 ? "complex pair → the deviation rotates (oscillates)" : dom[0] < 0 ? "real, dominant eigenvalue negative → the deviation flips sign every step" : "real, positive → the deviation shrinks or grows without rotating";
      inf.innerHTML = "λ₁ = " + fmt(ev[0][0], 3) + (ev[0][1] ? " + " + fmt(Math.abs(ev[0][1]), 3) + "i" : "") + ", λ₂ = " + fmt(ev[1][0], 3) + (ev[1][1] ? " − " + fmt(Math.abs(ev[1][1]), 3) + "i" : "") +
        "<br>Spectral radius ρ = max|λ| = <b>" + fmt(rho, 3) + "</b> → " + (rho < 1 ? pill("good", "stable: ρ < 1") : pill("bad", "unstable: ρ ≥ 1")) + "<br>" + kind + ".";
    }
    draw();
  }

  // ---------- 3. Bifurcation diagram + Lyapunov exponent ----------
  function bifurc(el, o) {
    var model = o.model || "logistic";
    var M = {
      logistic: { name: "Logistic map", pMin: 2.5, pMax: 4, pLab: "parameter r", yMin: 0, yMax: 1, yLab: "long-run x",
        run: function (p) { var x = 0.3, out = [], s = 0; for (var i = 0; i < 400; i++) x = p * x * (1 - x); for (i = 0; i < 300; i++) { x = p * x * (1 - x); s += Math.log(Math.abs(p * (1 - 2 * x)) + 1e-300); if (i < 120) out.push(x); } return { pts: out, le: s / 300 }; } },
      cournot: { name: "Cournot duopoly with gradient learning (a − c = 1, b = 1)", pMin: 1.5, pMax: 2.85, pLab: "learning speed α", yMin: 0, yMax: 0.8, yLab: "long-run output q₁",
        run: function (p) { return cournotRun(p, 0, 400, 300).res; } }
    };
    el.appendChild(select("Model", [["logistic", "Logistic map"], ["cournot", "Cournot learning duopoly"]], model, function (v) { model = v; draw(); }));
    var title = h("div", { class: "wtitle" }); el.appendChild(title);
    var pl = null, wrapA = chartBox(), wrapB = chartBox(), inf = info();
    el.appendChild(wrapA); el.appendChild(wrapB); el.appendChild(inf);
    function draw() {
      var m = M[model]; title.textContent = m.name;
      pl = canvasPlot({ xMin: m.pMin, xMax: m.pMax, yMin: m.yMin, yMax: m.yMax, xLabel: m.pLab, yLabel: m.yLab, height: 460 });
      put(wrapA, pl.cv); pl.clear();
      var col = css("--c1"), les = [], N = 360;
      for (var k = 0; k <= N; k++) {
        var p = m.pMin + (m.pMax - m.pMin) * k / N, r = m.run(p);
        r.pts.forEach(function (y) { if (y >= m.yMin && y <= m.yMax) pl.dot(p, y, col, 1.2); });
        les.push([p, isFinite(r.le) ? Math.max(-1, r.le) : NaN]);
      }
      put(wrapB, lineChart({ xMin: m.pMin, xMax: m.pMax, yMin: -1, yMax: 0.8, xLabel: m.pLab, yLabel: "Lyapunov exponent λ", hlines: [{ y: 0, color: "var(--bad)" }], series: [{ name: "λ > 0 means chaos", pts: les, color: "var(--c2)", width: 1.8 }] }));
      inf.innerHTML = model === "logistic" ? "Read left to right: one branch (fixed point) → splits at r = 3 (period 2) → 4 → 8 … → chaos near r ≈ 3.57. White gaps inside the chaos are periodic windows (e.g. period 3 near r ≈ 3.83), where λ dips below zero." :
        "One branch = firms settle at the Nash output q* = 1/3. At α = 2 the branch splits (flip bifurcation, exactly where |λ| = 1). More splits follow, and around α ≈ 2.58 the outputs become chaotic (λ > 0). Past α ≈ 2.83 the learning breaks down and output collapses.";
    }
    draw();
  }
  function cournotRun(al, kappa, burn, keep, q0) {
    var q1 = q0 ? q0[0] : 0.3, q2 = q0 ? q0[1] : 0.36, v1 = 0.8, v2 = 0.6, s = 0, out = [], series = [], ok = true;
    for (var t = 0; t < burn + keep; t++) {
      var J11 = 1 + al * (1 - 4 * q1 - q2), J12 = -al * q1, J21 = -al * q2, J22 = 1 + al * (1 - 4 * q2 - q1);
      J11 = (1 - kappa) * J11 + kappa; J12 *= (1 - kappa); J21 *= (1 - kappa); J22 = (1 - kappa) * J22 + kappa;
      var w1 = J11 * v1 + J12 * v2, w2 = J21 * v1 + J22 * v2, n = Math.hypot(w1, w2) || 1e-300; v1 = w1 / n; v2 = w2 / n;
      var f1 = q1 + al * q1 * (1 - 2 * q1 - q2), f2 = q2 + al * q2 * (1 - 2 * q2 - q1);
      q1 = (1 - kappa) * f1 + kappa * q1; q2 = (1 - kappa) * f2 + kappa * q2;
      if (!(q1 > 0 && q2 > 0 && q1 < 5 && q2 < 5)) { ok = false; break; }
      series.push([q1, q2]);
      if (t >= burn) { s += Math.log(n); if (out.length < 120) out.push(q1); }
    }
    return { res: { pts: ok ? out : [], le: ok ? s / keep : NaN }, ok: ok, series: series };
  }

  // ---------- 4. Cournot gradient learning with control ----------
  function cournot(el, o) {
    var al = o.alpha || 1.5, kappa = o.kappa || 0, d = 0.03;
    el.appendChild(h("div", { class: "wtitle" }, "Two firms learn by gradient steps:  q(t+1) = q + α·q·∂π/∂q   (a − c = 1, b = 1, so q* = 1/3)"));
    var sa = slider("Learning speed α (how aggressively firms adjust)", 0.5, 3, 0.01, al, function (v) { al = v; draw(); });
    el.appendChild(sa);
    if (o.control) el.appendChild(slider("Control: inertia κ (weight on last output)", 0, 0.9, 0.01, kappa, function (v) { kappa = v; draw(); }));
    el.appendChild(slider("Initial difference between firms", 0, 0.2, 0.01, d, function (v) { d = v; draw(); }));
    el.appendChild(buttons([["α = 1.5", function () { sa.set(1.5); al = 1.5; draw(); }], ["α = 2.2", function () { sa.set(2.2); al = 2.2; draw(); }], ["α = 2.5", function () { sa.set(2.5); al = 2.5; draw(); }], ["α = 2.7", function () { sa.set(2.7); al = 2.7; draw(); }]]));
    var c1 = chartBox(), c2 = chartBox(), inf = info();
    el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    function draw() {
      var r = cournotRun(al, kappa, 0, 600, [1 / 3 - d / 2 + 0.001, 1 / 3 + d / 2]);
      var s = r.series.slice(0, 80);
      put(c1, lineChart({ xMin: 0, xMax: 80, yMin: 0, yMax: 0.8, xLabel: "round t", yLabel: "output", hlines: [{ y: 1 / 3, color: "var(--good)" }],
        series: [{ name: "firm 1", pts: s.map(function (q, i) { return [i, q[0]]; }) }, { name: "firm 2", pts: s.map(function (q, i) { return [i, q[1]]; }), color: "var(--c2)", dash: "5 3" }, { name: "Nash q* = 1/3", pts: [], color: "var(--good)" }] }));
      var tail = r.series.slice(-300);
      put(c2, lineChart({ xMin: 0, xMax: 0.8, yMin: 0, yMax: 0.8, xLabel: "q₁(t)", yLabel: "q₁(t+1)", series: [{ name: "return map (last 300 rounds)", pts: [], color: "var(--c1)" }],
        dots: tail.slice(-151, -1).map(function (q, i, arr) { var nx = tail[tail.length - 150 + i]; return { x: q[0], y: nx ? nx[0] : q[0], color: "var(--c1)" }; }) }));
      var g = (1 - kappa) * al, l1 = 1 - g, l2 = 1 - g / 3, stable = Math.abs(l1) < 1 && Math.abs(l2) < 1;
      var R = cournotRun(al, kappa, 400, 400, [0.3, 0.36]), le = R.res.le;
      var uniq = {}; R.series.slice(-64).forEach(function (q) { uniq[q[0].toFixed(5)] = 1; }); var per = Object.keys(uniq).length;
      var status = !R.ok ? pill("bad", "collapse: learning breaks down") : stable ? pill("good", "converges to Nash") : le > 0.005 ? pill("bad", "chaotic") : pill("mid", "oscillates, period " + (per <= 32 ? per : "long"));
      inf.innerHTML = "Eigenvalues at the Nash point: λ₁ = 1 − (1−κ)α = <b>" + fmt(l1, 3) + "</b>, λ₂ = 1 − (1−κ)α/3 = <b>" + fmt(l2, 3) + "</b>" +
        "<br>Stability condition (1 − κ)·α < 2: " + fmt(g, 3) + " " + (g < 2 ? "< 2 ✓" : "≥ 2 ✗") + (o.control ? " · smallest κ that stabilizes this α: <b>" + fmt(Math.max(0, 1 - 2 / al), 3) + "</b>" : "") +
        "<br>Lyapunov exponent ≈ <b>" + (R.ok ? fmt(le, 3) : "–") + "</b> · Outcome: " + status;
    }
    draw();
  }

  // ---------- 5. RPS learning on the simplex ----------
  function simplex(el, o) {
    var eps = o.eps != null ? o.eps : 0, rule = o.rule || "rep", eta = 0.1, steps = 1500;
    el.appendChild(h("div", { class: "wtitle" }, "Rock–Paper–Scissors population: win +1, lose −1, tie ε"));
    el.appendChild(slider("Tie payoff ε", -0.5, 0.5, 0.05, eps, function (v) { eps = v; draw(); }));
    el.appendChild(select("Learning rule", [["rep", "Replicator dynamics (continuous time)"], ["mwu", "Multiplicative weights (discrete steps)"]], rule, function (v) { rule = v; draw(); }));
    el.appendChild(slider("Step size η (MWU only)", 0.01, 0.5, 0.01, eta, function (v) { eta = v; draw(); }));
    var box = chartBox(), c2 = chartBox(), inf = info(); el.appendChild(box); el.appendChild(c2); el.appendChild(inf);
    function pay(x) { return [eps * x[0] - x[1] + x[2], x[0] + eps * x[1] - x[2], -x[0] + x[1] + eps * x[2]]; }
    function draw() {
      var x = [0.6, 0.3, 0.1], traj = [x.slice()], dist = [];
      if (rule === "rep") {
        var u = x.map(Math.log), hh = 0.02;
        var F = function (u) { var m = Math.max(u[0], u[1], u[2]), e = u.map(function (v) { return Math.exp(v - m); }), S = e[0] + e[1] + e[2], z = e.map(function (v) { return v / S; }), p = pay(z), avg = z[0] * p[0] + z[1] * p[1] + z[2] * p[2]; return p.map(function (v) { return v - avg; }); };
        for (var t = 0; t < 4000; t++) {
          var k1 = F(u), k2 = F(u.map(function (v, i) { return v + hh / 2 * k1[i]; })), k3 = F(u.map(function (v, i) { return v + hh / 2 * k2[i]; })), k4 = F(u.map(function (v, i) { return v + hh * k3[i]; }));
          u = u.map(function (v, i) { return v + hh / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
          var m = Math.max(u[0], u[1], u[2]), e = u.map(function (v) { return Math.exp(v - m); }), S = e[0] + e[1] + e[2]; x = e.map(function (v) { return v / S; });
          if (t % 4 === 0) { traj.push(x); dist.push([t * hh, Math.hypot(x[0] - 1 / 3, x[1] - 1 / 3, x[2] - 1 / 3)]); }
        }
      } else {
        for (var s = 0; s < steps; s++) {
          var p = pay(x), w = x.map(function (v, i) { return v * Math.exp(eta * p[i]); }), Z = w[0] + w[1] + w[2]; x = w.map(function (v) { return v / Z; });
          traj.push(x); dist.push([s, Math.hypot(x[0] - 1 / 3, x[1] - 1 / 3, x[2] - 1 / 3)]);
        }
      }
      // draw simplex
      var cv = h("canvas", { class: "plot", width: 720, height: 600 }), ctx = cv.getContext("2d");
      var A = [360, 40], B = [60, 560], C = [660, 560];
      function P(z) { return [z[0] * A[0] + z[1] * B[0] + z[2] * C[0], z[0] * A[1] + z[1] * B[1] + z[2] * C[1]]; }
      ctx.strokeStyle = css("--muted"); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = css("--ink"); ctx.font = "24px system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("Rock", A[0], A[1] - 12); ctx.fillText("Paper", B[0] + 10, B[1] + 28); ctx.fillText("Scissors", C[0] - 20, C[1] + 28);
      ctx.strokeStyle = css("--c1"); ctx.lineWidth = 1.6; ctx.beginPath();
      traj.forEach(function (z, i) { var q = P(z); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke();
      var c0 = P([1 / 3, 1 / 3, 1 / 3]); ctx.fillStyle = css("--good"); ctx.beginPath(); ctx.arc(c0[0], c0[1], 8, 0, 7); ctx.fill();
      var st = P(traj[0]); ctx.fillStyle = css("--c2"); ctx.beginPath(); ctx.arc(st[0], st[1], 8, 0, 7); ctx.fill();
      put(box, cv);
      put(c2, lineChart({ xMin: 0, xMax: dist.length ? dist[dist.length - 1][0] : 1, yMin: 0, yMax: 0.85, xLabel: rule === "rep" ? "time" : "step", yLabel: "distance to Nash", series: [{ name: "distance from (1/3, 1/3, 1/3)", pts: dist }] }));
      var d0 = dist[0][1], d1 = dist[dist.length - 1][1];
      inf.innerHTML = "Orange dot = start, green dot = Nash equilibrium (1/3, 1/3, 1/3). Distance went from " + fmt(d0, 3) + " to <b>" + fmt(d1, 3) + "</b>: " +
        (d1 < 0.02 ? pill("good", "converges to Nash") : d1 > 0.7 ? pill("bad", "drifts to the edges (cycle of near-pure strategies)") : Math.abs(d1 - d0) < 0.08 && rule === "rep" ? pill("mid", "cycles forever around Nash") : pill("bad", "moves away from Nash")) +
        (rule === "mwu" && Math.abs(eps) < 0.03 ? "<br>Compare with the replicator at ε = 0: the continuous flow cycles, but discrete steps spiral outward." : "");
    }
    draw();
  }

  // ---------- 6. Two-player RPS learning: chaos (Sato, Akiyama & Farmer 2002) ----------
  function sato(el, o) {
    var ex = 0.5, ey = -0.5, T = 400;
    el.appendChild(h("div", { class: "wtitle" }, "Two learners play RPS; tie payoffs εx and εy (replicator learning)"));
    el.appendChild(slider("εx (player X's tie payoff)", -0.5, 0.5, 0.05, ex, function (v) { ex = v; }));
    el.appendChild(slider("εy (player Y's tie payoff)", -0.5, 0.5, 0.05, ey, function (v) { ey = v; }));
    el.appendChild(buttons([["Run simulation ▶", function () { draw(); }]]));
    var c1 = chartBox(), c2 = chartBox(), inf = info(); el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    function mat(e) { return [[e, -1, 1], [1, e, -1], [-1, 1, e]]; }
    function draw() {
      inf.textContent = "Computing…";
      setTimeout(function () {
        var Ax = mat(ex), By = mat(ey), hh = 0.02;
        function sm(u) { var m = Math.max.apply(null, u), e = u.map(function (v) { return Math.exp(v - m); }), S = e[0] + e[1] + e[2]; return e.map(function (v) { return v / S; }); }
        function mv(M, v) { return M.map(function (r) { return r[0] * v[0] + r[1] * v[1] + r[2] * v[2]; }); }
        function F(z) { var x = sm(z.slice(0, 3)), y = sm(z.slice(3)), a = mv(Ax, y), b = mv(By, x), ma = x[0] * a[0] + x[1] * a[1] + x[2] * a[2], mb = y[0] * b[0] + y[1] * b[1] + y[2] * b[2]; return a.map(function (v) { return v - ma; }).concat(b.map(function (v) { return v - mb; })); }
        function rk(z) { var k1 = F(z), k2 = F(z.map(function (v, i) { return v + hh / 2 * k1[i]; })), k3 = F(z.map(function (v, i) { return v + hh / 2 * k2[i]; })), k4 = F(z.map(function (v, i) { return v + hh * k3[i]; })); return z.map(function (v, i) { return v + hh / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); }); }
        var z = [0.5, 0.01, 0.49, 0.5, 0.25, 0.25].map(Math.log), d = 1e-7, w = z.slice(); w[0] += d; w[1] -= d;
        var xs = [], gap = [], s = 0, n = 0, steps = Math.round(T / hh);
        for (var i = 0; i < steps; i++) {
          z = rk(z); w = rk(w);
          if (i % 10 === 0) xs.push([i * hh, sm(z.slice(0, 3))[0]]);
        }
        // separate pass: log-gap growth with renormalisation
        z = [0.5, 0.01, 0.49, 0.5, 0.25, 0.25].map(Math.log); w = z.slice(); w[0] += d; w[1] -= d;
        function cen(v) { var a = (v[0] + v[1] + v[2]) / 3, b = (v[3] + v[4] + v[5]) / 3; return [v[0] - a, v[1] - a, v[2] - a, v[3] - b, v[4] - b, v[5] - b]; }
        z = cen(z); w = cen(w); var cum = 0;
        for (i = 0; i < steps; i++) {
          z = cen(rk(z)); w = cen(rk(w));
          if (i % 50 === 49) {
            var dist = Math.sqrt(z.reduce(function (acc, v, k) { return acc + (w[k] - v) * (w[k] - v); }, 0));
            cum += Math.log(dist / d); s += Math.log(dist / d); n++;
            gap.push([(i + 1) * hh, cum / Math.LN10]);
            w = z.map(function (v, k) { return v + (w[k] - v) * d / dist; });
          }
        }
        var le = s / (n * 50 * hh);
        put(c1, lineChart({ xMin: 0, xMax: T, yMin: 0, yMax: 1, xLabel: "time", yLabel: "X's probability of Rock", series: [{ name: "x₁(t)", pts: xs, width: 1.4 }] }));
        put(c2, lineChart({ xMin: 0, xMax: T, xLabel: "time", yLabel: "log₁₀ growth of a tiny gap", series: [{ name: "accumulated separation of two nearby runs", pts: gap, color: "var(--c2)" }] }));
        inf.innerHTML = "Largest Lyapunov exponent (finite-time estimate) ≈ <b>" + fmt(le, 4) + "</b> → " + (le > 0.015 ? pill("bad", "chaotic learning") : le > 0.006 ? pill("mid", "borderline: run longer to decide") : pill("good", "regular (no chaos)")) +
          "<br>εx + εy = " + fmt(ex + ey, 2) + (Math.abs(ex + ey) < 1e-9 ? " (zero-sum: the dynamics conserve a quantity, so chaos here is Hamiltonian, not an attractor)" : "") + ". A steadily rising lower chart means nearby starts separate exponentially.";
      }, 30);
    }
    draw();
  }

  // ---------- 7. Fictitious play in Shapley's game ----------
  function shapley(el, o) {
    var N = 3000;
    el.appendChild(h("div", { class: "wtitle" }, "Fictitious play in Shapley's (1964) 3×3 game: each player best-responds to the other's history"));
    el.appendChild(slider("Number of rounds", 200, 20000, 100, N, function (v) { N = v; draw(); }));
    var c1 = chartBox(), inf = info(); el.appendChild(c1); el.appendChild(inf);
    var A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], B = [[0, 1, 0], [0, 0, 1], [1, 0, 0]];
    function argmax(v) { var b = 0; for (var i = 1; i < v.length; i++) if (v[i] > v[b] + 1e-12) b = i; return b; }
    function draw() {
      var c1v = [1, 0, 0], c2v = [0, 1, 0], last = null, cur = 0, runs = [], pts = [[], [], []];
      for (var t = 0; t < N; t++) {
        var a = argmax(A.map(function (r) { return r[0] * c2v[0] + r[1] * c2v[1] + r[2] * c2v[2]; }));
        var b = argmax([0, 1, 2].map(function (j) { return c1v[0] * B[0][j] + c1v[1] * B[1][j] + c1v[2] * B[2][j]; }));
        c1v[a]++; c2v[b]++;
        var key = a + "," + b; if (key === last) cur++; else { if (last) runs.push(cur); cur = 1; last = key; }
        if (t % Math.max(1, Math.floor(N / 400)) === 0) { var S = c1v[0] + c1v[1] + c1v[2]; for (var k = 0; k < 3; k++) pts[k].push([t, c1v[k] / S]); }
      }
      put(c1, lineChart({ xMin: 0, xMax: N, yMin: 0, yMax: 1, xLabel: "round", yLabel: "player 1's empirical frequency", hlines: [{ y: 1 / 3, color: "var(--good)" }],
        series: [{ name: "strategy 1", pts: pts[0] }, { name: "strategy 2", pts: pts[1], color: "var(--c2)" }, { name: "strategy 3", pts: pts[2], color: "var(--c3)" }] }));
      var lastRuns = runs.slice(-5);
      inf.innerHTML = "The unique Nash equilibrium is (1/3, 1/3, 1/3) for both players (green line). The frequencies never settle: play cycles through the six off-diagonal cells, and each run lasts longer than the previous one. Latest run lengths: <b>" + lastRuns.join(", ") + "</b> (growth ≈ ×" + (lastRuns.length > 1 ? fmt(lastRuns[lastRuns.length - 1] / lastRuns[lastRuns.length - 2], 2) : "–") + " per run).";
    }
    draw();
  }

  // ---------- 8. Delayed feedback control of chaos ----------
  function dfc(el, o) {
    var r = 3.8, K = 0.5, on = 40;
    el.appendChild(h("div", { class: "wtitle" }, "Delayed feedback (Pyragas-type):  x(t+1) = r·x(1−x) + K·(x(t) − x(t−1)), switched on at t = " + on));
    el.appendChild(slider("Map parameter r", 3, 4, 0.01, r, function (v) { r = v; draw(); }));
    el.appendChild(slider("Feedback gain K", -0.2, 1, 0.01, K, function (v) { K = v; draw(); }));
    var c1 = chartBox(), inf = info(); el.appendChild(c1); el.appendChild(inf);
    function draw() {
      var a = 0.3, b = 0.3, pts = [], u = [], fail = false;
      for (var t = 0; t < 140; t++) {
        var k = t >= on ? K : 0, nx = r * b * (1 - b) + k * (b - a);
        u.push([t, k * (b - a)]); a = b; b = nx;
        if (!isFinite(b) || Math.abs(b) > 3) { fail = true; break; }
        pts.push([t + 1, b]);
      }
      put(c1, lineChart({ xMin: 0, xMax: 140, yMin: -0.2, yMax: 1.05, xLabel: "time step t", yLabel: "x(t) and control u(t)", vlines: [{ x: on, label: "control on" }], hlines: [{ y: 1 - 1 / r, color: "var(--good)" }],
        series: [{ name: "state x(t)", pts: pts }, { name: "control effort u(t)", pts: u, color: "var(--c2)", width: 1.5 }] }));
      var lo = (r - 3) / 2, works = K > lo && K < 1;
      inf.innerHTML = "Target: the unstable fixed point x* = 1 − 1/r = <b>" + fmt(1 - 1 / r, 3) + "</b> (green line), slope f′(x*) = 2 − r = " + fmt(2 - r, 2) + "." +
        "<br>Linear stability window: (r − 3)/2 < K < 1, i.e. " + fmt(lo, 3) + " < K < 1 → " + (works ? pill("good", "inside the window") : pill("bad", "outside the window")) +
        (fail ? "<br>" + pill("bad", "diverged") + " the start was outside the basin of the controlled system. Try a K nearer the low end of the window." : "") +
        "<br>Notice the control effort u(t) shrinks to zero once x(t) settles: the control is <b>non-invasive</b>; it only stabilizes an orbit that was already there.";
    }
    draw();
  }

  // ---------- 9. Min-max learning: GDA vs extragradient vs optimism ----------
  function gda(el, o) {
    var eta = 0.1, meth = "gda", N = 300;
    el.appendChild(h("div", { class: "wtitle" }, "Zero-sum game f(x, y) = x·y: player X minimizes, player Y maximizes. Nash = (0, 0)"));
    el.appendChild(select("Learning method", [["gda", "Simultaneous gradient descent–ascent"], ["alt", "Alternating gradient steps"], ["eg", "Extragradient (look-ahead)"], ["ogda", "Optimistic GDA (uses last gradient)"]], meth, function (v) { meth = v; draw(); }));
    el.appendChild(slider("Step size η", 0.01, 0.5, 0.01, eta, function (v) { eta = v; draw(); }));
    var c1 = chartBox(), c2 = chartBox(), inf = info(); el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    function draw() {
      var x = 1, y = 1, xp = 1, yp = 1, tr = [[x, y]], dist = [[0, Math.hypot(x, y)]];
      for (var t = 1; t <= N; t++) {
        if (meth === "gda") { var nx = x - eta * y, ny = y + eta * x; x = nx; y = ny; }
        else if (meth === "alt") { x = x - eta * y; y = y + eta * x; }
        else if (meth === "eg") { var hx = x - eta * y, hy = y + eta * x; nx = x - eta * hy; ny = y + eta * hx; x = nx; y = ny; }
        else { nx = x - 2 * eta * y + eta * yp; ny = y + 2 * eta * x - eta * xp; xp = x; yp = y; x = nx; y = ny; }
        tr.push([x, y]); dist.push([t, Math.hypot(x, y)]);
      }
      put(c1, lineChart({ xMin: -3, xMax: 3, yMin: -3, yMax: 3, xLabel: "x (minimizer)", yLabel: "y (maximizer)", series: [{ name: "learning path", pts: tr.filter(function (p) { return Math.abs(p[0]) < 6 && Math.abs(p[1]) < 6; }), width: 1.4 }], dots: [{ x: 0, y: 0, color: "var(--good)", label: "Nash" }, { x: 1, y: 1, color: "var(--c2)", label: "start" }] }));
      put(c2, lineChart({ xMin: 0, xMax: N, yMin: 0, yMax: Math.min(6, Math.max(2, dist[dist.length - 1][1] * 1.1)), xLabel: "step", yLabel: "distance to Nash", series: [{ name: "‖(x, y)‖", pts: dist.map(function (p) { return [p[0], Math.min(p[1], 6)]; }), color: "var(--c2)" }] }));
      var d = dist[dist.length - 1][1], expl = { gda: "Each step multiplies the distance by √(1 + η²) > 1: the rotation of the game pushes learners outward.", alt: "Alternating updates conserve a quantity: the path circles forever without converging (unless η is large).", eg: "Looking one step ahead cancels the rotation: the distance shrinks every step.", ogda: "Using the previous gradient as a forecast also damps the rotation: convergence." };
      inf.innerHTML = "Distance after " + N + " steps: <b>" + fmt(d, 4) + "</b> (started at 1.414) → " + (d < 0.5 ? pill("good", "converges") : d > 1.6 ? pill("bad", "spirals outward") : pill("mid", "cycles")) + "<br>" + expl[meth];
    }
    draw();
  }

  // ---------- 10. Wireless power control: step size and oscillation ----------
  function power(el, o) {
    var beta = 1, gam = 3, g = 0.08, Pmax = 10;
    el.appendChild(h("div", { class: "wtitle" }, "Two radios adjust power to reach a target SINR γ:  p(t+1) = (1 − β)p + β·(γ / SINR)·p"));
    el.appendChild(slider("Update gain β (β = 1 is the classic Foschini–Miljanic rule)", 0.2, 2.2, 0.05, beta, function (v) { beta = v; draw(); }));
    el.appendChild(slider("Target SINR γ", 1, 8, 0.5, gam, function (v) { gam = v; draw(); }));
    el.appendChild(slider("Cross-gain (interference coupling)", 0.01, 0.3, 0.01, g, function (v) { g = v; draw(); }));
    var c1 = chartBox(), inf = info(); el.appendChild(c1); el.appendChild(inf);
    function draw() {
      var noise = 0.1, p = [1, 0.2], P1 = [], P2 = [];
      for (var t = 0; t <= 60; t++) {
        P1.push([t, p[0]]); P2.push([t, p[1]]);
        var s1 = p[0] / (g * p[1] + noise), s2 = p[1] / (g * p[0] + noise);
        p = [Math.min(Pmax, Math.max(0, (1 - beta) * p[0] + beta * gam / s1 * p[0])), Math.min(Pmax, Math.max(0, (1 - beta) * p[1] + beta * gam / s2 * p[1]))];
      }
      var rho = gam * g, feasible = rho < 1, ps = feasible ? gam * noise / (1 - gam * g) : NaN;
      var l1 = 1 - beta + beta * rho, l2 = 1 - beta - beta * rho, ok = Math.max(Math.abs(l1), Math.abs(l2)) < 1;
      put(c1, lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: Pmax, xLabel: "iteration", yLabel: "transmit power", hlines: feasible ? [{ y: ps, color: "var(--good)" }] : [],
        series: [{ name: "radio 1", pts: P1 }, { name: "radio 2", pts: P2, color: "var(--c2)", dash: "5 3" }] }));
      inf.innerHTML = "Feasibility: γ × cross-gain = " + fmt(rho, 3) + (feasible ? " < 1 ✓ target power p* = " + fmt(ps, 3) + " (green line)" : " ≥ 1 ✗ no power level can meet the target") +
        "<br>Eigenvalues of the update: " + fmt(l1, 3) + " and " + fmt(l2, 3) + " → " + (!feasible ? pill("bad", "infeasible: powers race to the cap") : ok ? pill("good", "converges") : pill("bad", "oscillates: β too aggressive")) +
        "<br>Rule of thumb: the update is stable when β < 2/(1 + γg). Here that bound is <b>" + fmt(2 / (1 + rho), 3) + "</b>.";
    }
    draw();
  }

  // ---------- 11. Model builder: from market data to α(a − c) and a prediction ----------
  var BUILD = {
    resort: { name: "Two Boracay resorts (room-nights)", unit: "room-nights", per: "per night", q1: 400, p1: 6000, q2: 600, p2: 5000, c: 2000, o1: 300, o2: 350, o1n: 330 },
    rice: { name: "Two rice mills (sacks per day)", unit: "sacks", per: "per day", q1: 1000, p1: 2400, q2: 1400, p2: 2200, c: 1900, o1: 600, o2: 700, o1n: 666 },
    bots: { name: "Two online sellers using pricing software (units per day)", unit: "units", per: "per day", q1: 200, p1: 1500, q2: 300, p2: 1300, c: 1000, o1: 120, o2: 160, o1n: 156 }
  };
  function builder(el, o) {
    var key = o.preset || "resort", g = JSON.parse(JSON.stringify(BUILD[key]));
    el.appendChild(select("Example", Object.keys(BUILD).map(function (k) { return [k, BUILD[k].name]; }), key, function (v) { key = v; g = JSON.parse(JSON.stringify(BUILD[v])); buildForm(); draw(); }));
    var FIELDS = [
      ["Step 1: two observations of the market (total sold and the price it fetched)", [["q1", "Total sold, observation A"], ["p1", "Price at A (₱)"], ["q2", "Total sold, observation B"], ["p2", "Price at B (₱)"]]],
      ["Step 2: cost of one more unit", [["c", "Unit cost c (₱)"]]],
      ["Step 3: one round of learning you observed", [["o1", "Firm 1 output this round"], ["o2", "Firm 2 output this round"], ["o1n", "Firm 1 output next round"]]]
    ];
    var form = h("div"), out = h("div", { class: "winfo" }), c1 = chartBox(), inf = info();
    el.appendChild(form); el.appendChild(out); el.appendChild(c1); el.appendChild(inf);
    function buildForm() {
      form.innerHTML = "";
      FIELDS.forEach(function (grp) {
        form.appendChild(h("div", { class: "wtitle" }, grp[0]));
        var row = h("div", { class: "vgrid" });
        grp[1].forEach(function (f) {
          var cell = h("label", { class: "vcell" }, "<span>" + f[1] + "</span>");
          cell.appendChild(numInput(g[f[0]], function (x) { g[f[0]] = x; draw(); }));
          row.appendChild(cell);
        });
        form.appendChild(row);
      });
    }
    function sig(x) { return String(Number(x.toPrecision(3))); }
    function n0(x) { return Math.round(x).toLocaleString("en-US"); }
    function draw() {
      var b = (g.p1 - g.p2) / (g.q2 - g.q1), a = g.p1 + b * g.q1, ac = a - g.c;
      if (!(b > 0) || !(ac > 0)) { out.innerHTML = pill("bad", "Check the inputs") + " Price must fall as more is sold (b &gt; 0), and the top price a must be above the cost c."; c1.innerHTML = ""; inf.innerHTML = ""; return; }
      var qs = ac / (3 * b), ps = a - 2 * b * qs, prof = (ps - g.c) * qs;
      var mp = ac - 2 * b * g.o1 - b * g.o2, rel = (g.o1n - g.o1) / g.o1, al = rel / mp, G = al * ac;
      var rows = "<div class='scroll'><table class='tbl small'><tr><th>Quantity</th><th>Working</th><th>Value</th></tr>" +
        "<tr><td>Slope b</td><td>(" + n0(g.p1) + " − " + n0(g.p2) + ") ÷ (" + n0(g.q2) + " − " + n0(g.q1) + ")</td><td><b>" + fmt(b, 4) + "</b> ₱ per " + g.unit.replace(/s$/, "") + "</td></tr>" +
        "<tr><td>Top price a</td><td>" + n0(g.p1) + " + " + fmt(b, 4) + " × " + n0(g.q1) + "</td><td><b>₱" + n0(a) + "</b></td></tr>" +
        "<tr><td>Margin a − c</td><td>" + n0(a) + " − " + n0(g.c) + "</td><td><b>₱" + n0(ac) + "</b></td></tr>" +
        "<tr><td>Nash output q*</td><td>(a − c) ÷ 3b</td><td><b>" + fmt(qs, 1) + "</b> " + g.unit + " each</td></tr>" +
        "<tr><td>Nash price p*</td><td>a − 2b·q*</td><td><b>₱" + n0(ps) + "</b></td></tr>" +
        "<tr><td>Profit at Nash</td><td>(p* − c) × q*</td><td><b>₱" + n0(prof) + "</b> " + g.per + " each</td></tr>" +
        "<tr><td>Marginal profit this round</td><td>(a − c) − 2b·" + n0(g.o1) + " − b·" + n0(g.o2) + "</td><td><b>₱" + fmt(mp, 2) + "</b> per extra " + g.unit.replace(/s$/, "") + "</td></tr>" +
        "<tr><td>Relative change of output</td><td>(" + n0(g.o1n) + " − " + n0(g.o1) + ") ÷ " + n0(g.o1) + "</td><td><b>" + fmt(rel, 4) + "</b></td></tr>" +
        "<tr><td>Learning speed α</td><td>relative change ÷ marginal profit</td><td><b>" + sig(al) + "</b> per peso</td></tr>" +
        "<tr><td><b>α(a − c)</b></td><td>" + sig(al) + " × " + n0(ac) + "</td><td><b>" + fmt(G, 3) + "</b> (no units)</td></tr></table></div>";
      out.innerHTML = rows;
      if (!(isFinite(G)) || Math.abs(mp) < 1e-9) { out.innerHTML += pill("bad", "Marginal profit is zero") + " Firm 1 is already at its best response, so this round says nothing about α. Use a round where output was away from equilibrium."; c1.innerHTML = ""; inf.innerHTML = ""; return; }
      if (G <= 0) { out.innerHTML += pill("bad", "α is not positive") + " The firm moved against its profit signal. Gradient learning assumes it moves uphill; check the data or use several rounds."; c1.innerHTML = ""; inf.innerHTML = ""; return; }
      var u0 = [b * g.o1 / ac, b * g.o2 / ac], r = cournotRun(G, 0, 0, 80, u0), R = cournotRun(G, 0, 400, 400, u0);
      var sc = ac / b, p1 = r.series.map(function (u, i) { return [i + 1, u[0] * sc]; }), p2 = r.series.map(function (u, i) { return [i + 1, u[1] * sc]; });
      p1.unshift([0, g.o1]); p2.unshift([0, g.o2]);
      put(c1, lineChart({ xMin: 0, xMax: 80, yMin: 0, yMax: Math.max(qs * 1.4, 1.15 * Math.max.apply(null, p1.concat(p2).map(function (x) { return x[1]; }))), xLabel: "round", yLabel: g.unit, hlines: [{ y: qs, color: "var(--good)" }],
        series: [{ name: "firm 1", pts: p1 }, { name: "firm 2", pts: p2, color: "var(--c2)", dash: "5 3" }, { name: "Nash q* = " + fmt(qs, 1), pts: [], color: "var(--good)" }] }));
      var l1 = 1 - G, l2 = 1 - G / 3, uniq = {}; if (R.ok) R.series.slice(-64).forEach(function (q) { uniq[q[0].toFixed(5)] = 1; }); var per = Object.keys(uniq).length;
      var status = !R.ok ? pill("bad", "collapse: learning breaks down") : G < 2 ? pill("good", "converges to Nash") : R.res.le > 0.005 ? pill("bad", "chaotic") : pill("mid", "oscillates, period " + (per <= 32 ? per : "long"));
      inf.innerHTML = "Eigenvalues at Nash: λ₁ = 1 − α(a − c) = <b>" + fmt(l1, 3) + "</b>, λ₂ = 1 − α(a − c)/3 = <b>" + fmt(l2, 3) + "</b>. Stability needs α(a − c) &lt; 2: " + fmt(G, 3) + (G < 2 ? " &lt; 2 ✓" : " ≥ 2 ✗") +
        "<br>Prediction: " + status + (G < 2 ? " · deviations shrink to about " + fmt(Math.max(Math.abs(l1), Math.abs(l2)) * 100, 0) + "% of their size each round." : " · inertia κ above <b>" + fmt(1 - 2 / G, 3) + "</b> would stabilize it (fastest at κ = " + fmt(Math.max(0, 1 - 1.5 / G), 3) + ").") +
        "<br>Largest stable α for this market: 2 ÷ (a − c) = <b>" + sig(2 / ac) + "</b> per peso." +
        "<br><span class='muted'>One observed round gives only a rough α. With many rounds, estimate it by regression (see the lesson) and try the low and high ends of its range here.</span>";
    }
    buildForm(); draw();
  }

  // Where the default numbers of each simulator come from (shown under the simulator).
  var WHY = {
    logistic: "<b>x(t)</b> is a share between 0 and 1 (for example a population as a fraction of its maximum, or the share of players choosing an action). <b>r</b> is the growth rate per step; the range 2.5 to 4 shows the whole route to chaos, and x stays between 0 and 1 only while r ≤ 4. " +
      "The quick buttons are textbook values: 2.8 (fixed point x* = 1 − 1/2.8 ≈ 0.643), 3.2 (period 2), 3.5 (period 4) and 3.9 (chaos). The second run starts <b>0.000001</b> higher, a typical size of a rounding or measurement error. " +
      "The Lyapunov exponent averages ln|r(1 − 2x)| (the slope of the map) over 4,000 steps after a 500-step warm-up.",
    stability: "The default matrix J = [[0.9, −0.4], [0.3, 0.8]] has trace 1.7 and determinant 0.9·0.8 − (−0.4)(0.3) = 0.84. The eigenvalues are 0.85 ± 0.343i, with modulus √0.84 ≈ 0.917 &lt; 1: a slowly decaying oscillation, a typical picture of learning that converges while overshooting. " +
      "The deviation starts at z(0) = (1, 0.5), an arbitrary small push away from equilibrium. Raise J22 to 1.0 and the determinant becomes 0.9 + 0.12 = 1.02: the modulus passes 1 and the oscillation grows.",
    bifurc: "<b>Logistic map:</b> each r is run from x = 0.3; the first 400 steps are thrown away as transient and the next 120 values are plotted. λ is averaged over 300 steps. " +
      "<b>Cournot model:</b> the normalized market a − c = 1, b = 1 (so q* = 1/3), started at (0.30, 0.36), slightly unequal so the firms do not move in lock-step. Same 400-step transient. Because only α(a − c) matters, the horizontal axis reads the same for any real market once you multiply α by a − c.",
    cournot: "<b>a − c = 1, b = 1</b> is the normalized market: output is measured in units of (a − c)/b, so the Nash output is 1/3 and any real market looks the same once you use α(a − c) as the learning speed (see the lesson “Where the numbers come from”). " +
      "The quick buttons 1.5, 2.2, 2.5 and 2.7 sit in the four regimes: convergence (&lt; 2), 2-cycle, longer cycle, chaos (≈ 2.58 to 2.83). The firms start around 1/3, a small distance apart (set by the slider), so you see the dynamics near equilibrium. " +
      "The outcome label uses a 400-round warm-up and 400 rounds for the Lyapunov exponent. Build a real market in the <b>Model builder</b> (Module 7, lesson 5).",
    simplex: "Payoffs: <b>win +1, lose −1, tie ε</b>, the standard Rock–Paper–Scissors scores, with ε letting you reward (ε &gt; 0) or penalize (ε &lt; 0) a draw. ε = 0 is the classic zero-sum game. " +
      "The population starts at (0.6, 0.3, 0.1): an uneven mix, far enough from (1/3, 1/3, 1/3) to see the motion clearly. The replicator is solved with RK4 (step 0.02, 4,000 steps); MWU takes 1,500 steps, starting with step size η = 0.1.",
    sato: "The game and the values εx = 0.5, εy = −0.5 come from Sato, Akiyama &amp; Farmer (2002); ε is each player's payoff for a tie. " +
      "X starts at (0.5, 0.01, 0.49), rarely playing Paper, and Y at (0.5, 0.25, 0.25): an uneven start away from the centre, where orbits can wander. " +
      "Two runs start 0.0000001 apart; every 1 time unit their gap is measured, logged and reset (renormalized), over 400 time units with RK4 step 0.02. The exponent is a finite-time estimate: a longer run gives a more reliable value.",
    shapley: "In Shapley's game the payoffs are <b>1 or 0</b>: each player wins (1) in exactly one cell of each row or column, and the cells where the row player wins are different from those where the column player wins, so nobody can be happy at the same time. " +
      "Play starts with player 1 having played action 1 once and player 2 action 2 once. Ties are broken toward the lower-numbered action.",
    dfc: "<b>r = 3.8</b> puts the logistic map in its chaotic range. <b>K = 0.5</b> lies inside the window (r − 3)/2 = 0.4 &lt; K &lt; 1, near its low end, which works best from a chaotic start. " +
      "The control is switched on at <b>t = 40</b> so you first see 40 steps of uncontrolled chaos. Both x(0) and x(−1) start at 0.3. The control effort is u(t) = K·(x(t) − x(t−1)).",
    gda: "f(x, y) = x·y is the simplest zero-sum game with a single equilibrium at (0, 0), used in many papers on GAN training. Start (1, 1) is distance √2 ≈ 1.414 from Nash. " +
      "η = 0.1 is a typical small step: even then simultaneous GDA grows the distance by √(1 + 0.01) ≈ 1.005 per step, so after 300 steps it is 1.414 × 1.005³⁰⁰ ≈ 6.3 (the chart caps at 6).",
    power: "Units are normalized: own-link gain 1, receiver noise <b>0.1</b>, power cap <b>10</b>. <b>γ = 3</b> is a target SINR of about 4.8 dB. <b>Cross-gain 0.08</b> means the interfering link is about 11 dB weaker than your own link. " +
      "So the target power is p* = γ·noise ÷ (1 − γg) = 0.3 ÷ 0.76 ≈ 0.395, and the stable-gain limit is 2 ÷ (1 + 0.24) ≈ 1.61. The radios start unequal, at 1 and 0.2.",
    builder: "The three examples use <b>illustrative</b> numbers chosen to land in three regimes: the resorts are calm (α(a − c) ≈ 0.48), the rice mills over-react into a 2-cycle (2.2) and the pricing software is chaotic (2.7). " +
      "In a real study: the two (quantity, price) points come from sales records or a demand regression, the unit cost from accounts, and α from many rounds of output data. Replace every number with your own."
  };
  function whyBox(html, title) {
    var d = h("details", { class: "numsrc" });
    d.appendChild(h("summary", null, title || "ⓘ Where do the default numbers come from?"));
    d.appendChild(h("div", { class: "whybody" }, html));
    return d;
  }

  var REG = { builder: builder, logistic: logistic, stability: stability, bifurc: bifurc, cournot: cournot, simplex: simplex, sato: sato, shapley: shapley, dfc: dfc, gda: gda, power: power };

  return {
    mount: function (name, el, opts) {
      if (name && name.slice(0, 3) === "nx_" && window.W2 && W2.mount) { W2.mount(name, el, opts || {}); return; }
      if (!REG[name]) return;
      try {
        REG[name](el, opts || {});
        if (WHY[name]) el.appendChild(whyBox(WHY[name]));
      } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; }
    },
    lineChart: lineChart, barChart: barChart, h: h, fmt: fmt,
    slider: slider, select: select, info: info, pill: pill, put: put, chartBox: chartBox, canvasPlot: canvasPlot, css: css, whyBox: whyBox
  };
})();
