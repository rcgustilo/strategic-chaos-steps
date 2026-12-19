/* Strategic Chaos Steps — full lectures, part 6 (Module z2: proving convergence). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE z2: PROVING CONVERGENCE ============================== */

LECTURES.z2l1 = R`
<h3>Proving, not just simulating</h3>
<p>A simulation shows what happens for the starting points and settings you tried. But you cannot try every starting point. A <b>proof</b> covers all of them at once. The main tool for proving that learning settles is a <b>Lyapunov function</b> $V(x)$ (named after Aleksandr Lyapunov, as in Module 4).</p>
<p>Think of a ball rolling inside a bowl with friction. Its height can only go down. Since the height cannot go below the bottom, the ball must end up at the bottom. A Lyapunov function is like that height: a number that can only go down along the learning path.</p>
<p>The conditions:</p>
<table class="tbl"><tr><th>Condition</th><th>Meaning</th><th>Bowl picture</th></tr>
<tr><td>$V(x) \ge 0$</td><td>Never negative</td><td>Height is never below the bottom</td></tr>
<tr><td>$V(x^*) = 0$</td><td>Zero at the equilibrium</td><td>The bottom has height 0</td></tr>
<tr><td>$\dot V &lt; 0$ when $x \ne x^*$</td><td>Always decreasing away from the equilibrium</td><td>The ball always rolls downhill</td></tr></table>
<p>If all three hold, every learning path converges to $x^*$. (For maps, the last condition is $V(x(t+1)) &lt; V(x(t))$.) This is control engineering's standard stability tool, and it works for learning too.</p>

<h3>1. Potential games: the potential is the Lyapunov function</h3>
<p>In a potential game (Module 2), every player's improvement raises the potential $\Phi$ by exactly the amount they gain. So under any learning rule that only makes <b>improving</b> moves (better responses, replicator dynamics, small gradient steps), $\Phi$ keeps rising:</p>
$$\frac{d}{dt}\Phi\big(x(t)\big) \ge 0$$
<p>with equality only at resting points. Then $V = \Phi_{\max} - \Phi$ (how far below the top we are) is a Lyapunov function: it can only go down. Learning converges to the resting points, which are Nash equilibria. (For gradient flow, $\dot\Phi = \|\nabla\Phi\|^2$, the squared slope, which is never negative.)</p>
<div class="derive"><h4>Example: the two-road game</h4>
<p>From Module 2: moving from "both on road A" ($\Phi = -25$) to "one on each road" ($\Phi = -20$) raised $\Phi$ by 5. No improving move ever lowers $\Phi$, and $\Phi$ has a maximum, so improvement must stop. That proves convergence for every starting point.</p></div>

<h3>2. Zero-sum games: a distance that shrinks, stays or grows</h3>
<p>For replicator dynamics in Rock–Paper–Scissors-type games, use the KL divergence from Module 6 (a "distance" from the equilibrium):</p>
$$V(x) = D_{KL}(x^*\|x) = \sum_i x_i^*\ln\frac{x_i^*}{x_i}$$
<p>A short calculation gives its rate of change:</p>
$$\dot V = -\big(x^{*\top}Ax - x^\top Ax\big)$$
<p>For RPS with tie payoff ε, this simplifies to:</p>
$$\dot V = \varepsilon\Big(\sum_i x_i^2 - \tfrac13\Big)$$
<p>Now, $\sum_i x_i^2$ (the sum of squared probabilities) is always at least $\frac13$, with equality only at the centre $(\frac13, \frac13, \frac13)$. So the bracket is never negative, and <b>the sign of $\dot V$ is the sign of ε</b>:</p>
<table class="tbl"><tr><th>ε</th><th>$\dot V$</th><th>Meaning</th></tr>
<tr><td>&lt; 0</td><td>&lt; 0</td><td>$V$ is a Lyapunov function: converges to the centre</td></tr>
<tr><td>= 0</td><td>0</td><td>$V$ never changes: closed cycles</td></tr>
<tr><td>&gt; 0</td><td>&gt; 0</td><td>$V$ grows: drifts to the edges</td></tr></table>
<div class="derive"><h4>With numbers</h4>
<p>At $x = (0.5, 0.3, 0.2)$: $\sum x_i^2 = 0.25 + 0.09 + 0.04 = 0.38$. So $\dot V = \varepsilon(0.38 - 0.333) = 0.047\varepsilon$.</p>
<p>With $\varepsilon = -0.5$: $\dot V = -0.023$. The distance (0.070 at this point, from Module 6) is shrinking.</p>
<p>With $\varepsilon = 0.3$: $\dot V = +0.014$. The distance is growing.</p></div>
<p>This one formula proves all three behaviours we saw in the simulator in Module 5, for <b>every</b> starting point.</p>

<h3>3. Stable (monotone) games</h3>
<p>A game is called <b>stable</b> (Hofbauer and Sandholm 2009) if $(x - y)^\top A(x - y) \le 0$ for all mixes $x$ and $y$. In plain words, payoffs always reward moving back toward others, like Rosen's bowl (Module 6). Then the KL divergence to the equilibrium is a Lyapunov function for many learning rules: replicator, logit and best-response dynamics. Strictly stable games always converge.</p>

<h3>How to find a Lyapunov function</h3>
<ul><li>Try the <b>potential</b>, if the game has one.</li>
<li>Try a <b>distance</b> to the equilibrium: ordinary squared distance for gradient learning, KL divergence for replicator and multiplicative-weights learning.</li>
<li>For linear rules $z(t+1) = Jz(t)$, solve the "Lyapunov equation" $J^\top PJ - P = -Q$ for a table $P$, and use $V = z^\top Pz$ (a weighted squared distance).</li></ul>
<p class="key">A Lyapunov function proves convergence for all starts. Potential games use the potential; zero-sum and stable games use the KL divergence to the equilibrium, which shrinks, stays constant or grows depending on the game.</p>
<p>The simulator shows the Lyapunov function's value falling, staying flat or rising along learning paths.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A Lyapunov function is like height in a bowl: never negative, zero at the bottom, always decreasing.</li>
<li>Potential games: the potential rises with every improvement, proving convergence.</li>
<li>RPS: $\dot V = \varepsilon(\sum x_i^2 - \frac13)$, so ε decides shrink, constant or grow.</li>
<li>A proof covers every starting point; a simulation does not.</li></ul></div>`;

