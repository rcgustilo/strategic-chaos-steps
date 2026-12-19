/* Strategic Chaos Steps — plain summaries, two worked examples, discussion questions and formula
   explanations for the new Modules 8, 11 and 13. */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EXTRAS.z1l1 = {
  plain: "When learners see noisy payoffs, small decreasing steps make them follow the average (noise-free) dynamics; constant steps leave a noise cloud that grows near instability.",
  ex: [{ t: "A running average is stochastic approximation", b: R`<p>Daily sales are noisy around a true average of 50: 47, 55, 49, 52, 46. Update the estimate with $x(t+1) = x + \frac{1}{t+1}(s_t - x)$, starting from $x = 0$:</p>
<table class="tbl"><tr><th>Day</th><th>Sales</th><th>Step</th><th>Estimate</th></tr>
<tr><td>1</td><td>47</td><td>1</td><td>47</td></tr><tr><td>2</td><td>55</td><td>1/2</td><td>51</td></tr>
<tr><td>3</td><td>49</td><td>1/3</td><td>50.33</td></tr><tr><td>4</td><td>52</td><td>1/4</td><td>50.75</td></tr>
<tr><td>5</td><td>46</td><td>1/5</td><td>49.8</td></tr></table>
<p>This is the plain average of the data so far. Steps $1/t$ satisfy the Robbins–Monro conditions, so the estimate converges to 50.</p>` }],
  disc: [
    { q: "Why might a firm prefer a constant step size even though it never fully removes noise?", a: "Because the world changes. A constant step keeps adapting to new conditions, while 1/t steps eventually stop learning." },
    { q: "How could rising fluctuations warn a market regulator of coming instability?", a: "Near the stability limit, the noise variance grows sharply. Rising variance or slower recovery from shocks signals that learning is close to a bifurcation." }
  ]
};
EX2.z1l1 = { t: "Noise clouds for three step sizes", b: R`<p>Linear rate $\mu = 1$, noise $\sigma = 1$. Long-run standard deviation $\sqrt{\eta/(2 - \eta)}$:</p>
<table class="tbl"><tr><th>η</th><th>Std. dev.</th><th>Comment</th></tr>
<tr><td>0.01</td><td>0.071</td><td>Very precise, very slow</td></tr>
<tr><td>0.1</td><td>0.23</td><td>A common compromise</td></tr>
<tr><td>1.9</td><td>3.2</td><td>Barely stable: huge swings</td></tr></table>
<p>Moving from 0.1 to 1.9 multiplies the step by 19 but the spread by 14: noise is amplified most when the deterministic part is close to its flip.</p>` };

EXTRAS.z1l2 = {
  plain: "If players choose better actions more often instead of always, equilibria become quantal response equilibria, and the sharpness of choice can trigger bifurcations.",
  ex: [{ t: "Solving the QRE at β = 3", b: R`<p>Matching game, $p = 1/(1 + e^{-3(2p - 1)})$. Try values:</p>
<table class="tbl"><tr><th>$p$</th><th>Right-hand side</th></tr>
<tr><td>0.5</td><td>0.5 (a solution)</td></tr>
<tr><td>0.9</td><td>$1/(1 + e^{-2.4}) = 0.917$</td></tr>
<tr><td>0.929</td><td>$1/(1 + e^{-2.574}) = 0.929$ ✓</td></tr></table>
<p>By symmetry, $p = 0.071$ is also a solution. The slope at 0.5 is $\beta/2 = 1.5 &gt; 1$, so the middle QRE is unstable and learners drift to one of the outer two.</p>` }],
  disc: [
    { q: "Why would conventions (like driving on the left) fail to form when people choose very noisily?", a: "With low β, choices barely respond to what others do, so the only QRE is the 50–50 mix. Only above the threshold do coordinated equilibria exist." },
    { q: "How does exploration in reinforcement learning relate to β?", a: "Exploration weight acts like 1/β: more exploration means softer choices and a QRE further from Nash." }
  ]
};
EX2.z1l2 = { t: "Logit learning from a lopsided start", b: R`<p>With $\beta = 3$, use $p \leftarrow p + 0.5\,(L(p) - p)$ from $p = 0.6$:</p>
<ul><li>$L(0.6) = 1/(1 + e^{-0.6}) = 0.646$; new $p = 0.623$.</li>
<li>$L(0.623) = 1/(1 + e^{-0.738}) = 0.677$; new $p = 0.650$.</li></ul>
<p>The share keeps rising toward 0.929. Starting at 0.4 would mirror this toward 0.071: the unstable QRE at 0.5 divides the two basins.</p>` };

