/* Strategic Chaos Steps — full lectures, part 2 (Module 3: dynamical systems essentials; Module 4: measuring chaos). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 3: DYNAMICAL SYSTEMS ESSENTIALS ============================== */

LECTURES.m3l1 = R`
<h3>Two kinds of time</h3>
<p>Things can change in two ways:</p>
<ul><li><b>In steps</b>, like a calendar: day 1, day 2, day 3. A rule that updates in steps is called a <b>map</b>: $x(t+1) = F(x(t))$.</li>
<li><b>Continuously</b>, like water flowing or a car moving. A rule like this is called a <b>flow</b>: $\dot x = f(x)$.</li></ul>
<p>In a flow, $\dot x$ (read "x dot") means the <b>rate of change</b> of $x$: how fast it is changing right now, like the speed shown on a car's speedometer.</p>
<table class="tbl"><tr><th></th><th>Map</th><th>Flow</th></tr>
<tr><td>Time</td><td>Steps (rounds)</td><td>Continuous</td></tr>
<tr><td>Formula</td><td>$x(t+1) = F(x(t))$</td><td>$\dot x = f(x)$</td></tr>
<tr><td>Learning example</td><td>Shops changing prices once a day; an algorithm updating once per round</td><td>Huge populations where many tiny changes happen all the time</td></tr></table>

<h3>The bridge: taking small steps</h3>
<p>A flow can be turned into a map by taking small steps. If the rate of change is $f(x)$ and you move for a short time $h$, you move about $h \times f(x)$:</p>
$$x(t+1) = x(t) + h\,f\big(x(t)\big)$$
<p>This is called an <b>Euler step</b>, after the mathematician Leonhard Euler. It is like driving: if your speed is 60 km/h and you drive for 0.5 hours, you move about 60 × 0.5 = 30 km.</p>
<p>Many learning rules are exactly Euler steps, where $h$ is the <b>learning rate</b> (also written $\eta$ "eta" or $\alpha$ "alpha"). When $h$ is very small, the map behaves like the flow. When $h$ is large, the map can behave <b>very differently</b>.</p>

<h3>When steps make a circle grow</h3>
<p>Here is a flow that goes round in circles:</p>
$$\dot x = -y, \qquad \dot y = x$$
<p>From the point (1, 0), it moves straight up, and keeps turning, tracing a perfect circle of radius 1 forever. The distance from the centre, $r = \sqrt{x^2 + y^2}$, never changes.</p>
<p>Now copy it with Euler steps of size $h = 0.1$: new $x = x - 0.1y$, new $y = y + 0.1x$.</p>
<div class="derive"><h4>Step by step from (1, 0)</h4>
<table class="tbl small"><tr><th>Step</th><th>Calculation</th><th>$(x, y)$</th><th>Distance $r$</th></tr>
<tr><td>0</td><td>start</td><td>(1, 0)</td><td>1.000</td></tr>
<tr><td>1</td><td>$x = 1 - 0.1(0)$, $y = 0 + 0.1(1)$</td><td>(1, 0.1)</td><td>$\sqrt{1.01} = 1.005$</td></tr>
<tr><td>2</td><td>$x = 1 - 0.1(0.1)$, $y = 0.1 + 0.1(1)$</td><td>(0.99, 0.2)</td><td>$\sqrt{1.0201} = 1.010$</td></tr>
<tr><td>100</td><td>…</td><td>…</td><td>$1.005^{100} \approx 1.65$</td></tr></table>
<p>Each step multiplies the distance by $\sqrt{1 + h^2} = \sqrt{1.01} \approx 1.005$. After 100 steps the circle has grown by 65%.</p></div>
<p>A flow that only goes round in circles became a map that <b>spirals outward</b>. Why? Each Euler step moves along a straight line that touches the circle, and a straight line always ends slightly <b>outside</b> a curve.</p>
<p class="tip">This simple fact explains a lot: learners with large learning rates are less stable than the smooth "ideal" version of their rule. In zero-sum games, where the ideal learning goes in circles, real learners spiral away from the equilibrium (Modules 5, 6 and 9).</p>

<h3>Key vocabulary</h3>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>In a learning game</th></tr>
<tr><td>Trajectory / orbit</td><td>The sequence of states from one starting point</td><td>The history of everyone's choices</td></tr>
<tr><td>Fixed point</td><td>A state that does not change: $x^* = F(x^*)$ (map) or $f(x^*) = 0$ (flow)</td><td>A situation where nobody changes (often a Nash equilibrium)</td></tr>
<tr><td>Periodic orbit</td><td>Returns to the same state after $p$ steps: $F^p(x) = x$</td><td>A price cycle of length $p$</td></tr>
<tr><td>Attractor</td><td>A set that nearby trajectories approach and stay on</td><td>Where learning ends up</td></tr>
<tr><td>Basin of attraction</td><td>All the starting points that end up on a given attractor</td><td>Which starting situations lead to which outcome</td></tr></table>
<p>$F^p$ means "apply $F$ $p$ times". A period-2 orbit alternates between two states: $x \to F(x) \to x$, like "high price, low price, high price".</p>
<p class="key">Maps and flows describe the same kind of learning at different time scales. Taking finite learning steps can turn gentle circling into outward spirals, so always check the step size.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A map updates in steps; a flow changes continuously.</li>
<li>An Euler step $x + h f(x)$ turns a flow into a map; $h$ is the learning rate.</li>
<li>Euler steps turn the circle flow into an outward spiral: $r$ grows by $\sqrt{1+h^2}$ each step.</li>
<li>Fixed points, cycles, attractors and basins describe where learning ends up.</li></ul></div>`;

