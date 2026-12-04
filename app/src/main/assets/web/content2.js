/* Strategic Chaos Steps — lesson content, part 2 (modules 6–10). */

MODULES.push({
  id: "m6", title: "When learning fails to converge", icon: "⚠️",
  intro: "The landmark results: Shapley's cycles, rotation in zero-sum games, chaos in learning, and which games do converge.",
  lessons: [
    { id: "m6l1", title: "Shapley's example: fictitious play that never settles",
      body: R`<p>In 1964 Lloyd Shapley gave a simple 3×3 game where fictitious play <b>does not converge</b>. Its payoffs are:</p>
<table class="payoff"><tr><th></th><th>1</th><th>2</th><th>3</th></tr>
<tr><th>1</th><td>(1, 0)</td><td>(0, 1)</td><td>(0, 0)</td></tr>
<tr><th>2</th><td>(0, 0)</td><td>(1, 0)</td><td>(0, 1)</td></tr>
<tr><th>3</th><td>(0, 1)</td><td>(0, 0)</td><td>(1, 0)</td></tr></table>
<p class="muted small">Each cell is (row player's payoff, column player's payoff). The numbers are just “win = 1, nothing = 0”: the row player wins on the diagonal, the column player wins one step to the right (wrapping around). The two never win in the same cell, so someone always wants to switch.</p>
<p>The unique Nash equilibrium is for both players to mix (1/3, 1/3, 1/3). Yet fictitious play cycles through six cells, and each run lasts longer than the previous one (roughly geometrically). The empirical frequencies keep swinging and never settle.</p>
<p>The deeper lesson came later. Hart &amp; Mas-Colell (2003) proved that <b>uncoupled</b> dynamics (each player's rule depends only on its own payoffs) cannot be guaranteed to converge to Nash equilibrium in all games. Non-convergence is not a bug of one rule; it is built into the problem.</p>`,
      widget: "shapley", labName: "Fictitious play in Shapley's game",
      formulas: [],
      quiz: [
        { q: "In Shapley's game, fictitious play…", options: ["Converges to (1/3,1/3,1/3)", "Cycles with longer and longer runs, never settling", "Converges to a pure strategy", "Becomes random"], a: 1, why: "Runs grow roughly geometrically, so the frequencies keep oscillating." },
        { q: "Hart and Mas-Colell (2003) showed that…", options: ["All learning converges", "Uncoupled dynamics cannot guarantee convergence to Nash in all games", "Fictitious play always works", "Chaos is impossible in games"], a: 1, why: "That is the uncoupled-dynamics impossibility result." }
      ] },
    { id: "m6l2", title: "Zero-sum games: rotation, cycles and divergence",
      body: R`<p>In zero-sum games, learning feels a <b>rotation</b>: when you exploit my strategy, I adapt, which makes your exploitation worse, so you adapt, and so on, around the equilibrium.</p>
<table class="tbl"><tr><th>Learning rule</th><th>Behaviour in a zero-sum game with interior equilibrium</th></tr>
<tr><td>Replicator (continuous)</td><td>Cycles forever: a KL-divergence-type quantity is conserved, and orbits are recurrent (Piliouras &amp; Shamma 2014)</td></tr>
<tr><td>Multiplicative weights, fixed η</td><td>Moves away from the equilibrium toward the boundary (Bailey &amp; Piliouras 2018)</td></tr>
<tr><td>Simultaneous gradient descent–ascent</td><td>Spirals outward (Module 5)</td></tr>
<tr><td>Follow-the-regularized-leader family</td><td>Recurrent / cycling (Mertikopoulos, Papadimitriou &amp; Piliouras 2018)</td></tr></table>
<p class="key">Important nuance: no-regret rules like MWU still have <b>time-averages</b> that converge to the equilibrium in two-player zero-sum games. The <b>day-to-day</b> strategies (the “last iterate”) do not. For real systems (prices, power levels) the day-to-day behaviour is what people experience.</p>
<p>Use the simulator with ε = 0: compare the replicator (closed loop) with MWU (outward spiral). Increase η and watch MWU drift out faster.</p>`,
      widget: "simplex", widgetOpts: { eps: 0, rule: "mwu" }, labName: "Zero-sum rotation: replicator vs MWU",
      formulas: [{ name: "Conserved quantity of replicator in zero-sum games", tex: R`\frac{d}{dt}\Big[D_{KL}(x^*\|x)+D_{KL}(y^*\|y)\Big]=0` }, { name: "Time-average", tex: R`\bar x(T)=\frac1T\sum_{t=1}^{T}x(t)` }],
      quiz: [
        { q: "In a zero-sum game, MWU with fixed step size…", options: ["Converges in its day-to-day strategies", "Has time-averages that converge, while day-to-day strategies move away", "Never changes", "Converges faster than the replicator"], a: 1, why: "Last iterates drift outward (Bailey & Piliouras 2018); time-averages still converge." },
        { q: "Why does learning rotate in zero-sum games?", options: ["Because payoffs are random", "Because each player's adaptation worsens the other's position, prompting a counter-adaptation", "Because there is no equilibrium", "Because players cooperate"], a: 1, why: "Adversarial adaptation creates the circular chase." }
      ] },
    { id: "m6l3", title: "Chaos in learning: Sato, Akiyama and Farmer (2002)",
      body: R`<p>Sato, Akiyama &amp; Farmer (2002, PNAS) showed that even a <b>two-player, three-action</b> game can make learning chaotic. Two players play RPS with tie payoffs $\varepsilon_x$ and $\varepsilon_y$ and learn with replicator dynamics:</p>
$$A = \begin{pmatrix}\varepsilon_x & -1 & 1\\ 1 & \varepsilon_x & -1\\ -1 & 1 & \varepsilon_x\end{pmatrix},\quad B = \begin{pmatrix}\varepsilon_y & -1 & 1\\ 1 & \varepsilon_y & -1\\ -1 & 1 & \varepsilon_y\end{pmatrix}$$
<p class="muted small">$B$ is written from player Y's point of view (rows are Y's actions), so Y's action payoffs are $(Bx)_j$.</p>
<p>When $\varepsilon_x + \varepsilon_y = 0$ the game is zero-sum and the learning dynamics are <b>Hamiltonian</b> (conservative). With no tie payoffs ($\varepsilon_x = \varepsilon_y = 0$) the motion is regular. But with nonzero ties such as $\varepsilon_x = 0.5$, $\varepsilon_y = -0.5$, many starting points give <b>chaotic</b> learning with a positive Lyapunov exponent. The strategies wander irregularly forever, even though the game is tiny and the rule is deterministic.</p>
<p>Why it matters: chaos does not need many players or complicated games. It can appear in the simplest strategic interaction once players learn instead of jumping to equilibrium.</p>
<p>In the simulator, run $\varepsilon_x = 0.5$, $\varepsilon_y = -0.5$ and then $\varepsilon_x = \varepsilon_y = 0$. Compare the Lyapunov estimates and the separation charts.</p>`,
      widget: "sato", labName: "Chaos in two-player RPS learning",
      formulas: [{ name: "RPS with tie payoff ε", tex: R`A=\begin{pmatrix}\varepsilon_x&-1&1\\1&\varepsilon_x&-1\\-1&1&\varepsilon_x\end{pmatrix}` }],
      quiz: [
        { q: "What was surprising about Sato, Akiyama and Farmer's result?", options: ["Chaos needed thousands of players", "Chaos appears in learning even in a two-player, three-action game", "Learning always converged", "RPS has no equilibrium"], a: 1, why: "A tiny game with deterministic learning was enough for chaos." },
        { q: R`When $\varepsilon_x + \varepsilon_y = 0$, the learning dynamics are…`, options: ["Dissipative with a strange attractor", "Hamiltonian (conservative)", "Always convergent", "Undefined"], a: 1, why: "The zero-sum case conserves a quantity, so the dynamics are Hamiltonian." }
      ] },
    { id: "m6l4", title: "Complicated games and many players",
      body: R`<p>What happens in <b>large</b> games? A series of studies by Farmer and co-authors used random games to find what is typical:</p>
<ul><li><b>Galla &amp; Farmer (2013, PNAS)</b>: two players with many actions, learning by experience-weighted attraction. When the game is <b>competitive</b> (payoffs negatively correlated) and players have <b>long memory</b>, learning typically does not converge: it shows limit cycles or high-dimensional chaos.</li>
<li><b>Sanders, Farmer &amp; Galla (2018, Scientific Reports)</b>: as the number of players grows, chaotic dynamics become more prevalent.</li>
<li><b>Pangallo, Heinrich &amp; Farmer (2019, Science Advances)</b>: the <b>best-reply structure</b> of a game (whether best-reply cycles exist) predicts well whether many learning rules converge.</li>
<li><b>Palaiopanos, Panageas &amp; Piliouras (2017, NeurIPS)</b>: even in congestion (potential) games, MWU with a <b>large constant step size</b> can produce limit cycles and chaos, while small steps converge.</li>
<li><b>Cheung &amp; Piliouras (2019, COLT)</b>: online learning in zero-sum games can show butterfly effects (chaos) and “vortices instead of equilibria”.</li></ul>
<p class="key">Take-away: equilibrium is the <b>exception</b> rather than the rule for learning in complicated, competitive games. In simple, cooperative or potential-like games with small learning steps, equilibrium is the norm.</p>`,
      formulas: [],
      quiz: [
        { q: "According to Galla & Farmer (2013), non-convergence is typical when…", options: ["The game is cooperative and memory is short", "The game is competitive and memory is long", "There are only two actions", "Payoffs are all equal"], a: 1, why: "Competitive payoffs plus long memory produced cycles and chaos." },
        { q: "Palaiopanos et al. (2017) showed that MWU in congestion games…", options: ["Never converges", "Converges for small steps but can cycle or become chaotic for large constant steps", "Is always chaotic", "Cannot be analysed"], a: 1, why: "Step size decided between convergence and complex dynamics." }
      ] },
    { id: "m6l5", title: "What does converge? A practical map",
      body: R`<p>Use this table to judge quickly whether learning in a model is likely to settle:</p>
<table class="tbl"><tr><th>Situation</th><th>Usually converges?</th><th>Reason / reference</th></tr>
<tr><td>Potential game + small steps</td><td class="good">Yes</td><td>Learning climbs the potential (Monderer &amp; Shapley 1996)</td></tr>
<tr><td>Dominance-solvable game</td><td class="good">Yes</td><td>Dominated actions die out</td></tr>
<tr><td>Strictly monotone / diagonally strictly concave continuous game</td><td class="good">Yes</td><td>Unique equilibrium, gradient play contracts (Rosen 1965)</td></tr>
<tr><td>Two-player zero-sum, no-regret learning</td><td>Time-average yes, day-to-day no</td><td>Module 6.2</td></tr>
<tr><td>Same models with large learning steps</td><td class="bad">Often no</td><td>Flip bifurcations, cycles, chaos (Module 7)</td></tr>
<tr><td>Many actions, competitive, long memory</td><td class="bad">Often no</td><td>Galla &amp; Farmer 2013</td></tr>
<tr><td>Games with best-reply cycles</td><td class="bad">Often no</td><td>Pangallo et al. 2019</td></tr></table>
<p><b>Two separate questions</b> you should always ask in a paper:</p>
<ol><li><b>Structure</b>: does the game's structure (potential vs rotational parts) allow convergence?</li>
<li><b>Speed</b>: even if it does, is the learning step small enough to avoid overshooting? (Even a potential game can become chaotic with aggressive steps.)</li></ol>`,
      formulas: [{ name: "Rosen's diagonal strict concavity", tex: R`(x-x')^\top\big(\omega(x)-\omega(x')\big)<0\ \ \forall x\neq x'` }],
      quiz: [
        { q: "Can a potential game produce chaotic learning?", options: ["Never", "Yes, if the learning step is too large", "Only with three players", "Only in continuous time"], a: 1, why: "Structure allows convergence, but aggressive steps can still cause flips and chaos." },
        { q: "Which two questions decide convergence?", options: ["Number of players and actions", "Game structure and learning speed", "Payoff size and colour", "Information and timing only"], a: 1, why: "Structure (climbing vs rotating) and step size (overshooting) are the two main factors." }
      ] }
  ]
});

