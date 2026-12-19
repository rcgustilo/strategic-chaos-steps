# Strategic Chaos Steps

An offline Android course on **chaos and stability in multi-agent learning**: what happens when intelligent agents learn against each other, when that leads to convergence, cycles or chaos, and how to control it. Designed so an average learner can follow it, step by step. Companion app to **Game Theory Steps** (the game theory) and **Chaos Theory Steps** (the mathematics of chaos).

- Version 3.0: 4 levels, 13 modules, 58 lessons, each with a full lecture (worked numbers, tables, key points), 2 worked examples and 3 quiz questions; 174 quiz questions, 102 formulas
- New modules: Noise, delays and networks (stochastic approximation, logit/QRE bifurcations, network games, delays); Proving convergence (Lyapunov functions, game decompositions, last iterate vs time average, contraction); Computational methods (Lyapunov spectra, continuation and two-parameter charts, basins, reproducible toolboxes)
- 19 interactive simulators (Lab tab): noisy learning, QRE pitchfork, learning on networks, delays, chaotic congestion (MWU) with time average, Lyapunov-function demo, speed–inertia stability chart, basin explorer, model builder (market data → α(a − c) → prediction), logistic map, eigenvalue explorer, bifurcation + Lyapunov diagrams, Cournot gradient learning with inertia control, RPS replicator vs multiplicative weights, chaotic two-player RPS learning, Shapley fictitious play, delayed-feedback chaos control, min-max learning (GDA, extragradient, optimistic), wireless power control
- Every lesson: an "In plain words" summary, a worked example with its numbers explained, discussion questions with model answers; 25 example charts
- Every formula explained in plain words (meaning, symbols, example); every simulator explains where its default numbers come from; key results are derived step by step
- Progress tracking, daily goal, streaks, searchable formula sheet, dark mode

## Install
Every push builds the APK with GitHub Actions. Open **Releases**, download `StrategicChaosSteps.apk` on your phone and install it.

## Structure
`app/src/main/assets/web/` holds the whole app (HTML/JS, KaTeX for formulas); `MainActivity` shows it in a WebView. Content lives in `content1-4.js`, full lectures in `lectures1-5.js`, extra examples and quizzes in `extras*.js`, `examples_more*.js`, `quiz_more.js`; `course.js` assembles them. Simulators are in `widgets.js` and `widgets2.js`.