LECTURES.z2l2 = R`
<h3>Every game is a mixture</h3>
<p>Module 2 said that every game has a "climbing" part (pulling learning toward equilibrium) and a "rotating" part (swirling around it). This lesson shows three exact ways to split a game into these parts. Splitting a thing into simpler pieces is called <b>decomposing</b> it, like splitting white light into colours with a prism.</p>

<h3>1. Common interest + zero-sum (two-player tables)</h3>
<p>Any two-player game with payoff tables $(A, B)$ splits as:</p>
$$(A, B) = \Big(\tfrac{A + B}{2},\ \tfrac{A + B}{2}\Big) + \Big(\tfrac{A - B}{2},\ -\tfrac{A - B}{2}\Big)$$
<ul><li>The first part is a <b>common-interest</b> game: both players get the same payoff, so they want the same thing (pure cooperation).</li>
<li>The second part is <b>zero-sum</b>: one's gain is the other's loss (pure conflict).</li></ul>
<div class="derive"><h4>Worked example</h4>
<p>$A = \begin{pmatrix} 3 &amp; 0 \\ 1 &amp; 2 \end{pmatrix}$ (row player), $B = \begin{pmatrix} 1 &amp; 2 \\ 3 &amp; 0 \end{pmatrix}$ (column player).</p>
<p><b>Common part:</b> average each cell. $\frac{A + B}{2} = \begin{pmatrix} (3+1)/2 &amp; (0+2)/2 \\ (1+3)/2 &amp; (2+0)/2 \end{pmatrix} = \begin{pmatrix} 2 &amp; 1 \\ 2 &amp; 1 \end{pmatrix}$ for both players. Only the column matters here: the left column is better for both (2 vs 1).</p>
<p><b>Zero-sum part:</b> half the difference. $\frac{A - B}{2} = \begin{pmatrix} 1 &amp; -1 \\ -1 &amp; 1 \end{pmatrix}$ for the row player, and its negative for the column player. That is exactly <b>Matching Pennies</b>!</p>
<p><b>Check one cell:</b> top-left, row player: common 2 + zero-sum 1 = 3 ✓ (= $A$). Column player: 2 − 1 = 1 ✓ (= $B$).</p></div>
<p>So this game is "Matching Pennies plus a shared liking for the left column". The common part pulls both toward the left column. The Matching Pennies part makes the row player chase the column player around. Here the zero-sum part (entries ±1) is as big as the difference inside the common part (a gap of 1), so rotation is strong and learning tends to cycle or spiral slowly.</p>

<h3>2. Potential + harmonic (any finite game)</h3>
<p>Candogan, Menache, Ozdaglar and Parrilo (2011) showed that any finite game splits into three pieces:</p>
<ul><li>A <b>potential</b> part, which makes learning converge.</li>
<li>A <b>harmonic</b> part, a general version of zero-sum cycling (like RPS), which makes learning cycle.</li>
<li>A non-strategic part that does not affect anyone's choices.</li></ul>
<p>A game that is "close" to a potential game (with only a small harmonic part) has learning that converges near the potential game's equilibria.</p>

<h3>3. Potential + Hamiltonian (games with number actions)</h3>
<p>For smooth games, split the game Jacobian, as in Module 5:</p>
$$H = S + A$$$$S = \tfrac12(H + H^\top), \qquad A = \tfrac12(H - H^\top)$$
<p>Balduzzi and colleagues (2018) called $S$ the "potential" part and $A$ the "Hamiltonian" part.</p>
<ul><li>If $A = 0$ everywhere: a potential game; gradient play is just climbing.</li>
<li>If $S = 0$: a <b>Hamiltonian game</b>; gradient flow keeps the size of the gradient fixed, so it circles forever.</li></ul>

<h3>Fixing the rotation: symplectic gradient adjustment</h3>
<p>If we know the rotating part $A$, we can correct for it. <b>Symplectic gradient adjustment</b> (SGA) adds a small correction $\lambda A^\top\xi$ to each step, where $\xi$ is the list of each player's update direction and $\lambda$ sets the correction's strength.</p>
<div class="derive"><h4>SGA on the rotating game f = xy</h4>
<p>Player 1 wants $f$ small (minimizes over $x$); player 2 wants it big (maximizes over $y$). Written as "steps downhill", the directions are $\xi = (y, -x)$, and the rotating part is $A = \begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}$.</p>
<p>The correction: $A^\top\xi = (x, y)$. So the adjusted updates are:</p>
$$x \leftarrow x - \eta(y + \lambda x)$$$$y \leftarrow y + \eta(x - \lambda y)$$
<p>The new terms $-\eta\lambda x$ and $-\eta\lambda y$ pull <b>both</b> players toward the equilibrium (0, 0). Circles become inward spirals.</p>
<p>SGA uses only slope information, and it changes nothing in a potential game (where $A = 0$).</p></div>

<h3>Using decompositions in research</h3>
<table class="tbl"><tr><th>Question</th><th>What the decomposition says</th></tr>
<tr><td>Will learning likely converge?</td><td>Compare the sizes of the potential and rotating parts</td></tr>
<tr><td>How can we redesign the game?</td><td>Add common-interest parts (shared rewards) to make rotation relatively smaller</td></tr>
<tr><td>How can we adjust the algorithm?</td><td>Correct for the rotating part (SGA, optimism)</td></tr></table>
<p class="key">Every game is a sum of a convergence-friendly part (common interest, potential) and a rotation-causing part (zero-sum, harmonic, Hamiltonian). Their balance predicts learning, and both game design and algorithm design can shift it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Two-player games = common-interest part $(\frac{A+B}{2})$ + zero-sum part $(\frac{A-B}{2})$.</li>
<li>Finite games = potential + harmonic + non-strategic parts.</li>
<li>Smooth games: Jacobian = potential part $S$ + Hamiltonian part $A$.</li>
<li>SGA corrects for rotation and turns circles into inward spirals.</li></ul></div>`;

