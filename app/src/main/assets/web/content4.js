/* Strategic Chaos Steps — new Module 11 (proving convergence) and Module 13 (computational methods). */

MODULES.push({
  id: "z2", title: "Proving convergence", icon: "✅",
  intro: "Tools that guarantee learning settles: Lyapunov functions, game decompositions, time averages versus last iterates, and contraction.",
  lessons: [
    { id: "z2l1", title: "Lyapunov functions for learning",
      widget: "nx_lyapfn", widgetOpts: {},
      body: R`
<h3>Proving, not just simulating</h3>
<p>Simulations show what happens for the parameters you tried. A <b>proof</b> covers all starting points and parameter ranges at once. The main tool is a <b>Lyapunov function</b> $V(x)$: a quantity that, like an energy, can only go down along learning trajectories.</p>
<p>If $V(x) \ge 0$, $V(x^*) = 0$, and $\dot V &lt; 0$ whenever $x \ne x^*$, then every trajectory converges to $x^*$. (For maps: $V(x(t+1)) &lt; V(x(t))$.) This is control engineering's standard stability tool, and it works for learning too.</p>

<h3>1. Potential games: the potential is the Lyapunov function</h3>
<p>In a potential game, every player's improvement raises the potential $\Phi$ by the same amount. So under any learning rule that only makes improving moves (better-response dynamics, replicator dynamics, small gradient steps), $\Phi$ rises along the path:</p>
<p>$$\frac{d}{dt}\Phi\big(x(t)\big) \ge 0$$</p>
<p>with equality only at rest points. $V = \Phi_{\max} - \Phi$ is then a Lyapunov function, and learning converges to the set of rest points (Nash equilibria). For gradient flow, $\dot\Phi = \|\nabla\Phi\|^2$, the squared slope.</p>
<p><b>Example.</b> In the two-road congestion game of Module 2, moving from "both on A" ($\Phi = -25$) to "one on each" ($\Phi = -20$) raised $\Phi$ by 5. No improving move ever lowers $\Phi$, and $\Phi$ has a maximum, so improvement must stop.</p>

<h3>2. Zero-sum games: a conserved quantity</h3>
<p>For replicator dynamics in RPS-type games with interior equilibrium $x^*$, use the KL divergence $V(x) = D_{KL}(x^*\|x) = \sum_i x_i^*\ln\frac{x_i^*}{x_i}$. A short calculation gives</p>
<p>$$\dot V = -\big(x^{*\top}Ax - x^\top Ax\big)$$</p>
<p>For RPS with tie payoff ε (so $A = A_0 + \varepsilon I$ with $A_0$ the standard zero-sum matrix), $x^{*\top}A_0 x = 0$ and $x^\top A_0x = 0$, leaving</p>
<p>$$\dot V = \varepsilon\Big(\sum_i x_i^2 - \tfrac13\Big)$$</p>
<p>Since $\sum_i x_i^2 \ge \frac13$ (with equality only at the centre), the sign of $\dot V$ is the sign of ε:</p>
<table class="tbl"><tr><th>ε</th><th>$\dot V$</th><th>Meaning</th></tr>
<tr><td>&lt; 0</td><td>&lt; 0</td><td>$V$ is a Lyapunov function: converges to the centre</td></tr>
<tr><td>= 0</td><td>0</td><td>$V$ is conserved: closed cycles</td></tr>
<tr><td>&gt; 0</td><td>&gt; 0</td><td>$V$ grows: drift to the edges</td></tr></table>
<p><b>Numbers.</b> At $x = (0.5, 0.3, 0.2)$: $\sum x_i^2 = 0.38$, so $\dot V = 0.047\varepsilon$. With $\varepsilon = -0.5$: $\dot V = -0.023$; the divergence (0.070 here) decreases.</p>

<h3>3. Stable (monotone) games</h3>
<p>A game is <b>stable</b> (Hofbauer and Sandholm 2009) if $(x - y)^\top\big(A(x - y)\big) \le 0$ for all $x, y$: payoffs always favour moving back toward others. Then the KL divergence to the equilibrium is a Lyapunov function for many dynamics, including replicator, logit and best-response dynamics. Strictly stable games converge.</p>

<h3>How to find one</h3>
<ul><li>Try the potential (if the game has one).</li>
<li>Try a distance to the equilibrium: squared Euclidean distance for gradient dynamics, KL divergence for replicator and MWU-type dynamics.</li>
<li>For linear(ized) dynamics, solve the Lyapunov equation $J^\top PJ - P = -Q$ for a positive definite $P$, and use $V = z^\top Pz$.</li></ul>
<p class="key">A Lyapunov function proves convergence for all starts. Potential games use the potential; zero-sum and stable games use the KL divergence to the equilibrium, which shrinks, stays constant or grows depending on the game.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Lyapunov function: positive, zero at $x^*$, decreasing along trajectories.</li>
<li>Potential games: $\Phi$ rises under improving dynamics.</li>
<li>RPS replicator: $\dot D_{KL} = \varepsilon(\sum x_i^2 - \frac13)$.</li>
<li>Stable games: KL divergence decreases for many learning rules.</li></ul></div>`,
      formulas: [
        { name: "Lyapunov condition", tex: R`V(x) \ge 0,\quad V(x^*) = 0,\quad \dot V(x) < 0\ \ (x \ne x^*)` },
        { name: "KL divergence change in RPS", tex: R`\frac{d}{dt}D_{KL}(x^*\|x) = \varepsilon\Big(\sum_i x_i^2 - \tfrac13\Big)` },
        { name: "Potential increases under gradient flow", tex: R`\dot\Phi = \|\nabla\Phi\|^2 \ge 0` }
      ],
      quiz: [
        { q: "In RPS with tie payoff ε = 0.3, how does the KL divergence to the centre change under replicator dynamics?", options: ["It decreases", "It stays constant", "It increases", "It oscillates"], a: 2, why: "dV/dt = ε(Σx² − 1/3) ≥ 0 when ε > 0, so learning drifts outward." },
        { q: "What serves as a Lyapunov function in a potential game?", options: ["The payoff of player 1", "The potential (or its distance from the maximum)", "The KL divergence only", "Nothing"], a: 1, why: "Every improving move raises Φ, so Φ_max − Φ decreases." },
        { q: "Why is a Lyapunov proof stronger than a simulation?", options: ["It is faster", "It covers every starting point at once", "It uses less memory", "It is not stronger"], a: 1, why: "A decreasing V guarantees convergence for all initial conditions in its region." }
      ] },

    { id: "z2l2", title: "Decomposing games: what drives learning",
      body: R`
<h3>Every game is a mixture</h3>
<p>Module 2 noted that games have a "climbing" part and a "rotating" part. This lesson makes the split exact in three ways.</p>

<h3>1. Common interest + zero-sum (two-player matrix games)</h3>
<p>Any two-player game with payoff matrices $(A, B)$ splits as</p>
<p>$$(A, B) = \Big(\tfrac{A + B}{2},\ \tfrac{A + B}{2}\Big) + \Big(\tfrac{A - B}{2},\ -\tfrac{A - B}{2}\Big)$$</p>
<p>The first part is a <b>common-interest</b> game (both get the same payoff: pure cooperation); the second is <b>zero-sum</b> (pure conflict).</p>
<p><b>Example.</b> $A = \begin{pmatrix} 3 &amp; 0 \\ 1 &amp; 2 \end{pmatrix}$, $B = \begin{pmatrix} 1 &amp; 2 \\ 3 &amp; 0 \end{pmatrix}$.</p>
<ul><li>Common part: $\frac{A + B}{2} = \begin{pmatrix} 2 &amp; 1 \\ 2 &amp; 1 \end{pmatrix}$ for both. Here only the column matters (left column is better for both).</li>
<li>Zero-sum part: $\frac{A - B}{2} = \begin{pmatrix} 1 &amp; -1 \\ -1 &amp; 1 \end{pmatrix}$ for the row player and its negative for the column player: Matching Pennies.</li></ul>
<p>So this game is "Matching Pennies plus a shared preference for the left column". The common part pulls both players toward the left column; the Matching Pennies part makes the row player chase the column player around. When the zero-sum part is large compared with the differences inside the common part, as here (entries ±1 versus a gap of 1 between columns), rotation is strong and learning tends to cycle or spiral slowly.</p>

<h3>2. Potential + harmonic (finite games)</h3>
<p>Candogan, Menache, Ozdaglar and Parrilo (2011) decomposed any finite game into a <b>potential</b> part, a <b>harmonic</b> part (a generalization of zero-sum cycling, like RPS), and a non-strategic part that does not affect incentives. Potential parts make learning converge; harmonic parts make it cycle. A game "close" to a potential game (small harmonic part) has learning that converges near the potential game's equilibria.</p>

<h3>3. Potential + Hamiltonian (continuous games)</h3>
<p>For smooth games, split the game Jacobian (Module 5):</p>
<p>$$H = S + A, \qquad S = \tfrac12(H + H^\top),\quad A = \tfrac12(H - H^\top)$$</p>
<p>Balduzzi et al. (2018) called the $S$ part "potential" and the $A$ part "Hamiltonian". If $A = 0$ everywhere, the game is a potential game and gradient play is gradient ascent. If $S = 0$, it is a Hamiltonian game: gradient play conserves $\frac12\|\omega\|^2$ (the squared gradient size), so it circles.</p>
<p><b>Symplectic gradient adjustment (SGA).</b> Write the simultaneous update as $z \leftarrow z - \eta\,\xi(z)$, where $\xi$ stacks each player's descent direction, and let $A$ be the antisymmetric part of the Jacobian of $\xi$. SGA replaces $\xi$ by $\xi + \lambda A^\top\xi$. For the pure-rotation game $f = xy$ (player 1 minimizes over $x$, player 2 maximizes over $y$): $\xi = (y, -x)$ and $A = \begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}$, so $A^\top\xi = (x, y)$. The adjusted update is $x \leftarrow x - \eta(y + \lambda x)$, $y \leftarrow y + \eta(x - \lambda y)$: the extra terms $-\eta\lambda x$ and $-\eta\lambda y$ pull both players toward the equilibrium, turning circles into inward spirals. The adjustment uses only first-order information and leaves potential games unchanged ($A = 0$).</p>

<h3>Using decompositions in research</h3>
<table class="tbl"><tr><th>Question</th><th>Decomposition answer</th></tr>
<tr><td>Will learning likely converge?</td><td>Compare the sizes of the potential and rotational parts</td></tr>
<tr><td>How to redesign the game?</td><td>Add common-interest components (shared rewards) to shrink rotation's relative size</td></tr>
<tr><td>How to adjust the algorithm?</td><td>Correct for the rotational part (SGA, optimism)</td></tr></table>
<p class="key">Every game is a sum of a convergence-friendly part (common interest, potential) and a rotation-causing part (zero-sum, harmonic, Hamiltonian). Their balance predicts learning, and both game design and algorithm design can shift it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Two-player games: $(A, B)$ = common-interest part + zero-sum part.</li>
<li>Finite games: potential + harmonic + non-strategic (Candogan et al. 2011).</li>
<li>Smooth games: Jacobian $H = S + A$ (potential + Hamiltonian).</li>
<li>Shared rewards or SGA reduce the effect of the rotational part.</li></ul></div>`,
      formulas: [
        { name: "Common-interest / zero-sum split", tex: R`(A,B) = \Big(\tfrac{A+B}{2},\tfrac{A+B}{2}\Big) + \Big(\tfrac{A-B}{2},-\tfrac{A-B}{2}\Big)` },
        { name: "Symplectic gradient adjustment", tex: R`\tilde\xi = \xi + \lambda\,A^\top\xi` }
      ],
      quiz: [
        { q: "What is the zero-sum part of a two-player game (A, B)?", options: ["(A + B)/2 for both", "((A − B)/2, −(A − B)/2)", "A − B for both", "(A, −A)"], a: 1, why: "The zero-sum part gives (A − B)/2 to the row player and its negative to the column player." },
        { q: "In a Hamiltonian game (S = 0), what does simultaneous gradient flow do?", options: ["Converges", "Circles around the equilibrium", "Diverges to infinity immediately", "Stops"], a: 1, why: "The squared gradient size is conserved, so trajectories circle." },
        { q: "How can a platform make learning in a game more likely to converge?", options: ["Increase the zero-sum part", "Add common-interest components such as shared rewards", "Remove all payoffs", "Make players faster"], a: 1, why: "A larger common-interest (potential) part strengthens the climbing force relative to rotation." }
      ] },

    { id: "z2l3", title: "Chaos with correct averages: last iterate versus time average",
      widget: "nx_congestion", labName: "Chaotic congestion lab", widgetOpts: {},
      body: R`
<h3>Two kinds of convergence</h3>
<p>No-regret algorithms such as multiplicative weights come with strong guarantees, but about <b>averages</b>: the time-average of play converges to an equilibrium (in zero-sum games) or to a coarse correlated equilibrium (in general games). The <b>last iterate</b>, today's actual strategy, may do something completely different. This lesson shows how different.</p>

<h3>A congestion game with two routes</h3>
<p>A large population of drivers chooses between two routes. If a fraction $x$ uses route 1, its travel cost is $c_1 = x$, and route 2 costs $c_2 = 2(1 - x)$ (route 2 is more sensitive to crowding). The equilibrium makes costs equal: $x^* = 2(1 - x^*)$, so $x^* = 2/3$.</p>
<p>Drivers learn by multiplicative weights on costs, with step size $\eta$ (how strongly they react to yesterday's costs):</p>
<p>$$x(t+1) = \frac{x\,e^{-\eta c_1}}{x\,e^{-\eta c_1} + (1 - x)\,e^{-\eta c_2}}$$</p>
<p>This is a potential game, the "nicest" kind. Small steps converge. But Chotibut, Falniowski, Misiurewicz and Piliouras (2020) showed that large steps produce period doubling and Li–Yorke chaos.</p>

<h3>Stability of the equilibrium</h3>
<p>Differentiating the map at $x^*$ gives slope $1 - \eta\,x^*(1 - x^*)(1 + 2) = 1 - \eta \cdot \frac29 \cdot 3 = 1 - \frac{2\eta}{3}$. Stability needs $|1 - 2\eta/3| &lt; 1$, so</p>
<p>$$\eta &lt; 3$$</p>
<table class="tbl"><tr><th>Step $\eta$</th><th>Day-to-day behaviour</th><th>Lyapunov exponent</th><th>Time-average of $x$</th></tr>
<tr><td>2</td><td>Converges to 2/3</td><td>negative</td><td>0.667</td></tr>
<tr><td>3.5</td><td>2-cycle</td><td>−1.6</td><td>0.667</td></tr>
<tr><td>4.5</td><td>4-cycle</td><td>−0.18</td><td>0.667</td></tr>
<tr><td>5.5</td><td>Chaos</td><td>+0.32</td><td>0.667</td></tr>
<tr><td>6</td><td>Chaos</td><td>+0.34</td><td>0.667</td></tr>
<tr><td>7</td><td>3-cycle (window)</td><td>−1.9</td><td>0.667</td></tr></table>
<p class="muted small">Values computed numerically (20,000 steps after a 3,000-step transient).</p>
<p>The striking column is the last one: in every regime, including chaos, the <b>time-average equals the equilibrium</b> exactly. Chotibut et al. proved this. An analyst who only looks at averages would conclude "learning works perfectly", while drivers experience wildly fluctuating traffic every day.</p>

<h3>Why it matters</h3>
<ul><li><b>Efficiency:</b> the average travel cost under chaos is <b>higher</b> than at equilibrium, because costs are convex: fluctuating around the equilibrium costs more on average than sitting at it. Price-of-anarchy bounds that assume equilibrium can be too optimistic.</li>
<li><b>Experience:</b> volatility itself has costs (planning, fairness, safety).</li>
<li><b>Guarantees:</b> "no-regret" and "converges in average" are weak promises about what users experience.</li></ul>
<p class="key">Even in a simple potential game, aggressive learning can be chaotic day to day while its time-average sits exactly at the equilibrium. Always check last-iterate behaviour, not only averages.</p>
<p>The lab draws the bifurcation diagram of route-1 usage against the step size, together with the time-average.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>No-regret guarantees concern time-averages, not the last iterate.</li>
<li>Two-route MWU: equilibrium $x^* = 2/3$, stable only for $\eta &lt; 3$.</li>
<li>Larger η: period doubling and chaos (Chotibut et al. 2020).</li>
<li>Time-averages stay at the equilibrium even under chaos; average cost rises.</li></ul></div>`,
      formulas: [
        { name: "MWU in a two-route congestion game", tex: R`x(t+1) = \frac{x\,e^{-\eta c_1(x)}}{x\,e^{-\eta c_1(x)} + (1-x)\,e^{-\eta c_2(x)}}` },
        { name: "Stability of the congestion equilibrium", tex: R`\big|1 - \eta\,x^*(1-x^*)(a+b)\big| < 1` }
      ],
      quiz: [
        { q: "In the two-route game with c₁ = x and c₂ = 2(1 − x), what is the equilibrium share on route 1?", options: ["1/2", "2/3", "1/3", "1"], a: 1, why: "Equal costs: x = 2(1 − x) gives x = 2/3." },
        { q: "What happens to the time-average of route-1 usage when learning becomes chaotic?", options: ["It drifts away from 2/3", "It stays at the equilibrium 2/3", "It becomes zero", "It oscillates"], a: 1, why: "Chotibut et al. proved the time-average converges to the equilibrium even under chaos." },
        { q: "Why is the average travel cost higher under chaotic learning than at equilibrium?", options: ["Drivers take longer routes on purpose", "Costs are convex, so fluctuations around the equilibrium raise the average cost", "The equilibrium changes", "It is not higher"], a: 1, why: "For convex costs, the average of costs over fluctuating states exceeds the cost at the average state." }
      ] },

    { id: "z2l4", title: "Contraction and monotone games",
      body: R`
<h3>A strong, simple guarantee</h3>
<p>A map $F$ is a <b>contraction</b> if it brings any two points closer by at least a fixed factor $\rho &lt; 1$:</p>
<p>$$\|F(x) - F(y)\| \le \rho\,\|x - y\| \quad \text{for all } x, y$$</p>
<p>Then (Banach's fixed point theorem) $F$ has exactly one fixed point, and iteration converges to it from <b>every</b> start, with error shrinking like $\rho^t$. For learning, a contraction gives uniqueness of the equilibrium and global convergence in one statement.</p>

<h3>Monotone games</h3>
<p>A continuous game is <b>strongly monotone</b> with constant $\mu &gt; 0$ if its pseudo-gradient $\omega$ (the stacked gradients of all players, Module 5) satisfies</p>
<p>$$(x - y)^\top\big(\omega(x) - \omega(y)\big) \le -\mu\,\|x - y\|^2$$</p>
<p>This is Rosen's diagonal strict concavity with a margin. If $\omega$ is also $L$-Lipschitz ($\|\omega(x) - \omega(y)\| \le L\|x - y\|$), then plain gradient play $x(t+1) = x + \eta\,\omega(x)$ is a contraction whenever</p>
<p>$$\eta &lt; \frac{2\mu}{L^2}, \qquad \rho = \sqrt{1 - 2\eta\mu + \eta^2L^2}$$</p>
<p><b>Derivation.</b> $\|F(x) - F(y)\|^2 = \|x - y\|^2 + 2\eta(x - y)^\top(\omega(x) - \omega(y)) + \eta^2\|\omega(x) - \omega(y)\|^2 \le (1 - 2\eta\mu + \eta^2L^2)\|x - y\|^2$.</p>

<h3>Example: Cournot with plain gradient play</h3>
<p>For Cournot with $b = 1$, $\omega = (a - c - 2q_1 - q_2,\ a - c - 2q_2 - q_1)$, whose Jacobian $H = \begin{pmatrix} -2 &amp; -1 \\ -1 &amp; -2 \end{pmatrix}$ is symmetric with eigenvalues −3 and −1. So $\mu = 1$ and $L = 3$.</p>
<ul><li>Contraction bound: $\eta &lt; 2\mu/L^2 = 2/9 \approx 0.22$.</li>
<li>With $\eta = 0.1$: $\rho = \sqrt{1 - 0.2 + 0.09} = \sqrt{0.89} = 0.943$: errors shrink at least 5.7% per step, from any start.</li>
<li>The exact linear stability limit is $|1 - 3\eta| &lt; 1$, i.e. $\eta &lt; 2/3$.</li></ul>
<p>The contraction bound (0.22) is <b>conservative</b> compared with the exact local limit (0.67), but it is <b>global</b> (any start) and robust (any game with the same $\mu$ and $L$). Sufficient conditions trade sharpness for generality: a typical theme in proofs.</p>
<table class="tbl"><tr><th>Approach</th><th>What it gives</th><th>Strength</th><th>Weakness</th></tr>
<tr><td>Eigenvalues at equilibrium</td><td>Exact local threshold</td><td>Sharp</td><td>Local only</td></tr>
<tr><td>Lyapunov function</td><td>Global convergence</td><td>Strong</td><td>Must be found</td></tr>
<tr><td>Contraction / monotonicity</td><td>Uniqueness + global convergence + rate</td><td>Simple to check</td><td>Often conservative</td></tr></table>

<h3>Contraction with weights</h3>
<p>Sometimes a map is not a contraction in the ordinary distance but is one in a weighted distance $\|x\|_P = \sqrt{x^\top Px}$. Finding a good $P$ (a "contraction metric") can sharpen the bound a lot, and searching for such metrics numerically (with linear matrix inequalities) is an active research topic, especially for networked learning where $P$ can follow the network structure.</p>
<p class="key">Strongly monotone games with Lipschitz gradients make gradient play a contraction for $\eta &lt; 2\mu/L^2$: a unique equilibrium, convergence from every start, and a guaranteed rate, at the cost of conservative step sizes.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Contraction: $\|F(x) - F(y)\| \le \rho\|x - y\|$ with $\rho &lt; 1$.</li>
<li>Strong monotonicity $\mu$ + Lipschitz $L$ ⇒ contraction for $\eta &lt; 2\mu/L^2$.</li>
<li>Cournot ($b = 1$): $\mu = 1$, $L = 3$, bound 0.22 vs exact local limit 0.67.</li>
<li>Weighted metrics can sharpen the bound.</li></ul></div>`,
      formulas: [
        { name: "Contraction", tex: R`\|F(x) - F(y)\| \le \rho\,\|x - y\|,\quad \rho < 1` },
        { name: "Strong monotonicity", tex: R`(x-y)^\top\big(\omega(x)-\omega(y)\big) \le -\mu\|x-y\|^2` },
        { name: "Contraction step-size bound", tex: R`\eta < \frac{2\mu}{L^2},\qquad \rho = \sqrt{1 - 2\eta\mu + \eta^2L^2}` }
      ],
      quiz: [
        { q: "A game has μ = 2 and L = 4. Below what step size is plain gradient play guaranteed to contract?", options: ["0.125", "0.25", "0.5", "1"], a: 1, why: "η < 2μ/L² = 4/16 = 0.25." },
        { q: "What does a contraction guarantee that a local eigenvalue test does not?", options: ["Faster convergence near the equilibrium", "Convergence from every starting point and a unique equilibrium", "Chaos", "Nothing more"], a: 1, why: "Banach's theorem gives a unique fixed point and global convergence." },
        { q: "For Cournot with b = 1, the contraction bound is 0.22 but the exact local limit is 0.67. Why the difference?", options: ["One is wrong", "The contraction bound is a sufficient global condition, so it is conservative", "Rounding error", "Different games"], a: 1, why: "Sufficient conditions that hold everywhere and for whole classes of games are usually more cautious." }
      ] }
  ]
});