LECTURES.m3l2 = R`
<h3>Will learning come back after a push?</h3>
<p>Suppose learning has reached a fixed point (like the Cournot equilibrium (30, 30)). Now something pushes the players a little away, like a surprise rush of customers. Will they come back, or drift further away? This is the question of <b>stability</b>.</p>
<p>Think of a ball. At the bottom of a bowl, a push makes it roll back: <b>stable</b>. On top of a hill, a push makes it roll away: <b>unstable</b>.</p>

<h3>Zooming in: the linear approximation</h3>
<p>Near a fixed point, any smooth rule behaves almost like a simple multiplication. It is like looking at a curved road from very close: it looks straight.</p>
<p>Let $z = x - x^*$ be the small push away from the fixed point. Then each step:</p>
$$z(t+1) \approx J\,z(t)$$
<p>$J$ is called the <b>Jacobian matrix</b>. It is a table of numbers that says how the next state reacts to small changes in the current state. Each entry $J_{ij}$ answers: "if I nudge input $j$ a little, how much does output $i$ change?"</p>
<div class="derive"><h4>The one-variable case first</h4>
<p>With just one variable, $J$ is a single number $\lambda$ (lambda), the slope of the rule at the fixed point. Each step, the push is multiplied by $\lambda$: $z(t) = \lambda^t z(0)$.</p>
<table class="tbl small"><tr><th>$\lambda$</th><th>Push after steps 0, 1, 2, 3 (start 1)</th><th>Result</th></tr>
<tr><td>0.5</td><td>1, 0.5, 0.25, 0.125</td><td>Shrinks smoothly: stable</td></tr>
<tr><td>−0.5</td><td>1, −0.5, 0.25, −0.125</td><td>Flips side but shrinks: stable</td></tr>
<tr><td>1.2</td><td>1, 1.2, 1.44, 1.73</td><td>Grows: unstable</td></tr>
<tr><td>−1.2</td><td>1, −1.2, 1.44, −1.73</td><td>Flips and grows: unstable</td></tr></table>
<p>The rule: <b>stable when the size of $\lambda$ is less than 1</b>, $|\lambda| &lt; 1$.</p></div>

<h3>Eigenvalues: the multipliers in each direction</h3>
<p>With two or more variables, there are special directions in which $J$ simply multiplies the push by a number. These numbers are called <b>eigenvalues</b> (λ), and the directions are <b>eigenvectors</b>. ("Eigen" is German for "own": each direction has its own multiplier.)</p>
<table class="tbl"><tr><th>System</th><th>Stable if</th><th>Boundary of stability</th></tr>
<tr><td>Map $x(t+1) = F(x)$</td><td>every eigenvalue has size less than 1: $|\lambda| &lt; 1$</td><td>an eigenvalue reaches $|\lambda| = 1$</td></tr>
<tr><td>Flow $\dot x = f(x)$</td><td>every eigenvalue has a negative real part</td><td>an eigenvalue reaches real part 0</td></tr></table>
<p>For maps, picture a circle of radius 1 (the <b>unit circle</b>). Stable means every eigenvalue is <b>inside</b> it. The biggest eigenvalue size is called the <b>spectral radius</b> $\rho$ (rho). It tells you how fast the push shrinks:</p>
$$\rho(J) = \max_k |\lambda_k| &lt; 1$$
<p>For example, $\rho = 0.5$ means the push halves every step (in the slowest direction).</p>

<h3>A shortcut for 2×2 tables: the Jury conditions</h3>
<p>For a 2×2 Jacobian $J = \begin{pmatrix} J_{11} &amp; J_{12} \\ J_{21} &amp; J_{22} \end{pmatrix}$, you can test stability without finding the eigenvalues. Compute two numbers:</p>
<ul><li>The <b>trace</b>: $\tau = J_{11} + J_{22}$ (add the diagonal).</li>
<li>The <b>determinant</b>: $\Delta = J_{11}J_{22} - J_{12}J_{21}$ (diagonal product minus the other product).</li></ul>
<p>The map is stable exactly when:</p>
$$|\tau| &lt; 1 + \Delta \quad\text{and}\quad \Delta &lt; 1$$
<div class="derive"><h4>Worked example: stable</h4>
<p>$J = \begin{pmatrix} 0.5 &amp; 0.2 \\ 0.3 &amp; 0.4 \end{pmatrix}$.</p>
<p>Trace: $\tau = 0.5 + 0.4 = 0.9$. Determinant: $\Delta = 0.5 \times 0.4 - 0.2 \times 0.3 = 0.20 - 0.06 = 0.14$.</p>
<p>Check: $|0.9| &lt; 1 + 0.14 = 1.14$ ✓ and $0.14 &lt; 1$ ✓. <b>Stable.</b></p>
<p>The eigenvalues confirm it: $\lambda = \frac{0.9 \pm \sqrt{0.81 - 0.56}}{2} = \frac{0.9 \pm 0.5}{2}$, giving 0.7 and 0.2. Both inside the unit circle. A push shrinks to 70% each step in the slow direction.</p></div>
<div class="derive"><h4>Worked example: unstable</h4>
<p>Change $J_{11}$ to 1.2. Trace: $1.2 + 0.4 = 1.6$. Determinant: $0.48 - 0.06 = 0.42$.</p>
<p>Check: is $1.6 &lt; 1.42$? No ✗. <b>Unstable</b>: one eigenvalue is above 1.</p></div>

<h3>How stability is lost</h3>
<table class="tbl"><tr><th>Condition that fails</th><th>Eigenvalue crosses at</th><th>What learning does</th></tr>
<tr><td>$\tau &lt; 1 + \Delta$</td><td>$+1$</td><td>Drifts away steadily in one direction</td></tr>
<tr><td>$-\tau &lt; 1 + \Delta$</td><td>$-1$</td><td>Overshoots back and forth with growing swings</td></tr>
<tr><td>$\Delta &lt; 1$ (complex pair)</td><td>the circle, away from the real line</td><td>Spirals outward</td></tr></table>
<p class="key">Stability of learning near an equilibrium is an eigenvalue question: inside the unit circle for maps, negative real parts for flows. For 2×2 maps, the Jury conditions answer it with two inequalities.</p>
<p>Try the simulator: change the entries of $J$ and watch the eigenvalues cross the unit circle.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Near a fixed point, a push is multiplied by the Jacobian $J$ each step.</li>
<li>For maps: stable if every eigenvalue has size below 1.</li>
<li>The spectral radius $\rho$ is the shrink rate: $\rho = 0.5$ halves the push each step.</li>
<li>2×2 shortcut: stable iff $|\tau| &lt; 1+\Delta$ and $\Delta &lt; 1$.</li></ul></div>`;