EXTRAS.z1l3 = {
  plain: "When players interact only with neighbours, the network's eigenvalues decide stability; some networks make the symmetric equilibrium unstable at any learning speed.",
  ex: [{ t: "Eigenvalues for a ring of five firms", b: R`<p>Ring of 5, $\delta = 1$, $d = 2$, $g = 1.5$. Adjacency eigenvalues: 2, 0.618 (twice), −1.618 (twice). Learning eigenvalues $1 - 1.5(2 + \mu)/4$:</p>
<table class="tbl"><tr><th>μ</th><th>λ</th></tr><tr><td>2</td><td>−0.5</td></tr><tr><td>0.618</td><td>0.018</td></tr><tr><td>−1.618</td><td>0.857</td></tr></table>
<p>All inside (−1, 1): stable. But the last mode (neighbours moving oppositely) decays only 14% per step, so patterns of "alternating" outputs linger.</p>` }],
  disc: [
    { q: "Why might two groups of competing shops on opposite sides of a road split into busy and idle groups?", a: "If each shop mainly competes with the other side, the network is bipartite-like; μ_min is very negative, so the symmetric state is unstable and one side wins." },
    { q: "How does the Theocharis problem differ from the network result?", a: "Theocharis concerns best-response dynamics with many firms; gradient learning keeps the same g < 2 threshold regardless of n, but network structure can add new instabilities." }
  ]
};
EX2.z1l3 = { t: "Complete graph versus bipartite graph", b: R`<p>Compare $K_4$ (4 firms, each with $d = 3$ rivals, $\mu_{\min} = -1$) and $K_{3,3}$ (6 firms, also $d = 3$, $\mu_{\min} = -3$), with $g = 1$ and $\delta = 1$:</p>
<ul><li>$K_4$: slowest-decay mode $1 - 1 \times (2 - 1)/5 = 0.8$: stable.</li>
<li>$K_{3,3}$: $1 - 1 \times (2 - 3)/5 = 1.2$: unstable, the two groups split.</li></ul>
<p>Same degree, same speed, opposite outcomes: only the pattern of who competes with whom changed.</p>` };

EXTRAS.z1l4 = {
  plain: "Acting on old information makes learning less stable: a one-period delay halves the safe learning speed and causes slow oscillations.",
  ex: [{ t: "Simulating a one-period delay", b: R`<p>$z(t+1) = z(t) - g\,z(t - 1)$ with $z(0) = z(-1) = 1$.</p>
<table class="tbl"><tr><th>$t$</th><th>$g = 0.5$</th><th>$g = 1.2$</th></tr>
<tr><td>1</td><td>0.5</td><td>−0.2</td></tr><tr><td>2</td><td>0</td><td>−1.4</td></tr>
<tr><td>3</td><td>−0.25</td><td>−1.16</td></tr><tr><td>4</td><td>−0.25</td><td>0.52</td></tr>
<tr><td>5</td><td>−0.125</td><td>1.91</td></tr></table>
<p>With $g = 0.5$ (below 1) the swings fade; with $g = 1.2$ they grow in slow waves. Without the delay, $g = 1.2$ would have converged.</p>` }],
  disc: [
    { q: "Name a real setting where learners use information that is one or more periods old.", a: "Monthly sales reports, quarterly tourism statistics, network measurements with feedback delay, or exam results that arrive a term later." },
    { q: "Why does separating timescales help in GAN training?", a: "If the discriminator learns fast, it stays near its best response, so the generator faces an almost fixed objective and rotation is weaker." }
  ]
};
EX2.z1l4 = { t: "How much slower must delayed learners be?", b: R`<p>Firms currently learn at $g = 1.5$ with fresh data. If reports arrive $d$ periods late, the safe limits are 1 ($d = 1$), 0.618 ($d = 2$), 0.445 ($d = 3$).</p>
<p>To keep a 20% safety margin with $d = 2$: $g \le 0.8 \times 0.618 = 0.49$, so α must drop to about one third of its current value. Faster data can be worth more than smarter learning rules.</p>` };