MODULES.push({
  id: "m7", title: "Worked example: the Cournot learning duopoly", icon: "🏭",
  intro: "A complete analysis you can reproduce in a paper: the model, the Jacobian, the exact stability threshold, the route to chaos, and its meaning.",
  lessons: [
    { id: "m7l1", title: "The model: firms that learn by gradient steps",
      body: R`<p>Two firms compete à la Cournot (Module 2): price $p = a - b(q_1+q_2)$, unit cost $c$. They do not know the demand curve, so they cannot compute best responses. Instead each firm estimates its marginal profit and adjusts output in that direction, proportionally to its current output (the “bounded rationality” or gradient rule studied by Bischi, Agiza, Elsadany and others):</p>
$$q_i(t+1) = q_i(t) + \alpha\, q_i(t)\,\frac{\partial \pi_i}{\partial q_i}\Big|_{t} = q_i + \alpha\, q_i\big(a - c - 2b\,q_i - b\,q_j\big)$$
<p>$\alpha > 0$ is the <b>learning speed</b>: how strongly a firm reacts to a given profit signal.</p>
<p><b>Fixed points</b> (set $q_i(t+1) = q_i(t)$): either $q_i = 0$ or the marginal profit is zero. This gives four fixed points: $(0,0)$, two boundary points where one firm is a monopolist, and the interior <b>Nash point</b> $q_1^* = q_2^* = \frac{a-c}{3b}$.</p>
<p><b>A useful scaling.</b> Write $u_i = b\,q_i/(a-c)$. The map becomes</p>
$$u_i(t+1) = u_i + \alpha(a-c)\,u_i\,(1 - 2u_i - u_j)$$
<p>So the behaviour depends only on the single number $\alpha(a-c)$, not on $\alpha$, $a$, $b$, $c$ separately. The simulators use $a - c = 1$, $b = 1$ (so $q^* = 1/3$), and the threshold results below hold for any market after multiplying by $a - c$.</p>`,
      formulas: [{ name: "Gradient learning (Cournot)", tex: R`q_i(t+1)=q_i+\alpha q_i\big(a-c-2bq_i-bq_j\big)` }, { name: "Scaled form", tex: R`u_i(t+1)=u_i+\alpha(a-c)\,u_i(1-2u_i-u_j)` }],
      quiz: [
        { q: "What does α represent?", options: ["The demand intercept", "The firms' learning (adjustment) speed", "The unit cost", "The Nash output"], a: 1, why: R`$\alpha$ scales how strongly each firm reacts to its profit signal.` },
        { q: R`After scaling, the dynamics depend only on…`, options: [R`$\alpha$ alone`, R`$\alpha(a-c)$`, R`$b$ alone`, R`$a+c$`], a: 1, why: R`With $u=bq/(a-c)$ the only parameter left is $\alpha(a-c)$.` }
      ] },
    { id: "m7l2", title: "Stability analysis: the exact threshold",
      body: R`<p>Differentiate the map at the Nash point $q^* = (a-c)/(3b)$. Using $a - c - 2bq^* - bq^* = 0$:</p>
<div class="derive"><h4>Step by step: the Jacobian entries</h4>
<p>Firm 1's map is $F_1 = q_1 + \alpha q_1(a - c - 2bq_1 - bq_2)$.</p>
<ol><li>$\partial F_1/\partial q_1 = 1 + \alpha(a - c - 2bq_1 - bq_2) + \alpha q_1(-2b)$ (product rule).</li>
<li>At Nash the bracket is zero, so $\partial F_1/\partial q_1 = 1 - 2\alpha b q^*$.</li>
<li>$\partial F_1/\partial q_2 = \alpha q_1(-b) = -\alpha b q^*$ at Nash.</li>
<li>Firm 2 is the mirror image, which gives the matrix below.</li>
<li>Since $bq^* = (a-c)/3$, write $g = \alpha(a-c)$: then $2\alpha bq^* = 2g/3$ and $\alpha bq^* = g/3$.</li></ol>
<p>Check with $g = 1.5$: $J^* = \begin{pmatrix}0 & -0.5\\ -0.5 & 0\end{pmatrix}$, whose eigenvalues are $\pm 0.5$; the formulas below give $1 - 1.5 = -0.5$ and $1 - 0.5 = 0.5$. ✓</p></div>
$$J^* = I + \alpha q^*\begin{pmatrix}-2b & -b\\ -b & -2b\end{pmatrix}$$
<p>The matrix $\begin{pmatrix}-2b & -b\\ -b & -2b\end{pmatrix}$ has eigenvalues $-3b$ (direction $(1,1)$: both firms move together) and $-b$ (direction $(1,-1)$: firms move oppositely). With $\alpha q^* b = \alpha(a-c)/3$:</p>
$$\lambda_1 = 1 - \alpha(a-c), \qquad \lambda_2 = 1 - \frac{\alpha(a-c)}{3}$$
<p>Both are real and below 1. Stability requires $\lambda_1 > -1$, the binding condition:</p>
$$\boxed{\ \alpha\,(a-c) < 2\ }$$
<p>At $\alpha(a-c) = 2$, $\lambda_1$ crosses $-1$: a <b>flip bifurcation</b>. The lost direction is $(1,1)$, so both firms start overshooting together: high output, price crash, low output, price spike, and so on.</p>
<p>Example: with $a = 100$, $c = 10$ (so $a - c = 90$), firms are stable only if $\alpha < 2/90 \approx 0.022$. A larger market (bigger $a - c$) needs <b>more cautious</b> learning.</p>
<p class="tip">This analytical threshold is your “anchor” result: the numerics in the next lesson must show the first split at exactly $\alpha(a-c) = 2$.</p>`,
      formulas: [{ name: "Jacobian at Nash", tex: R`J^*=I+\alpha q^*\begin{pmatrix}-2b&-b\\-b&-2b\end{pmatrix}` }, { name: "Eigenvalues at Nash", tex: R`\lambda_1=1-\alpha(a-c),\quad \lambda_2=1-\tfrac{\alpha(a-c)}{3}` }, { name: "Stability condition (Cournot learning)", tex: R`\alpha(a-c)<2` }],
      quiz: [
        { q: "With a − c = 90, the largest stable learning speed is about…", options: ["2", "0.022", "0.2", "90"], a: 1, why: R`$\alpha < 2/90 \approx 0.022$.` },
        { q: "Which eigenvalue crosses −1 first, and what does it mean?", options: [R`$\lambda_2$; firms move oppositely`, R`$\lambda_1$; both firms overshoot together`, "Neither; stability is never lost", R`$\lambda_1$; firms stop producing`], a: 1, why: R`$\lambda_1$ (direction (1,1)) reaches −1 at $\alpha(a-c)=2$: joint overshooting.` }
      ] },
    { id: "m7l3", title: "The route to chaos",
      body: R`<p>Past the flip, numerics take over. With $a - c = 1$, $b = 1$ and starting near the Nash point, the bifurcation diagram shows:</p>
<table class="tbl"><tr><th>Learning speed α(a−c)</th><th>Behaviour</th></tr>
<tr><td>below 2</td><td>Convergence to the Nash output</td></tr>
<tr><td>2 (exactly)</td><td>Flip bifurcation: a 2-cycle is born</td></tr>
<tr><td>about 2 to 2.5</td><td>Period doubling cascade: 2 → 4 → 8 …</td></tr>
<tr><td>about 2.58 to 2.83</td><td>Mostly chaos (λ₁ up to about 0.4), with periodic windows</td></tr>
<tr><td>above about 2.83</td><td>Learning breaks down: output leaves the feasible region and collapses</td></tr></table>
<p class="muted small">Values computed with the app's simulator (λ₁ by the Benettin method, 400 iterations after a 400-step transient). Report your own computed values in a paper.</p>
<p>Open the simulator on the Cournot model and compare it with the logistic map. The cascade is the same universal pattern: the duopoly behaves like a two-dimensional cousin of the logistic map along the $(1,1)$ direction.</p>`,
      widget: "bifurc", widgetOpts: { model: "cournot" }, labName: "Cournot learning: bifurcation diagram",
      formulas: [],
      quiz: [
        { q: "In the normalized model, chaos appears roughly when α(a−c) is…", options: ["Below 1", "Between about 2.58 and 2.83", "Exactly 2", "Above 5"], a: 1, why: "The cascade starts at 2 and becomes chaotic near 2.58." },
        { q: "What happens beyond about α(a−c) = 2.83?", options: ["Convergence returns", "Learning breaks down and output collapses", "A new Nash equilibrium", "Periodic behaviour forever"], a: 1, why: "The orbit leaves the feasible region." }
      ] },
    { id: "m7l4", title: "Simulate it and interpret it",
      body: R`<p>Use the simulator to see each regime as a time series and a return map ($q_1(t+1)$ against $q_1(t)$):</p>
<ul><li><b>α = 1.5</b>: outputs converge smoothly to 1/3.</li>
<li><b>α = 2.2</b>: a stable 2-cycle (two dots in the return map).</li>
<li><b>α = 2.5</b>: a longer cycle.</li>
<li><b>α = 2.7</b>: chaos: the return map shows a thin curved structure, not a cloud. That is deterministic chaos, not noise.</li></ul>
<p><b>Managerial meaning.</b> Markets can become volatile <b>without any external shock</b>, purely because firms adjust too aggressively. Faster reaction (high α) and bigger markets (high $a - c$) both push the system toward instability. Pricing algorithms that react quickly to profit signals face exactly this risk.</p>
<p><b>Research angle.</b> This is the template for a research paper: (1) define the game, (2) define the learning rule, (3) find the Nash point and its Jacobian, (4) derive the stability threshold, (5) map the route to chaos, (6) design a controller (next module), (7) interpret for practitioners.</p>`,
      widget: "cournot", widgetOpts: { alpha: 1.5 }, labName: "Cournot learning: time series and return map",
      formulas: [],
      quiz: [
        { q: "A return map that forms a thin curve while the time series looks irregular suggests…", options: ["Random noise", "Deterministic chaos", "A fixed point", "A bug"], a: 1, why: "Structure in the return map reveals the deterministic rule behind the irregularity." },
        { q: "The practical lesson of the Cournot learning model is…", options: ["Markets are always stable", "Aggressive adjustment alone can create volatility without external shocks", "Firms should never learn", "Prices are random"], a: 1, why: "Instability comes from the learning speed itself." }
      ] },
    { id: "m7l5", title: "Where the numbers come from: a, b, c and α from real data",
      body: R`<p>The simulators use tidy numbers like $a - c = 1$ and $\alpha = 2.7$. In a paper, a reviewer will ask: <b>where do your parameters come from?</b> This lesson shows how to get every number of the Cournot learning model from data, using two resorts in Boracay as the example. (The figures are illustrative; in a real study they come from records.)</p>
<div class="derive"><h4>Step 1: the demand line, a and b</h4>
<p>You need two observations of the market: the total sold and the price it fetched. Suppose on low-season nights the two resorts together sold <b>400</b> room-nights at <b>₱6,000</b>, and on busier nights <b>600</b> at <b>₱5,000</b>.</p>
<p>The slope is the price drop per extra unit sold:</p>
$$b = \frac{6000 - 5000}{600 - 400} = \frac{1000}{200} = 5\ \text{pesos per room-night}$$
<p>The top price $a$ is where the line meets zero quantity. From $p = a - bQ$ at observation A:</p>
$$a = p + bQ = 6000 + 5 \times 400 = 8000\ \text{pesos}$$
<p>With more than two observations, fit the line $p = a - bQ$ by least squares instead.</p></div>
<div class="derive"><h4>Step 2: the unit cost c</h4>
<p>$c$ is the cost of <b>one more</b> room-night (cleaning, laundry, utilities, staff hours), not the average cost including the building. From the resorts' accounts, say $c = 2000$. Then</p>
$$a - c = 8000 - 2000 = 6000\ \text{pesos}$$</div>
<div class="derive"><h4>Step 3: the equilibrium, as a check</h4>
$$q^* = \frac{a-c}{3b} = \frac{6000}{15} = 400\ \text{each},\qquad p^* = a - 2b\,q^* = 8000 - 4000 = 4000$$
<p>Profit at Nash: $(4000 - 2000) \times 400 = ₱800{,}000$ per night each. If these numbers are far from what the resorts actually earn, the model or the data needs another look before going further.</p></div>
<div class="derive"><h4>Step 4: the learning speed α</h4>
<p>The learning rule says the <b>relative</b> change in output equals $\alpha$ times the marginal profit:</p>
$$\frac{q_i(t+1) - q_i(t)}{q_i(t)} = \alpha\,\big(a - c - 2b\,q_i - b\,q_j\big)$$
<p>One season resort 1 offered <b>300</b> room-nights and resort 2 offered <b>350</b>. Resort 1's marginal profit was</p>
$$6000 - 2(5)(300) - 5(350) = 6000 - 3000 - 1750 = 1250\ \text{pesos}$$
<p>Positive, so adding rooms paid. Next season resort 1 offered <b>330</b>, a relative change of $30/300 = 0.10$. So</p>
$$\alpha = \frac{0.10}{1250} = 0.00008\ \text{per peso}$$
<p>With many seasons, regress the relative change $g_t$ on the marginal profit $m_t$ through the origin: $\hat\alpha = \sum_t m_t g_t \big/ \sum_t m_t^2$, and report its confidence interval.</p></div>
<div class="derive"><h4>Step 5: the one number that matters</h4>
$$\alpha(a-c) = 0.00008 \times 6000 = 0.48$$
<p>$\alpha$ is “per peso” and $a - c$ is in pesos, so the product has <b>no units</b>. That is why the simulators can use $a - c = 1$: any market with the same $\alpha(a-c)$ behaves the same. Here $0.48 < 2$, so the resorts converge. The eigenvalues are $\lambda_1 = 1 - 0.48 = 0.52$ and $\lambda_2 = 1 - 0.16 = 0.84$, so a disturbance shrinks to about 84% of its size each season.</p>
<p>The largest stable learning speed for this market is $\alpha < 2/6000 \approx 0.00033$ per peso. A resort that reacted <b>more than about 4 times</b> as strongly would start a boom-and-bust cycle.</p></div>
<p><b>Five rules for parameters in your papers</b></p>
<ol><li>State the <b>units</b> of every parameter (pesos, room-nights, per season).</li>
<li>Report the <b>dimensionless</b> combination ($\alpha(a-c)$ here); it is what decides the dynamics.</li>
<li>Estimate from <b>many periods</b>, not one, and give a range.</li>
<li>Run the analysis at the <b>low and high ends</b> of that range: does the regime change?</li>
<li>Label <b>illustrative</b> numbers clearly, and say how a practitioner would get the real ones.</li></ol>
<p>The <b>Model builder</b> below does Steps 1–5 for any inputs and then simulates your market. Try the three examples: calm resorts, over-reacting rice mills and chaotic pricing software.</p>`,
      widget: "builder", labName: "Model builder: from market data to α(a − c)",
      formulas: [{ name: "Demand slope from two observations", tex: R`b=\frac{p_A-p_B}{Q_B-Q_A},\quad a=p_A+bQ_A` }, { name: "Learning speed from one observed round", tex: R`\alpha=\frac{\big(q_i(t+1)-q_i(t)\big)/q_i(t)}{a-c-2bq_i-bq_j}` }, { name: "Learning speed by regression", tex: R`\hat\alpha=\frac{\sum_t m_t g_t}{\sum_t m_t^2}` }, { name: "Largest stable learning speed", tex: R`\alpha_{\max}=\frac{2}{a-c}` }],
      quiz: [
        { q: "Two observations: 400 units sold at ₱6,000 and 600 at ₱5,000. What is the slope b?", options: ["2", "5", "10", "200"], a: 1, why: R`$b = 1000/200 = 5$ pesos per unit.` },
        { q: R`Why does the product $\alpha(a-c)$ have no units?`, options: ["Because α is a probability", R`$\alpha$ is per peso and $a-c$ is in pesos, so the pesos cancel`, "Because a and c are prices that cancel", "It does have units"], a: 1, why: "Dimensionless numbers are what decide the dynamics, so any market with the same value behaves the same." },
        { q: "A firm's output went from 600 to 666 while its marginal profit was ₱50. What is α?", options: ["0.0022", "0.11", "66", "0.02"], a: 0, why: R`Relative change $66/600 = 0.11$; $\alpha = 0.11/50 = 0.0022$.` }
      ] }
  ]
});

