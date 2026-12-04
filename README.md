# Strategic Chaos Steps

An offline Android course on **chaos and stability in multi-agent learning**: what happens when intelligent agents learn against each other, when that leads to convergence, cycles or chaos, and how to control it. Designed so an average learner can follow it, step by step. Companion app to **Game Theory Steps** (the game theory) and **Chaos Theory Steps** (the mathematics of chaos).

- 4 levels (Foundations, Core results, Control and applications, Research toolkit), 10 modules, 46 lessons, 94 quiz questions, 75 formulas
- 11 interactive simulators (Lab tab): model builder (market data → α(a − c) → prediction), logistic map, eigenvalue explorer, bifurcation + Lyapunov diagrams, Cournot gradient learning with inertia control, RPS replicator vs multiplicative weights, chaotic two-player RPS learning, Shapley fictitious play, delayed-feedback chaos control, min-max learning (GDA, extragradient, optimistic), wireless power control
- Every lesson: an "In plain words" summary, a worked example with its numbers explained, discussion questions with model answers; 25 example charts
- Every formula explained in plain words (meaning, symbols, example); every simulator explains where its default numbers come from; key results are derived step by step
- Progress tracking, daily goal, streaks, searchable formula sheet, dark mode

## Install
Every push builds the APK with GitHub Actions. Open **Releases**, download `StrategicChaosSteps.apk` on your phone and install it.

## Structure
`app/src/main/assets/web/` holds the whole app (HTML/JS, KaTeX for formulas); `MainActivity` shows it in a WebView. Content lives in `content1.js` / `content2.js`, simulators in `widgets.js`.