EXTRAS.z2l1 = {
  plain: "A Lyapunov function is an energy-like quantity that always decreases along learning paths; finding one proves convergence from every start.",
  ex: [{ t: "Checking a quadratic Lyapunov function", b: R`<p>Linear learning $z(t+1) = 0.6z(t)$. Try $V(z) = z^2$: $V(z(t+1)) = 0.36z^2 &lt; z^2$ for $z \ne 0$. So $V$ falls by 64% each step and every start converges.</p>
<p>For $z(t+1) = -1.2z$: $V$ grows by 44% each step, so this $V$ proves nothing; in fact the system diverges.</p>` }],
  disc: [
    { q: "Why can't we prove convergence for zero-sum RPS with ε = 0 using the KL divergence?", a: "Because it stays exactly constant: trajectories circle at fixed 'energy' and never converge." },
    { q: "Why is the potential a natural Lyapunov function in potential games?", a: "Every improving move raises it by exactly the mover's gain, so it can only increase until no one can improve." }
  ]
};
EX2.z2l1 = { t: "KL divergence at two points", b: R`<p>RPS with $x^* = (1/3, 1/3, 1/3)$ and $\varepsilon = -0.5$:</p>
<table class="tbl"><tr><th>$x$</th><th>$\sum x_i^2$</th><th>$\dot V = \varepsilon(\sum x_i^2 - 1/3)$</th></tr>
<tr><td>(0.5, 0.3, 0.2)</td><td>0.38</td><td>−0.023</td></tr>
<tr><td>(0.8, 0.1, 0.1)</td><td>0.66</td><td>−0.163</td></tr></table>
<p>Points far from the centre lose "distance" faster: the pull toward equilibrium is strongest where it is most needed.</p>` };

EXTRAS.z2l2 = {
  plain: "Every game splits into a cooperative part that helps learning converge and a conflict part that makes it rotate; their balance predicts learning.",
  ex: [{ t: "Splitting the Prisoner's Dilemma", b: R`<p>$A = \begin{pmatrix} 3 &amp; 0 \\ 5 &amp; 1 \end{pmatrix}$, $B = A^\top = \begin{pmatrix} 3 &amp; 5 \\ 0 &amp; 1 \end{pmatrix}$.</p>
<ul><li>Common part $(A + B)/2 = \begin{pmatrix} 3 &amp; 2.5 \\ 2.5 &amp; 1 \end{pmatrix}$.</li>
<li>Zero-sum part $(A - B)/2 = \begin{pmatrix} 0 &amp; -2.5 \\ 2.5 &amp; 0 \end{pmatrix}$.</li></ul>
<p>The zero-sum part rewards whoever defects while the other cooperates, the "temptation" in the dilemma. Yet the game is still a potential game: a two-strategy zero-sum part like this can be written as a potential plus non-strategic terms, so learning still converges (to mutual defection).</p>` }],
  disc: [
    { q: "How could a teacher reduce the 'zero-sum' part of a classroom grading game?", a: "Use absolute criteria or team rewards, which add common interest and shrink the incentive to beat classmates." },
    { q: "Why does SGA leave potential games unchanged?", a: "Its correction uses the antisymmetric part A of the Jacobian, which is zero in potential games." }
  ]
};
EX2.z2l2 = { t: "SGA on the bilinear game", b: R`<p>For $f = xy$ with $\eta = 0.1$ and $\lambda = 1$: $x \leftarrow x - 0.1(y + x)$, $y \leftarrow y + 0.1(x - y)$. From $(1, 0)$:</p>
<ul><li>Step 1: $x = 1 - 0.1(0 + 1) = 0.9$, $y = 0 + 0.1(1 - 0) = 0.1$. Distance $0.906$.</li>
<li>Step 2: $x = 0.9 - 0.1(1.0) = 0.8$, $y = 0.1 + 0.1(0.8) = 0.18$. Distance $0.820$.</li></ul>
<p>Plain simultaneous steps would have increased the distance to 1.005 and 1.010.</p>` };