LECTURES.m3l3 = R`
<h3>When behaviour suddenly changes</h3>
<p>Slowly turn up a setting, like the reaction speed of learning firms. For a while, nothing much changes. Then, at one exact value, the behaviour suddenly changes type: a steady state becomes a cycle, or a cycle becomes chaos. This sudden change is called a <b>bifurcation</b> (from Latin for "splitting in two").</p>
<p>An everyday picture: slowly tilt a table with a coin on it. Nothing happens, nothing happens… then at one angle the coin suddenly slides.</p>

<h3>The rule: an eigenvalue crosses the unit circle</h3>
<p>From the last lesson, a fixed point of a map is stable when all eigenvalues are inside the unit circle. As the setting changes, the eigenvalues move. A bifurcation happens exactly when one crosses the circle. <b>Where</b> it crosses tells you what happens next:</p>
<table class="tbl"><tr><th>Eigenvalue crosses at</th><th>Name</th><th>What you see</th></tr>
<tr><td>$\lambda = +1$</td><td>Fold, transcritical or pitchfork</td><td>Fixed points appear, disappear or swap stability</td></tr>
<tr><td>$\lambda = -1$</td><td><b>Flip</b> (period-doubling)</td><td>A 2-cycle is born: high, low, high, low</td></tr>
<tr><td>A complex pair with size 1</td><td>Neimark–Sacker</td><td>A slow wobbling oscillation that never quite repeats</td></tr></table>
<p>For flows, the matching event for the complex pair is called a <b>Hopf bifurcation</b>: a steady state turns into a repeating loop (a limit cycle).</p>

<h3>The flip: the sign of over-reaction</h3>
<p>Take a one-variable learning rule whose slope at the fixed point is $\lambda = 1 - \theta$, where $\theta$ (theta) is the learning speed.</p>
<div class="derive"><h4>Following λ as the speed increases</h4>
<table class="tbl small"><tr><th>Speed $\theta$</th><th>$\lambda = 1 - \theta$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>0.5</td><td>Approaches smoothly from one side</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>Overshoots each step, but the swings shrink</td></tr>
<tr><td>2</td><td>−1</td><td><b>Flip bifurcation</b>: swings stop shrinking</td></tr>
<tr><td>2.2</td><td>−1.2</td><td>Swings grow, then settle on a 2-cycle</td></tr></table>
<p>A negative $\lambda$ means the player <b>overshoots</b>: if it was below the target, it jumps above, and vice versa. When $\lambda$ passes −1, each overshoot is bigger than the last, so the player can no longer settle down. It ends up jumping between two values.</p></div>
<p>In learning games, the flip is the classic warning sign of <b>over-reaction</b>: players adjust so strongly that they overshoot the equilibrium every round. You will meet exactly this at $\alpha(a - c) = 2$ in the Cournot model (Module 7) and at $\beta(1 + \gamma g) = 2$ in wireless power control (Module 10).</p>

<h3>The period-doubling road to chaos</h3>
<p>After the first flip, the 2-cycle can itself flip into a 4-cycle, then 8, then 16… faster and faster, until the behaviour becomes chaotic. The settings where the doublings happen, $\theta_1, \theta_2, \theta_3, \dots$, get closer together by an almost fixed ratio:</p>
$$\delta = \lim_{n\to\infty}\frac{\theta_n - \theta_{n-1}}{\theta_{n+1} - \theta_n} \approx 4.669$$
<p>This number, <b>Feigenbaum's constant</b> $\delta$, is the same for a huge range of systems: dripping taps, electronic circuits, animal populations and learning models. "lim" means "the value this ratio approaches as we go further and further".</p>
<div class="derive"><h4>Checking with the logistic map</h4>
<p>For the logistic map (next lesson), doublings happen at $r$ = 3, 3.449, 3.544, 3.564.</p>
<p>Gaps: 3.449 − 3 = 0.449; 3.544 − 3.449 = 0.095; 3.564 − 3.544 = 0.020.</p>
<p>Ratios: 0.449 ÷ 0.095 ≈ 4.7; 0.095 ÷ 0.020 ≈ 4.75. They approach 4.669.</p></div>

<h3>Why it matters for research</h3>
<ul><li>The <b>first</b> bifurcation can usually be found exactly from the Jacobian. This gives your paper an "anchor result" you can prove by hand.</li>
<li>Computer pictures (bifurcation diagrams, Module 4) then show what happens after it.</li>
<li>Knowing the type tells practitioners what to watch for: 2-cycles (flip), drifting (fold) or slow wobbles (Neimark–Sacker).</li></ul>
<p class="key">Bifurcations happen when an eigenvalue crosses the unit circle. A crossing at −1 (flip) means over-reaction and a 2-cycle; repeated flips lead to chaos with Feigenbaum's ratio 4.669.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A bifurcation is a sudden change in behaviour at a critical setting.</li>
<li>It happens when an eigenvalue crosses the unit circle.</li>
<li>Crossing at −1 (flip) means over-reaction: a 2-cycle is born.</li>
<li>Repeated flips lead to chaos; the gaps shrink by about 4.669 each time.</li></ul></div>`;

