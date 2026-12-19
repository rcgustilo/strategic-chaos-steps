/* Strategic Chaos Steps — new Module 8: noise, memory, delays and networks. Full lectures. */

MODULES.push({
  id: "z1", title: "Noise, delays and networks", icon: "🕸️",
  intro: "What changes when learning is noisy, when choices are soft, when information arrives late, and when players interact on a network.",
  lessons: [
    { id: "z1l1", title: "Noisy learning: stochastic approximation",
      widget: "nx_noise", widgetOpts: {},
      body: R`
<h3>Real learning is noisy</h3>
<p>So far, learners saw exact payoffs. Real agents see noisy samples: one day's sales, one packet's SINR, one game's result. A learning step then looks like</p>
<p>$$x(t+1) = x(t) + \eta_t\big[f\big(x(t)\big) + \xi_t\big]$$</p>
<ul><li>$f(x)$ is the "true" direction of improvement (the average signal).</li>
<li>$\xi_t$ is random noise with average zero.</li>
<li>$\eta_t$ is the step size at time $t$.</li></ul>

<h3>The ODE method</h3>
<p>Stochastic approximation theory (Robbins and Monro 1951; Benaïm 1999; Borkar 2008) gives a powerful answer: with <b>decreasing</b> steps satisfying</p>
<p>$$\eta_t \to 0, \qquad \sum_t \eta_t = \infty, \qquad \sum_t \eta_t^2 &lt; \infty$$</p>
<p>the noisy learning path follows, in the long run, the solutions of the <b>deterministic flow</b> $\dot x = f(x)$. Noise averages out over many small steps, like many small random kicks adding to nearly nothing.</p>
<table class="tbl"><tr><th>Flow $\dot x = f(x)$ has…</th><th>Noisy learning with decreasing steps…</th></tr>
<tr><td>A globally stable equilibrium</td><td>Converges to it (almost surely)</td></tr>
<tr><td>Several stable equilibria</td><td>Converges to one of them, chosen partly by chance</td></tr>
<tr><td>Unstable equilibria</td><td>Avoids them: noise pushes it away</td></tr>
<tr><td>Cycles (like zero-sum replicator)</td><td>Keeps cycling: it tracks the cycles, does not converge</td></tr></table>
<p><b>A simple example.</b> Estimating an average demand $\mu$ from noisy daily sales $s_t$: $x(t+1) = x(t) + \frac{1}{t+1}(s_t - x(t))$. This is exactly the running average, and it converges to $\mu$. Here $f(x) = \mu - x$, whose flow converges to $\mu$.</p>

<h3>Constant steps: noise never fully disappears</h3>
<p>Many algorithms use a <b>constant</b> step $\eta$ so they can keep adapting. Then the state settles into a noisy cloud around the equilibrium. For a linear rate $f(x) = -\mu(x - x^*)$ and noise of standard deviation $\sigma$, the long-run variance is</p>
<p>$$\text{Var}(x) = \frac{\eta\,\sigma^2}{2\mu - \eta\mu^2}$$</p>
<table class="tbl"><tr><th>$\eta$ (with $\mu = 1$, $\sigma = 1$)</th><th>Variance</th><th>Standard deviation</th></tr>
<tr><td>0.1</td><td>$0.1/1.9 = 0.053$</td><td>0.23</td></tr>
<tr><td>0.01</td><td>$0.01/1.99 = 0.005$</td><td>0.071</td></tr>
<tr><td>1.9</td><td>$1.9/(3.8 - 3.61) = 10$</td><td>3.2</td></tr></table>
<p>Small steps: a tight cloud but slow tracking. Steps near the stability limit $\eta\mu = 2$: the variance explodes, because the deterministic part is barely stable (eigenvalue $1 - \eta\mu$ near −1). Noise acts as an <b>early warning</b>: fluctuations grow before the flip bifurcation, as in Chaos Theory Steps' lesson on tipping points.</p>

<h3>Noise and chaos together</h3>
<ul><li>Near a bifurcation, noise smears it: small cycles appear "early" as noisy oscillations.</li>
<li>In chaotic regimes, small noise usually does not change the statistics much, because chaos already mixes the state; but it changes individual paths completely.</li>
<li>Noise can help escape poor equilibria or saddle points (useful in coordination games and in non-convex learning).</li></ul>
<p class="key">With decreasing steps, noisy learning follows the deterministic flow (the ODE method). With constant steps, it forms a noise cloud whose size grows sharply near the stability limit.</p>
<p>The simulator runs noisy Cournot learning with decreasing or constant steps and shows the noise cloud.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Noisy update: $x(t+1) = x + \eta_t[f(x) + \xi_t]$.</li>
<li>Steps with $\sum\eta_t = \infty$, $\sum\eta_t^2 &lt; \infty$: learning tracks $\dot x = f(x)$.</li>
<li>Constant step: variance $\eta\sigma^2/(2\mu - \eta\mu^2)$, exploding near the stability limit.</li>
<li>Noise tracks cycles; it does not cure them.</li></ul></div>`,
      formulas: [
        { name: "Noisy learning step", tex: R`x(t+1) = x(t) + \eta_t\big[f(x(t)) + \xi_t\big]` },
        { name: "Robbins–Monro step conditions", tex: R`\eta_t \to 0,\quad \sum_t\eta_t = \infty,\quad \sum_t\eta_t^2 < \infty` },
        { name: "Constant-step noise variance", tex: R`\mathrm{Var}(x) = \frac{\eta\,\sigma^2}{2\mu - \eta\mu^2}` }
      ],
      quiz: [
        { q: "Which step-size schedule satisfies the Robbins–Monro conditions?", options: ["η_t = 0.1 (constant)", "η_t = 1/t", "η_t = 1/t²", "η_t = 2"], a: 1, why: "Σ 1/t diverges and Σ 1/t² converges, as required." },
        { q: "The deterministic flow of a learning rule cycles forever. What does noisy learning with decreasing steps do?", options: ["Converges to the equilibrium", "Keeps cycling, tracking the flow", "Becomes chaotic", "Stops"], a: 1, why: "Stochastic approximation tracks the flow, including its cycles; noise does not cure rotation." },
        { q: "With μ = 1 and σ = 1, what is the long-run variance for a constant step η = 0.1?", options: ["0.1", "About 0.053", "1", "0.01"], a: 1, why: "Var = 0.1/(2 − 0.1) ≈ 0.053." }
      ] },

    { id: "z1l2", title: "Soft choices: logit learning and quantal response",
      widget: "nx_qre", widgetOpts: {},
      body: R`
<h3>Choices that are better, not perfect</h3>
<p>Best responses are knife-edged: a tiny payoff difference flips the choice completely. Real people and many algorithms choose <b>softly</b>: better actions more often, not always. The standard model is the logit (softmax) response:</p>
<p>$$x_i = \frac{e^{\beta\,u_i}}{\sum_k e^{\beta\,u_k}}$$</p>
<p>$\beta$ (the "rationality" or "intensity of choice") controls how sharp the choice is: $\beta = 0$ is random play; $\beta \to \infty$ is the best response.</p>

<h3>Quantal response equilibrium</h3>
<p>A <b>logit quantal response equilibrium</b> (QRE; McKelvey and Palfrey 1995) is a profile where each player's strategy is the logit response to the others' strategies: a fixed point of soft best responses. It is also exactly where Q-learning with exploration and smooth fictitious play come to rest (Module 5). As $\beta \to \infty$, QREs approach Nash equilibria.</p>

<h3>$\beta$ as a bifurcation parameter: a coordination game</h3>
<p>Two players each choose A or B and get 1 if they match, 0 otherwise. Let $p$ be the probability of A (symmetric players). The payoff of A is $p$ and of B is $1 - p$, so the logit response is</p>
<p>$$p = \frac{1}{1 + e^{-\beta(2p - 1)}}$$</p>
<ul><li>$p = \frac12$ is always a solution (by symmetry).</li>
<li>The slope of the right-hand side at $p = \frac12$ is $\beta \times 2 \times \frac14 = \frac{\beta}{2}$.</li></ul>
<table class="tbl"><tr><th>$\beta$</th><th>QREs</th><th>Picture</th></tr>
<tr><td>1</td><td>0.5 only</td><td>Too noisy to coordinate</td></tr>
<tr><td>2</td><td>0.5 (critical)</td><td>Pitchfork bifurcation</td></tr>
<tr><td>3</td><td>0.071, 0.5, 0.929</td><td>Two coordinated equilibria appear; the middle one is unstable</td></tr>
<tr><td>5</td><td>0.007, 0.5, 0.993</td><td>Close to the pure Nash equilibria</td></tr></table>
<p>For the learning dynamics $\dot p = L(p) - p$ (move toward the logit response), the middle QRE is stable while its slope $\beta/2 &lt; 1$ and unstable for $\beta &gt; 2$. At $\beta = 2$, a <b>pitchfork bifurcation</b>: as players become more rational, the population suddenly "chooses" a convention. Below the threshold, coordination fails, not because the game changed but because choices are too noisy.</p>

<h3>Exploration can create or destroy cycles</h3>
<p>In Q-learning dynamics (Module 5), the exploration weight acts like $1/\beta$. In zero-sum games, exploration damps rotation and makes learning converge to a QRE near the centre. But in some general games, lowering exploration (raising $\beta$) destabilizes the QRE through a <b>Hopf bifurcation</b>, creating a limit cycle (Kianercy and Galstyan 2012). So "more rational" agents can produce <b>more</b> volatility.</p>
<table class="tbl"><tr><th>Game</th><th>Low β (noisy)</th><th>High β (sharp)</th></tr>
<tr><td>Coordination</td><td>Unique mixed QRE</td><td>Pitchfork: conventions emerge</td></tr>
<tr><td>Zero-sum RPS</td><td>Converges to centre</td><td>Approaches undamped cycling</td></tr>
<tr><td>Some general games</td><td>Stable QRE</td><td>Hopf: limit cycles</td></tr></table>
<p class="key">Soft (logit) choices replace Nash equilibria with quantal response equilibria. The rationality β is a bifurcation parameter: pitchforks create conventions, Hopf bifurcations create cycles.</p>
<p>The simulator plots the QREs of the coordination game against β and runs logit learning from any start.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Logit response: $x_i \propto e^{\beta u_i}$; β from random (0) to best response (∞).</li>
<li>QRE: fixed point of logit responses; rest point of exploratory learning.</li>
<li>Coordination game: pitchfork at β = 2; middle QRE unstable above it.</li>
<li>Higher β can create Hopf cycles in general games.</li></ul></div>`,
      formulas: [
        { name: "Logit response", tex: R`x_i = \frac{e^{\beta u_i}}{\sum_k e^{\beta u_k}}` },
        { name: "Coordination-game QRE", tex: R`p = \frac{1}{1 + e^{-\beta(2p-1)}},\qquad \text{pitchfork at } \beta = 2` }
      ],
      quiz: [
        { q: "What does β = 0 mean in logit choice?", options: ["Best response", "Completely random choice", "No learning", "Nash equilibrium"], a: 1, why: "With β = 0 every action has weight e⁰ = 1." },
        { q: "In the matching coordination game, at what β does the symmetric QRE lose stability?", options: ["β = 1", "β = 2", "β = 4", "Never"], a: 1, why: "The slope at p = 1/2 is β/2, which passes 1 at β = 2: a pitchfork." },
        { q: "Can making learners more rational (higher β) create cycles?", options: ["No, it always helps convergence", "Yes, through a Hopf bifurcation in some games", "Only in potential games", "Only with noise"], a: 1, why: "Sharper responses strengthen rotation; in some games the QRE loses stability through a Hopf bifurcation." }
      ] },

    { id: "z1l3", title: "Learning on networks",
      widget: "nx_network", widgetOpts: {},
      body: R`
<h3>Who interacts with whom</h3>
<p>In many systems, each player interacts only with neighbours: shops compete with nearby shops, radios interfere with nearby radios, firms trade with partners. The pattern of interactions is a network (graph) $G$, and its structure shapes learning dynamics. This is the core interest of journals on networked control.</p>

<h3>A network Cournot game</h3>
<p>Each firm $i$ competes only with its neighbours $N(i)$:</p>
<p>$$\pi_i = q_i\Big(a - c - b\,q_i - \delta b\sum_{j \in N(i)} q_j\Big)$$</p>
<p>$\delta$ is how strongly neighbours' output lowers your price. Each firm uses gradient learning: $q_i(t+1) = q_i + \alpha q_i\,\partial\pi_i/\partial q_i$. Write $G$ for the adjacency matrix ($G_{ij} = 1$ if $i$ and $j$ are neighbours).</p>

<h3>The Jacobian on a regular network</h3>
<p>If every firm has the same number of neighbours $d$, the interior equilibrium is $q^* = \frac{a - c}{(2 + \delta d)b}$, and the Jacobian is</p>
<p>$$J^* = I - \alpha b q^*\big(2I + \delta G\big)$$</p>
<p>Its eigenvalues come straight from the eigenvalues $\mu$ of the network's adjacency matrix:</p>
<p>$$\lambda = 1 - g\,\frac{2 + \delta\mu}{2 + \delta d}, \qquad g = \alpha(a - c)$$</p>
<ul><li>The <b>largest</b> adjacency eigenvalue is $\mu = d$ (everyone moving together), giving $\lambda = 1 - g$: the same flip threshold $g &lt; 2$ as the duopoly.</li>
<li>The <b>smallest</b> eigenvalue $\mu_{\min}$ (neighbours moving oppositely) gives $\lambda = 1 - g\frac{2 + \delta\mu_{\min}}{2 + \delta d}$. If $2 + \delta\mu_{\min} &lt; 0$, this exceeds 1 for <b>every</b> $g$: the interior equilibrium is unstable no matter how slowly firms learn.</li></ul>
<p class="key">The smallest eigenvalue of the network matters: the interior equilibrium can be stable only if $2 + \delta\mu_{\min} &gt; 0$ (Bramoullé, Kranton and D'Amours 2014 found the same eigenvalue governs uniqueness and stability in network games).</p>

<h3>Examples with δ = 1</h3>
<table class="tbl"><tr><th>Network</th><th>$d$</th><th>Adjacency eigenvalues</th><th>$2 + \mu_{\min}$</th><th>Interior equilibrium</th></tr>
<tr><td>Complete graph of 4 firms</td><td>3</td><td>3, −1, −1, −1</td><td>1</td><td>Stable if $g &lt; 2$</td></tr>
<tr><td>Ring of 5 firms</td><td>2</td><td>2, 0.62, 0.62, −1.62, −1.62</td><td>0.38</td><td>Stable if $g &lt; 2$, but slow to converge</td></tr>
<tr><td>Complete bipartite $K_{3,3}$</td><td>3</td><td>3, 0, 0, 0, 0, −3</td><td>−1</td><td>Unstable for all $g$</td></tr></table>
<p><b>Why $K_{3,3}$ fails.</b> Two groups of three firms, each firm competing with all three in the other group. If group 1 produces a little more, group 2's prices fall, so group 2 cuts back, which raises group 1's prices, so group 1 expands further. The deviation $(+, +, +, -, -, -)$ grows: the market splits into an active group and an idle group. The eigenvector of $\mu_{\min} = -3$ is exactly this split.</p>
<p><b>Ring of 5, slow mode.</b> With $g = 1.5$: the "opposite" mode has $\lambda = 1 - 1.5 \times 0.38/4 = 0.86$, so deviations shrink only 14% per round, versus 50% for the together mode ($\lambda = -0.5$).</p>

<h3>The Theocharis problem</h3>
<p>A classic result: with naive <b>best-response</b> dynamics on the complete network, Cournot oligopoly is stable for 2 firms, neutral for 3, and unstable for 4 or more (Theocharis 1960), because the best-response Jacobian's eigenvalue $-(n - 1)/2$ exceeds 1 in size. Gradient learning with small steps avoids this, since its threshold $g &lt; 2$ does not depend on $n$. The learning rule and the network interact.</p>
<p>The simulator lets you pick a network and a learning speed and shows the eigenvalues and the outputs over time.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Network Cournot Jacobian: $J^* = I - \alpha bq^*(2I + \delta G)$.</li>
<li>Eigenvalues $1 - g(2 + \delta\mu)/(2 + \delta d)$ follow the adjacency spectrum.</li>
<li>Stability needs $g &lt; 2$ and $2 + \delta\mu_{\min} &gt; 0$.</li>
<li>Bipartite-like networks can make the symmetric equilibrium unstable for any learning speed.</li></ul></div>`,
      formulas: [
        { name: "Network Cournot payoff", tex: R`\pi_i = q_i\Big(a - c - bq_i - \delta b\sum_{j\in N(i)} q_j\Big)` },
        { name: "Network learning eigenvalues", tex: R`\lambda = 1 - \alpha(a-c)\,\frac{2 + \delta\mu}{2 + \delta d}` },
        { name: "Network stability condition", tex: R`2 + \delta\,\mu_{\min}(G) > 0` }
      ],
      quiz: [
        { q: "Which adjacency eigenvalue can make the interior equilibrium unstable for every learning speed?", options: ["The largest", "The smallest (most negative)", "Zero", "None"], a: 1, why: "If 2 + δμ_min < 0, the corresponding Jacobian eigenvalue exceeds 1 for every positive g." },
        { q: "For a complete graph of 4 firms (δ = 1), what is the binding stability condition for gradient learning?", options: ["α(a − c) < 2", "α(a − c) < 0.5", "Always unstable", "α(a − c) < 6"], a: 0, why: "μ_min = −1 gives 2 + μ_min = 1 > 0, so the together mode (λ = 1 − g) binds." },
        { q: "What happens on K₃,₃ with δ = 1?", options: ["Fast convergence", "The two groups split: one expands, the other shrinks", "Chaos at any speed", "Nothing changes"], a: 1, why: "μ_min = −3 gives an eigenvalue above 1 along the group-versus-group direction." }
      ] },

    { id: "z1l4", title: "Delays, memory and timescales",
      widget: "nx_delay", widgetOpts: {},
      body: R`
<h3>Acting on old information</h3>
<p>Real agents rarely see today's situation. Sales reports arrive a month late; network measurements lag; tourism bookings reflect last season. When learning uses <b>delayed</b> information, overshooting gets worse.</p>

<h3>A delayed learning rule</h3>
<p>Take the Cournot "together" mode, where a deviation $z$ from equilibrium obeys $z(t+1) = z(t) - g\,z(t)$ with $g = \alpha(a - c)$ (Module 7). If firms react to marginal profits observed $d$ periods ago:</p>
<p>$$z(t+1) = z(t) - g\,z(t - d)$$</p>
<p>Its stability boundary is known exactly:</p>
<p>$$g &lt; 2\sin\!\Big(\frac{\pi}{2(2d + 1)}\Big)$$</p>
<table class="tbl"><tr><th>Delay $d$ (periods)</th><th>Largest stable $g$</th><th>Compared with no delay</th></tr>
<tr><td>0</td><td>$2\sin(\pi/2) = 2$</td><td>100%</td></tr>
<tr><td>1</td><td>$2\sin(\pi/6) = 1$</td><td>50%</td></tr>
<tr><td>2</td><td>$2\sin(\pi/10) = 0.618$</td><td>31%</td></tr>
<tr><td>3</td><td>$2\sin(\pi/14) = 0.445$</td><td>22%</td></tr></table>
<p>A one-period delay <b>halves</b> the safe learning speed. Firms that were safe at $g = 1.5$ with fresh data become unstable with one-period-old data.</p>
<p><b>Check $d = 1$.</b> The characteristic equation is $\lambda^2 - \lambda + g = 0$. By the Jury conditions for $\lambda^2 + c_1\lambda + c_0$ ($c_1 = -1$, $c_0 = g$): $|g| &lt; 1$, $1 - 1 + g &gt; 0$ and $1 + 1 + g &gt; 0$. The binding one is $g &lt; 1$ ✓. At $g = 1$ the roots are $e^{\pm i\pi/3}$: the instability is an oscillation with period 6, not a flip. Delays turn overshooting into slower <b>oscillations</b> (a Neimark–Sacker bifurcation).</p>

<h3>Memory: averaging the past</h3>
<p>Memory is different from delay. A learner that averages past signals (like fictitious play or an exponential moving average) reacts to smoothed information. Moderate memory acts like inertia and stabilizes; but very long memory makes the learner slow to notice change, and in competitive games long memory sharpens responses and supports cycles and chaos (Galla and Farmer, Module 6). Memory length is another bifurcation parameter.</p>
<table class="tbl"><tr><th>Ingredient</th><th>Typical effect on stability</th></tr>
<tr><td>Delay in information</td><td>Destabilizing: lower safe learning speed, oscillations</td></tr>
<tr><td>Short averaging (inertia)</td><td>Stabilizing</td></tr>
<tr><td>Long memory in competitive games</td><td>Can destabilize (sharper responses)</td></tr></table>

<h3>Two timescales</h3>
<p>If one player learns much more slowly than the other, the fast player is always near its best response, and the slow player effectively faces a single-agent problem: it optimizes $u_1(x_1, BR_2(x_1))$, as a Stackelberg leader would. Two-timescale learning (Borkar 1997) is used to stabilize GAN training and actor–critic algorithms. In the zero-sum game $f = xy$, making one player much faster than the other does not remove rotation by itself, but combined with a small regularization it converges, while equal-speed simultaneous learning spirals out.</p>
<p class="key">Delays shrink the stable learning speed: $g &lt; 2\sin(\pi/(2(2d+1)))$, halving it for a one-period delay. Moderate memory stabilizes; separating timescales turns games into nested optimization.</p>
<p>The simulator shows the stability boundary and trajectories for each delay.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Delayed learning: $z(t+1) = z(t) - g\,z(t - d)$.</li>
<li>Stable iff $g &lt; 2\sin(\pi/(2(2d + 1)))$: 2, 1, 0.618, 0.445 for $d = 0, 1, 2, 3$.</li>
<li>Delays cause oscillatory (Neimark–Sacker) instability.</li>
<li>Memory and timescale separation are further design knobs.</li></ul></div>`,
      formulas: [
        { name: "Delayed learning", tex: R`z(t+1) = z(t) - g\,z(t-d)` },
        { name: "Delay stability bound", tex: R`g < 2\sin\!\Big(\frac{\pi}{2(2d+1)}\Big)` }
      ],
      quiz: [
        { q: "Firms learn with g = α(a − c) = 1.5 using one-period-old information. Is the Nash point stable?", options: ["Yes", "No, the bound with d = 1 is g < 1", "Only with noise", "Cannot tell"], a: 1, why: "With a one-period delay the safe limit drops from 2 to 2 sin(π/6) = 1." },
        { q: "What kind of instability does a delay typically cause at the boundary?", options: ["A flip (period 2)", "An oscillation with complex eigenvalues (Neimark–Sacker)", "A fold", "None"], a: 1, why: "For d = 1 the roots at the boundary are e^{±iπ/3}: a slow oscillation of period about 6." },
        { q: "What is the largest stable g with a two-period delay?", options: ["2", "1", "0.618", "0.25"], a: 2, why: "2 sin(π/10) ≈ 0.618." }
      ] }
  ]
});