MODULES.push({
  id: "m8", title: "Controlling learning dynamics", icon: "🎛️",
  intro: "Ideas from control engineering that tame learning: inertia, delayed feedback, look-ahead learning and game design to stabilize or tame learning.",
  lessons: [
    { id: "m8l1", title: "The control view of learning",
      body: R`<p>Treat the learning system as a <b>plant</b> $x(t+1) = F(x(t);\theta)$. You can intervene through several <b>knobs</b>:</p>
<table class="tbl"><tr><th>Knob</th><th>Who controls it</th><th>Example</th></tr>
<tr><td>Learning speed / step size</td><td>Algorithm designer</td><td>Smaller η in pricing software</td></tr>
<tr><td>Inertia / averaging</td><td>Algorithm designer, firm policy</td><td>Change output only partly toward the new target</td></tr>
<tr><td>Feedback of past states</td><td>Designer, regulator</td><td>Delayed feedback control (Pyragas)</td></tr>
<tr><td>Look-ahead / prediction</td><td>Algorithm designer</td><td>Extragradient, optimistic updates</td></tr>
<tr><td>Payoffs and rules</td><td>Regulator, platform (mechanism design)</td><td>Taxes, caps, fees that reshape the game</td></tr></table>
<p>Two control goals appear in the literature:</p>
<ol><li><b>Stabilize the equilibrium</b>: make the Nash point attracting.</li>
<li><b>Control chaos</b>: stabilize one of the many unstable periodic orbits embedded in a chaotic attractor, using small inputs. Classic methods are <b>OGY</b> (Ott, Grebogi &amp; Yorke 1990) and <b>delayed feedback</b> (Pyragas 1992); see the reviews by Boccaletti et al. (2000) and Fradkov &amp; Evans (2005).</li></ol>
<p class="key">The best controllers are <b>non-invasive</b>: the control effort goes to zero once the target is reached, so the equilibrium itself is unchanged; only its stability is.</p>`,
      formulas: [{ name: "Controlled learning system", tex: R`x(t+1)=F\big(x(t);\theta\big)+u(t)` }],
      quiz: [
        { q: "A non-invasive controller…", options: ["Changes the equilibrium", "Vanishes at the target, changing only its stability", "Requires large permanent inputs", "Removes all learning"], a: 1, why: "Its effort goes to zero once the system sits on the target." },
        { q: "OGY and Pyragas methods are used to…", options: ["Compute Nash equilibria", "Stabilize unstable orbits inside chaos with small inputs", "Estimate payoffs", "Train neural networks"], a: 1, why: "They are classic chaos-control methods." }
      ] },
    { id: "m8l2", title: "Inertia control: the simplest stabilizer",
      body: R`<p>Ask each firm to move only part of the way: keep a fraction $\kappa$ of last round's output (inertia, also called relaxation or Mann averaging):</p>
$$q(t+1) = (1-\kappa)\,F\big(q(t)\big) + \kappa\, q(t), \qquad 0 \le \kappa < 1$$
<p>The Nash point is unchanged (non-invasive), and the Jacobian becomes $(1-\kappa)J^* + \kappa I$, so each eigenvalue moves to</p>
$$\lambda \ \to\ (1-\kappa)\lambda + \kappa$$
<p>For the Cournot model, $\lambda_1 = 1 - (1-\kappa)\alpha(a-c)$. Stability now needs $(1-\kappa)\alpha(a-c) < 2$, so the smallest stabilizing inertia is</p>
$$\kappa_{\min} = 1 - \frac{2}{\alpha(a-c)}$$
<p><b>Fastest convergence.</b> The convergence rate is $\max(|\lambda_1|, |\lambda_2|)$. It is smallest when $\lambda_1 = -\lambda_2$, which gives $(1-\kappa)\alpha(a-c) = 3/2$ and rate $0.5$:</p>
$$\kappa^{*} = 1 - \frac{1.5}{\alpha(a-c)}$$
<div class="derive"><h4>Step by step: where 3/2 and the rate 0.5 come from</h4>
<p>Let $g = (1-\kappa)\alpha(a-c)$, the effective learning speed. The two eigenvalues are $\lambda_1 = 1 - g$ and $\lambda_2 = 1 - g/3$.</p>
<ol><li>For small $g$, $\lambda_2$ is the larger in size. As $g$ grows, $\lambda_1$ becomes negative and its size grows.</li>
<li>The worst of the two is smallest when they are equal in size and opposite in sign: $1 - g = -(1 - g/3)$.</li>
<li>So $2 = g + g/3 = 4g/3$, giving $g = 3/2$.</li>
<li>Then $\lambda_1 = -0.5$ and $\lambda_2 = 0.5$: the deviation halves every round.</li>
<li>Solve $(1-\kappa)\alpha(a-c) = 1.5$ for $\kappa$: $\kappa^* = 1 - 1.5/(\alpha(a-c))$.</li></ol></div>
<p>Example: chaotic firms with $\alpha(a-c) = 2.7$ need $\kappa > 1 - 2/2.7 \approx 0.26$; the fastest choice is $\kappa^* = 1 - 1.5/2.7 \approx 0.44$.</p>
<p>In the simulator, set α = 2.7 (chaos), then raise κ. Watch the outcome change from chaos to cycles to convergence exactly when $(1-\kappa)\alpha$ drops below 2.</p>`,
      widget: "cournot", widgetOpts: { alpha: 2.7, control: true }, labName: "Inertia control of chaotic Cournot learning",
      formulas: [{ name: "Inertia (relaxation) control", tex: R`q(t+1)=(1-\kappa)F\big(q(t)\big)+\kappa q(t)` }, { name: "Eigenvalue shift", tex: R`\lambda\to(1-\kappa)\lambda+\kappa` }, { name: "Minimum stabilizing inertia", tex: R`\kappa_{\min}=1-\frac{2}{\alpha(a-c)}` }, { name: "Fastest-convergence inertia", tex: R`\kappa^*=1-\frac{1.5}{\alpha(a-c)}` }],
      quiz: [
        { q: "With α(a−c) = 4, the minimum inertia that stabilizes the Nash point is…", options: ["0.25", "0.5", "0.75", "1"], a: 1, why: R`$1 - 2/4 = 0.5$.` },
        { q: "Why is inertia control non-invasive?", options: ["It changes payoffs", "At the Nash point F(q*) = q*, so the averaged map has the same fixed point", "It uses no feedback", "It removes one firm"], a: 1, why: R`$(1-\kappa)q^*+\kappa q^* = q^*$, so the equilibrium is unchanged.` }
      ] },
    { id: "m8l3", title: "Delayed feedback control (Pyragas) and OGY",
      body: R`<p><b>Delayed feedback control</b> (Pyragas 1992) adds a term proportional to the difference between the current state and the state one period ago:</p>
$$x(t+1) = f\big(x(t)\big) + K\big(x(t) - x(t-1)\big)$$
<p>At a fixed point the difference is zero, so the control is non-invasive. It needs <b>no model</b> of $f$: only measurements.</p>
<p><b>Analysis.</b> Linearize with slope $s = f'(x^*)$. The deviation obeys $z(t+1) = (s + K)z(t) - Kz(t-1)$, with characteristic polynomial</p>
$$\lambda^2 - (s+K)\lambda + K = 0$$
<p>The Jury conditions give stability when $K < 1$ and $1 + s + 2K > 0$. For the logistic map, $s = 2 - r$, so the window is</p>
$$\frac{r-3}{2} < K < 1$$
<div class="derive"><h4>Step by step: the stability window</h4>
<p>For $\lambda^2 + c_1\lambda + c_0 = 0$ the Jury conditions are $c_0 < 1$, $1 + c_1 + c_0 > 0$ and $1 - c_1 + c_0 > 0$. Here $c_1 = -(s + K)$ and $c_0 = K$.</p>
<ol><li>$c_0 < 1$ gives $K < 1$.</li>
<li>$1 - (s + K) + K = 1 - s > 0$ gives $s < 1$. True for the logistic map when $r > 1$, since $s = 2 - r$.</li>
<li>$1 + (s + K) + K = 1 + s + 2K > 0$ gives $K > -(1 + s)/2$.</li>
<li>With $s = 2 - r$: $K > -(3 - r)/2 = (r - 3)/2$.</li>
<li>Example $r = 3.8$: $s = -1.8$, so $0.4 < K < 1$. Without control ($K = 0$) the slope $-1.8$ is outside $(-1, 1)$, so the fixed point is unstable.</li></ol></div>
<p>For $r = 3.8$ (chaos), any $K$ between 0.4 and 1 stabilizes the hidden fixed point in theory; in practice the basin of attraction is limited, so values near the low end work best from a chaotic start.</p>
<p><b>OGY</b> (Ott, Grebogi &amp; Yorke 1990) instead waits until the chaotic trajectory comes close to the target orbit, then applies a tiny, computed change to a parameter to push it onto the stable direction. It needs a local model (Jacobian) but very small inputs.</p>`,
      widget: "dfc", labName: "Delayed feedback control of chaos",
      formulas: [{ name: "Delayed feedback control", tex: R`x(t+1)=f\big(x(t)\big)+K\big(x(t)-x(t-1)\big)` }, { name: "Characteristic polynomial", tex: R`\lambda^2-(s+K)\lambda+K=0,\quad s=f'(x^*)` }, { name: "Stability window (logistic map)", tex: R`\tfrac{r-3}{2}<K<1` }],
      quiz: [
        { q: "For r = 3.6, the delayed-feedback stability window for K is…", options: ["0.3 < K < 1", "0 < K < 0.3", "K > 1", "Any K"], a: 0, why: R`$(3.6-3)/2 = 0.3$, so $0.3 < K < 1$.` },
        { q: "Delayed feedback control needs…", options: ["An exact model of the system", "Only measurements of the current and previous state", "A random input", "The Nash equilibrium formula"], a: 1, why: "It is model-free: it uses x(t) − x(t−1)." }
      ] },
    { id: "m8l4", title: "Taming rotation: extragradient and optimistic learning",
      body: R`<p>In zero-sum or rotation-dominated games, damping the step size is not enough: simultaneous gradient steps always spiral out (Module 5). The cure is to <b>anticipate</b> the opponent.</p>
<p>Take the simplest zero-sum game $f(x,y) = xy$ (X minimizes, Y maximizes; equilibrium at the origin).</p>
<table class="tbl"><tr><th>Method</th><th>Update</th><th>Result</th></tr>
<tr><td>Simultaneous GDA</td><td>$x' = x - \eta y,\ y' = y + \eta x$</td><td class="bad">Spirals out (radius × $\sqrt{1+\eta^2}$ per step)</td></tr>
<tr><td>Alternating GDA</td><td>$x' = x - \eta y,\ y' = y + \eta x'$</td><td>Cycles (bounded, no convergence)</td></tr>
<tr><td><b>Extragradient</b> (Korpelevich 1976)</td><td>Take a trial step, then update using the gradient at the trial point</td><td class="good">Converges</td></tr>
<tr><td><b>Optimistic GDA</b> (Daskalakis et al. 2018)</td><td>$x' = x - 2\eta\nabla_t + \eta\nabla_{t-1}$</td><td class="good">Converges</td></tr></table>
<div class="derive"><h4>Step by step: why GDA spirals out by √(1 + η²)</h4>
<ol><li>The gradients of $f = xy$ are $\partial f/\partial x = y$ and $\partial f/\partial y = x$.</li>
<li>Simultaneous GDA: $x' = x - \eta y$, $y' = y + \eta x$.</li>
<li>Write $z = x + iy$. Then $z' = (x - \eta y) + i(y + \eta x) = (1 + i\eta)z$.</li>
<li>So each step multiplies the distance $|z|$ by $|1 + i\eta| = \sqrt{1 + \eta^2} > 1$.</li>
<li>Example $\eta = 0.1$: factor $\sqrt{1.01} \approx 1.005$; after 300 steps $1.005^{300} \approx 4.4$, so a start at distance 1.414 ends near 6.3.</li></ol></div>
<p>Control-theory view: optimism uses the previous gradient as a <b>predictor</b> (like adding derivative action), which cancels the phase lag that causes rotation. These ideas came from optimization and are now standard in GAN training and multi-agent RL.</p>`,
      widget: "gda", labName: "Min-max learning: GDA vs extragradient vs optimism",
      formulas: [{ name: "Extragradient", tex: R`\hat z = z - \eta\,\omega(z),\qquad z' = z-\eta\,\omega(\hat z)` }, { name: "Optimistic gradient", tex: R`z(t+1)=z(t)-2\eta\,\omega\big(z(t)\big)+\eta\,\omega\big(z(t-1)\big)` }, { name: "GDA radius growth (bilinear game)", tex: R`\|z(t+1)\|=\sqrt{1+\eta^2}\,\|z(t)\|` }],
      quiz: [
        { q: "Why does simple step-size reduction not fix GDA in f(x,y) = xy?", options: ["It does fix it", "The growth factor √(1+η²) is above 1 for every η > 0", "Small steps are too slow to compute", "The equilibrium moves"], a: 1, why: "Any positive step expands the radius; only anticipation methods cancel the rotation." },
        { q: "Optimistic GDA works by…", options: ["Adding noise", "Using the previous gradient as a forecast of the next one", "Stopping early", "Changing the payoffs"], a: 1, why: "The correction term −η(∇ₜ − ∇ₜ₋₁) acts like a predictor." }
      ] },
    { id: "m8l5", title: "Designing the game: mechanism-level control",
      body: R`<p>Sometimes you cannot change the agents' algorithms (they belong to competing firms), but a regulator or platform can change the <b>game</b>.</p>
<table class="tbl"><tr><th>Problem in the dynamics</th><th>Design remedy</th></tr>
<tr><td>Overshooting (flip bifurcation)</td><td>Slow the information flow: update prices less often, impose minimum holding periods; adjustment costs act like inertia</td></tr>
<tr><td>Rotation (zero-sum-like structure)</td><td>Add a common-interest component: shared rewards, cooperative contracts, so the game moves toward a potential game</td></tr>
<tr><td>Chaos from strong competition</td><td>Caps, quotas or taxes that make payoffs more concave around the target (Pigouvian taxes)</td></tr>
<tr><td>Learning that needs to settle eventually</td><td>Decreasing step sizes $\eta_t \to 0$ with $\sum \eta_t = \infty$: stochastic approximation tracks the continuous dynamics (Benaïm 1999)</td></tr>
<tr><td>Collusion by algorithms</td><td>Monitoring, mandated exploration, or randomized audits (Module 9)</td></tr></table>
<p>Concavity helps because if a regulator adds a quadratic penalty $-\frac{\gamma}{2}(q_i - \bar q)^2$ to each payoff, the game Jacobian gets an extra $-\gamma I$, which shifts every eigenvalue's real part to the left and strengthens the climbing part relative to rotation.</p>`,
      formulas: [{ name: "Stochastic approximation step sizes", tex: R`\eta_t\to0,\quad \sum_t\eta_t=\infty,\quad \sum_t\eta_t^2<\infty` }, { name: "Concavity shift", tex: R`H\ \to\ H-\gamma I` }],
      quiz: [
        { q: "Adding a quadratic penalty to every payoff changes the game Jacobian by…", options: ["Nothing", R`$-\gamma I$, shifting eigenvalues left`, "Making it antisymmetric", "Adding rotation"], a: 1, why: R`Each player's gradient gains $-\gamma(q_i-\bar q)$, so $H$ gains $-\gamma I$.` },
        { q: "Shared rewards help because they…", options: ["Add rotation", "Move the game toward a potential (common-interest) game", "Remove the equilibrium", "Increase chaos"], a: 1, why: "Common interest strengthens the climbing part of the dynamics." }
      ] }
  ]
});