LECTURES.m3l4 = R`
<h3>The simplest system with the whole story</h3>
<p>The <b>logistic map</b> came from studying animal populations (Robert May, 1976). It is one short formula, yet it shows everything in this course: settling, cycles, bifurcations and chaos.</p>
$$x(t+1) = r\,x(t)\big(1 - x(t)\big), \qquad 0 \le x \le 1$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$x(t)$</td><td>The population this year, as a fraction of the maximum (0 = none, 1 = full)</td></tr>
<tr><td>$r$</td><td>The growth rate: how fast the population would grow with plenty of space</td></tr>
<tr><td>$r\,x$</td><td>Growth: more animals → more babies</td></tr>
<tr><td>$(1 - x)$</td><td>Crowding: as the population nears the maximum, food runs short and growth slows</td></tr></table>
<div class="derive"><h4>One step by hand</h4>
<p>With $r = 2.8$ and $x = 0.5$: $x(\text{next}) = 2.8 \times 0.5 \times (1 - 0.5) = 2.8 \times 0.5 \times 0.5 = 0.7$.</p>
<p>Next: $2.8 \times 0.7 \times 0.3 = 0.588$. Then $2.8 \times 0.588 \times 0.412 \approx 0.678$. It is bouncing around, getting closer to a value near 0.64.</p></div>

<h3>Step by step: the fixed point and its slope</h3>
<ol><li>A fixed point satisfies $x = r x (1 - x)$. Divide both sides by $x$ (when $x \ne 0$): $1 = r(1 - x)$. So $1 - x = 1/r$, and $x^* = 1 - \frac1r$.</li>
<li>The slope of $f(x) = rx - rx^2$ is $f'(x) = r - 2rx = r(1 - 2x)$. (The slope tells how much a small change in $x$ is multiplied.)</li>
<li>At $x^*$: $1 - 2x^* = 1 - 2 + \frac2r = -1 + \frac2r$. So $f'(x^*) = r\left(-1 + \frac2r\right) = 2 - r$.</li></ol>
$$x^* = 1 - \tfrac1r, \qquad f'(x^*) = 2 - r$$
<div class="derive"><h4>Example: r = 2.8</h4>
<p>$x^* = 1 - 1/2.8 \approx 0.643$, and the slope is $2 - 2.8 = -0.8$.</p>
<p>A small push is multiplied by −0.8 each step: it flips side and shrinks to 80%. That is why the population bounces around 0.643 and settles. Stable, because $|-0.8| &lt; 1$.</p>
<p>The slope reaches −1 when $2 - r = -1$, that is, at $r = 3$. There, the fixed point loses stability: a flip bifurcation.</p></div>

<h3>The road to chaos</h3>
<table class="tbl"><tr><th>$r$</th><th>Slope at $x^*$</th><th>Long-run behaviour</th></tr>
<tr><td>1 to 3</td><td>between 1 and −1</td><td>Settles at $x^* = 1 - 1/r$</td></tr>
<tr><td>3</td><td>−1</td><td>Flip bifurcation: a 2-cycle appears</td></tr>
<tr><td>3.449</td><td></td><td>Period 4</td></tr>
<tr><td>3.544</td><td></td><td>Period 8, then 16, …</td></tr>
<tr><td>3.5699</td><td></td><td>Chaos begins</td></tr>
<tr><td>3.83</td><td></td><td>A calm "window" with period 3 (from $1 + \sqrt8 \approx 3.828$)</td></tr>
<tr><td>4</td><td></td><td>Full chaos</td></tr></table>
<div class="derive"><h4>Checking the 2-cycle at r = 3.2</h4>
<p>The two cycle values are 0.513 and 0.799.</p>
<p>From 0.513: $3.2 \times 0.513 \times (1 - 0.513) = 3.2 \times 0.513 \times 0.487 = 0.799$ ✓</p>
<p>From 0.799: $3.2 \times 0.799 \times 0.201 = 0.514$ ✓ (back to the start, with rounding)</p>
<p>The population alternates between about 51% and 80% of the maximum: a boom year, a bust year, forever.</p></div>

<h3>Sensitive dependence: the butterfly effect</h3>
<p>In the simulator, two runs start only 0.000001 apart. At $r = 2.8$, they stay together forever. At $r = 3.9$, the gap grows about 1.65 times each step (the Lyapunov exponent is about 0.5, and $e^{0.5} \approx 1.65$). After about 28 steps (because $1.65^{28} \approx 10^6$), the two runs are completely different, even though they started almost identical.</p>

<h3>Why this matters for games</h3>
<p>The Cournot learning model in Module 7 follows exactly this pattern. The learning speed $\alpha(a - c)$ plays the role of $r$. When both firms move together, the duopoly's rule is a rescaled logistic map: the same flip at the threshold, the same cascade of doublings, the same chaos. Understanding the logistic map means understanding the skeleton of learning-induced chaos.</p>
<p class="tip">The cobweb plot in the simulator shows how each step is built: go up to the curve, across to the diagonal line, repeat. A spiral inward means stable; a rectangle means a 2-cycle; a tangle means chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Logistic map: $x(t+1) = r x (1-x)$, growth times crowding.</li>
<li>Fixed point $x^* = 1 - 1/r$ with slope $2 - r$; stability is lost at $r = 3$.</li>
<li>Period doubling: 2, 4, 8, … then chaos from $r \approx 3.57$.</li>
<li>At $r = 3.9$, runs 0.000001 apart separate in about 28 steps.</li></ul></div>`;

