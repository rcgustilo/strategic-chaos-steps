# Strategic Chaos Steps

An offline Android course on **chaos and stability in multi-agent learning**: what happens when intelligent agents learn against each other, when that leads to convergence, cycles or chaos, and how to control it. Companion to the tutorial paper *Chaos and Stability in Multi-Agent Learning: A Control-Theoretic Tutorial*.

- 10 modules, 45 lessons, 91 quiz questions, 71 formulas
- 10 interactive simulators (Lab tab): logistic map, eigenvalue explorer, bifurcation + Lyapunov diagrams, Cournot gradient learning with inertia control, RPS replicator vs multiplicative weights, chaotic two-player RPS learning, Shapley fictitious play, delayed-feedback chaos control, min-max learning (GDA, extragradient, optimistic), wireless power control
- Progress tracking, daily goal, streaks, searchable formula sheet, dark mode

## Install
Every push builds the APK with GitHub Actions. Open **Releases**, download `StrategicChaosSteps.apk` on your phone and install it.

## Structure
`app/src/main/assets/web/` holds the whole app (HTML/JS, KaTeX for formulas); `MainActivity` shows it in a WebView. Content lives in `content1.js` / `content2.js`, simulators in `widgets.js`.