LECTURES.z2l3 = R`
<h3>Two kinds of "convergence"</h3>
<p>No-regret algorithms like multiplicative weights (Module 5) come with strong promises, but the promises are about <b>averages</b>: the average of play over time converges to an equilibrium. What happens <b>today</b>, called the <b>last iterate</b>, can be completely different. This lesson shows just how different.</p>

<h3>A traffic game with two routes</h3>
<p>Many drivers choose between two routes every morning. If a fraction $x$ uses route 1:</p>
<ul><li>Route 1's travel cost is $c_1 = x$.</li>
<li>Route 2's travel cost is $c_2 = 2(1 - x)$. (Route 2 gets crowded faster.)</li></ul>
<div class="derive"><h4>Finding the equilibrium</h4>
<p>At equilibrium, both routes cost the same (otherwise drivers would switch): $x^* = 2(1 - x^*)$. So $x^* = 2 - 2x^*$, giving $3x^* = 2$ and $x^* = 2/3$.</p>
<p>Check: $c_1 = 2/3$ and $c_2 = 2 \times 1/3 = 2/3$ ✓. Two-thirds of drivers take route 1.</p></div>
<p>Drivers learn by multiplicative weights on costs (lower cost → more drivers next day), with step size $\eta$ (how strongly they react to yesterday's costs):</p>
$$x(t+1) = \frac{x\,e^{-\eta c_1}}{x\,e^{-\eta c_1} + (1 - x)\,e^{-\eta c_2}}$$
<p>The minus sign in $e^{-\eta c}$ means a higher cost shrinks a route's share. This is a potential game, the "nicest" kind. Small steps converge. But Chotibut, Falniowski, Misiurewicz and Piliouras (2020) showed that large steps produce period doubling and chaos.</p>

<h3>Stability of the equilibrium</h3>
<p>The slope of this rule at $x^* = 2/3$ is $1 - \eta \cdot x^*(1 - x^*) \cdot 3 = 1 - \eta \cdot \frac29 \cdot 3 = 1 - \frac{2\eta}{3}$. (The 3 comes from how fast the cost difference changes: route 1's cost rises by 1 and route 2's falls by 2 as $x$ increases.) Stability needs this between −1 and 1:</p>
$$\eta &lt; 3$$
<table class="tbl"><tr><th>Step $\eta$</th><th>Day-to-day behaviour</th><th>Lyapunov exponent</th><th>Time-average of $x$</th></tr>
<tr><td>2</td><td>Converges to 2/3</td><td>Negative</td><td>0.667</td></tr>
<tr><td>3.5</td><td>2-cycle</td><td>−1.6</td><td>0.667</td></tr>
<tr><td>4.5</td><td>4-cycle</td><td>−0.18</td><td>0.667</td></tr>
<tr><td>5.5</td><td>Chaos</td><td>+0.32</td><td>0.667</td></tr>
<tr><td>6</td><td>Chaos</td><td>+0.34</td><td>0.667</td></tr>
<tr><td>7</td><td>3-cycle (a calm window)</td><td>−1.9</td><td>0.667</td></tr></table>
<p class="muted small">Values computed numerically (20,000 steps after a 3,000-step transient).</p>
<p>Look at the last column. In <b>every</b> case, even chaos, the <b>average equals the equilibrium</b>, 2/3, exactly. Chotibut and colleagues proved this. Someone who only looked at averages would say "learning works perfectly", while drivers face wildly changing traffic every single day.</p>

<h3>Why it matters</h3>
<ul><li><b>Efficiency:</b> the average travel cost under chaos is <b>higher</b> than at equilibrium. Costs are "convex" (they rise faster and faster with crowding), so swinging around the equilibrium costs more on average than sitting at it.</li>
<li><b>Experience:</b> unpredictable traffic itself has costs: harder planning, unfairness, stress, accidents.</li>
<li><b>Guarantees:</b> "no regret" and "converges on average" are weak promises about what users actually experience.</li></ul>
<div class="derive"><h4>Why swinging costs more: a simple example</h4>
<p>Suppose a cost grows like $x^2$. Staying at $x = 2$ costs $4$. Swinging between 1 and 3 has the same average position (2), but the average cost is $(1 + 9)/2 = 5$, which is more than 4. That is what convex means: the average of the costs is bigger than the cost of the average.</p></div>
<p class="key">Even in a simple potential game, aggressive learning can be chaotic day to day while its time-average sits exactly at the equilibrium. Always check last-iterate behaviour, not only averages.</p>
<p>The lab draws the bifurcation diagram of route-1 usage against the step size, together with the time-average.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Two routes with $c_1 = x$, $c_2 = 2(1-x)$: equilibrium $x^* = 2/3$.</li>
<li>MWU learning is stable only for $\eta &lt; 3$; larger steps give cycles and chaos.</li>
<li>The time-average stays exactly at 2/3, even in chaos.</li>
<li>Chaotic swings raise the average cost because costs are convex.</li></ul></div>`;