LECTURES.m3l5 = R`
<h3>A precise definition</h3>
<p>In everyday English, "chaos" means a mess. In science it has an exact meaning. A system is <b>chaotic</b> when its long-run behaviour is:</p>
<ol><li><b>Deterministic:</b> the rules contain no randomness. Same start → same future, every time.</li>
<li><b>Bounded:</b> it stays within limits; it does not fly off to infinity.</li>
<li><b>Aperiodic:</b> it never settles into a fixed point or an exactly repeating cycle.</li>
<li><b>Sensitive to initial conditions:</b> tiny differences grow very fast, like compound interest.</li></ol>
<p>The fourth property is written:</p>
$$\|\delta(t)\| \approx \|\delta(0)\|\,e^{\lambda t}$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$\delta(0)$</td><td>The tiny starting difference between two runs (δ is "delta")</td></tr>
<tr><td>$\delta(t)$</td><td>The difference after $t$ steps</td></tr>
<tr><td>$\|\cdot\|$</td><td>"The size of": the distance, ignoring direction</td></tr>
<tr><td>$e$</td><td>The number 2.718…, used for growth (as in compound interest)</td></tr>
<tr><td>$\lambda$</td><td>The <b>Lyapunov exponent</b>: the growth rate of differences. Positive means chaos</td></tr></table>
<p>For example, with $\lambda = 0.5$, the difference is multiplied by $e^{0.5} \approx 1.65$ each step.</p>

<h3>Sensitivity limits prediction</h3>
<p>No measurement is perfect. If you measure the starting state with error $\delta_0$ and can accept an error of $\Delta$ in your forecast, the forecast fails when the error has grown to $\Delta$: $\delta_0 e^{\lambda T} = \Delta$. Solving for the time $T$ (using natural logarithms, $\ln$, which undo $e$):</p>
$$T_{\text{pred}} \approx \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$$
<div class="derive"><h4>Worked example</h4>
<p>$\lambda = 0.5$, measurement error $\delta_0 = 0.001$, acceptable error $\Delta = 0.1$:</p>
$$\begin{aligned}T &= \frac{1}{0.5}\ln\frac{0.1}{0.001} = 2\ln 100 \\ &= 2 \times 4.6 \approx 9.2 \text{ steps}\end{aligned}$$
<p>Now measure 10 times better, $\delta_0 = 0.0001$: $T = 2\ln 1000 = 2 \times 6.9 \approx 13.8$ steps. Only 4.6 steps more!</p></div>
<table class="tbl"><tr><th>Measurement error $\delta_0$</th><th>Prediction horizon ($\lambda = 0.5$, $\Delta = 0.1$)</th></tr>
<tr><td>$10^{-2}$ (0.01)</td><td>4.6 steps</td></tr>
<tr><td>$10^{-3}$ (0.001)</td><td>9.2 steps</td></tr>
<tr><td>$10^{-4}$ (0.0001)</td><td>13.8 steps</td></tr>
<tr><td>$10^{-6}$ (0.000001)</td><td>23.0 steps</td></tr></table>
<p class="tip">Every 10× improvement in measurement adds only the same small amount, $\ln 10 / \lambda \approx 4.6$ steps. That is why weather forecasts stop being useful after about two weeks, no matter how good the satellites are.</p>
<p>For a market of learning firms with $\lambda = 0.5$ per quarter, even superb data would not allow detailed forecasts beyond a few years.</p>

<h3>Two kinds of chaos in learning games</h3>
<table class="tbl"><tr><th>Kind</th><th>Where</th><th>Picture</th></tr>
<tr><td><b>Dissipative chaos</b></td><td>Systems with "friction" that pulls things together (Cournot learning, learning that forgets old data)</td><td>A <b>strange attractor</b>: runs from many different starts are drawn onto the same detailed, never-repeating shape</td></tr>
<tr><td><b>Conservative chaos</b></td><td>Systems that keep some quantity fixed, with no friction (learning in zero-sum games)</td><td>No attractor: chaotic "seas" mixed with calm "islands"; where you end up depends strongly on where you start</td></tr></table>
<p>The Sato–Akiyama–Farmer game of Module 6 is conservative: chaos appears as a "sea" around regular "islands". The Cournot model is dissipative: runs from many starts end up on the same attractor.</p>

<h3>Chaos is not noise</h3>
<table class="tbl"><tr><th></th><th>Chaos</th><th>Noise</th></tr>
<tr><td>Rule</td><td>Deterministic (fixed rules)</td><td>Random</td></tr>
<tr><td>Short-term prediction</td><td>Good</td><td>Poor</td></tr>
<tr><td>Plot of $x(t+1)$ against $x(t)$</td><td>A clear curve or thin shape</td><td>A shapeless cloud</td></tr>
<tr><td>Can small inputs control it?</td><td>Yes (Module 9)</td><td>No</td></tr></table>
<p>Messy-looking data is not automatically chaos. Before claiming chaos in a paper, you must test for determinism and a positive Lyapunov exponent (Module 4). Reviewers in this field are rightly strict about this.</p>
<p class="key">Chaos = deterministic, bounded, aperiodic and sensitive. It limits prediction to about $\frac1\lambda\ln\frac{\Delta}{\delta_0}$ steps, but unlike noise it has structure that can be measured and controlled.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaos: deterministic, bounded, never repeating, and sensitive to the start.</li>
<li>Differences grow like $e^{\lambda t}$; $\lambda &gt; 0$ is the Lyapunov exponent.</li>
<li>Prediction horizon $\approx \frac1\lambda\ln\frac{\Delta}{\delta_0}$; 10× better data adds only $\ln 10/\lambda$ steps.</li>
<li>Chaos has structure (a clear return-map shape); noise does not.</li></ul></div>`;

/* ============================== MODULE 4: MEASURING CHAOS ============================== */

