/* Strategic Chaos Steps — charts for the worked examples, each with a caption explaining how to read it. */
var VIZ = {};
(function () {
  function line(f, x0, x1, n) { var p = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push([x, f(x)]); } return p; }
  function circle() { var c = []; for (var k = 0; k <= 120; k++) { var a = k / 120 * 2 * Math.PI; c.push([Math.cos(a), Math.sin(a)]); } return c; }
  function logi(r, x, n) { var p = [[0, x]]; for (var t = 1; t <= n; t++) { x = r * x * (1 - x); p.push([t, x]); } return p; }

  VIZ.m1l1 = { cap: "The same rule with three values of r. Blue settles at 0.643, orange alternates between two values forever, and green never repeats: settle, cycle, chaos.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 30, yMin: 0, yMax: 1, xLabel: "step t", yLabel: "x(t)", series: [{ name: "r = 2.8 (settles)", pts: logi(2.8, 0.2, 30), color: "var(--c1)" }, { name: "r = 3.2 (cycles)", pts: logi(3.2, 0.2, 30), color: "var(--c2)" }, { name: "r = 3.9 (chaos)", pts: logi(3.9, 0.2, 30), color: "var(--c3)", width: 1.6 }] }); } };

  VIZ.m2l1 = { cap: "The two best-reply lines and the path of repeated best replies starting from (20, 40). Each step moves closer to where the lines cross: the Nash equilibrium (30, 30).", draw: function () {
    var a = 20, b = 40, dots = [{ x: a, y: b, color: "var(--c3)", label: "start" }];
    for (var i = 0; i < 5; i++) { var na = (90 - b) / 2, nb = (90 - a) / 2; a = na; b = nb; dots.push({ x: a, y: b, color: "var(--c3)" }); }
    dots.push({ x: 30, y: 30, color: "var(--good)", label: "Nash" });
    return W.lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: 60, xLabel: "firm 1 output q₁", yLabel: "firm 2 output q₂", series: [{ name: "firm 1's best reply", pts: [[45, 0], [15, 60]], color: "var(--c1)" }, { name: "firm 2's best reply", pts: [[0, 45], [60, 15]], color: "var(--c2)" }], dots: dots }); } };

  VIZ.m2l2 = { cap: "Average payoff of each pure action against the mix (0.5, 0.3, 0.2). Paper is ahead, so learners drift toward Paper.", draw: function () {
    return W.barChart({ cats: ["Rock", "Paper", "Scissors"], series: [{ name: "Average payoff", values: [-0.1, 0.3, -0.2], color: "var(--c1)" }], fmt: function (v) { return v.toFixed(1); } }); } };

  VIZ.m2l4 = { cap: "Firm 1's marginal profit for each output when firm 2 makes 30. Above zero: produce more; below zero: produce less. It crosses zero at 30, the Nash output.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 60, yMin: -60, yMax: 60, xLabel: "firm 1 output q₁", yLabel: "marginal profit 60 − 2q₁", series: [{ name: "marginal profit (q₂ = 30)", pts: [[0, 60], [60, -60]], color: "var(--c1)" }], hlines: [{ y: 0 }], dots: [{ x: 30, y: 0, label: "q₁ = 30" }] }); } };

  VIZ.m3l1 = { cap: "The true motion is the dashed circle. Steps of size 0.1 (blue) spiral slowly outward: the distance grows by about 0.5% each step.", draw: function () {
    var x = 1, y = 0, p = [[x, y]]; for (var i = 0; i < 150; i++) { var nx = x - 0.1 * y, ny = y + 0.1 * x; x = nx; y = ny; p.push([x, y]); }
    return W.lineChart({ xMin: -2.4, xMax: 2.4, yMin: -2.4, yMax: 2.4, xLabel: "x", yLabel: "y", series: [{ name: "true circle", pts: circle(), color: "var(--muted)", dash: "4 3" }, { name: "Euler steps, h = 0.1", pts: p, color: "var(--c1)", width: 1.5 }] }); } };

  VIZ.m3l2 = { cap: "How a deviation shrinks for three eigenvalues. 0.6 shrinks quickly; −0.9 flips sign every step and shrinks slowly; 1.05 grows (unstable).", draw: function () {
    function pw(l) { var p = []; for (var t = 0; t <= 25; t++) p.push([t, Math.pow(l, t)]); return p; }
    return W.lineChart({ xMin: 0, xMax: 25, yMin: -1.2, yMax: 3.5, xLabel: "step t", yLabel: "deviation λᵗ", series: [{ name: "λ = 0.6", pts: pw(0.6), color: "var(--c1)" }, { name: "λ = −0.9", pts: pw(-0.9), color: "var(--c2)" }, { name: "λ = 1.05", pts: pw(1.05), color: "var(--c3)" }], hlines: [{ y: 0 }] }); } };

  VIZ.m3l3 = { cap: "Applying the map twice at r = 3.2 (orange) crosses the diagonal three times: the middle crossing (0.6875) is the old, now unstable fixed point; the outer two (0.513 and 0.799) are the 2-cycle.", draw: function () {
    var r = 3.2;
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "x", yLabel: "f(f(x))", series: [{ name: "f(f(x)), r = 3.2", pts: line(function (x) { var y = r * x * (1 - x); return r * y * (1 - y); }, 0, 1, 100), color: "var(--c2)" }, { name: "diagonal", pts: [[0, 0], [1, 1]], color: "var(--muted)", dash: "4 3" }], dots: [{ x: 0.513, y: 0.513 }, { x: 0.6875, y: 0.6875 }, { x: 0.7995, y: 0.7995 }] }); } };

  VIZ.m3l4 = { cap: "Number of correct decimal places shared by the two runs (− log₁₀ of the gap). It starts at 6 and falls by about one digit every 4–5 steps until nothing is shared.", draw: function () {
    var a = 0.2, b = 0.200001, p = [[0, 6]];
    for (var t = 1; t <= 40; t++) { a = 3.9 * a * (1 - a); b = 3.9 * b * (1 - b); p.push([t, Math.max(0, -Math.log10(Math.abs(a - b) + 1e-16))]); }
    return W.lineChart({ xMin: 0, xMax: 40, yMin: 0, yMax: 7, xLabel: "step", yLabel: "shared decimal places", series: [{ name: "agreement between runs", pts: p, color: "var(--c1)" }] }); } };

  VIZ.m3l5 = { cap: "Prediction horizon (steps) for λ = 0.5 and tolerance 0.1, by how many decimal places the starting value is known. Each extra digit buys only 4.6 more steps.", draw: function () {
    return W.barChart({ cats: ["2 digits", "3 digits", "4 digits", "5 digits"], series: [{ name: "Steps ahead", values: [4.6, 9.2, 13.8, 18.4], color: "var(--c3)" }], yMax: 22, fmt: function (v) { return v.toFixed(1); } }); } };

  VIZ.m4l1 = { cap: "Lyapunov exponent for several values of r. Below zero (left bars and the r = 3.83 window): regular. Above zero: chaos, strongest at r = 4.", draw: function () {
    return W.barChart({ cats: ["2.8", "3.2", "3.5", "3.7", "3.83", "3.9", "4.0"], series: [{ name: "λ", values: [-0.22, -0.92, -0.87, 0.35, -0.37, 0.50, 0.69], color: "var(--c1)" }], fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.m4l3 = { cap: "Each value plotted against the next. Logistic-map data (blue) fall on a thin curve, a sign of a deterministic rule; random numbers (orange) fill the square.", draw: function () {
    var dots = [], x = 0.3, seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 300; i++) x = 3.9 * x * (1 - x);
    for (i = 0; i < 120; i++) { var nx = 3.9 * x * (1 - x); dots.push({ x: x, y: nx, color: "var(--c1)" }); x = nx; }
    var a = rnd(); for (i = 0; i < 120; i++) { var b = rnd(); dots.push({ x: a, y: b, color: "var(--c2)" }); a = b; }
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "x(t)", yLabel: "x(t+1)", series: [{ name: "logistic map, r = 3.9", pts: [], color: "var(--c1)" }, { name: "random numbers", pts: [], color: "var(--c2)" }], dots: dots }); } };

  VIZ.m4l4 = { cap: "The running estimate of λ for r = 3.9 as more steps are averaged. It wobbles at first and settles near 0.5: report the settled value, not an early one.", draw: function () {
    var x = 0.2, s = 0, p = [];
    for (var i = 0; i < 1000; i++) x = 3.9 * x * (1 - x);
    for (i = 1; i <= 20000; i++) { x = 3.9 * x * (1 - x); s += Math.log(Math.abs(3.9 * (1 - 2 * x))); if (i % 200 === 0) p.push([i, s / i]); }
    return W.lineChart({ xMin: 0, xMax: 20000, yMin: 0.3, yMax: 0.7, xLabel: "steps averaged", yLabel: "running estimate of λ", series: [{ name: "λ estimate", pts: p, color: "var(--c1)" }] }); } };

  VIZ.m5l1 = { cap: "Your average payoff from each action against an opponent who has played Rock 60%, Paper 20%, Scissors 20%. Fictitious play picks the tallest bar: Paper.", draw: function () {
    return W.barChart({ cats: ["Rock", "Paper", "Scissors"], series: [{ name: "Average payoff", values: [0, 0.4, -0.4], color: "var(--c1)" }], fmt: function (v) { return v.toFixed(1); } }); } };

  VIZ.m5l2 = { cap: "Rate of change of each strategy's share at the mix (0.5, 0.3, 0.2). The bars add up to zero: Paper's gain equals the others' losses.", draw: function () {
    return W.barChart({ cats: ["Rock", "Paper", "Scissors"], series: [{ name: "Rate of change", values: [-0.05, 0.09, -0.04], color: "var(--c2)" }], fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.m5l4 = { cap: "Size of the growth factor |1 + ημ| for μ = −2 ± i, by step size η. Below the line at 1, learning settles; it crosses 1 at η = 0.8, after which it spirals out.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1.2, yMin: 0, yMax: 1.6, xLabel: "step size η", yLabel: "|1 + ημ|", series: [{ name: "growth factor", pts: line(function (e) { return Math.sqrt(Math.pow(1 - 2 * e, 2) + e * e); }, 0, 1.2, 60), color: "var(--c1)" }], hlines: [{ y: 1 }], dots: [{ x: 0.2, y: 0.632, label: "η = 0.2" }, { x: 0.9, y: 1.204, label: "η = 0.9" }] }); } };

  VIZ.m6l1 = { cap: "Length of each run of identical play in Shapley's game. Each run is about 1.47 times longer than the one before, so play never settles down.", draw: function () {
    return W.barChart({ cats: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], series: [{ name: "Rounds in the run", values: [2, 4, 6, 10, 16, 24, 36, 54, 80, 118, 174, 256], color: "var(--c1)" }], fmt: function (v) { return ""; } }); } };

  VIZ.m6l2 = { cap: "The weekly discount (blue) keeps swinging between 5% and 25%, while its running average (orange) settles near 15%.", draw: function () {
    var d = [5, 15, 25, 15, 5, 15, 25, 15, 5, 15, 25, 15], p = [], a = [], s = 0;
    d.forEach(function (v, i) { s += v; p.push([i + 1, v]); a.push([i + 1, s / (i + 1)]); });
    return W.lineChart({ xMin: 1, xMax: 12, yMin: 0, yMax: 30, xLabel: "week", yLabel: "discount (%)", series: [{ name: "day-to-day", pts: p, color: "var(--c1)" }, { name: "running average", pts: a, color: "var(--c2)" }] }); } };

  VIZ.m7l1 = { cap: "Outputs of the two firms over 40 rounds of gradient learning from (20, 30) with α(a − c) = 0.9. Both settle at the Nash output 30.", draw: function () {
    var q1 = 20, q2 = 30, a = [[0, q1]], b = [[0, q2]];
    for (var t = 1; t <= 40; t++) { var n1 = q1 + 0.01 * q1 * (90 - 2 * q1 - q2), n2 = q2 + 0.01 * q2 * (90 - 2 * q2 - q1); q1 = n1; q2 = n2; a.push([t, q1]); b.push([t, q2]); }
    return W.lineChart({ xMin: 0, xMax: 40, yMin: 15, yMax: 40, xLabel: "round", yLabel: "output", series: [{ name: "firm 1", pts: a, color: "var(--c1)" }, { name: "firm 2", pts: b, color: "var(--c2)", dash: "5 3" }], hlines: [{ y: 30 }] }); } };

  VIZ.m7l2 = { cap: "The two eigenvalues as the learning speed α(a − c) grows. Stability needs both between −1 and +1 (dashed lines). λ₁ leaves through −1 at exactly 2.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 3, yMin: -2.2, yMax: 1.2, xLabel: "α(a − c)", yLabel: "eigenvalue", series: [{ name: "λ₁ = 1 − α(a − c)", pts: [[0, 1], [3, -2]], color: "var(--c1)" }, { name: "λ₂ = 1 − α(a − c)/3", pts: [[0, 1], [3, 0]], color: "var(--c2)" }], hlines: [{ y: -1 }, { y: 1 }], dots: [{ x: 2, y: -1, label: "flip at 2" }] }); } };

  VIZ.m7l3 = { cap: "Lyapunov exponent at each learning speed from the table. It is negative while play settles or cycles, and turns positive (chaos) from about 2.58.", draw: function () {
    return W.barChart({ cats: ["0.48", "2.2", "2.5", "2.58", "2.7"], series: [{ name: "λ", values: [-0.17, -0.77, -0.22, 0.10, 0.35], color: "var(--c3)" }], fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.m8l2 = { cap: "Size of the two eigenvalues for α(a − c) = 2.7 as inertia κ grows. Learning settles where both are below 1 (κ > 0.26); the worse of the two is smallest at κ ≈ 0.44.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 0.9, yMin: 0, yMax: 1.8, xLabel: "inertia κ", yLabel: "|eigenvalue|", series: [{ name: "|λ₁| = |1 − 2.7(1 − κ)|", pts: line(function (k) { return Math.abs(1 - 2.7 * (1 - k)); }, 0, 0.9, 90), color: "var(--c1)" }, { name: "|λ₂| = |1 − 0.9(1 − κ)|", pts: line(function (k) { return Math.abs(1 - 0.9 * (1 - k)); }, 0, 0.9, 90), color: "var(--c2)" }], hlines: [{ y: 1 }], vlines: [{ x: 0.259, label: "0.26" }, { x: 0.444, label: "0.44" }] }); } };

  VIZ.m8l3 = { cap: "For each r, any gain K between the lower line (r − 3)/2 and the upper line K = 1 stabilizes the fixed point. The window narrows as r grows.", draw: function () {
    return W.lineChart({ xMin: 3, xMax: 4, yMin: 0, yMax: 1.1, xLabel: "logistic parameter r", yLabel: "feedback gain K", series: [{ name: "lower limit (r − 3)/2", pts: [[3, 0], [4, 0.5]], color: "var(--c1)" }, { name: "upper limit K = 1", pts: [[3, 1], [4, 1]], color: "var(--c2)" }], dots: [{ x: 3.8, y: 0.5, label: "r = 3.8, K = 0.5" }] }); } };

  VIZ.m8l4 = { cap: "Distance from equilibrium over 300 steps in the game f(x, y) = xy with η = 0.1. Simultaneous GDA (blue) spirals out; extragradient (orange) spirals in.", draw: function () {
    var g = [], e = [];
    for (var t = 0; t <= 300; t += 5) { g.push([t, Math.SQRT2 * Math.pow(Math.sqrt(1.01), t)]); e.push([t, Math.SQRT2 * Math.pow(Math.sqrt(0.9901), t)]); }
    return W.lineChart({ xMin: 0, xMax: 300, yMin: 0, yMax: 7, xLabel: "step", yLabel: "distance from (0, 0)", series: [{ name: "simultaneous GDA", pts: g, color: "var(--c1)" }, { name: "extragradient", pts: e, color: "var(--c2)" }] }); } };

  VIZ.m9l1 = { cap: "Size of the critical eigenvalue |1 − β − βγg| for γ = 3, g = 0.08 as the gain β grows. It passes 1 at β ≈ 1.61, where power levels start to oscillate.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 2.2, yMin: 0, yMax: 1.8, xLabel: "update gain β", yLabel: "|eigenvalue|", series: [{ name: "|1 − 1.24β|", pts: line(function (b) { return Math.abs(1 - 1.24 * b); }, 0, 2.2, 88), color: "var(--c1)" }], hlines: [{ y: 1 }], dots: [{ x: 1.613, y: 1, label: "β ≈ 1.61" }] }); } };

  VIZ.m9l2 = { cap: "A sawtooth (Edgeworth) price cycle: prices slide down through undercutting, then jump back up when one station resets.", draw: function () {
    var a = [], b = [], pa = 70, pb = 70;
    for (var d = 1; d <= 24; d++) {
      a.push([d, pa]); b.push([d, pb]);
      if (Math.min(pa, pb) <= 60) { if (pa <= pb) pa = 70; else pb = 70; }
      else if (d % 2 === 1) pa = pb - 1; else pb = pa - 1;
    }
    return W.lineChart({ xMin: 1, xMax: 24, yMin: 55, yMax: 72, xLabel: "day", yLabel: "price (₱/litre)", series: [{ name: "Station A", pts: a, color: "var(--c1)" }, { name: "Station B", pts: b, color: "var(--c2)", dash: "5 3" }] }); } };
})();
