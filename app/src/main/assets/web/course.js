/* Strategic Chaos Steps — course assembly: groups modules into levels and attaches the plain-language
   summaries, worked examples and discussion questions (extras*.js). */
var LEVELS = [
  { n: 1, name: "Foundations", about: "The big idea, the game theory you need, and the basic tools for change over time: stability, bifurcations and chaos." },
  { n: 2, name: "Core results", about: "Learning rules as moving systems, the famous cases where learning never settles, and one complete worked example." },
  { n: 3, name: "Control and applications", about: "How to calm unstable learning, and where this matters: wireless networks, pricing algorithms, AI, tourism and education." },
  { n: 4, name: "Research toolkit", about: "Workflow, ready-to-run code, writing papers, open problems and references." }
];
(function () {
  var LV = { m1: 1, m2: 1, m3: 1, m4: 1, m5: 2, m6: 2, m7: 2, m8: 3, m9: 3, m10: 4 };
  MODULES.forEach(function (m) { m.level = LV[m.id] || 1; });
  var X = window.EXTRAS || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      var e = X[l.id];
      if (!e) return;
      if (e.plain) l.plain = e.plain;
      if (e.ex) l.examples = e.ex;
      if (e.disc) l.discuss = e.disc;
    });
  });
})();