MODULES.push({
  id: "m9", title: "Applications", icon: "🌐",
  intro: "Where the theory pays off: wireless networks, algorithmic pricing, machine learning, tourism, and education.",
  lessons: [
    { id: "m9l1", title: "Wireless networks: power control and spectrum",
      body: R`<p>Wireless resource allocation is a natural learning game: each radio adapts its power, channel or rate based on what it measures, and interference couples everyone (see Han et al. 2012; Lasaulce &amp; Tembine 2011).</p>
<p><b>Target-SINR power control</b> (Foschini &amp; Miljanic 1993): each transmitter scales its power by the ratio of target to measured SINR:</p>
$$p_i(t+1) = \frac{\gamma}{\text{SINR}_i(t)}\,p_i(t)$$
<p>It converges whenever the target is feasible. But practical systems often use a <b>gain</b> $\beta$ to speed things up:</p>
$$p_i(t+1) = (1-\beta)p_i + \beta\,\frac{\gamma}{\text{SINR}_i}\,p_i$$
<p>For two symmetric links with cross-gain $g$, the eigenvalues are $1 - \beta \pm \beta\gamma g$, so the update is stable only if</p>
$$\beta < \frac{2}{1 + \gamma g}$$
<div class="derive"><h4>Step by step: target power and eigenvalues</h4>
<p>Normalize own-link gains to 1, noise to $N$. Then $\text{SINR}_1 = p_1/(g\,p_2 + N)$.</p>
<ol><li>Substitute: $\frac{\gamma}{\text{SINR}_1}p_1 = \gamma(g\,p_2 + N)$, so the update is $p_1' = (1-\beta)p_1 + \beta\gamma(g\,p_2 + N)$. It is linear!</li>
<li>Fixed point with $p_1 = p_2 = p^*$: $p^* = \gamma(g p^* + N)$, so $p^* = \gamma N/(1 - \gamma g)$. It is positive only if $\gamma g < 1$: that is the <b>feasibility</b> condition.</li>
<li>The update matrix is $\begin{pmatrix}1-\beta & \beta\gamma g\\ \beta\gamma g & 1-\beta\end{pmatrix}$, with eigenvalues $1 - \beta \pm \beta\gamma g$ (directions $(1,1)$ and $(1,-1)$).</li>
<li>The binding one is $1 - \beta - \beta\gamma g > -1$, i.e. $\beta(1 + \gamma g) < 2$.</li>
<li>Example (the simulator's defaults): $\gamma = 3$ (about 4.8 dB), $g = 0.08$, $N = 0.1$: $p^* = 0.3/0.76 \approx 0.395$ and $\beta < 2/1.24 \approx 1.61$.</li></ol></div>
<p>Too aggressive a gain produces <b>power oscillations</b> (a flip bifurcation), the same overshooting mechanism as in Cournot learning. With nonlinear rate-based utilities and many users, the door opens to cycles and chaos: a rich and under-explored research area.</p>`,
      widget: "power", labName: "Wireless power control: gain and oscillation",
      formulas: [{ name: "Foschini–Miljanic power control", tex: R`p_i(t+1)=\frac{\gamma}{\mathrm{SINR}_i(t)}p_i(t)` }, { name: "Gain-relaxed power control", tex: R`p_i(t+1)=(1-\beta)p_i+\beta\frac{\gamma}{\mathrm{SINR}_i}p_i` }, { name: "Stability bound (2 symmetric links)", tex: R`\beta<\frac{2}{1+\gamma g}` }],
      quiz: [
        { q: "With γ = 3 and cross-gain g = 0.1, the largest stable gain β is about…", options: ["2", "1.54", "0.77", "1"], a: 1, why: R`$2/(1+0.3)=1.54$.` },
        { q: "Power oscillations in aggressive power control are caused by…", options: ["Noise only", "Overshooting: an eigenvalue crossing −1", "Too little power", "Channel fading only"], a: 1, why: "It is the same flip mechanism as Cournot over-reaction." }
      ] },
    { id: "m9l2", title: "Algorithmic pricing and collusion",
      body: R`<p>Online sellers increasingly let algorithms set prices. Calvano, Calzolari, Denicolò &amp; Pastorello (2020, American Economic Review) let independent <b>Q-learning</b> agents set prices in a repeated oligopoly. Without communicating, the agents learned to charge <b>prices above the competitive level</b>, sustained by punishment-like responses to deviations.</p>
<p>This raises questions that sit exactly in this field:</p>
<ul><li>When does learning converge to collusive, competitive, or cycling prices? Edgeworth-type price cycles are common in practice.</li>
<li>How do learning speed, exploration rate and memory change the outcome? (These are bifurcation parameters.)</li>
<li>Can regulators detect algorithmic collusion from price time series using dynamical tools?</li>
<li>What “control” (audits, mandated exploration, price-change frequency limits) moves the system to competitive outcomes?</li></ul>
<p class="tip">Paper idea: run Q-learning pricing agents, sweep the exploration and learning rates, and draw a bifurcation-style map of outcomes (competitive / collusive / cycling / chaotic). Pair it with a mean-field ODE analysis.</p>`,
      formulas: [],
      quiz: [
        { q: "Calvano et al. (2020) found that independent Q-learning pricing agents…", options: ["Always priced competitively", "Learned prices above the competitive level without communicating", "Could not learn", "Set random prices"], a: 1, why: "They reached supra-competitive prices sustained by learned punishments." },
        { q: "In a bifurcation view of algorithmic pricing, which are natural parameters to sweep?", options: ["Product colour", "Learning rate, exploration rate and memory", "Number of customers only", "Store location"], a: 1, why: "These learning parameters decide which regime the market falls into." }
      ] },
    { id: "m9l3", title: "Machine learning: GANs and multi-agent RL",
      body: R`<p>Modern AI is full of games:</p>
<ul><li><b>GANs</b>: a generator and a discriminator play a min-max game. Training oscillates or diverges because of the rotational part of the game Jacobian (Module 5). Local stability analyses (Nagarajan &amp; Kolter 2017) and optimistic methods (Daskalakis et al. 2018) are direct applications of this field.</li>
<li><b>Multi-agent reinforcement learning</b>: several agents learning at once make each other's environment non-stationary. Evolutionary game theory gives the mean-field dynamics of these learners (Bloembergen et al. 2015, a survey).</li>
<li><b>Differentiable games</b>: Balduzzi et al. (2018) split the game Jacobian into potential and Hamiltonian parts and proposed “symplectic gradient adjustment” to correct for rotation.</li>
<li><b>Interacting AI agents in the economy</b>: trading bots, recommender systems and LLM agents that negotiate are all learning against each other.</li></ul>
<p class="key">Why this matters: more and more AI systems now learn against each other. Training one model is only half the story; someone has to explain and control <b>what happens when AI systems interact</b>. That is exactly what this course teaches.</p>`,
      formulas: [{ name: "GAN min-max game", tex: R`\min_G\max_D\ \mathbb{E}_{x}\big[\log D(x)\big]+\mathbb{E}_{z}\big[\log\big(1-D(G(z))\big)\big]` }],
      quiz: [
        { q: "GAN training oscillates mainly because…", options: ["The data is noisy", "The min-max game has a rotational (Hamiltonian) component", "Networks are too small", "Learning rates are zero"], a: 1, why: "Rotation in the game Jacobian makes simultaneous gradient steps cycle or diverge." },
        { q: "Why is multi-agent RL hard?", options: ["Agents share one reward", "Each agent's learning changes the others' environment (non-stationarity)", "There is no reward", "It needs no data"], a: 1, why: "Simultaneous learners create a moving target for each other." }
      ] },
    { id: "m9l4", title: "Tourism destinations: coopetition and carrying capacity",
      body: R`<p>Destinations such as neighbouring islands, resorts or provinces both <b>compete</b> for visitors and <b>cooperate</b> on shared infrastructure, promotion and environment: coopetition. They adjust capacity, prices and marketing over seasons based on observed arrivals and revenue. That is a learning game.</p>
<p>A simple model: destination $i$ chooses marketing or capacity effort $e_i$; arrivals respond to both destinations' efforts; congestion and environmental limits (carrying capacity) reduce visitor satisfaction. If each destination adjusts effort by a gradient rule</p>
$$e_i(t+1) = e_i + \alpha\, e_i\,\frac{\partial V_i}{\partial e_i}$$
<p>you get the same mathematical structure as the Cournot model: a stability threshold on the adjustment speed, period-doubling, and possibly chaotic boom-bust seasons.</p>
<p><b>Research directions:</b></p>
<ul><li><b>Coopetition game</b>: shared promotion adds a common-interest (potential) component, which by Module 6 should stabilize learning. Quantify how much cooperation is needed.</li>
<li><b>Kalman filter + MPC</b>: an estimator plus a predictive controller is exactly the “control” layer of this framework. The Kalman filter estimates the hidden state (true demand) from noisy arrivals; MPC chooses actions while respecting carrying capacity. Show it suppresses the oscillations that naive gradient learning produces.</li>
<li><b>Data</b>: test arrival time series (for example Boracay) with the tools of Module 4 before claiming any chaos.</li></ul>`,
      formulas: [{ name: "Destination effort learning", tex: R`e_i(t+1)=e_i+\alpha e_i\frac{\partial V_i}{\partial e_i}` }],
      quiz: [
        { q: "Why might shared promotion stabilize destination learning?", options: ["It adds rotation", "It adds a common-interest (potential) component", "It removes visitors", "It has no effect"], a: 1, why: "Common interest strengthens the climbing part of the dynamics." },
        { q: "In this framework, a Kalman filter + MPC plays the role of…", options: ["The game", "The controller that estimates the state and stabilizes learning", "The payoff function", "Noise"], a: 1, why: "KF estimates hidden demand; MPC chooses constrained actions: a stabilizing control layer." }
      ] },
    { id: "m9l5", title: "Education and organizations",
      body: R`<p>Classrooms and workplaces are full of adaptive agents:</p>
<ul><li><b>Peer evaluation</b>: students learn how others grade and adjust their own grading (strategic inflation or deflation). The dynamics can converge to honest grading or cycle between lenient and harsh norms, depending on how scores are aggregated.</li>
<li><b>Effort and grading policies</b>: students adapt effort to the teacher's grading rule while teachers adapt the rule to observed performance: a two-sided learning game with possible oscillations.</li>
<li><b>Promotion tournaments</b>: employees adapt effort and sabotage to promotion rules; firms adapt the rules. Learning dynamics can explain cycles of over-competition and burnout.</li></ul>
<p>Method: write the game (payoffs), choose a plausible learning rule (often fictitious play, reinforcement learning or gradient adjustment), derive the Jacobian at the equilibrium, then simulate. The design question is always the same as Module 8: which rule (mechanism) makes good behaviour <b>stable</b>, not just an equilibrium.</p>`,
      formulas: [],
      quiz: [
        { q: "In mechanism design for learning agents, the key question is…", options: ["Is good behaviour an equilibrium?", "Is good behaviour an equilibrium AND stable under the agents' learning?", "How many agents are there?", "What is the average payoff?"], a: 1, why: "An equilibrium that learning never reaches is of little practical use." },
        { q: "Which learning rules are commonly used to model students or employees?", options: ["Only exact best responses", "Fictitious play, reinforcement learning or gradient adjustment", "Random walks only", "None"], a: 1, why: "These bounded-rationality rules are standard and tractable." }
      ] }
  ]
});

