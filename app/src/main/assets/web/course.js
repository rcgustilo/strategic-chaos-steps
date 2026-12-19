/* Strategic Chaos Steps — course assembly: module order and levels, full lectures (lectures*.js), and the
   plain-language summaries, worked examples, discussion questions and extra quiz questions. */
var LEVELS = [
  { n: 1, name: "Foundations", about: "The big idea, the game theory you need, and the basic tools for change over time: stability, bifurcations, chaos and how to measure it." },
  { n: 2, name: "Core results", about: "Learning rules as moving systems, the famous cases where learning never settles, a complete worked example, and what noise, soft choices, delays and networks change." },
  { n: 3, name: "Control, applications and proofs", about: "How to calm unstable learning, where this matters (wireless, pricing, AI, tourism, education), and how to prove that learning converges." },
  { n: 4, name: "Research toolkit", about: "Workflow, ready-to-run code, writing papers, open problems, references, and computational methods for research." }
];
(function () {
  var ORDER = [["m1", 1], ["m2", 1], ["m3", 1], ["m4", 1], ["m5", 2], ["m6", 2], ["m7", 2], ["z1", 2],
    ["m8", 3], ["m9", 3], ["z2", 3], ["m10", 4], ["z3", 4]];
  var byId = {}; MODULES.forEach(function (m) { byId[m.id] = m; });
  var out = [];
  ORDER.forEach(function (o) { var m = byId[o[0]]; if (!m) return; m.level = o[1]; out.push(m); });
  MODULES.length = 0; out.forEach(function (m) { MODULES.push(m); });

  // Full lectures replace the short lesson text.
  var L = window.LECTURES || {};
  MODULES.forEach(function (m) { m.lessons.forEach(function (l) { if (L[l.id]) l.body = L[l.id]; }); });

  // Summaries, first worked example and discussion questions.
  var X = window.EXTRAS || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      var e = X[l.id]; if (!e) return;
      if (e.plain) l.plain = e.plain;
      if (e.ex) l.examples = e.ex;
      if (e.disc) l.discuss = e.disc;
    });
  });

  // A second worked example for every lesson, and an extra quiz question where available.
  var X2 = window.EX2 || {}, Q = window.QX || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      if (X2[l.id]) l.examples = (l.examples || []).concat([X2[l.id]]);
      if (Q[l.id]) l.quiz = (l.quiz || []).concat([Q[l.id]]);
    });
  });
})();