MODULES.push({
  id: "z3", title: "Computational methods", icon: "🧮",
  intro: "Numerical tools for research: full Lyapunov spectra, continuation and two-parameter stability charts, basins of attraction, and reproducible toolboxes.",
  lessons: [
    { id: "z3l1", title: "Computing the full Lyapunov spectrum",
      body: R`
<h3>From one exponent to all of them</h3>
<p>The Benettin method (Module 4) gives the largest exponent $\lambda_1$. An $n$-player (or $n$-variable) learning map has $n$ exponents $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$, one for each direction in which a small ball of starting points is stretched or squeezed. The full spectrum tells you more: how chaotic, how dissipative, and how complex the attractor is.</p>

<h3>The QR method</h3>
<p>Follow $n$ tangent vectors at once, stored as the columns of a matrix $Q$. Each step, push them with the Jacobian and re-orthogonalize with a QR decomposition:</p>
<p>$$J(x_t)\,Q_t = Q_{t+1}R_t, \qquad \lambda_k = \frac1N\sum_t\ln|R_t^{(kk)}|$$</p>
<ul><li>$Q_{t+1}$ has orthonormal columns (fresh, independent directions).</li>
<li>$R_t$ is upper triangular; its diagonal entries are the stretch factors along each successive direction.</li>
<li>Averaging the logs of the diagonal entries gives the exponents, already sorted.</li></ul>
<p>In Python: <code>Q, R = np.linalg.qr(J(x) @ Q)</code>, then accumulate <code>np.log(np.abs(np.diag(R)))</code>.</p>
<p><b>A built-in check:</b> the exponents must add up to the average of $\ln|\det J|$, the average rate of volume change.</p>
<p>$$\sum_k\lambda_k = \Big\langle \ln|\det J(x_t)|\Big\rangle$$</p>

<h3>Example: the Cournot duopoly at $g = 2.7$</h3>
<p>Running the QR method (60,000 steps after a 2,000-step transient) gives</p>
<p>$$\lambda_1 \approx +0.354, \qquad \lambda_2 \approx -0.786$$</p>
<p>and their sum $-0.432$ matches the average $\ln|\det J|$. Two observations:</p>
<ul><li>$\lambda_1 = 0.354$ is exactly the Lyapunov exponent of the logistic map at $r = 1 + g = 3.7$. The chaotic attractor lies on the diagonal $q_1 = q_2$ (Module 7): the firms are <b>synchronized</b>, both following the same chaotic logistic path.</li>
<li>$\lambda_2 = -0.786$ is the <b>transverse</b> exponent: it measures whether small differences between the firms shrink. Negative means the synchronized chaos is stable: identical firms stay identical even while chaotic.</li></ul>

<h3>Transverse exponents and blowout</h3>
<p>Whenever a symmetric game has a symmetric (synchronized) attractor, split the spectrum into exponents <b>along</b> the symmetric set and <b>across</b> it. If the transverse exponent becomes positive as a parameter changes, the synchronized state breaks apart: a <b>blowout bifurcation</b>. Just before it, trajectories show <b>on–off intermittency</b>: long synchronized stretches with sudden bursts of desynchronization. This is a useful model of competitors that usually behave alike and occasionally diverge.</p>

<h3>The Kaplan–Yorke dimension, with care</h3>
<p>The Kaplan–Yorke formula $D_{KY} = k + \sum_{i \le k}\lambda_i/|\lambda_{k+1}|$ estimates attractor dimension for typical systems. Applied blindly to the Cournot case it gives $1 + 0.354/0.786 = 1.45$, but the attractor lies on a line, so its true dimension is at most 1. The formula assumes no special invariant sets such as the symmetric diagonal. In symmetric learning games, compute dimensions on the invariant set separately.</p>
<table class="tbl"><tr><th>Spectrum pattern (2D map)</th><th>Meaning</th></tr>
<tr><td>(−, −)</td><td>Stable fixed point or cycle</td></tr>
<tr><td>(0, −)</td><td>Quasi-periodic motion or bifurcation point</td></tr>
<tr><td>(+, −) with sum &lt; 0</td><td>Dissipative chaos (strange attractor)</td></tr>
<tr><td>(+, −) with sum = 0</td><td>Conservative (area-preserving) chaos</td></tr></table>
<p class="key">The QR method computes all Lyapunov exponents; their sum must match the average log-determinant. In symmetric games, separate exponents along and across the synchronized set; a positive transverse exponent breaks synchrony.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>QR method: $JQ_t = Q_{t+1}R_t$; exponents are averages of $\ln|R^{(kk)}|$.</li>
<li>Check: $\sum\lambda_k = \langle\ln|\det J|\rangle$.</li>
<li>Cournot at $g = 2.7$: (0.354, −0.786); chaos on the synchronized diagonal.</li>
<li>Transverse exponents decide whether synchrony survives; KY dimension needs care with symmetry.</li></ul></div>`,
      formulas: [
        { name: "QR method for Lyapunov spectra", tex: R`J(x_t)\,Q_t = Q_{t+1}R_t,\qquad \lambda_k = \frac1N\sum_t \ln\big|R_t^{(kk)}\big|` },
        { name: "Sum of Lyapunov exponents", tex: R`\sum_k \lambda_k = \big\langle \ln|\det J(x_t)| \big\rangle` }
      ],
      quiz: [
        { q: "A 2D learning map has exponents (0.2, −0.5). What kind of behaviour is this?", options: ["Stable cycle", "Dissipative chaos", "Conservative chaos", "Quasi-periodic"], a: 1, why: "One positive exponent and a negative sum: chaos on a strange attractor." },
        { q: "What must the sum of all Lyapunov exponents equal?", options: ["Zero always", "The average of ln|det J| along the orbit", "λ₁", "The number of players"], a: 1, why: "The sum measures the average rate of volume change, given by the Jacobian determinant." },
        { q: "In a symmetric duopoly with chaotic synchronized outputs, what does a positive transverse exponent mean?", options: ["Stronger synchrony", "The synchronized state breaks apart (blowout)", "Convergence to Nash", "Nothing"], a: 1, why: "Differences between the firms grow, so they desynchronize." }
      ] },

    { id: "z3l2", title: "Continuation and two-parameter stability charts",
      widget: "nx_chart", labName: "Two-parameter stability chart", widgetOpts: {},
      body: R`
<h3>Following equilibria as parameters change</h3>
<p>Bifurcation diagrams by brute force (Module 4) show attractors but miss unstable branches and can be slow. <b>Numerical continuation</b> follows a fixed point as a parameter changes, tracks its eigenvalues, and stops exactly where a bifurcation happens.</p>
<ol><li>Start from a known fixed point $x_0^*$ at parameter $\theta_0$.</li>
<li><b>Predict:</b> step the parameter to $\theta_1 = \theta_0 + \Delta\theta$ and guess $x_1^* \approx x_0^*$ (or use the tangent direction).</li>
<li><b>Correct:</b> solve $F(x; \theta_1) - x = 0$ by Newton's method: $x \leftarrow x - (J - I)^{-1}(F(x) - x)$.</li>
<li>Compute the eigenvalues of $J$ at the new point. If one crosses $+1$, $-1$ or the unit circle between steps, locate the crossing precisely (by bisection) and record the bifurcation.</li>
<li>Repeat.</li></ol>
<p>Software such as MatCont, AUTO and BifurcationKit.jl automates this, including following cycles and switching branches.</p>

<h3>Two-parameter charts</h3>
<p>Most research questions involve two knobs: learning speed and inertia, speed and delay, speed and network coupling. A <b>two-parameter stability chart</b> colours each point of the parameter plane by the long-run behaviour (converge, period 2, period 4, chaos, collapse). Bifurcation points from continuation become <b>curves</b> in the plane.</p>
<p><b>Example: Cournot learning with inertia.</b> The flip curve is where $(1 - \kappa)\alpha(a - c) = 2$:</p>
<p>$$\kappa = 1 - \frac{2}{\alpha(a - c)}$$</p>
<table class="tbl"><tr><th>$\alpha(a - c)$</th><th>Flip boundary $\kappa$</th><th>Fastest-convergence curve $\kappa^* = 1 - 1.5/\alpha(a-c)$</th></tr>
<tr><td>2.0</td><td>0</td><td>0.25</td></tr>
<tr><td>2.5</td><td>0.20</td><td>0.40</td></tr>
<tr><td>3.0</td><td>0.33</td><td>0.50</td></tr>
<tr><td>4.0</td><td>0.50</td><td>0.625</td></tr></table>
<p>Above the curve: convergence. Below it: cycles and chaos, organized in tongues and cascades that mirror the one-parameter diagram. The chart turns a policy question ("how much inertia do these firms need?") into reading a map.</p>

<h3>Example: speed and delay</h3>
<p>From Module 8, the boundary for delay $d$ is $g = 2\sin(\pi/(2(2d + 1)))$. On a chart with $g$ across and $d$ up, the stable region shrinks quickly with delay: 2, 1, 0.62, 0.45, … Combining both charts tells a designer which combinations of speed, inertia and information delay are safe.</p>

<h3>Good practice</h3>
<ul><li>Overlay analytical curves on numerical charts: agreement is your anchor.</li>
<li>Use colour scales that distinguish periods clearly; mark collapse/infeasible regions.</li>
<li>Report grid resolution, transient length and starting points.</li>
<li>Where several attractors coexist, show charts for more than one starting point.</li></ul>
<p class="key">Continuation tracks fixed points and their eigenvalues to find bifurcations exactly; two-parameter charts turn those bifurcations into curves that show safe operating regions for pairs of design knobs.</p>
<p>The lab draws the speed–inertia chart for Cournot learning with the analytical flip curve overlaid.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Continuation: predict, correct with Newton, check eigenvalues, repeat.</li>
<li>Bifurcations become curves in two-parameter charts.</li>
<li>Cournot with inertia: flip curve $\kappa = 1 - 2/\alpha(a - c)$.</li>
<li>Overlay analytical curves; report grids and starting points.</li></ul></div>`,
      formulas: [
        { name: "Newton correction step", tex: R`x \leftarrow x - \big(J(x) - I\big)^{-1}\big(F(x) - x\big)` },
        { name: "Flip curve with inertia", tex: R`\kappa = 1 - \frac{2}{\alpha(a-c)}` }
      ],
      quiz: [
        { q: "What does the Newton step in continuation solve?", options: ["The Lyapunov exponent", "F(x) − x = 0, the fixed-point equation", "The eigenvalues", "The bifurcation diagram"], a: 1, why: "Continuation corrects the predicted point onto the fixed point at the new parameter value." },
        { q: "On the speed–inertia chart, what is the flip boundary when α(a − c) = 4?", options: ["κ = 0.25", "κ = 0.5", "κ = 0.75", "κ = 1"], a: 1, why: "κ = 1 − 2/4 = 0.5." },
        { q: "Why overlay analytical curves on numerical stability charts?", options: ["For decoration", "Agreement anchors the numerics and convinces reviewers", "To hide errors", "It is required by law"], a: 1, why: "An analytical boundary that matches the numerics shows both are correct." }
      ] },

    { id: "z3l3", title: "Basins of attraction and multistability",
      widget: "nx_basin", labName: "Basin explorer", widgetOpts: {},
      body: R`
<h3>Where you start decides where you end</h3>
<p>Many learning systems have more than one attractor: two conventions in a coordination game, a good and a bad equilibrium, a stable equilibrium and a cycle, or a chaotic attractor and "collapse" (a player exiting). The <b>basin of attraction</b> of an attractor is the set of starting points that end up on it. Mapping basins answers practical questions: how robust is the good outcome to the starting conditions, and how large a shock pushes the system into the bad one?</p>

<h3>How to map a basin</h3>
<ol><li>Choose a grid of starting points (for example 200 × 200 in the strategy plane).</li>
<li>Iterate each one for a fixed time.</li>
<li>Classify the outcome (which equilibrium, cycle, chaos, or collapse) and colour the starting point.</li></ol>

<h3>Example 1: coordination with logit learning</h3>
<p>In the matching game of Module 8 with $\beta = 3$, the QREs are 0.071, 0.5 and 0.929; the middle one is unstable. Starting with $p &gt; 0.5$ leads to the A convention, $p &lt; 0.5$ to B. The basin boundary is the unstable QRE: simple and smooth. For two populations with different starts, the boundary is a curve in the plane.</p>

<h3>Example 2: Cournot learning near collapse</h3>
<p>For gradient learning at $\alpha(a - c) = 2.7$, starts in the square $0 &lt; q_1, q_2 &lt; 0.6$ (normalized units) either settle on the chaotic attractor or overshoot so far that an output becomes negative (collapse). A numerical scan gives:</p>
<table class="tbl"><tr><th>$\alpha(a - c)$</th><th>Share of starts that stay feasible</th></tr>
<tr><td>2.0</td><td>91%</td></tr>
<tr><td>2.5</td><td>84%</td></tr>
<tr><td>2.7</td><td>82%</td></tr>
<tr><td>2.8</td><td>80%</td></tr></table>
<p>Faster learning shrinks the safe basin, and its edges become ragged: starting points close to each other can have different fates. Very large initial outputs overshoot into negative values in one step.</p>

<h3>Fractal and riddled basins</h3>
<ul><li><b>Fractal boundaries</b> (see the Chaos Theory Steps app): near them, the outcome is unpredictable even when the final behaviour is simple, and better measurement helps only slowly.</li>
<li><b>Riddled basins:</b> in symmetric games with synchronized chaotic attractors, every neighbourhood of the attractor can contain points that escape. Then even a tiny perturbation can lead to the other outcome, a severe form of fragility (Alexander, Yorke, You and Kan 1992).</li></ul>

<h3>Measuring robustness</h3>
<ul><li><b>Basin size:</b> the share of plausible starts that reach the good outcome.</li>
<li><b>Basin stability</b> (Menck et al. 2013): the probability of returning to the good outcome after a random shock of given size.</li>
<li><b>Distance to the boundary:</b> the smallest shock that tips the system.</li></ul>
<p class="key">Basins show which outcomes are robust. Map them on a grid of starts; fast learning shrinks and roughens safe basins, and symmetric chaos can produce riddled basins where any small shock may change the outcome.</p>
<p>The basin explorer colours starting points for Cournot learning by their fate.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Basin = all starts that end on a given attractor.</li>
<li>Map basins with a grid of starts and outcome classification.</li>
<li>Cournot at 2.7: about 82% of starts in the test square stay feasible.</li>
<li>Fractal and riddled basins signal fragile outcomes; basin stability quantifies robustness.</li></ul></div>`,
      formulas: [
        { name: "Basin of attraction", tex: R`\mathcal B(\mathcal A) = \{x_0 : \operatorname{dist}\big(x(t), \mathcal A\big) \to 0\}` },
        { name: "Basin stability", tex: R`S_{\mathcal B} = \Pr\big(x_0 + \text{shock} \in \mathcal B(\mathcal A)\big)` }
      ],
      quiz: [
        { q: "What is the basin of attraction of an equilibrium?", options: ["The equilibrium itself", "All starting points whose learning path ends at it", "The set of all equilibria", "The unstable manifold"], a: 1, why: "It collects the initial conditions that converge to that attractor." },
        { q: "In the logit coordination game with β = 3, what separates the basins of the two conventions?", options: ["p = 0.071", "The unstable QRE at p = 0.5", "p = 0.929", "Nothing"], a: 1, why: "Starts above 0.5 go to A, below 0.5 to B; the unstable middle QRE is the boundary." },
        { q: "What is special about a riddled basin?", options: ["It is very large", "Every neighbourhood of the attractor contains points that go elsewhere", "It has a smooth boundary", "It only occurs in potential games"], a: 1, why: "Riddling means arbitrarily small perturbations can change the outcome." }
      ] },

    { id: "z3l4", title: "Reproducible research and toolbox design",
      body: R`
<h3>Why reproducibility matters here</h3>
<p>Claims about chaos depend on numerics: step sizes, transients, starting points, floating-point details. Two groups running "the same" model can disagree because of small undocumented choices. Reproducible code turns a paper's figures into something others can check and build on, and it is one of the strongest ways to become the reference in a niche.</p>

<h3>A reproducibility checklist</h3>
<table class="tbl"><tr><th>Item</th><th>What to do</th></tr>
<tr><td>Environment</td><td>Pin package versions (requirements file or environment file)</td></tr>
<tr><td>Randomness</td><td>Fix and report seeds for random starts, noise and random games</td></tr>
<tr><td>Parameters</td><td>Keep all parameters in one configuration file, saved with each result</td></tr>
<tr><td>Numerics</td><td>Report integrator, step size, transient length, iteration counts and tolerances</td></tr>
<tr><td>Figures</td><td>Generate every figure from a script, never by hand</td></tr>
<tr><td>Tests</td><td>Unit tests against analytical results (for example the Cournot flip at $g = 2$, $\lambda = \ln 2$ for the logistic map at $r = 4$)</td></tr>
<tr><td>Archiving</td><td>Release on GitHub and archive with a DOI (Zenodo) so the exact version can be cited</td></tr></table>

<h3>Designing a learning-dynamics toolbox</h3>
<p>A good toolbox separates the three parts of the course's model (Module 1):</p>
<ul><li><b>Games:</b> objects that return payoffs and gradients (matrix games, continuous games, network games).</li>
<li><b>Learning rules:</b> functions that turn a state and payoffs into the next state (replicator, MWU, Q-learning, gradient play, with inertia or delay as options).</li>
<li><b>Analysis:</b> generic tools that work on any combination: fixed points, Jacobians (analytical or automatic differentiation), eigenvalues, bifurcation diagrams, Lyapunov spectra (QR), basin maps, continuation, 0–1 tests.</li></ul>
<p>Then any new game or rule immediately gets every analysis tool for free. An open-source project such as your own <i>stratchaos</i> toolbox can follow exactly this structure.</p>

<h3>Benchmark problems</h3>
<p>Include standard test cases with known answers so users can verify the toolbox:</p>
<table class="tbl"><tr><th>Benchmark</th><th>Known result</th></tr>
<tr><td>Logistic map</td><td>Flip at $r = 3$; $\lambda = \ln 2$ at $r = 4$</td></tr>
<tr><td>Cournot gradient learning</td><td>Flip at $\alpha(a - c) = 2$; chaos from about 2.57</td></tr>
<tr><td>Zero-sum RPS replicator</td><td>Conserved product $x_1x_2x_3$; $\lambda_1 \approx 0$</td></tr>
<tr><td>Sato–Akiyama–Farmer RPS</td><td>Positive $\lambda_1$ for $\varepsilon_x = -\varepsilon_y = 0.5$ on chaotic orbits</td></tr>
<tr><td>Shapley game, fictitious play</td><td>Non-convergence with geometrically growing runs</td></tr>
<tr><td>Bilinear game $xy$</td><td>GDA radius × $\sqrt{1 + \eta^2}$ per step; extragradient converges</td></tr>
<tr><td>Two-route MWU</td><td>Flip at $\eta = 3$ (for $c_1 = x$, $c_2 = 2(1 - x)$); time-average 2/3</td></tr></table>

<h3>Documentation and teaching</h3>
<p>Write a short tutorial notebook for each benchmark, matching this course's lessons. Users learn faster, cite more, and contribute back. A methods paper describing the toolbox (and any new algorithm in it) makes the software citable in its own right.</p>
<p class="key">Reproducible research = pinned environments, seeds, configuration files, scripted figures, tests against analytical results and archived releases. A toolbox that separates games, rules and analysis, with benchmarks, becomes a community resource.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Pin versions, fix seeds, store parameters, script figures, archive with a DOI.</li>
<li>Test numerics against analytical anchors.</li>
<li>Structure toolboxes as games + learning rules + generic analysis.</li>
<li>Ship benchmarks with known answers and tutorial notebooks.</li></ul></div>`,
      formulas: [
        { name: "Three-part toolbox structure", tex: R`\text{game} \;+\; \text{learning rule} \;\Rightarrow\; x(t+1) = F(x(t);\theta) \;\Rightarrow\; \text{analysis}` }
      ],
      quiz: [
        { q: "Which practice best guards against irreproducible chaos claims?", options: ["Generating figures by hand", "Testing numerics against analytical results and reporting all numerical settings", "Using the largest possible step size", "Hiding parameters"], a: 1, why: "Analytical anchors and full reporting let others verify the claims." },
        { q: "Why separate games, learning rules and analysis tools in a toolbox?", options: ["To make code longer", "So every new game or rule automatically works with every analysis tool", "Because Python requires it", "To avoid testing"], a: 1, why: "A modular design multiplies the value of each component." },
        { q: "What is a good benchmark for testing a Lyapunov-exponent routine?", options: ["A random number generator", "The logistic map at r = 4, where λ = ln 2", "A constant sequence", "Real stock prices"], a: 1, why: "It has an exactly known exponent." }
      ] }
  ]
});
