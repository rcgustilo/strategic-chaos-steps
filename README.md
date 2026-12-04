# Strategic Chaos Steps

An offline Android course on **chaos and stability in multi-agent learning**: what happens when intelligent agents learn against each other, when that leads to convergence, cycles or chaos, and how to control it. Companion to the tutorial paper *Chaos and Stability in Multi-Agent Learning: A Control-Theoretic Tutorial*.

- 10 modules, 46 lessons, 94 quiz questions, 75 formulas
- 11 interactive simulators (Lab tab): model builder (market data → α(a − c) → prediction), logistic map, eigenvalue explorer, bifurcation + Lyapunov diagrams, Cournot gradient learning with inertia control, RPS replicator vs multiplicative weights, chaotic two-player RPS learning, Shapley fictitious play, delayed-feedback chaos control, min-max learning (GDA, extragradient, optimistic), wireless power control
- Every simulator explains where its default numbers come from; key results are derived step by step in the lessons
- Progress tracking, daily goal, streaks, searchable formula sheet, dark mode

## Install
Every push builds the APK with GitHub Actions. Open **Releases**, download `StrategicChaosSteps.apk` on your phone and install it.

## Structure
`app/src/main/assets/web/` holds the whole app (HTML/JS, KaTeX for formulas); `MainActivity` shows it in a WebView. Content lives in `content1.js` / `content2.js`, simulators in `widgets.js`.