LECTURES.m4l1 = R`
<h3>The number that certifies chaos</h3>
<p>How can you <b>prove</b> that a system is chaotic? The standard evidence is one number: the <b>Lyapunov exponent</b> $\lambda$ (named after the Russian mathematician Aleksandr Lyapunov). It measures the average rate at which two nearly identical runs drift apart.</p>
<ul><li>$\lambda &lt; 0$: differences shrink, so runs come together (stable).</li>
<li>$\lambda &gt; 0$: differences grow exponentially (chaos, if the system stays bounded).</li></ul>

<h3>One-variable maps</h3>
<p>For a one-variable map $x(t+1) = f(x(t))$, a tiny error is multiplied by the <b>slope</b> $|f'(x_t)|$ at each step. Over many steps, it is multiplied by all these slopes in turn. Using logarithms turns the multiplication into addition, and averaging gives:</p>
$$\lambda = \lim_{N\to\infty}\frac1N\sum_{t=0}^{N-1}\ln\big|f'(x_t)\big|$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$f'(x_t)$</td><td>The slope of the map at the point visited at step $t$</td></tr>
<tr><td>$\ln\lvert f'(x_t)\rvert$</td><td>The log of how much an error is stretched (positive) or squeezed (negative) at that step</td></tr>
<tr><td>$\frac1N\sum$</td><td>The average over $N$ steps</td></tr>
<tr><td>$\lim_{N\to\infty}$</td><td>Use a very long run</td></tr></table>
<div class="derive"><h4>Why logs? A quick example</h4>
<p>Suppose an error is stretched by 2, then by 0.5, then by 4. Total stretch: $2 \times 0.5 \times 4 = 4$. With logs: $\ln 2 + \ln 0.5 + \ln 4 = 0.69 - 0.69 + 1.39 = 1.39 = \ln 4$ ✓. Logs let us average stretches by simple addition. Average per step: $1.39 / 3 = 0.46$.</p></div>
<div class="derive"><h4>Example: logistic map at r = 2.5 (stable)</h4>
<p>Every run settles at $x^* = 0.6$, where the slope is $|2 - 2.5| = 0.5$. So $\lambda = \ln 0.5 = -0.69$. Negative: errors halve each step.</p></div>
<div class="derive"><h4>Example: logistic map at r = 4 (chaotic)</h4>
<p>A clever change of variable ($x = \sin^2(\pi\theta)$) shows that this map simply <b>doubles</b> $\theta$ each step. So errors double each step, and $\lambda = \ln 2 = 0.69$. Positive: chaos.</p></div>

<h3>More variables: the Benettin method</h3>
<p>Games have several players, so the state has several numbers. The trick (by Giancarlo Benettin and colleagues): follow a tiny arrow $v$ (a "tangent vector", showing the direction of a small error) along the run, using the Jacobian to update it. Shrink it back to length 1 after each step so the numbers do not overflow:</p>
$$w = J(x_t)\,v_t, \qquad v_{t+1} = \frac{w}{\|w\|}$$$$\lambda_1 = \frac1N\sum_t \ln\|w\|$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$w = J v$</td><td>Push the error arrow forward one step</td></tr>
<tr><td>$\|w\|$</td><td>How long the arrow became (its stretch this step)</td></tr>
<tr><td>$v_{t+1} = w / \|w\|$</td><td>Keep the direction, reset the length to 1</td></tr>
<tr><td>$\lambda_1$</td><td>The average log-stretch: the <b>largest</b> Lyapunov exponent</td></tr></table>
<p>Whatever direction the arrow starts in, it soon turns toward the direction that stretches the most. So this gives the largest exponent, $\lambda_1$.</p>
<div class="derive"><h4>One step by hand</h4>
<p>Suppose at some point $J = \begin{pmatrix} -1.2 &amp; -0.3 \\ -0.3 &amp; 0.5 \end{pmatrix}$ and $v = (0.6, 0.8)$ (which has length 1).</p>
<p>$w = (-1.2 \times 0.6 - 0.3 \times 0.8,\ -0.3 \times 0.6 + 0.5 \times 0.8) = (-0.72 - 0.24,\ -0.18 + 0.40) = (-0.96, 0.22)$.</p>
<p>Length: $\|w\| = \sqrt{0.9216 + 0.0484} = \sqrt{0.97} = 0.985$. This step adds $\ln 0.985 = -0.015$ to the sum (a slight squeeze).</p>
<p>New arrow: $v = (-0.96, 0.22)/0.985 = (-0.975, 0.223)$. Repeat thousands of times and average.</p></div>

<h3>How to read λ₁</h3>
<table class="tbl"><tr><th>$\lambda_1$</th><th>Meaning</th></tr>
<tr><td>$&lt; 0$</td><td>Converges to a fixed point or a stable cycle</td></tr>
<tr><td>$\approx 0$</td><td>Neutral: steady wobbling, conservative circling, or right at a bifurcation</td></tr>
<tr><td>$&gt; 0$</td><td>Chaos (if the run stays bounded)</td></tr></table>
<p>For flows, the same idea works in continuous time. A flow always has one exponent equal to zero (the direction along the path itself).</p>

<h3>Practical advice</h3>
<ul><li>Throw away the first part of the run (for example 1,000 steps), before it reaches its long-run behaviour.</li>
<li>Plot the running average of $\lambda_1$ against $N$ and show it has settled.</li>
<li>Report an uncertainty from several starting points.</li>
<li>For flows, check that halving the time step does not change the result.</li></ul>
<p class="key">A positive largest Lyapunov exponent on a bounded trajectory is the standard evidence of chaos. Compute it with the Benettin method: push a tangent vector with the Jacobian, renormalize, average the log growth.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The Lyapunov exponent is the average log-stretch of small errors per step.</li>
<li>One variable: $\lambda = $ average of $\ln|f'(x_t)|$. Logistic: −0.69 at $r=2.5$, +0.69 at $r=4$.</li>
<li>Benettin method: push an error arrow with $J$, measure its stretch, reset its length, average.</li>
<li>$\lambda_1 &gt; 0$ on a bounded run means chaos.</li></ul></div>`;