EXTRAS.z2l3 = {
  plain: "No-regret learning guarantees good averages, but actual day-to-day play can be chaotic even in simple congestion games.",
  ex: [{ t: "One MWU step in the route game", b: R`<p>$\eta = 2$, $x = 0.5$: costs $c_1 = 0.5$, $c_2 = 2(0.5) = 1$.</p>
<ul><li>Weights: $0.5e^{-1} = 0.184$ and $0.5e^{-2} = 0.068$.</li>
<li>New $x = 0.184/(0.184 + 0.068) = 0.731$.</li></ul>
<p>Route 1 was cheaper, so its share jumped from 0.5 to 0.731, past the equilibrium 2/3. With $\eta = 2$ the overshoots shrink; above $\eta = 3$ they no longer do.</p>` }],
  disc: [
    { q: "Why might a traffic app that updates routes very aggressively make congestion worse?", a: "Large reactions overshoot the equilibrium, causing day-to-day swings; with convex costs, average delay rises." },
    { q: "Why is 'converges in time-average' a weak promise to users?", a: "Users live through each day's actual state, not the average; chaotic swings are invisible in averages." }
  ]
};
EX2.z2l3 = { t: "Average cost under chaos", b: R`<p>Total cost per driver at share $x$: $C(x) = x \cdot x + (1 - x) \cdot 2(1 - x)$. At equilibrium $x^* = 2/3$: $C = 0.444 + 0.222 = 0.667$.</p>
<p>If chaotic play visited $x = 0.5$ and $x = 0.833$ equally often (average still 2/3): $C(0.5) = 0.25 + 0.5 = 0.75$ and $C(0.833) = 0.694 + 0.056 = 0.75$. Average cost 0.75, about 12% worse than equilibrium, although the average route share is perfect.</p>` };

EXTRAS.z2l4 = {
  plain: "If a game's gradients always push players toward each other strongly enough, gradient play is a contraction: one equilibrium, reached from every start.",
  ex: [{ t: "A contraction step by step", b: R`<p>$F(x) = 0.5x + 3$ is a contraction with $\rho = 0.5$; its fixed point is $x^* = 6$. From $x = 0$: 3, 4.5, 5.25, 5.625, … The error 6, 3, 1.5, 0.75 halves every step; from $x = 100$ the error halves too: 94, 47, 23.5, …</p>` }],
  disc: [
    { q: "Why are contraction-based step-size bounds often smaller than the exact local limit?", a: "They must hold everywhere and for every game with the same μ and L, so they cover the worst case." },
    { q: "What does strong monotonicity mean in words?", a: "Players' gradients always point, on balance, back toward each other, with a guaranteed minimum strength." }
  ]
};
EX2.z2l4 = { t: "Contraction rates for several step sizes", b: R`<p>Cournot with $\mu = 1$, $L = 3$: $\rho = \sqrt{1 - 2\eta + 9\eta^2}$.</p>
<table class="tbl"><tr><th>η</th><th>ρ</th></tr>
<tr><td>0.05</td><td>$\sqrt{0.9225} = 0.960$</td></tr>
<tr><td>0.1</td><td>$\sqrt{0.89} = 0.943$</td></tr>
<tr><td>0.111 (best, $\eta = \mu/L^2$)</td><td>$\sqrt{0.889} = 0.943$</td></tr>
<tr><td>0.2</td><td>$\sqrt{0.96} = 0.980$</td></tr></table>
<p>The guaranteed rate is best at $\eta = \mu/L^2$, halfway to the bound $2\mu/L^2$.</p>` };

EXTRAS.z3l1 = {
  plain: "The QR method computes every Lyapunov exponent of a learning system; their sum must match the average volume change, a built-in check.",
  ex: [{ t: "Exponents of a linear map", b: R`<p>For the constant Jacobian $J = \begin{pmatrix} 2 &amp; 0 \\ 0 &amp; 0.25 \end{pmatrix}$, the exponents are $\ln 2 = 0.693$ and $\ln 0.25 = -1.386$. Sum $-0.693 = \ln|\det J| = \ln 0.5$ ✓. The QR method returns exactly these, because $R$ is diagonal with entries 2 and 0.25 at every step.</p>` }],
  disc: [
    { q: "Why must the exponents sum to the average log-determinant?", a: "Areas (volumes) change by |det J| each step, and the exponents describe how the volume is stretched along each direction." },
    { q: "What would a positive transverse exponent mean for two identical competing firms?", a: "Their synchronized behaviour would break: small differences would grow, and the firms would start behaving differently." }
  ]
};
EX2.z3l1 = { t: "Cournot spectrum at g = 2.8", b: R`<p>Running the QR method at $g = 2.8$ gives about $(0.433, -0.340)$. Compared with $g = 2.7$ (0.354, −0.786), the transverse exponent is closer to zero: synchrony is weaker. If it became positive at larger $g$, the firms' identical chaos would blow out into asymmetric behaviour.</p>` };