LECTURES.z2l4 = R`
<h3>A strong, simple guarantee</h3>
<p>A rule $F$ is a <b>contraction</b> if it always brings any two points closer together, by at least a fixed factor $\rho$ (rho) smaller than 1:</p>
$$\|F(x) - F(y)\| \le \rho\,\|x - y\| \quad \text{for all } x, y$$
<p>Picture photocopying a map at 90% size, then photocopying the copy at 90%, and so on. Every two points get closer each time. Eventually everything shrinks to a single dot.</p>
<p><b>Banach's fixed point theorem</b> says that a contraction has exactly <b>one</b> fixed point, and repeating the rule reaches it from <b>every</b> starting point, with the error shrinking like $\rho^t$. For learning, one statement gives three things: the equilibrium is unique, learning reaches it from anywhere, and we know how fast.</p>
<div class="derive"><h4>Example</h4>
<p>$F(x) = 0.5x + 3$. Any two points: $|F(x) - F(y)| = 0.5|x - y|$. So $\rho = 0.5$: a contraction.</p>
<p>Fixed point: $x = 0.5x + 3$ gives $x^* = 6$. From $x = 0$: 3, 4.5, 5.25, 5.63, … approaching 6. The distance to 6 halves each step: 6, 3, 1.5, 0.75, …</p></div>

<h3>Strongly monotone games</h3>
<p>For games with number actions, the matching idea is a <b>strongly monotone</b> game. With $\omega$ = everyone's payoff slopes (Module 5), the game is strongly monotone with strength $\mu &gt; 0$ if:</p>
$$(x - y)^\top\big(\omega(x) - \omega(y)\big) \le -\mu\,\|x - y\|^2$$
<p>This is Rosen's bowl condition (Module 6) with a safety margin $\mu$: the bowl is at least this steep everywhere. If, in addition, the slopes do not change too fast, $\|\omega(x) - \omega(y)\| \le L\|x - y\|$ (called "L-Lipschitz"; $L$ limits how sharply the slopes can change), then plain gradient play $x(t+1) = x + \eta\,\omega(x)$ is a contraction whenever:</p>
$$\eta &lt; \frac{2\mu}{L^2}, \qquad \rho = \sqrt{1 - 2\eta\mu + \eta^2L^2}$$
<div class="derive"><h4>Where it comes from (optional)</h4>
<p>Square the distance after one step: $\|F(x) - F(y)\|^2 = \|x - y\|^2 + 2\eta(x - y)^\top(\omega(x) - \omega(y)) + \eta^2\|\omega(x) - \omega(y)\|^2$.</p>
<p>The middle term is at most $-2\eta\mu\|x - y\|^2$ (strong monotonicity), and the last is at most $\eta^2L^2\|x - y\|^2$ (Lipschitz). So the total is at most $(1 - 2\eta\mu + \eta^2L^2)\|x - y\|^2$. That factor is below 1 exactly when $\eta &lt; 2\mu/L^2$.</p></div>
<div class="derive"><h4>Quick example</h4>
<p>A game with $\mu = 2$ and $L = 4$: guaranteed contraction for $\eta &lt; 2 \times 2 / 16 = 0.25$.</p></div>

<h3>Example: the Cournot duopoly</h3>
<p>For Cournot with $b = 1$, the slopes are $\omega = (a - c - 2q_1 - q_2,\ a - c - 2q_2 - q_1)$. The game Jacobian $H = \begin{pmatrix} -2 &amp; -1 \\ -1 &amp; -2 \end{pmatrix}$ has eigenvalues −3 and −1. The smallest pull gives $\mu = 1$, and the largest gives $L = 3$.</p>
<ul><li>Contraction guarantee: $\eta &lt; 2\mu/L^2 = 2/9 \approx 0.22$.</li>
<li>With $\eta = 0.1$: $\rho = \sqrt{1 - 0.2 + 0.09} = \sqrt{0.89} = 0.943$. Errors shrink by at least 5.7% per step, from <b>any</b> start.</li>
<li>The exact local stability limit (from eigenvalues, Module 3) is $|1 - 3\eta| &lt; 1$, so $\eta &lt; 2/3 \approx 0.67$.</li></ul>
<p>The contraction guarantee (0.22) is more <b>cautious</b> than the exact local limit (0.67). But it is <b>global</b> (works from any start) and <b>robust</b> (works for any game with the same $\mu$ and $L$). This trade-off is typical of proofs: simple sufficient conditions give up sharpness to gain generality.</p>
<table class="tbl"><tr><th>Approach</th><th>What it gives</th><th>Strength</th><th>Weakness</th></tr>
<tr><td>Eigenvalues at the equilibrium</td><td>Exact local threshold</td><td>Sharp</td><td>Only near the equilibrium</td></tr>
<tr><td>Lyapunov function</td><td>Convergence from everywhere</td><td>Strong</td><td>Must be found (can be hard)</td></tr>
<tr><td>Contraction / monotonicity</td><td>Uniqueness + convergence from everywhere + a rate</td><td>Simple to check</td><td>Often cautious</td></tr></table>

<h3>Contraction with weights</h3>
<p>Sometimes a rule is not a contraction in ordinary distance but <b>is</b> one in a weighted distance $\|x\|_P = \sqrt{x^\top Px}$ (some directions count more than others). Finding a good weighting $P$ can make the guarantee much less cautious. Searching for such weightings by computer (using "linear matrix inequalities") is an active research topic, especially for learning on networks, where $P$ can follow the network's shape.</p>
<p class="key">Strongly monotone games with Lipschitz gradients make gradient play a contraction for $\eta &lt; 2\mu/L^2$: a unique equilibrium, convergence from every start, and a guaranteed rate, at the cost of cautious step sizes.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A contraction brings every pair of points closer by factor $\rho &lt; 1$.</li>
<li>Banach: one fixed point, reached from everywhere, error like $\rho^t$.</li>
<li>Strongly monotone + Lipschitz: gradient play contracts for $\eta &lt; 2\mu/L^2$.</li>
<li>Cournot: guarantee 0.22, exact local limit 0.67. Cautious but global.</li></ul></div>`;