LECTURES.m4l2 = R`
<h3>The picture every reviewer expects</h3>
<p>A <b>bifurcation diagram</b> shows, in one picture, what the system does in the long run for <b>every</b> value of a setting. In papers on learning dynamics, it is usually drawn with a graph of $\lambda_1$ (the Lyapunov exponent) directly underneath, using the same horizontal axis.</p>

<h3>The recipe</h3>
<ol><li>Choose many values of the setting $\theta$, for example 600 values of the learning speed, spread evenly.</li>
<li>For each value, run the system from a fixed start and <b>throw away</b> the first part (for example 500 steps). That early part is called the <b>transient</b>: it shows the journey, not the long-run behaviour.</li>
<li>Plot the next few hundred values of one variable as dots above that $\theta$.</li>
<li>Compute $\lambda_1$ for the same $\theta$ and plot it below.</li></ol>
<div class="derive"><h4>What one column looks like</h4>
<p>Logistic map, $r = 3.2$: after throwing away 500 steps, the next values alternate 0.513, 0.799, 0.513, 0.799… So above $r = 3.2$ you see just <b>two dots</b>, stacked on top of each other.</p>
<p>At $r = 2.8$: every value is 0.643, so you see <b>one dot</b>.</p>
<p>At $r = 3.9$: the values never repeat and spread over a wide range, so you see a <b>vertical smear</b>.</p></div>

<h3>Reading it, column by column</h3>
<table class="tbl"><tr><th>What you see above $\theta$</th><th>$\lambda_1$ below</th><th>Meaning</th></tr>
<tr><td>One dot</td><td>Negative</td><td>Fixed point</td></tr>
<tr><td>Two dots</td><td>Negative</td><td>2-cycle</td></tr>
<tr><td>Dots splitting</td><td>Touches 0</td><td>A bifurcation point</td></tr>
<tr><td>Vertical smear</td><td>Positive</td><td>Chaos</td></tr>
<tr><td>A gap with a few dots inside the smear</td><td>Dips negative</td><td>A periodic "window" of calm</td></tr>
<tr><td>Nothing (blank)</td><td>—</td><td>Learning collapsed (for example, outputs went negative)</td></tr></table>

<h3>Choices that matter</h3>
<ul><li><b>Starting point:</b> some systems have several attractors, so different starts can give different pictures. Use several starts, or continue from where the previous $\theta$ ended ("following the branch"), and say which you did.</li>
<li><b>Transient length:</b> near a bifurcation, settling is slow. If the transient is too short, a stable fixed point looks like a thick band.</li>
<li><b>Resolution:</b> zoom in on interesting ranges. Each doubling happens about 4.669 times faster than the previous one, so details get small quickly.</li>
<li><b>Feasibility:</b> in economic models, outputs and prices must stay positive. Mark the region where learning breaks down.</li></ul>

<h3>Example from Module 7</h3>
<p>For two firms using gradient learning (with the speed scaled as $\alpha(a-c)$), the diagram shows:</p>
<table class="tbl small"><tr><th>Scaled speed</th><th>Picture</th><th>$\lambda_1$</th></tr>
<tr><td>Up to 2.0</td><td>One branch (settles)</td><td>Negative</td></tr>
<tr><td>2.0</td><td>Splits in two</td><td>Touches 0</td></tr>
<tr><td>About 2.4</td><td>Four branches</td><td>Negative</td></tr>
<tr><td>About 2.58 to 2.83</td><td>Smear, with windows</td><td>Positive, up to about 0.4</td></tr>
<tr><td>Beyond about 2.83</td><td>Blank: outputs go negative, learning breaks down</td><td>—</td></tr></table>
<p>Switch the simulator between the logistic map and the Cournot learning duopoly and compare. The same period-doubling cascade appears in both, a visual proof that the pattern is universal.</p>
<p class="key">A bifurcation diagram with the $\lambda_1$ curve underneath is the central figure of any learning-dynamics paper: it shows where learning settles, cycles, becomes chaotic or breaks down.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A bifurcation diagram plots long-run values against a setting.</li>
<li>Always throw away the transient first.</li>
<li>One dot = fixed point, two = 2-cycle, smear = chaos, blank = breakdown.</li>
<li>Draw $\lambda_1$ underneath: negative for order, positive for chaos.</li></ul></div>`;

LECTURES.m4l3 = R`
<h3>When you only have data</h3>
<p>Sometimes you have no formula, only measurements over time: daily prices, monthly tourist arrivals, network speeds. A list of measurements in time order is called a <b>time series</b>. If it looks irregular, is that chaos (fixed rules underneath) or just random noise? No single test can tell you. Use several together.</p>
<table class="tbl"><tr><th>Tool</th><th>Idea</th><th>Chaos looks like</th></tr>
<tr><td><b>Return map</b></td><td>Plot each value against the next: $x(t+1)$ against $x(t)$</td><td>A thin curve or clear shape, not a cloud</td></tr>
<tr><td><b>Power spectrum</b></td><td>Find which rhythms (frequencies) are present</td><td>Many frequencies mixed together, unlike the sharp peaks of a repeating cycle (but noise also has many frequencies)</td></tr>
<tr><td><b>Delay embedding</b></td><td>Rebuild the hidden state from delayed copies of the series</td><td>A low-dimensional shape (an attractor)</td></tr>
<tr><td><b>Lyapunov exponent from data</b></td><td>Track how nearly identical moments drift apart later</td><td>Drift grows steadily, with slope $\lambda_1 &gt; 0$</td></tr>
<tr><td><b>0–1 test</b></td><td>Turn the series into a kind of random walk and see if it wanders</td><td>$K \approx 1$ (regular gives $K \approx 0$)</td></tr></table>
<div class="derive"><h4>Return map example</h4>
<p>The logistic map at $r = 3.9$ looks wild over time. But plot each value against the next, and every point lands on one smooth upside-down "U" curve: $x(t+1) = 3.9\,x(t)(1 - x(t))$. That hidden shape is the fingerprint of deterministic chaos.</p>
<p>Random noise plotted the same way fills a shapeless square cloud.</p></div>

<h3>Delay embedding: rebuilding hidden variables</h3>
<p>Often you measure only <b>one</b> variable (say, one firm's price), but the system has several hidden variables (the other firm's price, costs…). The mathematician Floris Takens (1981) proved a surprising fact: you can rebuild the system's shape from <b>delayed copies</b> of your one variable:</p>
$$\mathbf{y}_t = \big(x_t,\ x_{t-\tau},\ \dots,\ x_{t-(m-1)\tau}\big)$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$x_t$</td><td>Today's measurement</td><td></td></tr>
<tr><td>$\tau$</td><td>The delay ("tau"): how many steps back each copy looks</td><td>$\tau = 2$</td></tr>
<tr><td>$m$</td><td>How many copies (the embedding dimension)</td><td>$m = 3$</td></tr>
<tr><td>$\mathbf{y}_t$</td><td>A point built from today and earlier values</td><td>$(x_t, x_{t-2}, x_{t-4})$</td></tr></table>
<p>With enough copies ($m$ at least twice the attractor's dimension, plus one), these points trace a faithful copy of the hidden attractor. Choose $\tau$ where the series stops resembling itself (its autocorrelation drops to about 1/e ≈ 0.37), and $m$ by the "false nearest neighbours" test.</p>

<h3>The 0–1 test</h3>
<p>Georg Gottwald and Ian Melbourne (2004) designed a test that is simple to use and needs no embedding. With the series $\phi(j)$ and a randomly chosen angle $c$, build a walk:</p>
$$p(n) = \sum_{j=1}^{n}\phi(j)\cos(jc)$$$$s(n) = \sum_{j=1}^{n}\phi(j)\sin(jc)$$
<p>Each new value of the series adds a small step to the walk, in a direction that turns by angle $c$ each time.</p>
<ul><li><b>Regular series:</b> the steps fall into a rhythm with the turning, so the walk goes round in bounded circles. Its spread $M(n)$ stays bounded, so $K \approx 0$.</li>
<li><b>Chaotic series:</b> the steps look random, so the walk wanders off like a drunk person walking. Its squared distance grows in proportion to $n$, so $K \approx 1$.</li></ul>
<p>$K$ measures how strongly $M(n)$ grows with $n$ (a correlation between 0 and 1), taking the middle value over many choices of $c$.</p>

<h3>Surrogate data: ruling out fake chaos</h3>
<p>Some kinds of noise with memory can fool these tests. So we make fake versions of the data, called <b>surrogates</b>: random series with the same overall rhythms (power spectrum) but no hidden rule. Compute your test number on 99 surrogates. If the real data stands outside <b>all 99</b>, you can say with about 99% confidence that it is not just such noise.</p>

<h3>Be modest with short data</h3>
<p>Social and economic series are often short (a few hundred points) and noisy. Claim "evidence consistent with low-dimensional nonlinear dynamics", show the surrogate tests, and avoid claiming you have proved chaos. Reviewers respect this caution.</p>
<p class="key">To test for chaos in data, combine return maps, embeddings, Lyapunov estimates and the 0–1 test, and always compare with surrogate noise.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>No single test proves chaos in data; combine several.</li>
<li>Return map: chaos gives a clear shape; noise gives a cloud.</li>
<li>Delay embedding rebuilds hidden variables from delayed copies of one series.</li>
<li>0–1 test: $K \approx 1$ chaos, $K \approx 0$ regular; check against surrogates.</li></ul></div>`;