EXTRAS.z3l2 = {
  plain: "Continuation follows an equilibrium as a parameter changes and finds bifurcations exactly; two-parameter charts turn them into curves that show safe operating regions.",
  ex: [{ t: "One Newton correction", b: R`<p>Find the fixed point of $F(x) = 2.6x(1 - x)$ starting from the guess $x = 0.6$ (the old fixed point at $r = 2.5$). $F(0.6) = 0.624$; $J = 2.6(1 - 1.2) = -0.52$.</p>
<p>$x \leftarrow 0.6 - (0.624 - 0.6)/(-0.52 - 1) = 0.6 + 0.0158 = 0.6158$. The exact value is $1 - 1/2.6 = 0.6154$: one step gets within 0.0004.</p>` }],
  disc: [
    { q: "Why do brute-force bifurcation diagrams miss unstable branches?", a: "Simulations only show attractors; unstable equilibria repel trajectories, so you never see them without continuation." },
    { q: "Which two parameters would you chart for a tourism learning model?", a: "For example, how strongly visitors react to crowding and how long information takes to arrive (delay)." }
  ]
};
EX2.z3l2 = { t: "Reading the chart for a policy question", b: R`<p>Firms are estimated to learn at $\alpha(a - c) = 3$. The flip curve gives $\kappa = 1 - 2/3 = 0.33$: they need at least 33% inertia to be stable, and $\kappa = 0.5$ gives the fastest convergence. A regulator who can only require reporting every second period (adding delay) would move the market toward the unstable side instead: the chart shows which tool helps.</p>` };

EXTRAS.z3l3 = {
  plain: "A basin of attraction is the set of starting points that lead to a given outcome; mapping basins shows how robust good outcomes are to shocks.",
  ex: [{ t: "A one-dimensional basin", b: R`<p>For the logit coordination game at $\beta = 3$, the basin of the A convention (0.929) is every start with $p &gt; 0.5$. Its "basin stability" against random shocks of size up to 0.3 from $p = 0.929$ is 100%, since $0.929 - 0.3 = 0.629$ is still above 0.5. From a weak convention near 0.6, a shock of 0.15 can tip it over.</p>` }],
  disc: [
    { q: "Why is a riddled basin worrying for policy?", a: "Any small perturbation, however tiny, may send the system to the bad outcome, so stability cannot be guaranteed by small margins." },
    { q: "What does a shrinking feasible basin mean for fast-learning markets?", a: "More starting situations lead to collapse (a firm exiting), so fast learning makes markets fragile." }
  ]
};
EX2.z3l3 = { t: "Counting the Cournot basin", b: R`<p>On a 200 × 200 grid of starts in $0.01 \le q_1, q_2 \le 0.6$ (normalized), count those whose outputs stay non-negative for 1,000 steps:</p>
<table class="tbl"><tr><th>$g$</th><th>Feasible share</th></tr><tr><td>2.0</td><td>91%</td></tr><tr><td>2.7</td><td>82%</td></tr></table>
<p>About 9% more starting situations end in collapse at the faster speed. Reporting such shares makes "fragility" a number you can compare.</p>` };

