/* Strategic Chaos Steps — simulators for the new Modules 8, 11 and 13 (names start with nx_).
   Uses the helpers exported by widgets.js (W). Plain canvas/SVG, works offline. */
var W2 = (function () {
  "use strict";
  var h = W.h, fmt = W.fmt;
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (1664525 * s + 1013904223) >>> 0; return (s + 0.5) / 4294967296; }; }
  function gauss(r) { var u = r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function why(el, html) { el.appendChild(W.whyBox(html, "ⓘ What am I looking at?")); }

  // 1. Noisy learning: decreasing vs constant steps
  function noise(el) {
    var eta = 0.1, sig = 1, mode = "const", seed = 7;
    el.appendChild(W.select("Step size rule", [["const", "Constant step η"], ["dec", "Decreasing step 1/t"]], mode, function (v) { mode = v; draw(); }));
    el.appendChild(W.slider("Constant step η", 0.01, 1.9, 0.01, eta, function (v) { eta = v; draw(); }));
    el.appendChild(W.slider("Noise size σ", 0, 2, 0.1, sig, function (v) { sig = v; draw(); }));
    var box = W.chartBox(), inf = W.info(); el.appendChild(box); el.appendChild(inf);
    function draw() {
      var r = rng(seed), x = 0, pts = [], s = 0, s2 = 0, n = 0, T = 600;
      for (var t = 1; t <= T; t++) {
        var st = mode === "dec" ? 1 / t : eta;
        x = x + st * (-(x - 0) + sig * gauss(r));
        pts.push([t, x]);
        if (t > 100) { s += x; s2 += x * x; n++; }
      }
      var sd = Math.sqrt(Math.max(0, s2 / n - (s / n) * (s / n)));
      var lim = Math.max(1, Math.min(8, sd * 4));
      W.put(box, W.lineChart({ xMin: 0, xMax: T, yMin: -lim, yMax: lim, xLabel: "round t", yLabel: "deviation from equilibrium", hlines: [{ y: 0 }], series: [{ name: "noisy learner", pts: pts, color: "var(--c1)", width: 1.4 }] }));
      if (mode === "dec") inf.innerHTML = "Decreasing steps: the deviation shrinks toward 0 (spread after round 100: " + fmt(sd, 3) + "). This is stochastic approximation: noise averages out and learning follows the noise-free dynamics.";
      else {
        var th = Math.sqrt(eta * sig * sig / (2 - eta));
        inf.innerHTML = "Constant step: the learner keeps a noise cloud. Measured spread " + fmt(sd, 3) + "; theory √(ησ²/(2 − η)) = <b>" + fmt(th, 3) + "</b>. Push η toward 1.9 and watch the cloud explode: the noise-free part is close to its flip.";
      }
    }
    draw();
  }

  // 2. Logit QRE pitchfork in the matching coordination game
  function qre(el) {
    var beta = 3, p0 = 0.6;
    el.appendChild(W.slider("Rationality β", 0, 6, 0.05, beta, function (v) { beta = v; draw(); }));
    el.appendChild(W.slider("Starting share choosing A", 0.01, 0.99, 0.01, p0, function (v) { p0 = v; draw(); }));
    var boxA = W.chartBox(), boxB = W.chartBox(), inf = W.info(); el.appendChild(boxA); el.appendChild(boxB); el.appendChild(inf);
    function L(p, b) { return 1 / (1 + Math.exp(-b * (2 * p - 1))); }
    function roots(b) {
      var out = [], N = 2000, prev = null;
      for (var i = 0; i <= N; i++) { var p = i / N, v = p - L(p, b); if (prev !== null && (v === 0 || (v > 0) !== (prev > 0))) out.push(p); prev = v; }
      return out;
    }
    var branches = { lo: [], mid: [], hi: [] };
    for (var k = 0; k <= 120; k++) {
      var b = 6 * k / 120, rr = roots(b);
      branches.mid.push([b, 0.5]);
      if (rr.length >= 3) { branches.lo.push([b, rr[0]]); branches.hi.push([b, rr[rr.length - 1]]); }
      else { branches.lo.push([b, NaN]); branches.hi.push([b, NaN]); }
    }
    function draw() {
      W.put(boxA, W.lineChart({ xMin: 0, xMax: 6, yMin: 0, yMax: 1, xLabel: "rationality β", yLabel: "QRE share choosing A",
        vlines: [{ x: 2, label: "pitchfork β = 2" }, { x: beta, color: "var(--accent)" }],
        series: [{ name: "stable QRE", pts: branches.lo, color: "var(--c1)" }, { pts: branches.hi, color: "var(--c1)" },
          { name: "middle QRE (unstable for β > 2)", pts: branches.mid.map(function (q) { return q; }), color: "var(--c2)", dash: "5 4" }] }));
      var p = p0, pts = [[0, p]];
      for (var t = 1; t <= 40; t++) { p = p + 0.5 * (L(p, beta) - p); pts.push([t, p]); }
      W.put(boxB, W.lineChart({ xMin: 0, xMax: 40, yMin: 0, yMax: 1, xLabel: "round", yLabel: "share choosing A", hlines: [{ y: 0.5 }], series: [{ name: "logit learning", pts: pts, color: "var(--c3)" }] }));
      var rr = roots(beta);
      inf.innerHTML = "At β = " + fmt(beta, 2) + " the QREs are <b>" + rr.map(function (x) { return fmt(x, 3); }).join(", ") + "</b>. " +
        (beta < 2 ? "Choices are too noisy to coordinate: only the 50–50 mix exists." : "Two conventions exist; learning goes to the one on the same side of 0.5 as the start (ends at " + fmt(p, 3) + ").");
    }
    draw();
  }

  // 3. Learning on networks
  var NETS = {
    K4: { name: "Complete graph, 4 firms", n: 4, d: 3, eig: [3, -1, -1, -1], adj: function (i, j) { return i !== j; } },
    K5: { name: "Complete graph, 5 firms", n: 5, d: 4, eig: [4, -1, -1, -1, -1], adj: function (i, j) { return i !== j; } },
    C5: { name: "Ring of 5 firms", n: 5, d: 2, eig: [2, 0.618, 0.618, -1.618, -1.618], adj: function (i, j) { var k = Math.abs(i - j); return k === 1 || k === 4; } },
    K33: { name: "Two groups of 3 (bipartite K3,3)", n: 6, d: 3, eig: [3, 0, 0, 0, 0, -3], adj: function (i, j) { return (i < 3) !== (j < 3); } }
  };
  function network(el) {
    var net = "C5", g = 1.5;
    el.appendChild(W.select("Network", Object.keys(NETS).map(function (k) { return [k, NETS[k].name]; }), net, function (v) { net = v; draw(); }));
    el.appendChild(W.slider("Learning speed g = α(a − c)", 0.2, 2.5, 0.05, g, function (v) { g = v; draw(); }));
    var box = W.chartBox(), inf = W.info(); el.appendChild(box); el.appendChild(inf);
    function draw() {
      var N = NETS[net], qs = 1 / (2 + N.d), q = [], i, j, t, series = [];
      var r = rng(3);
      for (i = 0; i < N.n; i++) { q.push(qs * (1 + 0.6 * (r() - 0.5))); series.push([[0, q[i]]]); }
      for (t = 1; t <= 60; t++) {
        var nq = q.slice();
        for (i = 0; i < N.n; i++) {
          var nb = 0; for (j = 0; j < N.n; j++) if (N.adj(i, j)) nb += q[j];
          nq[i] = Math.max(0, Math.min(2, q[i] + g * q[i] * (1 - 2 * q[i] - nb)));
        }
        q = nq; for (i = 0; i < N.n; i++) series[i].push([t, q[i]]);
      }
      W.put(box, W.lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: Math.max(0.6, 2.2 * qs), xLabel: "round", yLabel: "output of each firm", hlines: [{ y: qs }],
        series: series.map(function (pts, k) { return { pts: pts, width: 1.6 }; }) }));
      var lams = N.eig.map(function (mu) { return 1 - g * (2 + mu) / (2 + N.d); });
      var worst = Math.max.apply(null, lams.map(Math.abs));
      var muMin = Math.min.apply(null, N.eig);
      inf.innerHTML = "Adjacency eigenvalues μ: " + N.eig.join(", ") + ". Learning eigenvalues λ = 1 − g(2 + μ)/(2 + d): <b>" + lams.map(function (x) { return fmt(x, 3); }).join(", ") + "</b>. " +
        (2 + muMin <= 0 ? W.pill("bad", "2 + μ_min = " + fmt(2 + muMin, 2) + " ≤ 0: unstable at every speed") + " The groups split: some firms expand while others are pushed out." :
          (worst < 1 ? W.pill("good", "stable (largest |λ| = " + fmt(worst, 3) + ")") : W.pill("bad", "unstable (largest |λ| = " + fmt(worst, 3) + ")"))) +
        " Dashed line: the symmetric equilibrium q* = 1/(2 + d) = " + fmt(qs, 3) + ".";
    }
    draw();
  }

  // 4. Delays
  function delay(el) {
    var g = 0.8, d = 1;
    el.appendChild(W.select("Information delay d", [["0", "0 (fresh data)"], ["1", "1 period"], ["2", "2 periods"], ["3", "3 periods"]], "1", function (v) { d = +v; draw(); }));
    el.appendChild(W.slider("Learning speed g", 0.1, 2.2, 0.01, g, function (v) { g = v; draw(); }));
    var box = W.chartBox(), inf = W.info(); el.appendChild(box); el.appendChild(inf);
    function draw() {
      var z = [], t, T = 60;
      for (t = 0; t <= d; t++) z.push(1);
      for (t = d; t < T + d; t++) z.push(z[t] - g * z[t - d]);
      var pts = z.slice(d).map(function (v, k) { return [k, Math.max(-6, Math.min(6, v))]; });
      W.put(box, W.lineChart({ xMin: 0, xMax: T, yMin: -3, yMax: 3, xLabel: "round", yLabel: "deviation z", hlines: [{ y: 0 }], series: [{ name: "z(t+1) = z(t) − g·z(t − d)", pts: pts, color: "var(--c1)" }] }));
      var bound = 2 * Math.sin(Math.PI / (2 * (2 * d + 1)));
      inf.innerHTML = "With delay d = " + d + ", stability needs g &lt; 2 sin(π/(2(2d+1))) = <b>" + fmt(bound, 3) + "</b>. " +
        (g < bound ? W.pill("good", "g = " + fmt(g, 2) + ": stable") : W.pill("bad", "g = " + fmt(g, 2) + ": unstable")) +
        (d > 0 ? " Delays cause slow oscillations rather than period-2 flips." : "");
    }
    draw();
  }

  // 5. MWU congestion game: bifurcation diagram with time average
  function congestion(el) {
    var eta = 5.5;
    el.appendChild(W.slider("Step size η", 0.5, 8, 0.05, eta, function (v) { eta = v; draw(); }));
    var boxA = W.chartBox(), boxB = W.chartBox(), inf = W.info(); el.appendChild(boxA); el.appendChild(boxB); el.appendChild(inf);
    function step(x, e) { var a = x * Math.exp(-e * x), b = (1 - x) * Math.exp(-e * 2 * (1 - x)); return a / (a + b); }
    function run(e, burn, keep) {
      var x = 0.3, out = [], s = 0, le = 0;
      for (var i = 0; i < burn; i++) x = step(x, e);
      for (i = 0; i < keep; i++) {
        var d = 1 - e * x * (1 - x) * 3; le += Math.log(Math.abs(d) + 1e-300);
        x = step(x, e); s += x; if (out.length < 100) out.push(x);
      }
      return { pts: out, avg: s / keep, le: le / keep };
    }
    var pl = W.canvasPlot({ xMin: 0.5, xMax: 8, yMin: 0, yMax: 1, xLabel: "step size η", yLabel: "long-run share on route 1", height: 440 });
    pl.clear();
    var col = W.css("--c1"), avgPts = [];
    for (var k = 0; k <= 300; k++) {
      var e = 0.5 + 7.5 * k / 300, r = run(e, 800, 400);
      r.pts.forEach(function (y) { pl.dot(e, y, col, 1.2); });
      avgPts.push([e, r.avg]);
    }
    pl.path(avgPts, W.css("--c2"), 3);
    W.put(boxA, pl.cv);
    function draw() {
      var x = 0.3, pts = [];
      for (var i = 0; i < 300; i++) x = step(x, eta);
      for (i = 0; i < 60; i++) { x = step(x, eta); pts.push([i, x]); }
      var r = run(eta, 1000, 5000);
      W.put(boxB, W.lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: 1, xLabel: "day", yLabel: "share on route 1", hlines: [{ y: 2 / 3 }], series: [{ name: "day-to-day share", pts: pts, color: "var(--c3)" }] }));
      inf.innerHTML = "Top: dots show where route use ends up for each η; the second-colour line is the <b>time-average</b>, flat at 2/3 even where play is chaotic. Bottom: η = " + fmt(eta, 2) + ". Lyapunov exponent λ = <b>" + fmt(r.le, 3) + "</b> " +
        (r.le > 0.01 ? W.pill("bad", "chaos") : (eta < 3 ? W.pill("good", "converges") : W.pill("mid", "cycle"))) + "; time-average = " + fmt(r.avg, 4) + ". The equilibrium loses stability at η = 3.";
    }
    draw();
  }

  // 6. Lyapunov function for RPS replicator dynamics
  function lyapfn(el) {
    var eps = -0.3, a = 0.6;
    el.appendChild(W.slider("Tie payoff ε", -0.6, 0.6, 0.05, eps, function (v) { eps = v; draw(); }));
    el.appendChild(W.slider("Starting share of Rock", 0.4, 0.9, 0.01, a, function (v) { a = v; draw(); }));
    var box = W.chartBox(), inf = W.info(); el.appendChild(box); el.appendChild(inf);
    function draw() {
      var x = [a, (1 - a) * 0.6, (1 - a) * 0.4], A = [[eps, -1, 1], [1, eps, -1], [-1, 1, eps]], dt = 0.01, pts = [], ok = true;
      function kl(x) { var s = 0; for (var i = 0; i < 3; i++) s += (1 / 3) * Math.log((1 / 3) / x[i]); return s; }
      var V0 = kl(x);
      for (var t = 0; t <= 4000; t++) {
        if (t % 20 === 0) pts.push([t * dt, kl(x)]);
        var u = [0, 0, 0], avg = 0, i, j;
        for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) u[i] += A[i][j] * x[j]; avg += x[i] * u[i]; }
        for (i = 0; i < 3; i++) x[i] = Math.max(1e-9, x[i] + dt * x[i] * (u[i] - avg));
        var sm = x[0] + x[1] + x[2]; x = x.map(function (v) { return v / sm; });
      }
      var V1 = kl(x);
      W.put(box, W.lineChart({ xMin: 0, xMax: 40, yMin: 0, xLabel: "time", yLabel: "KL divergence to centre", series: [{ name: "V(t) = KL(x* ‖ x(t))", pts: pts, color: "var(--c1)" }] }));
      inf.innerHTML = "V started at " + fmt(V0, 3) + " and ended at <b>" + fmt(V1, 3) + "</b>. Theory: dV/dt = ε(Σx² − 1/3), so " +
        (eps < 0 ? W.pill("good", "ε < 0: V always falls; learning converges to the centre") : eps > 0 ? W.pill("bad", "ε > 0: V grows; learning drifts to the edges") : W.pill("mid", "ε = 0: V is conserved; closed cycles")) + ".";
    }
    draw();
  }

  // 7. Two-parameter stability chart: speed vs inertia (Cournot)
  function chart(el) {
    var inf = W.info();
    var pl = W.canvasPlot({ xMin: 1.5, xMax: 3.5, yMin: 0, yMax: 0.9, xLabel: "learning speed α(a − c)", yLabel: "inertia κ", height: 440 });
    pl.clear();
    var NX = 100, NY = 60, ctx = pl.ctx;
    var cols = { 1: W.css("--c1"), 2: W.css("--c3"), 4: W.css("--c4"), 8: W.css("--c5"), chaos: W.css("--c2"), out: W.css("--bad") };
    function classify(g, k) {
      var q1 = 0.3, q2 = 0.3, vals = [];
      for (var t = 0; t < 700; t++) {
        var f1 = q1 + g * q1 * (1 - 2 * q1 - q2), f2 = q2 + g * q2 * (1 - 2 * q2 - q1);
        q1 = (1 - k) * f1 + k * q1; q2 = (1 - k) * f2 + k * q2;
        if (!(q1 > 0 && q1 < 3)) return "out";
        if (t >= 636) vals.push(q1);
      }
      for (var p = 1; p <= 8; p *= 2) { var okp = true; for (var i = p; i < vals.length; i++) if (Math.abs(vals[i] - vals[i - p]) > 1e-5) { okp = false; break; } if (okp) return p; }
      return "chaos";
    }
    var dx = (pl.X(3.5) - pl.X(1.5)) / NX, dy = (pl.Y(0) - pl.Y(0.9)) / NY;
    for (var ix = 0; ix < NX; ix++) for (var iy = 0; iy < NY; iy++) {
      var g = 1.5 + 2 * (ix + 0.5) / NX, k = 0.9 * (iy + 0.5) / NY, c = classify(g, k);
      ctx.fillStyle = cols[c]; ctx.fillRect(pl.X(1.5) + ix * dx, pl.Y(0.9) + (NY - 1 - iy) * dy, dx + 0.5, dy + 0.5);
    }
    var curve = []; for (var gg = 2; gg <= 3.5; gg += 0.02) curve.push([gg, 1 - 2 / gg]);
    pl.path(curve, "#ffffff", 4); pl.path(curve, "#000000", 2);
    el.appendChild(pl.cv); el.appendChild(inf);
    inf.innerHTML = "Colours: " + ["1", "2", "4", "8"].map(function (p) { return "<span style='color:" + cols[p] + "'>■</span> period " + p; }).join(", ") +
      ", <span style='color:" + cols.chaos + "'>■</span> chaos/long cycles, <span style='color:" + cols.out + "'>■</span> collapse. The black curve is the analytical flip boundary κ = 1 − 2/α(a − c): above it, learning converges.";
  }

  // 8. Basin explorer for Cournot learning
  function basin(el) {
    var g = 2.7;
    el.appendChild(W.slider("Learning speed g = α(a − c)", 1.8, 2.85, 0.01, g, function (v) { g = v; draw(); }));
    var box = W.chartBox(), inf = W.info(); el.appendChild(box); el.appendChild(inf);
    function draw() {
      var pl = W.canvasPlot({ xMin: 0.01, xMax: 0.6, yMin: 0.01, yMax: 0.6, xLabel: "starting q₁", yLabel: "starting q₂", height: 640 });
      pl.clear();
      var N = 100, ctx = pl.ctx, ok = 0, cG = W.css("--c1"), cB = W.css("--bad");
      var dx = (pl.X(0.6) - pl.X(0.01)) / N, dy = (pl.Y(0.01) - pl.Y(0.6)) / N;
      for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
        var q1 = 0.01 + 0.59 * (i + 0.5) / N, q2 = 0.01 + 0.59 * (j + 0.5) / N, good = true;
        for (var t = 0; t < 600; t++) {
          var n1 = q1 + g * q1 * (1 - 2 * q1 - q2), n2 = q2 + g * q2 * (1 - 2 * q2 - q1);
          q1 = n1; q2 = n2; if (!(q1 > 0 && q2 > 0)) { good = false; break; }
        }
        if (good) ok++;
        ctx.fillStyle = good ? cG : cB;
        ctx.fillRect(pl.X(0.01) + i * dx, pl.Y(0.6) + (N - 1 - j) * dy, dx + 0.5, dy + 0.5);
      }
      W.put(box, pl.cv);
      inf.innerHTML = "<span style='color:" + cG + "'>■</span> starts where outputs stay positive; <span style='color:" + cB + "'>■</span> starts where a firm's output overshoots below zero (collapse). Feasible share: <b>" + fmt(100 * ok / (N * N), 1) + "%</b> of this grid. Raise g and watch the safe basin shrink and its edge roughen.";
    }
    draw();
  }

  var REG = { nx_noise: noise, nx_qre: qre, nx_network: network, nx_delay: delay, nx_congestion: congestion, nx_lyapfn: lyapfn, nx_chart: chart, nx_basin: basin };
  return {
    mount: function (name, el, opts) {
      if (!REG[name]) return;
      try { REG[name](el, opts || {}); }
      catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; }
    }
  };
})();