LECTURES.m4l4 = R`
<h3>Claims that survive review</h3>
<p>When you submit a paper, experts called <b>reviewers</b> check your work. In this field they are very strict about computer results, because chaos is easy to fake by accident. Before you claim chaos (or convergence), go through this checklist.</p>
<ol><li><b>Transients removed:</b> say how many early steps you threw away, and show the results do not change if you throw away more.</li>
<li><b>Several starting points:</b> report whether results depend on the start. Several attractors are common in learning games.</li>
<li><b>Numerical accuracy:</b> for flows, use a good solver (like RK4, a more accurate cousin of Euler steps) and check that halving the step changes nothing. For probabilities close to 0, compute with logarithms to avoid the computer rounding them to exactly 0.</li>
<li><b>Converged $\lambda_1$:</b> plot the running estimate of the Lyapunov exponent against the number of steps; report the final value with an uncertainty.</li>
<li><b>Bifurcation diagram + $\lambda_1$</b> on the same horizontal axis.</li>
<li><b>An analytical anchor:</b> derive at least the first bifurcation by hand (from the Jacobian's eigenvalues) and show the computer results agree.</li>
<li><b>Robustness to noise:</b> add small random noise and check the overall picture survives.</li>
<li><b>Code and parameters shared:</b> put them online (for example GitHub, with a permanent Zenodo DOI). This builds trust and earns citations.</li></ol>

<h3>Starter code</h3>
<p>This Python function computes the largest Lyapunov exponent of any 2D map using the Benettin method from Lesson 1. Comments after # explain each line.</p>
<pre class="code">import numpy as np

def lyapunov(F, J, x0, n=20000, burn=2000):
    x = np.array(x0, float)
    v = np.array([1.0, 0.0])
    total = 0.0
    for t in range(n):
        w = J(x) @ v          # push the tangent vector
        x = F(x)              # move the state
        norm = np.linalg.norm(w)
        v = w / norm          # renormalize
        if t &gt;= burn:
            total += np.log(norm)
    return total / (n - burn)</pre>
<table class="tbl small"><tr><th>Input</th><th>Meaning</th></tr>
<tr><td>F</td><td>The map: a function that gives the next state</td></tr>
<tr><td>J</td><td>A function that gives the Jacobian at a state</td></tr>
<tr><td>x0</td><td>The starting state</td></tr>
<tr><td>n, burn</td><td>Total steps, and how many early steps to ignore (the transient)</td></tr></table>

<h3>Applying the checklist: the logistic map at r = 3.9</h3>
<table class="tbl"><tr><th>Item</th><th>What you report</th></tr>
<tr><td>Transient</td><td>Threw away 1,000 steps; 2,000 gives the same result</td></tr>
<tr><td>Starts</td><td>10 random starts between 0 and 1 all give the same attractor</td></tr>
<tr><td>$\lambda_1$</td><td>$0.496 \pm 0.002$ (average ± spread over the 10 starts, 100,000 steps each)</td></tr>
<tr><td>Anchor</td><td>First flip at $r = 3$ from slope $2 - r = -1$; matches the diagram</td></tr>
<tr><td>Noise</td><td>Adding noise of size 0.0001 leaves $\lambda_1$ unchanged to 3 decimals</td></tr>
<tr><td>Code</td><td>Notebook on GitHub with a DOI</td></tr></table>

<h3>Common mistakes</h3>
<ul><li>Claiming chaos from a long transient that would later settle into a cycle.</li>
<li>Using such a large time step for a flow that the "chaos" is created by the computer, not by the system.</li>
<li>Reporting $\lambda_1$ without showing that the estimate has settled.</li>
<li>Ignoring that runs left the allowed region (negative prices, probabilities below 0 or above 1).</li></ul>
<p class="key">Transients, multiple starts, accuracy checks, converged exponents, an analytical anchor, noise robustness and shared code: these turn a simulation into a result reviewers trust.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Remove transients and test several starting points.</li>
<li>Check numerical accuracy and show $\lambda_1$ has converged.</li>
<li>Anchor the computer results with a bifurcation you derive by hand.</li>
<li>Test with small noise and share your code.</li></ul></div>`;
