/* Strategic Chaos Steps — full lectures, part 2 (Module 3: dynamical systems essentials; Module 4: measuring chaos). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m3l1 = R`
<h3>Two kinds of time</h3>
<p>A <b>map</b> updates the state in discrete steps: $x(t+1) = F(x(t))$. A <b>flow</b> changes it continuously: $\dot x = f(x)$, where $\dot x$ is the rate of change.</p>
<ul><li>Learning in rounds (repeated games, algorithm iterations, seasons) gives maps.</li>
<li>Learning in large populations, or with tiny steps, gives flows.</li></ul>

<h3>The bridge: Euler steps</h3>
<p>The two are linked by the step size $h$. Taking a small step along the flow gives the map</p>
<p>$$x(t+1) = x(t) + h\,f\big(x(t)\big)$$</p>
<p>A learning rule with learning rate $h$ (or $\eta$, or $\alpha$) is often exactly an Euler step of some flow. As $h \to 0$, the map behaves like the flow. For larger $h$, it can behave very differently.</p>

<h3>Steps that make a circle grow</h3>
<p>Take the flow $\dot x = -y$, $\dot y = x$. Its orbits are circles around the origin: the distance $r = \sqrt{x^2 + y^2}$ never changes (check: $\frac{d}{dt}(x^2 + y^2) = 2x(-y) + 2y(x) = 0$).</p>
<p>Now take Euler steps with $h = 0.1$ from $(1, 0)$: $x' = x - 0.1y$, $y' = y + 0.1x$.</p>
<table class="tbl"><tr><th>Step</th><th>$(x, y)$</th><th>Distance $r$</th></tr>
<tr><td>0</td><td>(1, 0)</td><td>1.000</td></tr>
<tr><td>1</td><td>(1, 0.1)</td><td>1.005</td></tr>
<tr><td>2</td><td>(0.99, 0.2)</td><td>1.010</td></tr>
<tr><td>100</td><td>…</td><td>$1.005^{100} \approx 1.65$</td></tr></table>
<p>Each step multiplies $r$ by $\sqrt{1 + h^2} = \sqrt{1.01} \approx 1.005$. A flow that only circles becomes a map that <b>spirals outward</b>. This simple fact explains a lot in this field: learners with large learning rates are less stable than their continuous-time idealization. Zero-sum games, whose learning flows circle, are where it bites hardest (Modules 5, 6 and 9).</p>

<h3>Key vocabulary</h3>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>In a learning game</th></tr>
<tr><td>Trajectory / orbit</td><td>The sequence of states from one start</td><td>The history of strategies</td></tr>
<tr><td>Fixed point</td><td>$x^* = F(x^*)$ (map) or $f(x^*) = 0$ (flow)</td><td>A profile where nobody changes (often a Nash equilibrium)</td></tr>
<tr><td>Periodic orbit</td><td>$F^p(x) = x$: returns after $p$ steps</td><td>A price cycle of length $p$</td></tr>
<tr><td>Attractor</td><td>A set that nearby trajectories approach and stay on</td><td>Where learning ends up</td></tr>
<tr><td>Basin of attraction</td><td>All starts that end up on a given attractor</td><td>Which initial conditions lead to which outcome</td></tr></table>
<p>$F^p$ means "apply $F$ $p$ times". A period-2 orbit alternates between two states: $x \to F(x) \to x$.</p>
<p class="key">Maps and flows describe the same kind of learning at different time scales. Discretizing (taking finite learning steps) can turn neutral rotation into outward spirals, so always check the step size.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Maps: $x(t+1) = F(x(t))$; flows: $\dot x = f(x)$.</li>
<li>An Euler step with step size $h$ turns a flow into a map.</li>
<li>Circling flows become outward spirals for any step $h &gt; 0$: radius × $\sqrt{1 + h^2}$.</li>
<li>Vocabulary: orbit, fixed point, periodic orbit, attractor, basin.</li></ul></div>`;

LECTURES.m3l2 = R`
<h3>Zooming in on a fixed point</h3>
<p>Near a fixed point $x^*$, a smooth map looks like a linear map, just as a smooth curve looks like a straight line when you zoom in. Let $z = x - x^*$ be the small deviation. Then</p>
<p>$$z(t+1) \approx J\,z(t), \qquad J = \frac{\partial F}{\partial x}\Big|_{x^*}$$</p>
<p>$J$ is the <b>Jacobian matrix</b>: entry $J_{ij} = \partial F_i/\partial x_j$ says how much the $i$-th output changes when the $j$-th input is nudged.</p>

<h3>Eigenvalues decide everything</h3>
<p>If $v$ is an eigenvector of $J$ with eigenvalue $\lambda$, a deviation along $v$ is simply multiplied by $\lambda$ each step: $z(t) = \lambda^t z(0)$.</p>
<table class="tbl"><tr><th>System</th><th>Stable if</th><th>Boundary of stability</th></tr>
<tr><td>Map $x(t+1) = F(x)$</td><td>all $|\lambda_k| &lt; 1$</td><td>an eigenvalue reaches $|\lambda| = 1$</td></tr>
<tr><td>Flow $\dot x = f(x)$</td><td>all $\operatorname{Re}\lambda_k &lt; 0$</td><td>an eigenvalue reaches $\operatorname{Re}\lambda = 0$</td></tr></table>
<p>This is the same idea as the poles of a discrete-time or continuous-time system in control: <b>inside the unit circle</b> for maps, <b>left half-plane</b> for flows. The largest $|\lambda|$, called the <b>spectral radius</b> $\rho(J)$, is the convergence rate: the deviation shrinks roughly like $\rho^t$.</p>
<p>$$\rho(J) = \max_k |\lambda_k| &lt; 1$$</p>

<h3>The 2×2 shortcut: Jury conditions</h3>
<p>For a 2×2 Jacobian, you can test stability from the trace $\tau = J_{11} + J_{22}$ and determinant $\Delta = J_{11}J_{22} - J_{12}J_{21}$ without computing eigenvalues. The map is stable if and only if</p>
<p>$$|\tau| &lt; 1 + \Delta \quad\text{and}\quad \Delta &lt; 1$$</p>
<p><b>Worked example.</b> $J = \begin{pmatrix} 0.5 &amp; 0.2 \\ 0.3 &amp; 0.4 \end{pmatrix}$: $\tau = 0.9$, $\Delta = 0.20 - 0.06 = 0.14$.</p>
<ul><li>$|\tau| = 0.9 &lt; 1 + 0.14 = 1.14$ ✓</li>
<li>$\Delta = 0.14 &lt; 1$ ✓</li></ul>
<p>Stable. The eigenvalues confirm it: $\lambda = \frac{0.9 \pm \sqrt{0.81 - 0.56}}{2} = \frac{0.9 \pm 0.5}{2}$, so 0.7 and 0.2. A deviation shrinks to 70% each step along the slow direction.</p>
<p>Now change $J_{11}$ to $1.2$: $\tau = 1.6$, $\Delta = 0.48 - 0.06 = 0.42$, and $1.6 &gt; 1.42$: <b>unstable</b> (an eigenvalue above 1).</p>

<h3>How each condition fails</h3>
<table class="tbl"><tr><th>Condition that fails</th><th>Eigenvalue crosses at</th><th>What learning does</th></tr>
<tr><td>$\tau &lt; 1 + \Delta$</td><td>$+1$</td><td>Drifts away steadily</td></tr>
<tr><td>$-\tau &lt; 1 + \Delta$</td><td>$-1$</td><td>Overshoots back and forth with growing swings</td></tr>
<tr><td>$\Delta &lt; 1$ (complex pair)</td><td>$|\lambda| = 1$ off the real axis</td><td>Spirals outward</td></tr></table>
<p class="key">Stability of learning near an equilibrium is an eigenvalue question: inside the unit circle for maps, left half-plane for flows. For 2×2 systems, the Jury conditions answer it with two inequalities.</p>
<p>Try the simulator: move the entries of $J$ and watch the eigenvalues cross the unit circle.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Near a fixed point: $z(t+1) \approx Jz(t)$, with $J$ the Jacobian.</li>
<li>Maps stable if $\rho(J) &lt; 1$; flows stable if all $\operatorname{Re}\lambda &lt; 0$.</li>
<li>2×2 Jury test: $|\tau| &lt; 1 + \Delta$ and $\Delta &lt; 1$.</li>
<li>The spectral radius is the convergence rate.</li></ul></div>`;

LECTURES.m3l3 = R`
<h3>When stability is lost</h3>
<p>A <b>bifurcation</b> is a qualitative change in behaviour as a parameter $\theta$ (a learning speed, a payoff, a memory length) crosses a critical value $\theta_c$. For maps, it happens exactly when an eigenvalue of the Jacobian crosses the unit circle. <b>Where</b> it crosses tells you what happens next.</p>
<table class="tbl"><tr><th>Eigenvalue crosses at</th><th>Name</th><th>What you see</th></tr>
<tr><td>$\lambda = +1$</td><td>Fold (saddle-node), transcritical or pitchfork</td><td>Fixed points appear, disappear or exchange stability</td></tr>
<tr><td>$\lambda = -1$</td><td>Flip (period-doubling)</td><td>A 2-cycle is born: high, low, high, low</td></tr>
<tr><td>Complex pair, $|\lambda| = 1$</td><td>Neimark–Sacker</td><td>A closed invariant curve: quasi-periodic oscillation</td></tr></table>
<p>For flows, the analogue of the complex-pair case is the <b>Hopf bifurcation</b>: a limit cycle is born when a complex pair crosses the imaginary axis.</p>

<h3>The flip bifurcation: the signature of over-reaction</h3>
<p>Take a one-dimensional learning rule whose fixed point has slope $\lambda(\theta)$. Suppose $\lambda = 1 - \theta$, where $\theta$ is the learning speed. Then:</p>
<table class="tbl"><tr><th>$\theta$</th><th>$\lambda$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>0.5</td><td>Approaches smoothly from one side</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>Overshoots, but the swings shrink</td></tr>
<tr><td>2</td><td>−1</td><td>Flip bifurcation</td></tr>
<tr><td>2.2</td><td>−1.2</td><td>Swings grow, then settle on a 2-cycle</td></tr></table>
<p>In learning games, the flip is the classic warning sign of <b>over-reaction</b>: players adjust so strongly that they overshoot the equilibrium every round. You will meet exactly this at $\alpha(a - c) = 2$ in the Cournot model (Module 7) and at $\beta(1 + \gamma g) = 2$ in wireless power control (Module 10).</p>

<h3>The period-doubling route to chaos</h3>
<p>After the first flip, the 2-cycle itself can flip into a 4-cycle, then 8, 16, … faster and faster, until chaos. The parameter values $\theta_1, \theta_2, \dots$ where these doublings happen get closer by a universal factor:</p>
<p>$$\delta = \lim_{n\to\infty}\frac{\theta_n - \theta_{n-1}}{\theta_{n+1} - \theta_n} \approx 4.669$$</p>
<p>This is Feigenbaum's constant, the same for a huge class of smooth one-hump maps, and seen in fluids, circuits and learning models. <b>Example.</b> For the logistic map, doublings occur at 3, 3.449, 3.544, 3.564: gap ratios $0.449/0.095 \approx 4.75$ and $0.095/0.020 \approx 4.7$, approaching 4.669.</p>

<h3>Why it matters for research</h3>
<ul><li>The first bifurcation can usually be found <b>analytically</b> from the Jacobian: this gives your "anchor result".</li>
<li>Numerics (bifurcation diagrams, Module 4) then show what happens after it.</li>
<li>Knowing the type tells practitioners what to watch for: 2-cycles (flip), drifting (fold) or slow oscillations (Neimark–Sacker).</li></ul>
<p class="key">Bifurcations happen when an eigenvalue crosses the unit circle. A crossing at −1 (flip) means over-reaction and a 2-cycle; repeated flips lead to chaos with Feigenbaum's ratio 4.669.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Bifurcation = qualitative change at a critical parameter value.</li>
<li>Maps: crossing at +1 (fold), −1 (flip), or complex $|\lambda| = 1$ (Neimark–Sacker).</li>
<li>The flip bifurcation signals over-reaction in learning.</li>
<li>Period doublings accumulate with ratio $\delta \approx 4.669$.</li></ul></div>`;

LECTURES.m3l4 = R`
<h3>The simplest system with the whole story</h3>
<p>The <b>logistic map</b> came from population biology (Robert May, 1976), but it is the cleanest laboratory for everything in this course:</p>
<p>$$x(t+1) = r\,x(t)\big(1 - x(t)\big), \qquad 0 \le x \le 1$$</p>
<p>$r x$ is growth; $(1 - x)$ is crowding that slows growth as $x$ approaches 1.</p>

<h3>Step by step: the fixed point and its slope</h3>
<ol><li>A fixed point satisfies $x = rx(1 - x)$. Divide by $x \ne 0$: $1 = r(1 - x)$, so $x^* = 1 - \frac1r$.</li>
<li>The slope of $f(x) = rx - rx^2$ is $f'(x) = r(1 - 2x)$.</li>
<li>At $x^*$: $1 - 2x^* = -1 + \frac2r$, so $f'(x^*) = 2 - r$.</li></ol>
<p>$$x^* = 1 - \tfrac1r, \qquad f'(x^*) = 2 - r$$</p>
<p><b>Example $r = 2.8$:</b> $x^* \approx 0.643$ and slope −0.8. The deviation shrinks to 80% each step while flipping sign, which is why the cobweb spirals inward.</p>

<h3>The road to chaos</h3>
<table class="tbl"><tr><th>$r$</th><th>Slope at $x^*$</th><th>Long-run behaviour</th></tr>
<tr><td>1 to 3</td><td>between 1 and −1</td><td>Settles at $x^* = 1 - 1/r$</td></tr>
<tr><td>3</td><td>−1</td><td>Flip bifurcation: a 2-cycle appears</td></tr>
<tr><td>3.449</td><td></td><td>Period 4</td></tr>
<tr><td>3.544</td><td></td><td>Period 8, then 16, …</td></tr>
<tr><td>3.5699</td><td></td><td>Onset of chaos ($r_\infty$)</td></tr>
<tr><td>3.83</td><td></td><td>Period-3 window (from $1 + \sqrt8 \approx 3.828$)</td></tr>
<tr><td>4</td><td></td><td>Fully developed chaos</td></tr></table>
<p><b>Checking the 2-cycle at $r = 3.2$.</b> The cycle points are 0.513 and 0.799: $3.2 \times 0.513 \times 0.487 = 0.799$ and $3.2 \times 0.799 \times 0.201 = 0.514$. ✓ The population alternates between about 51% and 80% of capacity.</p>

<h3>Sensitive dependence</h3>
<p>In the simulator, two runs start only 0.000001 apart. At $r = 2.8$ they stay together forever. At $r = 3.9$ the difference roughly multiplies by $e^{0.5} \approx 1.65$ each step (Lyapunov exponent about 0.5), so after about $\ln(10^6)/0.5 \approx 28$ steps they are completely different.</p>

<h3>Why this matters for games</h3>
<p>The Cournot learning model in Module 7 follows exactly this pattern, with the learning speed $\alpha(a - c)$ playing the role of $r$. Along the "both firms together" direction, the duopoly map is a rescaled logistic map: same flip at the threshold, same cascade, same chaos. Learning the logistic map well is learning the skeleton of learning-induced chaos.</p>
<p class="tip">The cobweb plot shows how each step is built: go up to the curve, across to the diagonal, repeat. A spiral in means stable; a box means a 2-cycle; a tangle means chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Logistic map: $x(t+1) = rx(1 - x)$; fixed point $1 - 1/r$, slope $2 - r$.</li>
<li>Flip at $r = 3$; doublings at 3.449, 3.544, …; chaos from 3.5699.</li>
<li>Chaotic runs from starts $10^{-6}$ apart separate in a few dozen steps.</li>
<li>Cournot learning behaves like a logistic map with $r \leftrightarrow$ learning speed.</li></ul></div>`;

LECTURES.m3l5 = R`
<h3>A precise definition</h3>
<p>A system is called <b>chaotic</b> when its long-run behaviour is:</p>
<ol><li><b>Deterministic:</b> no randomness in the rules.</li>
<li><b>Bounded:</b> it does not blow up.</li>
<li><b>Aperiodic:</b> it never settles into a fixed point or an exact cycle.</li>
<li><b>Sensitive to initial conditions:</b> tiny differences grow exponentially, like $e^{\lambda t}$ with $\lambda &gt; 0$.</li></ol>
<p>$$\|\delta(t)\| \approx \|\delta(0)\|\,e^{\lambda t}$$</p>

<h3>Sensitivity limits prediction</h3>
<p>If your measurement error is $\delta_0$ and you can tolerate error $\Delta$, prediction fails when $\delta_0 e^{\lambda T} = \Delta$. Taking logs:</p>
<p>$$T_{\text{pred}} \approx \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$$</p>
<p><b>Example:</b> $\lambda = 0.5$, $\delta_0 = 0.001$, $\Delta = 0.1$ gives $T = 2\ln 100 \approx 9.2$ steps. With $\delta_0 = 0.0001$: $T = 2\ln 1000 \approx 13.8$, only 4.6 steps more. Ten times better measurement adds only $\ln 10/\lambda$ steps.</p>
<table class="tbl"><tr><th>Measurement error $\delta_0$</th><th>Horizon ($\lambda = 0.5$, $\Delta = 0.1$)</th></tr>
<tr><td>$10^{-2}$</td><td>4.6 steps</td></tr>
<tr><td>$10^{-3}$</td><td>9.2 steps</td></tr>
<tr><td>$10^{-4}$</td><td>13.8 steps</td></tr>
<tr><td>$10^{-6}$</td><td>23.0 steps</td></tr></table>
<p>For a market of learning firms with $\lambda = 0.5$ per quarter, even superb data would not allow detailed forecasts beyond a few years.</p>

<h3>Two kinds of chaos in learning games</h3>
<table class="tbl"><tr><th>Kind</th><th>Where</th><th>Picture</th></tr>
<tr><td>Dissipative chaos</td><td>Systems that contract volume (learning with damping, Cournot learning, Q-learning with memory loss)</td><td>A strange attractor: trajectories from many starts converge onto a fractal set and move chaotically on it</td></tr>
<tr><td>Conservative (Hamiltonian) chaos</td><td>Systems that preserve a quantity (replicator learning in zero-sum games)</td><td>No attractor; chaotic regions mixed with regular tori; behaviour depends strongly on the start</td></tr></table>
<p>The Sato–Akiyama–Farmer game of Module 6 is conservative: its learning dynamics preserve a quantity, so chaos appears as a "sea" around regular "islands". The Cournot model is dissipative: orbits from many starts end up on the same attractor.</p>

<h3>Chaos is not noise</h3>
<table class="tbl"><tr><th></th><th>Chaos</th><th>Noise</th></tr>
<tr><td>Rule</td><td>Deterministic</td><td>Random</td></tr>
<tr><td>Short-term prediction</td><td>Good</td><td>Poor</td></tr>
<tr><td>Return map $x(t+1)$ vs $x(t)$</td><td>Structured (a curve or thin set)</td><td>Cloud</td></tr>
<tr><td>Can be controlled with small inputs?</td><td>Yes (Module 9)</td><td>No</td></tr></table>
<p>Noisy data can look irregular without being chaotic. You must test for determinism and positive Lyapunov exponents (Module 4) before claiming chaos in a paper. Reviewers in this field are rightly strict about this.</p>
<p class="key">Chaos = deterministic, bounded, aperiodic and sensitive. It limits prediction to about $\frac1\lambda\ln\frac{\Delta}{\delta_0}$ steps, but unlike noise it has structure that can be measured and controlled.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Four properties: deterministic, bounded, aperiodic, sensitive.</li>
<li>Prediction horizon $T \approx \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$: precision helps only logarithmically.</li>
<li>Dissipative chaos has strange attractors; conservative chaos has islands in a chaotic sea.</li>
<li>Chaos is not noise: test before claiming it.</li></ul></div>`;

LECTURES.m4l1 = R`
<h3>The number that certifies chaos</h3>
<p>The <b>Lyapunov exponent</b> $\lambda$ is the average exponential rate at which nearby trajectories separate. It is the single most important number for claiming chaos.</p>

<h3>One-dimensional maps</h3>
<p>Along a trajectory, a small error is multiplied by $|f'(x_t)|$ at each step. After $N$ steps it has been multiplied by the product of these factors. Taking logs turns the product into a sum, and averaging gives</p>
<p>$$\lambda = \lim_{N\to\infty}\frac1N\sum_{t=0}^{N-1}\ln\big|f'(x_t)\big|$$</p>
<p><b>Example: logistic map at $r = 2.5$.</b> Every orbit settles at $x^* = 0.6$ with $|f'| = |2 - 2.5| = 0.5$, so $\lambda = \ln 0.5 = -0.69$. Errors halve each step.</p>
<p><b>Example: $r = 4$.</b> Using the substitution $x = \sin^2(\pi\theta)$, the map doubles $\theta$ each step, so $\lambda = \ln 2 = 0.69$: errors double each step.</p>

<h3>Higher dimensions: the Benettin method</h3>
<p>Games have several players, so the state has several dimensions. Follow a small "tangent vector" $v$ along the trajectory using the Jacobian, and renormalize it every step so it does not overflow:</p>
<p>$$w = J(x_t)\,v_t, \qquad v_{t+1} = \frac{w}{\|w\|}, \qquad \lambda_1 = \frac1N\sum_t \ln\|w\|$$</p>
<p>Whatever direction $v$ starts in, it soon turns toward the most stretched direction, so this gives the <b>largest</b> Lyapunov exponent $\lambda_1$.</p>
<p><b>A step by hand.</b> Suppose at some point $J = \begin{pmatrix} -1.2 &amp; -0.3 \\ -0.3 &amp; 0.5 \end{pmatrix}$ and $v = (0.6, 0.8)$. Then $w = (-1.2 \times 0.6 - 0.3 \times 0.8,\ -0.3 \times 0.6 + 0.5 \times 0.8) = (-0.96, 0.22)$. $\|w\| = \sqrt{0.9216 + 0.0484} = 0.985$, so this step adds $\ln 0.985 = -0.015$ to the sum, and the new $v = (-0.975, 0.223)$. Repeat thousands of times and average.</p>

<h3>How to read it</h3>
<table class="tbl"><tr><th>$\lambda_1$</th><th>Meaning</th></tr>
<tr><td>$&lt; 0$</td><td>Converges to a fixed point or stable cycle</td></tr>
<tr><td>$\approx 0$</td><td>Neutral: quasi-periodic motion, conservative cycling, or right at a bifurcation</td></tr>
<tr><td>$&gt; 0$</td><td>Chaos (for a bounded trajectory)</td></tr></table>
<p>For flows, the same idea applies in continuous time: integrate two nearby trajectories, measure their separation every $\Delta t$, renormalize, and average $\ln(\text{growth})/\Delta t$. A flow always has one exponent equal to zero (along the trajectory).</p>
<h3>Practical advice</h3>
<ul><li>Discard a transient first (for example 1,000 steps).</li>
<li>Plot the running average of $\lambda_1$ against $N$ and show it has settled.</li>
<li>Report an uncertainty from several starting points.</li>
<li>Check that halving the integration step (for flows) does not change the result.</li></ul>
<p class="key">A positive largest Lyapunov exponent on a bounded trajectory is the standard evidence of chaos. Compute it with the Benettin method: push a tangent vector with the Jacobian, renormalize, average the log growth.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$\lambda$ = average log stretching rate of small errors.</li>
<li>1D: $\lambda = \frac1N\sum\ln|f'(x_t)|$; logistic $r = 4$ gives $\ln 2$.</li>
<li>Higher dimensions: Benettin method gives $\lambda_1$.</li>
<li>Negative: stable; zero: neutral or bifurcation; positive: chaos.</li></ul></div>`;

LECTURES.m4l2 = R`
<h3>The figure every reviewer expects</h3>
<p>A <b>bifurcation diagram</b> shows the long-run behaviour for every value of a parameter in one picture. In papers on learning dynamics it is usually paired with a plot of $\lambda_1$ on the same horizontal axis.</p>

<h3>The recipe</h3>
<ol><li>Choose a grid of parameter values $\theta_1, \dots, \theta_M$ (for example 600 values of the learning speed).</li>
<li>For each $\theta$, iterate from a fixed start and <b>discard the transient</b> (for example the first 500 steps).</li>
<li>Plot the next few hundred values of one state variable as dots above $\theta$.</li>
<li>Compute $\lambda_1$ for the same $\theta$ and plot it below, with the same horizontal axis.</li></ol>

<h3>Reading it, column by column</h3>
<table class="tbl"><tr><th>What you see above $\theta$</th><th>$\lambda_1$</th><th>Meaning</th></tr>
<tr><td>One dot</td><td>Negative</td><td>Fixed point</td></tr>
<tr><td>Two dots</td><td>Negative</td><td>2-cycle</td></tr>
<tr><td>Dots splitting</td><td>Touches 0</td><td>Bifurcation point</td></tr>
<tr><td>Vertical smear</td><td>Positive</td><td>Chaos</td></tr>
<tr><td>Clear gap with a few dots inside the smear</td><td>Dips negative</td><td>Periodic window</td></tr>
<tr><td>Nothing (blank)</td><td>—</td><td>Learning collapsed (orbit left the feasible region)</td></tr></table>

<h3>Choices that matter</h3>
<ul><li><b>Starting point:</b> with several attractors, different starts give different diagrams. Use a few starts, or continue from the previous $\theta$'s final state ("following the branch") and say which you did.</li>
<li><b>Transient length:</b> near bifurcations, convergence is slow. Too short a transient makes a stable fixed point look like a thick band.</li>
<li><b>Resolution:</b> zoom into interesting ranges; the period-doubling cascade is compressed by a factor of about 4.669 each time.</li>
<li><b>Feasibility:</b> in economic models, outputs or prices must stay positive. Mark where learning breaks down.</li></ul>
<p><b>Example from Module 7.</b> For Cournot gradient learning (scaled), the diagram shows one branch up to 2.0, two branches from 2.0, four from about 2.4, a smear from about 2.58 with windows, and blank beyond about 2.83. Under it, $\lambda_1$ touches 0 at 2.0, is negative in the cycle region and positive (up to about 0.4) in the chaotic region.</p>
<p>Switch the simulator between the logistic map and the Cournot learning duopoly and compare. The same period-doubling cascade appears in both, a visual proof of universality.</p>
<p class="key">A bifurcation diagram with the $\lambda_1$ curve underneath is the central figure of any learning-dynamics paper: it shows where learning settles, cycles, becomes chaotic or breaks down.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Plot long-run states (after discarding transients) against the parameter.</li>
<li>One dot: fixed point; $2^k$ dots: cycles; smear: chaos; gaps: windows.</li>
<li>Pair it with $\lambda_1$: zero at bifurcations, positive in chaos.</li>
<li>Report starts, transient length and feasibility limits.</li></ul></div>`;

LECTURES.m4l3 = R`
<h3>When you only have data</h3>
<p>Sometimes you have no equations, only a time series: prices, tourist arrivals, measured strategy shares, network throughput. Is the irregularity chaos (deterministic) or noise? Use several tests together; no single test is conclusive.</p>
<table class="tbl"><tr><th>Tool</th><th>Idea</th><th>Chaos looks like</th></tr>
<tr><td>Return map</td><td>Plot $x(t+1)$ against $x(t)$</td><td>A thin curve or structured set, not a cloud</td></tr>
<tr><td>Power spectrum</td><td>Which frequencies are present (FFT)</td><td>Broadband, unlike the sharp peaks of periodic motion (but noise is broadband too)</td></tr>
<tr><td>Delay embedding (Takens)</td><td>Rebuild the state from lagged copies</td><td>A low-dimensional attractor</td></tr>
<tr><td>Largest Lyapunov exponent from data (Rosenstein 1993; Wolf 1985)</td><td>Track how nearest neighbours in the embedding separate</td><td>Mean log-distance grows linearly with slope $\lambda_1 &gt; 0$</td></tr>
<tr><td>0–1 test (Gottwald and Melbourne 2004)</td><td>Use the series to drive a 2D random-walk-like process</td><td>$K \approx 1$ (regular gives $K \approx 0$)</td></tr></table>

<h3>Delay embedding</h3>
<p>From a single measured variable, build vectors</p>
<p>$$\mathbf{y}_t = \big(x_t,\ x_{t-\tau},\ \dots,\ x_{t-(m-1)\tau}\big)$$</p>
<p>Takens (1981) showed that with enough dimensions ($m \ge 2d + 1$, where $d$ is the attractor's dimension), these vectors trace a faithful copy of the attractor. Choose $\tau$ where the autocorrelation drops to about $1/e$, and $m$ by false-nearest-neighbour tests.</p>

<h3>The 0–1 test</h3>
<p>Attractive for engineers because it needs no embedding. With the series $\phi(j)$ and a random frequency $c$, build</p>
<p>$$p(n) = \sum_{j=1}^{n}\phi(j)\cos(jc), \qquad s(n) = \sum_{j=1}^{n}\phi(j)\sin(jc)$$</p>
<p>and measure how the mean squared displacement $M(n)$ of $(p, s)$ grows with $n$. Regular dynamics give bounded $M(n)$, so $K \approx 0$; chaotic dynamics give diffusive growth $M(n) \propto n$, so $K \approx 1$. $K$ is the correlation between $M(n)$ and $n$, taken as the median over many values of $c$.</p>
<p><b>Intuition.</b> For a periodic series, the phases $jc$ and the series' own rhythm combine into bounded circles. For a chaotic series, the steps look like a random walk, which wanders off like $\sqrt n$, so the squared distance grows like $n$.</p>

<h3>Surrogate data</h3>
<p>Linear noise with memory (coloured noise) can fool tests. Generate <b>surrogates</b>: random series with the same power spectrum (phase-randomized) or the same distribution. Compute your statistic (for example, prediction error or $\lambda_1$) on 99 surrogates. If the real data falls outside all of them, you can reject linear noise at about the 1% level.</p>

<h3>Be modest with short data</h3>
<p>Social and economic series are often short (a few hundred points) and noisy. Claim "evidence consistent with low-dimensional nonlinear dynamics", show the surrogate tests, and avoid claiming proof of chaos. Reviewers respect this caution.</p>
<p class="key">To test for chaos in data, combine return maps, embeddings, Lyapunov estimates and the 0–1 test, and always compare with surrogate noise.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Return maps show determinism; spectra alone cannot separate chaos from noise.</li>
<li>Delay vectors $(x_t, x_{t-\tau}, \dots)$ rebuild the attractor (Takens).</li>
<li>0–1 test: $K \approx 0$ regular, $K \approx 1$ chaotic.</li>
<li>Always use surrogate data and modest claims for short series.</li></ul></div>`;

LECTURES.m4l4 = R`
<h3>Claims that survive review</h3>
<p>Papers on learning dynamics are judged hard on numerical reliability. Before you claim chaos (or convergence), go through this checklist.</p>
<ol><li><b>Transients removed:</b> say how many iterations you discarded, and show results do not change if you discard more.</li>
<li><b>Several initial conditions:</b> report whether results depend on the start; multiple attractors are common.</li>
<li><b>Numerical accuracy:</b> for flows, use RK4 or an adaptive solver and check that halving the step changes nothing. For probabilities near 0, compute in log-coordinates to avoid underflow.</li>
<li><b>Convergence of $\lambda_1$:</b> plot the running estimate against $N$; report the value with an uncertainty.</li>
<li><b>Bifurcation diagram + $\lambda_1$</b> on the same axis.</li>
<li><b>Analytical anchor:</b> derive at least the first bifurcation by hand (Jacobian, eigenvalues) and show the numerics agree.</li>
<li><b>Robustness to noise:</b> add small noise and check the qualitative picture survives.</li>
<li><b>Code and parameters available:</b> share them (GitHub plus a Zenodo DOI). It increases trust and citations.</li></ol>

<h3>Starter code</h3>
<p>Largest Lyapunov exponent of any 2D map (Python):</p>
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

<h3>Applying the checklist: the logistic map at $r = 3.9$</h3>
<table class="tbl"><tr><th>Item</th><th>What you report</th></tr>
<tr><td>Transient</td><td>Discarded 1,000 steps; 2,000 gives the same result</td></tr>
<tr><td>Starts</td><td>10 random starts in (0, 1) all give the same attractor</td></tr>
<tr><td>$\lambda_1$</td><td>$0.496 \pm 0.002$ (mean ± spread over the 10 starts, $N = 10^5$)</td></tr>
<tr><td>Anchor</td><td>First flip at $r = 3$ from $f'(x^*) = 2 - r = -1$; matches the diagram</td></tr>
<tr><td>Noise</td><td>Adding noise of size $10^{-4}$ leaves $\lambda_1$ unchanged to 3 decimals</td></tr>
<tr><td>Code</td><td>Notebook on GitHub with a DOI</td></tr></table>

<h3>Common pitfalls</h3>
<ul><li>Claiming chaos from a single long transient that later settles into a cycle.</li>
<li>Integrating a flow with a step so large that the chaos is a numerical artefact.</li>
<li>Reporting $\lambda_1$ without showing it has converged.</li>
<li>Ignoring that orbits left the feasible region (negative prices, probabilities outside [0, 1]).</li></ul>
<p class="key">Transients, multiple starts, accuracy checks, converged exponents, an analytical anchor, noise robustness and shared code: these turn a simulation into a result reviewers trust.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Discard and report transients; test several starts.</li>
<li>Check numerical accuracy and convergence of $\lambda_1$.</li>
<li>Anchor numerics with an analytical first bifurcation.</li>
<li>Test robustness to noise and share code and parameters.</li></ul></div>`;