EXTRAS.z3l4 = {
  plain: "Reproducible research means anyone can regenerate your results: pinned software, fixed seeds, scripted figures, tests against known answers and archived code.",
  ex: [{ t: "A unit test against an analytical result", b: R`<pre class="code">import math
def test_logistic_lyapunov():
    lam = lyap_logistic(r=4.0, n=200000)
    assert abs(lam - math.log(2)) &lt; 0.01

def test_cournot_flip():
    assert stable(g=1.99) and not stable(g=2.01)</pre>
<p>If a code change breaks either test, you know before a figure in your paper goes wrong.</p>` }],
  disc: [
    { q: "Why archive code with a DOI rather than only a GitHub link?", a: "A DOI points to a fixed version forever and can be cited; a repository can change or disappear." },
    { q: "What should a configuration file contain?", a: "Every parameter: payoffs, learning rates, delays, seeds, iteration counts and transient lengths." }
  ]
};
EX2.z3l4 = { t: "A minimal project layout", b: R`<pre class="code">stratchaos/
  games/        matrix.py  cournot.py  network.py
  rules/        replicator.py  mwu.py  gradient.py
  analysis/     fixed_points.py  lyapunov.py  basins.py
  benchmarks/   logistic.py  shapley.py  bilinear.py
  configs/      fig3_cournot.yaml
  scripts/      make_all_figures.py
  tests/        test_benchmarks.py
  requirements.txt  CITATION.cff  README.md</pre>
<p>One command (<code>python scripts/make_all_figures.py</code>) rebuilds every figure in the paper.</p>` };