MODULES.push({
  id: "m10", title: "Becoming the expert: research toolkit", icon: "🎓",
  intro: "The research workflow, ready-to-run code, how to write a review paper, how to build expertise, open problems, references and glossary.",
  lessons: [
    { id: "m10l1", title: "The research workflow in seven steps",
      body: R`<ol><li><b>Model the game</b>: players, actions, payoffs. Keep it as simple as the question allows.</li>
<li><b>Choose the learning rule</b>: justify it (data, behavioural evidence, or the actual algorithm used in practice).</li>
<li><b>Find fixed points</b> and check which are Nash equilibria.</li>
<li><b>Linear stability</b>: Jacobian, eigenvalues, an analytical threshold on the key parameter (like $\alpha(a-c) < 2$).</li>
<li><b>Global numerics</b>: bifurcation diagram, λ₁ curve, basins of attraction, several initial conditions.</li>
<li><b>Control</b>: propose a stabilizing intervention, derive its condition, show it works numerically and compare its cost.</li>
<li><b>Interpret and validate</b>: what it means for managers, engineers or regulators; test against real data where possible.</li></ol>
<p>Each step is a section of a paper. Steps 4 and 6 (analytical thresholds and controllers) are where tools from control engineering make a paper stand out.</p>
<table class="tbl"><tr><th>Reviewer question</th><th>Where you answer it</th></tr>
<tr><td>Why this learning rule?</td><td>Step 2, with references</td></tr>
<tr><td>Are numerics reliable?</td><td>Step 5 checklist (Module 4.4)</td></tr>
<tr><td>Is chaos real or numerical artefact?</td><td>λ₁ convergence, step-size check, analytical anchor</td></tr>
<tr><td>So what?</td><td>Step 7</td></tr></table>`,
      formulas: [],
      quiz: [
        { q: "Which step gives the analytical threshold that anchors the numerics?", options: ["Modelling the game", "Linear stability analysis", "Interpretation", "Choosing colours"], a: 1, why: "The Jacobian and eigenvalues give exact bifurcation values." },
        { q: "Where do tools from control engineering help most?", options: ["Literature review", "Stability thresholds and controller design", "Formatting", "Data collection"], a: 1, why: "Steps 4 and 6 are classic control engineering." }
      ] },
    { id: "m10l2", title: "Ready-to-run Python: the full worked example",
      body: R`<p>Copy this into a Jupyter notebook. It reproduces the bifurcation diagram, the Lyapunov curve and the inertia control of the Cournot learning duopoly (Module 7, 8).</p>
<pre><code>import numpy as np
import matplotlib.pyplot as plt

# Normalized Cournot learning: a - c = 1, b = 1, Nash q* = 1/3
def F(q, al, k=0.0):
    q1, q2 = q
    f1 = q1 + al*q1*(1 - 2*q1 - q2)
    f2 = q2 + al*q2*(1 - 2*q2 - q1)
    return np.array([(1-k)*f1 + k*q1, (1-k)*f2 + k*q2])

def J(q, al, k=0.0):
    q1, q2 = q
    M = np.array([[1 + al*(1 - 4*q1 - q2), -al*q1],
                  [-al*q2, 1 + al*(1 - 4*q2 - q1)]])
    return (1-k)*M + k*np.eye(2)

def run(al, k=0.0, n=800, burn=400, q0=(0.30, 0.36)):
    q, v, s, pts = np.array(q0), np.array([0.8, 0.6]), 0.0, []
    for t in range(n):
        w = J(q, al, k) @ v
        q = F(q, al, k)
        if not np.all(np.isfinite(q)) or q.min() &lt;= 0 or q.max() &gt; 5:
            return [], np.nan          # learning collapsed
        nrm = np.linalg.norm(w); v = w / nrm
        if t &gt;= burn:
            s += np.log(nrm); pts.append(q[0])
    return pts, s / (n - burn)

alphas = np.linspace(1.5, 2.85, 600)
fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(7, 6))
les = []
for al in alphas:
    pts, le = run(al)
    ax1.plot([al]*len(pts[:150]), pts[:150], ',k')
    les.append(le)
ax2.plot(alphas, les); ax2.axhline(0, color='r', lw=0.8)
ax1.set_ylabel('long-run $q_1$'); ax2.set_ylabel('$\\lambda_1$')
ax2.set_xlabel(r'learning speed $\alpha(a-c)$')
plt.tight_layout(); plt.savefig('cournot_bifurcation.png', dpi=300)

# Inertia control: chaos at alpha = 2.7 is removed when kappa &gt; 1 - 2/2.7
for k in [0.0, 0.2, 0.3, 0.44]:
    pts, le = run(2.7, k)
    print(f'kappa={k:.2f}  lambda1={le:.3f}')</code></pre>
<p>Expected output: λ₁ crosses 0 at α = 2 (flip), becomes positive near 2.58, and with α = 2.7 the controlled system converges to the Nash point once κ exceeds about 0.26 (κ = 0.2 still leaves a stable cycle, so λ₁ can be negative without convergence), with the fastest convergence near κ ≈ 0.44.</p>
<p class="tip">Save figures at 300 dpi. Publish the notebook on GitHub with a DOI (for example via Zenodo) so others can cite your code.</p>`,
      formulas: [],
      quiz: [
        { q: "In the script, what does run() return when output leaves the feasible region?", options: ["The Nash point", "An empty list and NaN (learning collapsed)", "Zero", "An error"], a: 1, why: "It flags collapse instead of plotting meaningless numbers." },
        { q: "Why publish code with a DOI?", options: ["It is required by law", "It makes the work reproducible and citable", "It hides the code", "It speeds up Python"], a: 1, why: "Reproducible, citable code builds trust and citations." }
      ] },
    { id: "m10l3", title: "Writing the tutorial paper",
      body: R`<p>A tutorial/review paper titled <b>“Chaos and Stability in Multi-Agent Learning: A Control-Theoretic Tutorial”</b> can follow exactly the structure of this app:</p>
<table class="tbl"><tr><th>Section</th><th>Content</th><th>App module</th></tr>
<tr><td>1. Introduction</td><td>Interacting learning agents; equilibrium vs dynamics; contributions</td><td>1</td></tr>
<tr><td>2. Background</td><td>Games, equilibria; maps, stability, bifurcations, chaos</td><td>2, 3</td></tr>
<tr><td>3. Learning rules as dynamical systems</td><td>Replicator, MWU, Q-learning, gradient play; game Jacobian</td><td>5</td></tr>
<tr><td>4. When learning fails</td><td>Shapley, zero-sum rotation, chaos, large games</td><td>6</td></tr>
<tr><td>5. Worked example</td><td>Cournot learning: threshold, cascade, chaos</td><td>7</td></tr>
<tr><td>6. Detecting chaos</td><td>Lyapunov, bifurcation diagrams, data tests, checklist</td><td>4</td></tr>
<tr><td>7. Controlling learning</td><td>Inertia, delayed feedback, optimism, game design</td><td>8</td></tr>
<tr><td>8. Applications</td><td>Wireless, pricing, ML, tourism, education</td><td>9</td></tr>
<tr><td>9. Open problems</td><td>Research agenda</td><td>10</td></tr></table>
<p><b>Where to submit.</b> Choose a venue that publishes tutorials or surveys and reaches engineers; check each journal's current scope and article types before submitting. Candidates: IEEE Control Systems Magazine, IEEE Signal Processing Magazine, Annual Reviews in Control, Chaos (AIP), Chaos, Solitons &amp; Fractals, IEEE Access.</p>
<p><b>What makes a tutorial get cited:</b> one unified notation, worked examples with exact numbers, clear figures (bifurcation + λ₁ + controlled vs uncontrolled), a comparison table of learning rules, released code, and a forward-looking research agenda.</p>`,
      formulas: [],
      quiz: [
        { q: "Which element most increases a tutorial's citations?", options: ["Long abstract", "Worked examples, clear figures, comparison tables and released code", "Many self-citations", "Unusual notation"], a: 1, why: "Readers cite tutorials they can learn from and reuse." },
        { q: "Before submitting, you should…", options: ["Assume every journal accepts tutorials", "Check the journal's current scope and article types", "Submit to many journals at once", "Skip the cover letter"], a: 1, why: "Article types and scopes change; verify them first." }
      ] },
    { id: "m10l4", title: "Building expertise in a niche",
      body: R`<p class="key"><b>Use one phrase everywhere</b> (Google Scholar, LinkedIn, ORCID, talk titles): “Chaos and stability in multi-agent learning” or “Control of chaotic strategic systems”.</p>
<table class="tbl"><tr><th>When</th><th>Output</th><th>Purpose</th></tr>
<tr><td>Months 1–6</td><td>Tutorial paper submitted; Python toolbox on GitHub; this app shared with students</td><td>Become the reference point</td></tr>
<tr><td>Months 6–12</td><td>Two applied papers in domains you know (for example wireless power control, or tourism with Kalman filter + MPC control)</td><td>Show breadth with one method</td></tr>
<tr><td>Year 2</td><td>Elective course at your university; special session proposal at an IEEE conference; one international collaboration</td><td>Teaching + network</td></tr>
<tr><td>Year 2–3</td><td>Algorithmic pricing paper; grant proposal; invited talks</td><td>Visibility beyond academia</td></tr></table>
<p><b>Monthly habits:</b></p>
<ul><li>One short public explainer (LinkedIn post or 2-minute video), e.g. “Why pricing bots can create chaotic markets”.</li>
<li>Read one key paper from the reference list and add it to your notes.</li>
<li>Run one new simulation idea in the Lab or in Python.</li></ul>
<p>Reputation in a niche comes from <b>consistent output under one label</b>, not one brilliant paper. Usefulness (the paper everyone cites first, the code everyone uses) beats self-promotion.</p>`,
      formulas: [],
      quiz: [
        { q: "What builds a reputation in a niche fastest?", options: ["One very long paper", "Consistent, useful output under one clear label", "Changing topics often", "Avoiding teaching"], a: 1, why: "Repetition under one label plus usefulness creates recognition." },
        { q: "Which output tends to collect the most citations early?", options: ["A conference poster", "A clear tutorial/review paper with code", "A blog post", "An internal report"], a: 1, why: "Tutorials and reusable code are widely cited." }
      ] },
    { id: "m10l5", title: "Open problems: your research agenda",
      body: R`<p>Promising questions where engineers can contribute:</p>
<ol><li><b>Stability certificates for learning</b>: Lyapunov functions or contraction metrics that guarantee convergence of specific learning rules in classes of games.</li>
<li><b>Robust control of learning</b>: controllers (inertia, MPC, delayed feedback) that stabilize learning when payoffs are uncertain or time-varying.</li>
<li><b>Chaos in wireless learning</b>: rate- or energy-based utilities with many users and Q-learning; map the bifurcations.</li>
<li><b>Detecting learning-induced chaos in data</b>: markets, tourism arrivals, network traffic. Can we tell learning-driven volatility from external shocks?</li>
<li><b>Algorithmic collusion dynamics</b>: phase diagrams of competitive / collusive / cyclic outcomes as functions of learning parameters.</li>
<li><b>Mechanism design for stability</b>: rules that make desirable outcomes not only equilibria but attractors.</li>
<li><b>LLM and AI agent populations</b>: do interacting AI agents show the same convergence, cycling and chaos as classical learners?</li>
<li><b>Noise and chaos together</b>: stochastic learning near chaotic regimes; when does noise stabilize or destabilize?</li></ol>
<p class="tip">Pick one problem and one application domain you already know (for example wireless networks, markets or tourism). The combination is your first flagship paper after the tutorial.</p>`,
      formulas: [],
      quiz: [
        { q: "Which open problem fits someone with a wireless-communications background?", options: ["Feigenbaum constants", "Chaos and stability in wireless learning with many users", "Biology of RPS", "Sports betting"], a: 1, why: "It combines your domain expertise with the new method." },
        { q: "“Mechanism design for stability” asks for rules that make good outcomes…", options: ["Equilibria only", "Equilibria that are also attractors of learning", "Random", "Unstable"], a: 1, why: "Stability under learning is the extra requirement." }
      ] },
    { id: "m10l6", title: "Reference library and glossary",
      body: R`<p><b>Core references</b> (verify details against the original before citing):</p>
<ul class="small">
<li>Sato, Y., Akiyama, E., Farmer, J. D. (2002). Chaos in learning a simple two-person game. <i>PNAS</i> 99(7), 4748–4751.</li>
<li>Sato, Y., Crutchfield, J. P. (2003). Coupled replicator equations for the dynamics of learning in multiagent systems. <i>Physical Review E</i> 67, 015206.</li>
<li>Galla, T., Farmer, J. D. (2013). Complex dynamics in learning complicated games. <i>PNAS</i> 110(4), 1232–1236.</li>
<li>Sanders, J. B. T., Farmer, J. D., Galla, T. (2018). The prevalence of chaotic dynamics in games with many players. <i>Scientific Reports</i> 8, 4902.</li>
<li>Pangallo, M., Heinrich, T., Farmer, J. D. (2019). Best reply structure and equilibrium convergence in generic games. <i>Science Advances</i> 5, eaat1328.</li>
<li>Bailey, J. P., Piliouras, G. (2018). Multiplicative weights update in zero-sum games. <i>ACM EC</i>.</li>
<li>Mertikopoulos, P., Papadimitriou, C., Piliouras, G. (2018). Cycles in adversarial regularized learning. <i>SODA</i>.</li>
<li>Palaiopanos, G., Panageas, I., Piliouras, G. (2017). Multiplicative weights update with constant step-size in congestion games. <i>NeurIPS</i>.</li>
<li>Cheung, Y. K., Piliouras, G. (2019). Vortices instead of equilibria in minmax optimization. <i>COLT</i>.</li>
<li>Hart, S., Mas-Colell, A. (2003). Uncoupled dynamics do not lead to Nash equilibrium. <i>American Economic Review</i> 93(5), 1830–1836.</li>
<li>Shapley, L. S. (1964). Some topics in two-person games. <i>Advances in Game Theory</i>, Annals of Mathematics Studies 52.</li>
<li>Fudenberg, D., Levine, D. K. (1998). <i>The Theory of Learning in Games</i>. MIT Press.</li>
<li>Hofbauer, J., Sigmund, K. (1998). <i>Evolutionary Games and Population Dynamics</i>. Cambridge University Press.</li>
<li>Sandholm, W. H. (2010). <i>Population Games and Evolutionary Dynamics</i>. MIT Press.</li>
<li>Bloembergen, D., Tuyls, K., Hennes, D., Kaisers, M. (2015). Evolutionary dynamics of multi-agent learning: a survey. <i>JAIR</i> 53, 659–697.</li>
<li>Balduzzi, D. et al. (2018). The mechanics of n-player differentiable games. <i>ICML</i>.</li>
<li>Mazumdar, E., Ratliff, L. J., Sastry, S. S. (2020). On gradient-based learning in continuous games. <i>SIAM J. Mathematics of Data Science</i> 2(1), 103–131.</li>
<li>Daskalakis, C., Ilyas, A., Syrgkanis, V., Zeng, H. (2018). Training GANs with optimism. <i>ICLR</i>.</li>
<li>Calvano, E., Calzolari, G., Denicolò, V., Pastorello, S. (2020). Artificial intelligence, algorithmic pricing, and collusion. <i>American Economic Review</i> 110(10), 3267–3297.</li>
<li>Bischi, G. I., Chiarella, C., Kopel, M., Szidarovszky, F. (2010). <i>Nonlinear Oligopolies: Stability and Bifurcations</i>. Springer.</li>
<li>Ott, E., Grebogi, C., Yorke, J. A. (1990). Controlling chaos. <i>Physical Review Letters</i> 64, 1196.</li>
<li>Pyragas, K. (1992). Continuous control of chaos by self-controlling feedback. <i>Physics Letters A</i> 170, 421–428.</li>
<li>Boccaletti, S., Grebogi, C., Lai, Y.-C., Mancini, H., Maza, D. (2000). The control of chaos: theory and applications. <i>Physics Reports</i> 329, 103–197.</li>
<li>Strogatz, S. H. (2015). <i>Nonlinear Dynamics and Chaos</i> (2nd ed.). Westview Press.</li>
<li>Rosenstein, M. T., Collins, J. J., De Luca, C. J. (1993). A practical method for calculating largest Lyapunov exponents from small data sets. <i>Physica D</i> 65, 117–134.</li>
<li>Gottwald, G. A., Melbourne, I. (2004). A new test for chaos in deterministic systems. <i>Proc. Royal Society A</i> 460, 603–611.</li>
<li>Foschini, G. J., Miljanic, Z. (1993). A simple distributed autonomous power control algorithm and its convergence. <i>IEEE Trans. Vehicular Technology</i> 42(4), 641–646.</li>
<li>Han, Z., Niyato, D., Saad, W., Başar, T., Hjørungnes, A. (2012). <i>Game Theory in Wireless and Communication Networks</i>. Cambridge University Press.</li></ul>
<p><b>Glossary</b></p>
<table class="tbl small"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Attractor</td><td>Set that nearby trajectories approach and stay in</td></tr>
<tr><td>Bifurcation</td><td>Qualitative change of behaviour as a parameter crosses a critical value</td></tr>
<tr><td>Flip (period-doubling)</td><td>Eigenvalue crosses −1; a 2-cycle is born</td></tr>
<tr><td>Game Jacobian</td><td>Jacobian of the stacked players' gradients; splits into climbing and rotating parts</td></tr>
<tr><td>Hamiltonian dynamics</td><td>Conservative dynamics that preserve a quantity; no attractors</td></tr>
<tr><td>Last iterate vs time average</td><td>Day-to-day strategy vs running average of past strategies</td></tr>
<tr><td>Lyapunov exponent</td><td>Average exponential separation rate of nearby trajectories</td></tr>
<tr><td>MWU / Hedge</td><td>Multiplicative weights learning; softmax of cumulative payoffs</td></tr>
<tr><td>Non-invasive control</td><td>Control that vanishes at the target and changes only stability</td></tr>
<tr><td>Potential game</td><td>Game where one function tracks all unilateral incentives</td></tr>
<tr><td>Replicator dynamics</td><td>Strategies grow in proportion to payoff above average</td></tr>
<tr><td>Spectral radius</td><td>Largest eigenvalue magnitude; below 1 means a stable map</td></tr>
<tr><td>Strange attractor</td><td>Fractal attractor with chaotic motion</td></tr>
<tr><td>Uncoupled dynamics</td><td>Each player's rule depends only on its own payoffs</td></tr></table>`,
      formulas: [],
      quiz: [
        { q: "Which paper first showed chaos in a two-person learning game?", options: ["Calvano et al. 2020", "Sato, Akiyama & Farmer 2002", "Foschini & Miljanic 1993", "Strogatz 2015"], a: 1, why: "Sato, Akiyama and Farmer (2002, PNAS) showed chaos in RPS learning." },
        { q: "“Last iterate” means…", options: ["The final paper in a series", "The day-to-day strategy, as opposed to the running average", "The last player to move", "The final bifurcation"], a: 1, why: "It is the current strategy, which may cycle even when the average converges." }
      ] }
  ]
});