(function () {
  var add = {
    "Noisy learning step": { m: "Each step moves in the true improving direction plus a random error.", s: "$\\eta_t$ step size; $f(x)$ average improving direction; $\\xi_t$ noise with average zero.", e: "Estimating demand from noisy daily sales." },
    "Robbins–Monro step conditions": { m: "Steps must shrink, but slowly enough that their total is still infinite, so learning reaches anywhere yet noise averages out.", s: "$\\eta_t$ step at time $t$.", e: "$\\eta_t = 1/t$ works: $\\sum 1/t = \\infty$, $\\sum 1/t^2 = \\pi^2/6$." },
    "Constant-step noise variance": { m: "Long-run spread of a constant-step noisy learner around equilibrium.", s: "$\\eta$ step; $\\sigma$ noise size; $\\mu$ strength of the pull back to equilibrium.", e: "$\\eta = 0.1$, $\\mu = \\sigma = 1$: variance 0.053, std 0.23." },
    "Logit response": { m: "Each action is chosen with probability rising exponentially in its payoff.", s: "$\\beta$ sharpness (0 random, ∞ best response); $u_i$ payoff of action $i$.", e: "Payoffs (1, 0) with $\\beta = 3$: probabilities 0.953 and 0.047." },
    "Coordination-game QRE": { m: "The share choosing A must equal the logit response to that share.", s: "$p$ share choosing A; $\\beta$ sharpness.", e: "At $\\beta = 3$: $p = 0.071$, 0.5 or 0.929." },
    "Network Cournot payoff": { m: "A firm's price falls with its own output and its neighbours' outputs.", s: "$N(i)$ neighbours of $i$; $\\delta$ strength of neighbour competition.", e: "On a ring, each firm competes with two neighbours." },
    "Network learning eigenvalues": { m: "Stability modes of networked gradient learning come from the network's adjacency eigenvalues.", s: "$\\mu$ adjacency eigenvalue; $d$ number of neighbours; $\\alpha(a - c) = g$ learning speed.", e: "Ring of 5, $g = 1.5$, $\\mu = -1.618$: $\\lambda = 0.857$." },
    "Network stability condition": { m: "The symmetric equilibrium can be stable only if the most negative network eigenvalue is not too negative.", s: "$\\mu_{\\min}$ smallest adjacency eigenvalue.", e: "$K_{3,3}$: $2 - 3 = -1 &lt; 0$, unstable for all speeds." },
    "Delayed learning": { m: "Learners react to the error observed $d$ periods ago.", s: "$z$ deviation from equilibrium; $g$ learning speed; $d$ delay.", e: "$d = 1$, $g = 0.5$: 1, 0.5, 0, −0.25, …" },
    "Delay stability bound": { m: "The largest stable learning speed shrinks as the delay grows.", s: "$d$ delay in periods.", e: "$d = 1$: $2\\sin(\\pi/6) = 1$." },
    "Lyapunov condition": { m: "An energy-like function that is zero only at equilibrium and always decreases proves convergence.", s: "$V$ Lyapunov function; $x^*$ equilibrium.", e: "$z(t+1) = 0.6z$ with $V = z^2$." },
    "KL divergence change in RPS": { m: "How the 'distance' from equilibrium changes under replicator dynamics in RPS with tie payoff ε.", s: "$D_{KL}$ Kullback–Leibler divergence; $\\varepsilon$ tie payoff; $x_i$ shares.", e: "$x = (0.5, 0.3, 0.2)$: rate $0.047\\varepsilon$." },
    "Potential increases under gradient flow": { m: "Following the gradient of a potential always raises it.", s: "$\\Phi$ potential; $\\nabla\\Phi$ its gradient.", e: "Slope 2 gives $\\dot\\Phi = 4$." },
    "Common-interest / zero-sum split": { m: "Any two-player game is a cooperative part plus a pure-conflict part.", s: "$A, B$ payoff matrices.", e: "$A = [[3,0],[1,2]]$, $B = [[1,2],[3,0]]$: common $[[2,1],[2,1]]$, zero-sum $[[1,-1],[-1,1]]$." },
    "Symplectic gradient adjustment": { m: "Correct the learning direction using the rotational part of the game to cancel cycling.", s: "$\\xi$ descent directions; $A$ antisymmetric Jacobian part; $\\lambda$ correction weight.", e: "$f = xy$: adds pulls $-\\eta\\lambda x$, $-\\eta\\lambda y$ toward 0." },
    "MWU in a two-route congestion game": { m: "Each route's share grows if its cost is low, exponentially in the cost difference.", s: "$x$ share on route 1; $c_1, c_2$ route costs; $\\eta$ step size.", e: "$\\eta = 2$, $x = 0.5$: new $x = 0.731$." },
    "Stability of the congestion equilibrium": { m: "The equilibrium is stable when the map's slope there is between −1 and 1.", s: "$x^*$ equilibrium share; $a, b$ cost slopes ($c_1 = ax$, $c_2 = b(1-x)$).", e: "$a = 1$, $b = 2$: slope $1 - 2\\eta/3$, stable for $\\eta &lt; 3$." },
    "Contraction": { m: "A map that brings every pair of points closer by a fixed factor.", s: "$\\rho$ contraction factor.", e: "$F(x) = 0.5x + 3$, $\\rho = 0.5$." },
    "Strong monotonicity": { m: "Players' gradients always push them back toward each other with minimum strength μ.", s: "$\\omega$ pseudo-gradient; $\\mu$ monotonicity constant.", e: "Cournot ($b = 1$): $\\mu = 1$." },
    "Contraction step-size bound": { m: "Gradient play is a contraction for small enough steps, with a guaranteed rate.", s: "$L$ Lipschitz constant; $\\mu$ monotonicity; $\\rho$ rate.", e: "$\\mu = 1$, $L = 3$, $\\eta = 0.1$: $\\rho = 0.943$." },
    "QR method for Lyapunov spectra": { m: "Push several directions with the Jacobian, re-orthogonalize each step, and average the log stretch factors.", s: "$Q$ orthonormal directions; $R$ upper-triangular stretches; $N$ steps.", e: "Cournot $g = 2.7$: (0.354, −0.786)." },
    "Sum of Lyapunov exponents": { m: "All exponents together equal the average rate of volume change.", s: "$\\det J$ Jacobian determinant.", e: "$J = \\mathrm{diag}(2, 0.25)$: sum $\\ln 0.5$." },
    "Newton correction step": { m: "Improve a guess of the fixed point using the local slope.", s: "$J$ Jacobian; $F$ the map; $I$ identity.", e: "$F = 2.6x(1-x)$ from 0.6: 0.6158 (exact 0.6154)." },
    "Flip curve with inertia": { m: "The inertia needed to stop the flip instability at a given learning speed.", s: "$\\kappa$ inertia; $\\alpha(a - c)$ learning speed.", e: "Speed 4: $\\kappa = 0.5$." },
    "Basin of attraction": { m: "All starting points whose learning path approaches the attractor.", s: "$\\mathcal A$ attractor; $x_0$ starting point.", e: "Logit coordination, $\\beta = 3$: basin of A is $p &gt; 0.5$." },
    "Basin stability": { m: "Probability that the system returns to the good outcome after a random shock.", s: "$\\mathcal B$ basin; shock drawn from a chosen distribution.", e: "From $p = 0.929$, shocks up to 0.3: 100%." },
    "Three-part toolbox structure": { m: "Combine any game with any learning rule to get a map, then apply generic analysis tools.", s: "$F$ the map; $\\theta$ parameters.", e: "Cournot + gradient play → logistic-type map → bifurcation diagram." }
  };
  if (window.FX) for (var k in add) FX[k] = add[k];
})();
