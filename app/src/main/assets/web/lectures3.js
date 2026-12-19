/* Strategic Chaos Steps — full lectures, part 3 (Module 5: learning rules as dynamical systems;
   Module 6: when learning fails to converge). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m5l1 = R`
<h3>The simplest learning rule</h3>
<p><b>Best-response dynamics:</b> each round, every player switches to its best response to what the others did last round:</p>
<p>$$s_i(t+1) = BR_i\big(s_{-i}(t)\big)$$</p>
<p>It is simple and needs only memory of one round. In potential games where players take turns, it reaches an equilibrium. But with simultaneous moves it often cycles.</p>
<p><b>Matching Pennies.</b> Player 1 wins if the coins match; player 2 wins if they differ. Start at (H, H):</p>
<table class="tbl"><tr><th>Round</th><th>Player 1</th><th>Player 2</th><th>Who wants to switch</th></tr>
<tr><td>1</td><td>H</td><td>H</td><td>Player 2 (to mismatch)</td></tr>
<tr><td>2</td><td>H</td><td>T</td><td>Player 1 (to match)</td></tr>
<tr><td>3</td><td>T</td><td>T</td><td>Player 2</td></tr>
<tr><td>4</td><td>T</td><td>H</td><td>Player 1</td></tr>
<tr><td>5</td><td>H</td><td>H</td><td>…back to the start</td></tr></table>
<p>The play goes round a cycle of four profiles forever. (Here we let only the unhappy player switch; with both switching at once the cycle is even more immediate.) The equilibrium, both mixing 50/50, is never reached.</p>

<h3>Fictitious play: adding memory</h3>
<p>George Brown (1951) proposed that each player track the <b>empirical frequency</b> of the opponent's past actions and best-respond to that average:</p>
<p>$$\bar y(t) = \frac1t\sum_{k=1}^{t} e_{a_{-i}(k)}, \qquad a_i(t+1) \in BR_i\big(\bar y(t)\big)$$</p>
<p>$e_a$ is the vector with 1 in position $a$ and 0 elsewhere, so $\bar y(t)$ is simply the fraction of rounds the opponent played each action.</p>
<p><b>Why it is smoother.</b> The average changes by only about $1/t$ each round: after 100 rounds, one more observation moves it by at most 1%. So the best response changes rarely, and the frequencies drift slowly.</p>
<table class="tbl"><tr><th>Game class</th><th>Does fictitious play converge (in frequencies)?</th></tr>
<tr><td>Two-player zero-sum games</td><td>Yes (Robinson 1951)</td></tr>
<tr><td>2×2 games</td><td>Yes (Miyasawa 1961)</td></tr>
<tr><td>Potential games</td><td>Yes (Monderer and Shapley 1996)</td></tr>
<tr><td>General games</td><td>No: Shapley's 3×3 counterexample (Module 6)</td></tr></table>
<p>In Matching Pennies, the actual moves keep switching, but the frequencies approach (½, ½): the equilibrium.</p>

<h3>The engineering view</h3>
<p>Fictitious play is a <b>best-response controller fed by a running-average filter</b>. The filter's memory is what makes it smoother than plain best response. Replacing the $1/t$ average by an exponential moving average with fixed weight (forgetting old data) gives faster adaptation but less smoothing, and can bring back cycles. Replacing the hard best response by a softmax gives <b>smooth fictitious play</b>, whose rest points are logit (quantal response) equilibria (Module 8).</p>
<p class="key">Best-response dynamics are fast but often cycle; fictitious play adds memory, which smooths the dynamics and guarantees convergence in zero-sum, 2×2 and potential games, but not in general.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Best-response dynamics: $s_i(t+1) = BR_i(s_{-i}(t))$; can cycle forever.</li>
<li>Fictitious play: best-respond to the opponent's empirical frequencies.</li>
<li>The average changes by about $1/t$ per round, so play is smoother.</li>
<li>Converges in zero-sum, 2×2 and potential games; not in general.</li></ul></div>`;

LECTURES.m5l2 = R`
<h3>Learning as evolution</h3>
<p>The <b>replicator dynamics</b> (Taylor and Jonker 1978) come from biology: strategies that earn more than average grow in the population. With mixed strategy $x$ and payoff matrix $A$ (one population playing itself):</p>
<p>$$\dot x_i = x_i\big[(Ax)_i - x^\top Ax\big]$$</p>
<ul><li>$(Ax)_i$: the payoff of strategy $i$ against the current population.</li>
<li>$x^\top Ax$: the average payoff.</li>
<li>Growth rate of strategy $i$ = its payoff minus the average payoff.</li></ul>
<p>For two players (two populations) with matrices $A$ and $B$:</p>
<p>$$\dot x_i = x_i\big[(Ay)_i - x^\top Ay\big], \qquad \dot y_j = y_j\big[(B^\top x)_j - x^\top By\big]$$</p>

<h3>A moment of replicator dynamics in RPS</h3>
<p>At $x = (0.5, 0.3, 0.2)$ (Rock, Paper, Scissors) with $\varepsilon = 0$: $Ax = (-0.1, 0.3, -0.2)$ (computed in Module 2), and the average is $x^\top Ax = 0.5(-0.1) + 0.3(0.3) + 0.2(-0.2) = 0$.</p>
<table class="tbl"><tr><th>Strategy</th><th>Payoff − average</th><th>$\dot x_i$</th></tr>
<tr><td>Rock</td><td>−0.1</td><td>$0.5 \times (-0.1) = -0.05$</td></tr>
<tr><td>Paper</td><td>+0.3</td><td>$0.3 \times 0.3 = +0.09$</td></tr>
<tr><td>Scissors</td><td>−0.2</td><td>$0.2 \times (-0.2) = -0.04$</td></tr></table>
<p>Paper grows (it beats the common Rock); Rock and Scissors shrink. The rates add to zero, so $x$ stays a probability vector. As Paper spreads, Scissors becomes the best reply and grows next, and so on round the triangle.</p>

<h3>Key facts</h3>
<ul><li>Every Nash equilibrium is a rest point, but not every rest point is Nash: every pure strategy (a corner) is a rest point, because absent strategies cannot appear.</li>
<li>Stable interior rest points are Nash equilibria (the "folk theorem of evolutionary game theory").</li>
<li>In RPS, the tie payoff decides the outcome:</li></ul>
<table class="tbl"><tr><th>Tie payoff ε</th><th>Replicator behaviour around (1/3, 1/3, 1/3)</th></tr>
<tr><td>ε &lt; 0</td><td>Spirals inward: converges to the equilibrium</td></tr>
<tr><td>ε = 0</td><td>Closed cycles forever: the product $x_1x_2x_3$ is conserved</td></tr>
<tr><td>ε &gt; 0</td><td>Spirals outward toward a cycle along the edges (heteroclinic cycle)</td></tr></table>
<p>The conserved quantity at ε = 0 can be checked: $\frac{d}{dt}\ln(x_1x_2x_3) = \sum_i [(Ax)_i - x^\top Ax] = (\text{sum of } Ax) - 3x^\top Ax = 0 - 0 = 0$, since each column of the RPS matrix sums to zero and $x^\top Ax = 0$.</p>

<h3>Not only biology</h3>
<p>The replicator dynamics are the continuous-time limit of many learning algorithms used in AI, including multiplicative weights and Boltzmann Q-learning (next lesson). That is why results about replicator dynamics, such as cycling in zero-sum games, predict what learning algorithms do.</p>
<p class="key">Replicator dynamics: a strategy grows at the rate its payoff exceeds the average. In RPS a tiny tie payoff decides between convergence, endless cycles and drift to the edges.</p>
<p>In the simulator, change ε and watch the three behaviours.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$\dot x_i = x_i[(Ax)_i - x^\top Ax]$: growth = payoff − average.</li>
<li>Nash equilibria are rest points; stable interior rest points are Nash.</li>
<li>RPS: ε &lt; 0 converges, ε = 0 cycles (conserved product), ε &gt; 0 drifts out.</li>
<li>Replicator is the small-step limit of many AI learning rules.</li></ul></div>`;

LECTURES.m5l3 = R`
<h3>The workhorse of online learning</h3>
<p><b>Multiplicative weights update</b> (MWU, also called Hedge or exponential weights) multiplies each action's weight by the exponential of its payoff:</p>
<p>$$x_i(t+1) = \frac{x_i(t)\,e^{\eta\,u_i(t)}}{\sum_k x_k(t)\,e^{\eta\,u_k(t)}}$$</p>
<p>where $u_i(t) = (Ay(t))_i$ is action $i$'s payoff against the opponent and $\eta$ is the step size. Equivalently, $x(t)$ is the <b>softmax</b> of $\eta$ times the cumulative payoffs.</p>
<p><b>One step by hand.</b> Start at $x = (\frac13, \frac13, \frac13)$ in RPS with $\eta = 0.5$, against an opponent whose play gives action payoffs $u = (-0.1, 0.3, -0.2)$:</p>
<table class="tbl"><tr><th>Action</th><th>$e^{\eta u_i}$</th><th>Weight × factor</th><th>New probability</th></tr>
<tr><td>Rock</td><td>$e^{-0.05} = 0.951$</td><td>0.317</td><td>$0.317/1.006 = 0.315$</td></tr>
<tr><td>Paper</td><td>$e^{0.15} = 1.162$</td><td>0.387</td><td>0.385</td></tr>
<tr><td>Scissors</td><td>$e^{-0.10} = 0.905$</td><td>0.302</td><td>0.300</td></tr></table>
<p>(The weights × factors add to 1.006; dividing by it renormalizes.) Paper gains a little probability. As $\eta \to 0$ the update becomes exactly the replicator dynamics: <b>replicator is the small-step limit of MWU</b>.</p>
<p>MWU has a famous guarantee: its average regret goes to zero, whatever the opponent does (no-regret learning). But a guarantee about averages says little about day-to-day behaviour, as Module 6 shows.</p>

<h3>Softmax choice and Q-learning</h3>
<p>In reinforcement learning, each agent keeps value estimates $Q_i$ for its actions and plays with softmax (Boltzmann) probabilities:</p>
<p>$$x_i = \frac{e^{\beta Q_i}}{\sum_k e^{\beta Q_k}}$$</p>
<p>$\beta$ is the "intensity of choice": $\beta = 0$ is random play, large $\beta$ is almost always the best-valued action. With $Q = (1, 2)$ and $\beta = 1$: $x = (\frac{e}{e + e^2}, \frac{e^2}{e + e^2}) = (0.27, 0.73)$.</p>

<h3>Q-learning dynamics with exploration</h3>
<p>When Q-learning is slow, the strategy follows the replicator dynamics plus an <b>entropy (exploration) term</b> (Tuyls et al. 2003; Sato and Crutchfield 2003):</p>
<p>$$\frac{\dot x_i}{x_i} = \beta\big[(Ay)_i - x^\top Ay\big] + \alpha\Big[-\ln x_i + \sum_k x_k\ln x_k\Big]$$</p>
<ul><li>The first bracket pushes toward better payoffs (replicator).</li>
<li>The second, scaled by the memory-loss rate $\alpha$, pulls toward uniform play: it is positive for rare actions (small $x_i$, large $-\ln x_i$) and negative for common ones.</li></ul>
<p>Their balance decides whether learning converges, cycles or turns chaotic. The rest points are <b>quantal response (logit) equilibria</b> rather than Nash equilibria (Kianercy and Galstyan 2012); as exploration fades, they approach Nash.</p>
<table class="tbl"><tr><th>Rule</th><th>Time</th><th>Rest points</th><th>In zero-sum RPS</th></tr>
<tr><td>Replicator</td><td>Continuous</td><td>Nash (and corners)</td><td>Cycles</td></tr>
<tr><td>MWU, fixed η</td><td>Discrete</td><td>Same</td><td>Spirals outward</td></tr>
<tr><td>Q-learning with exploration</td><td>Continuous limit</td><td>Logit equilibria</td><td>Exploration damps the cycles toward the centre</td></tr></table>
<p class="key">MWU, softmax and Q-learning are close relatives of the replicator dynamics. Step size and exploration act as bifurcation parameters: they decide between convergence, cycles and chaos.</p>
<p>Try MWU in the simulator: at ε = 0 the replicator cycles, but MWU with any fixed η spirals outward.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>MWU: multiply weights by $e^{\eta u_i}$ and renormalize; its small-$\eta$ limit is the replicator.</li>
<li>Softmax: $x_i \propto e^{\beta Q_i}$, with $\beta$ the intensity of choice.</li>
<li>Q-learning ≈ replicator + entropy term weighted by memory loss $\alpha$.</li>
<li>Exploration makes rest points logit equilibria instead of Nash equilibria.</li></ul></div>`;

LECTURES.m5l4 = R`
<h3>Learning with continuous actions</h3>
<p>When actions are continuous (quantities, prices, power, neural network weights), the natural rule is <b>gradient play</b>: each player takes a small step up its own payoff gradient:</p>
<p>$$x_i(t+1) = x_i(t) + \eta\,\nabla_{x_i}u_i\big(x(t)\big)$$</p>
<p>$\nabla_{x_i}u_i$ is the slope of player $i$'s payoff in its own action only. Each player optimizes its own objective; nobody optimizes a common one.</p>

<h3>The game Jacobian</h3>
<p>Stack the individual gradients into one vector field $\omega(x) = (\nabla_{x_1}u_1, \dots, \nabla_{x_n}u_n)$. Its Jacobian $H = \partial\omega/\partial x$ is the <b>game Jacobian</b> (Balduzzi et al. 2018; Mazumdar, Ratliff and Sastry 2020). Unlike a Hessian in optimization, $H$ is generally <b>not symmetric</b>, because player 1's payoff responds to player 2's action differently from the other way round. Split it:</p>
<p>$$H = \underbrace{\tfrac12(H + H^\top)}_{S:\ \text{climbing part}} + \underbrace{\tfrac12(H - H^\top)}_{A:\ \text{rotating part}}$$</p>
<ul><li>If $A = 0$, the game is locally a potential game: gradient play behaves like optimization.</li>
<li>If $S = 0$, the game is locally zero-sum-like (Hamiltonian): gradient play rotates around the equilibrium.</li></ul>

<h3>Local stability of gradient play</h3>
<p>Near an equilibrium, gradient play is the linear map $z(t+1) = (I + \eta H)z(t)$. Each eigenvalue $\mu$ of $H$ becomes an eigenvalue $1 + \eta\mu$ of the map, so it is stable when</p>
<p>$$|1 + \eta\mu_k| &lt; 1 \quad \text{for all eigenvalues } \mu_k \text{ of } H$$</p>
<p>Geometrically: $\eta\mu$ must lie inside the circle of radius 1 centred at −1.</p>
<p><b>Worked example.</b> $H = \begin{pmatrix} -1 &amp; 1 \\ -1 &amp; -1 \end{pmatrix}$ has $S = -I$ (climbing) and $A = \begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}$ (rotating). Its eigenvalues are $\mu = -1 \pm i$. Then $|1 + \eta(-1 \pm i)|^2 = (1 - \eta)^2 + \eta^2$, which is below 1 exactly when $2\eta^2 - 2\eta &lt; 0$, i.e. $0 &lt; \eta &lt; 1$.</p>
<table class="tbl"><tr><th>$\eta$</th><th>$|1 + \eta\mu|$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>$\sqrt{0.25 + 0.25} = 0.71$</td><td>Converges, spiralling</td></tr>
<tr><td>1</td><td>1</td><td>Neutral circles</td></tr>
<tr><td>1.5</td><td>$\sqrt{0.25 + 2.25} = 1.58$</td><td>Spirals outward</td></tr></table>

<h3>Pure rotation is always unstable</h3>
<p>If $S = 0$ (pure rotation), the eigenvalues are purely imaginary, $\mu = \pm i\omega$. Then $|1 + i\eta\omega| = \sqrt{1 + \eta^2\omega^2} &gt; 1$ for every $\eta &gt; 0$: simultaneous gradient play <b>always spirals outward</b>, however small $\eta$ is. This is the Euler-step effect from Module 3 in game form, and it is the mathematical root of unstable GAN training and of cycling in competitive learning. Module 9 shows the cures (extragradient, optimism).</p>
<p class="key">The game Jacobian splits into a climbing (symmetric) and a rotating (antisymmetric) part. Gradient play is stable when every $1 + \eta\mu$ lies inside the unit circle; pure rotation is never stable for simultaneous steps.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Gradient play: each player climbs its own payoff gradient.</li>
<li>Game Jacobian $H = S + A$: climbing plus rotating parts.</li>
<li>Stable iff $|1 + \eta\mu_k| &lt; 1$ for every eigenvalue.</li>
<li>Purely rotational games make simultaneous gradient play diverge for any step size.</li></ul></div>`;

LECTURES.m6l1 = R`
<h3>A small game that broke a conjecture</h3>
<p>In the 1950s it was hoped that fictitious play would converge in every game. In 1964 Lloyd Shapley gave a simple 3×3 counterexample:</p>
<table class="payoff"><tr><th></th><th>1</th><th>2</th><th>3</th></tr>
<tr><th>1</th><td>(1, 0)</td><td>(0, 1)</td><td>(0, 0)</td></tr>
<tr><th>2</th><td>(0, 0)</td><td>(1, 0)</td><td>(0, 1)</td></tr>
<tr><th>3</th><td>(0, 1)</td><td>(0, 0)</td><td>(1, 0)</td></tr></table>
<p>Each cell is (row player's payoff, column player's payoff). The row player wins on the diagonal; the column player wins one step to the right (wrapping around). They never win in the same cell, so someone always wants to switch. The unique Nash equilibrium is for both players to mix (1/3, 1/3, 1/3).</p>

<h3>What fictitious play does</h3>
<p>Start with row playing 1 and column playing 2 (column is winning). Row's history is all "1", so column keeps best-responding with 2. Column's history fills with "2", so eventually row's best response becomes 2 (to win on the diagonal). Then column's best response becomes 3, then row's becomes 3, then column's 1, and so on.</p>
<p>The play moves through a cycle of six cells: (1,2) → (2,2) → (2,3) → (3,3) → (3,1) → (1,1) → (1,2) → …</p>
<p>The key point: each "run" (the time spent in one cell) must last long enough to change the <b>whole history's</b> average enough to flip a best response. Since the history keeps growing, each run lasts longer than the previous one, by a roughly constant factor. The empirical frequencies therefore swing in ever larger loops around (1/3, 1/3, 1/3) and never settle.</p>
<table class="tbl"><tr><th>Run number</th><th>Typical length (grows geometrically)</th></tr>
<tr><td>1</td><td>a few rounds</td></tr>
<tr><td>6</td><td>tens of rounds</td></tr>
<tr><td>12</td><td>hundreds of rounds</td></tr>
<tr><td>18</td><td>thousands of rounds</td></tr></table>

<h3>The deeper lesson: Hart and Mas-Colell</h3>
<p>Maybe fictitious play is just a bad rule? Hart and Mas-Colell (2003) proved something much stronger: <b>uncoupled</b> dynamics, where each player's rule depends only on its own payoffs (not the opponents' payoff functions), cannot be guaranteed to converge to Nash equilibrium in all games. They used games like Shapley's as counterexamples. Non-convergence is not a bug of one rule; it is built into the problem whenever players do not know each other's payoffs.</p>
<p>That is why the rest of this course asks "when does learning converge, and how can we make it converge?" rather than assuming it does.</p>
<p class="key">Shapley's game shows fictitious play can cycle forever with growing run lengths. Hart and Mas-Colell showed no uncoupled learning rule converges to Nash in every game.</p>
<p>The simulator plays Shapley's game: watch the runs grow and the frequency triangle trace widening loops.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Shapley (1964): a 3×3 game where fictitious play never converges.</li>
<li>Play cycles through six cells; each run lasts longer than the last.</li>
<li>Frequencies swing in widening loops around (1/3, 1/3, 1/3).</li>
<li>Uncoupled dynamics cannot guarantee Nash convergence in all games.</li></ul></div>`;

LECTURES.m6l2 = R`
<h3>Why competition rotates</h3>
<p>In a zero-sum game, my gain is your loss. If I lean toward one strategy, you adapt to exploit it; that makes my strategy worse, so I adapt; that makes your exploitation worse, so you adapt, and so on, <b>around</b> the equilibrium. Learning in zero-sum games feels a rotation, not a pull.</p>

<h3>How different rules behave</h3>
<table class="tbl"><tr><th>Learning rule</th><th>Behaviour in a zero-sum game with an interior equilibrium</th></tr>
<tr><td>Replicator (continuous)</td><td>Cycles forever: a KL-divergence quantity is conserved; orbits are recurrent (Piliouras and Shamma 2014)</td></tr>
<tr><td>Multiplicative weights, fixed η</td><td>Moves away from the equilibrium toward the boundary (Bailey and Piliouras 2018)</td></tr>
<tr><td>Simultaneous gradient descent–ascent</td><td>Spirals outward (Module 5)</td></tr>
<tr><td>Follow-the-regularized-leader family</td><td>Recurrent / cycling (Mertikopoulos, Papadimitriou and Piliouras 2018)</td></tr></table>

<h3>The conserved quantity</h3>
<p>The <b>Kullback–Leibler divergence</b> measures how far a strategy $x$ is from the equilibrium $x^*$:</p>
<p>$$D_{KL}(x^*\|x) = \sum_i x_i^*\ln\frac{x_i^*}{x_i}$$</p>
<p>It is zero only at $x = x^*$ and grows as $x$ moves away. For replicator dynamics in a two-player zero-sum game with interior equilibrium,</p>
<p>$$\frac{d}{dt}\Big[D_{KL}(x^*\|x) + D_{KL}(y^*\|y)\Big] = 0$$</p>
<p>The total "distance" from equilibrium never changes: orbits move on closed level sets, neither approaching nor leaving. <b>Example:</b> in RPS with $x^* = (\frac13, \frac13, \frac13)$ and $x = (0.5, 0.3, 0.2)$: $D_{KL} = \frac13[\ln\frac{1/3}{0.5} + \ln\frac{1/3}{0.3} + \ln\frac{1/3}{0.2}] = \frac13[-0.405 + 0.105 + 0.511] = 0.070$. The learning orbit through this point keeps that value forever.</p>
<p>Discrete MWU breaks the balance: each step increases the total divergence a little, so strategies drift outward to the boundary, as the Euler-step argument predicts.</p>

<h3>Average versus day-to-day</h3>
<p>No-regret rules like MWU still have <b>time-averages</b> that converge to the equilibrium in two-player zero-sum games:</p>
<p>$$\bar x(T) = \frac1T\sum_{t=1}^{T}x(t) \to x^*$$</p>
<p>But the day-to-day strategies (the "last iterate") do not. <b>Example:</b> a strategy that alternates (0.9, 0.1), (0.1, 0.9), (0.9, 0.1), … has time-average (0.5, 0.5), the equilibrium of Matching Pennies, while each day is far from it.</p>
<p>For real systems (prices, power levels, traffic), the day-to-day behaviour is what people experience. A market whose prices swing wildly is not reassured by a correct long-run average.</p>
<p class="key">Zero-sum games make learning rotate: replicator cycles (conserving KL divergence), MWU and simultaneous gradients spiral out. Time-averages may converge while day-to-day play does not.</p>
<p>Use the simulator with ε = 0: compare the replicator (closed loop) with MWU (outward spiral). Increase η and watch MWU drift out faster.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Competition creates rotation around the equilibrium.</li>
<li>Replicator conserves $D_{KL}(x^*\|x) + D_{KL}(y^*\|y)$: closed orbits.</li>
<li>MWU with fixed η and simultaneous GDA drift outward.</li>
<li>Time-averages converge; last iterates need not.</li></ul></div>`;

LECTURES.m6l3 = R`
<h3>Chaos in the smallest interesting game</h3>
<p>Can learning be chaotic in a game with only two players and three actions each? Sato, Akiyama and Farmer (2002, PNAS) showed that it can. Two players play Rock–Paper–Scissors with tie payoffs $\varepsilon_x$ and $\varepsilon_y$ (which may differ: a tie can feel like a small win to one player and a small loss to the other):</p>
<p>$$A = \begin{pmatrix}\varepsilon_x &amp; -1 &amp; 1\\ 1 &amp; \varepsilon_x &amp; -1\\ -1 &amp; 1 &amp; \varepsilon_x\end{pmatrix},\qquad B = \begin{pmatrix}\varepsilon_y &amp; -1 &amp; 1\\ 1 &amp; \varepsilon_y &amp; -1\\ -1 &amp; 1 &amp; \varepsilon_y\end{pmatrix}$$</p>
<p>$B$ is written from player Y's point of view (rows are Y's actions), so Y's action payoffs are $(Bx)_j$. Both learn with replicator dynamics.</p>

<h3>The findings</h3>
<table class="tbl"><tr><th>Tie payoffs</th><th>Game type</th><th>Learning behaviour</th></tr>
<tr><td>$\varepsilon_x = \varepsilon_y = 0$</td><td>Zero-sum</td><td>Regular, quasi-periodic motion on tori</td></tr>
<tr><td>$\varepsilon_x + \varepsilon_y = 0$, e.g. $0.5$ and $-0.5$</td><td>Zero-sum (Hamiltonian dynamics)</td><td>Many starts give chaotic learning with positive Lyapunov exponent, mixed with regular islands</td></tr>
<tr><td>$\varepsilon_x + \varepsilon_y \ne 0$</td><td>Not zero-sum</td><td>Dissipative: converge, drift to the edges, or more complex behaviour depending on signs</td></tr></table>
<p>When $\varepsilon_x + \varepsilon_y = 0$ (a tie is worth $+\varepsilon$ to one and $-\varepsilon$ to the other), the game is still zero-sum and the learning dynamics conserve a quantity, so they are <b>Hamiltonian</b>: no attractors, but chaotic seas. The strategies wander irregularly forever, even though the game is tiny and the rule is deterministic.</p>

<h3>Reading the chaos</h3>
<ul><li>The state has 4 free variables (two probability triangles, each with 2 degrees of freedom) and one conserved quantity, so the motion lives on 3D surfaces: enough room for chaos.</li>
<li>The largest Lyapunov exponent is positive for chaotic starts and close to zero for regular ones.</li>
<li>Two starts that differ by 0.001 in Rock probability stay close for a while, then diverge completely in the chaotic regime, while staying close in the regular regime.</li></ul>
<p>Later, Sato and Crutchfield (2003) derived the Q-learning version (with the entropy term of Module 5) and showed that memory loss turns the Hamiltonian chaos into dissipative behaviour: chaotic attractors, limit cycles or convergence depending on $\alpha$.</p>

<h3>Why it matters</h3>
<p class="key">Chaos does not need many players or complicated games. It can appear in the simplest strategic interaction once players learn instead of jumping to equilibrium. Predicting learning outcomes from the equilibrium alone can fail even in Rock–Paper–Scissors.</p>
<p>In the simulator, run $\varepsilon_x = 0.5$, $\varepsilon_y = -0.5$, then $\varepsilon_x = \varepsilon_y = 0$. Compare the Lyapunov estimates and the separation charts.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Sato–Akiyama–Farmer: RPS with tie payoffs $\varepsilon_x, \varepsilon_y$ and replicator learning.</li>
<li>$\varepsilon_x + \varepsilon_y = 0$: Hamiltonian dynamics; chaos for nonzero ties.</li>
<li>Positive Lyapunov exponents in a two-player, three-action game.</li>
<li>Memory loss (Q-learning) turns conservative chaos into dissipative dynamics.</li></ul></div>`;

LECTURES.m6l4 = R`
<h3>What is typical?</h3>
<p>Rock–Paper–Scissors and Shapley's game are special. What happens in a "typical" large game? A series of studies used <b>random games</b> (payoffs drawn at random with controlled properties) to find out.</p>
<table class="tbl"><tr><th>Study</th><th>Setting</th><th>Main finding</th></tr>
<tr><td>Galla and Farmer (2013, PNAS)</td><td>Two players, many actions, experience-weighted attraction learning</td><td>When the game is competitive (payoffs negatively correlated) and memory is long, learning usually does not converge: limit cycles or high-dimensional chaos</td></tr>
<tr><td>Sanders, Farmer and Galla (2018, Sci. Rep.)</td><td>Many players</td><td>As the number of players grows, chaotic dynamics become more common</td></tr>
<tr><td>Pangallo, Heinrich and Farmer (2019, Sci. Adv.)</td><td>Many learning rules, generic games</td><td>Whether best-reply cycles exist predicts well whether learning converges</td></tr>
<tr><td>Palaiopanos, Panageas and Piliouras (2017, NeurIPS)</td><td>Congestion (potential) games, MWU</td><td>Large constant steps produce limit cycles and chaos; small steps converge</td></tr>
<tr><td>Cheung and Piliouras (2019, COLT)</td><td>Online learning in zero-sum games</td><td>Butterfly effects (chaos) and "vortices instead of equilibria"</td></tr></table>

<h3>The Galla–Farmer phase diagram</h3>
<p>Galla and Farmer described outcomes with two numbers:</p>
<ul><li>$\Gamma$: the correlation between the two players' payoffs. $\Gamma = -1$ is zero-sum (pure competition), $\Gamma = +1$ is pure common interest.</li>
<li>$\alpha$: the memory-loss rate. Small $\alpha$ = long memory.</li></ul>
<table class="tbl"><tr><th></th><th>Short memory (large α)</th><th>Long memory (small α)</th></tr>
<tr><td>Cooperative ($\Gamma &gt; 0$)</td><td>Converges</td><td>Converges (often to one of many equilibria)</td></tr>
<tr><td>Competitive ($\Gamma &lt; 0$)</td><td>Converges (near uniform play)</td><td>Cycles or chaos</td></tr></table>
<p>Long memory makes players sharper, closer to best responding, which in competitive games means more rotation and instability. Forgetting acts like damping.</p>

<h3>Best-reply cycles as a predictor</h3>
<p>Pangallo and colleagues counted, in each game, how much of the best-reply structure consisted of <b>cycles</b> (A's best reply to B is C, B's best reply to C is D, … back to A) versus <b>fixed points</b> (pure equilibria). Games with no best-reply cycles almost always led learning to converge; games dominated by cycles almost never did, across rules as different as fictitious play, reinforcement learning and replicator dynamics. This gives a quick, rule-independent check you can compute for your own game.</p>

<h3>Take-away</h3>
<p class="key">Equilibrium is the exception rather than the rule for learning in complicated, competitive games. In simple, cooperative or potential-like games with small learning steps, equilibrium is the norm.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Random-game studies ask what learning typically does.</li>
<li>Competition + long memory → cycles or chaos (Galla and Farmer).</li>
<li>More players → more chaos (Sanders et al.).</li>
<li>Best-reply cycles predict non-convergence across learning rules (Pangallo et al.).</li></ul></div>`;

LECTURES.m6l5 = R`
<h3>A quick diagnostic map</h3>
<p>Before simulating a new model, use this table to judge whether learning is likely to settle:</p>
<table class="tbl"><tr><th>Situation</th><th>Usually converges?</th><th>Reason / reference</th></tr>
<tr><td>Potential game + small steps</td><td>Yes</td><td>Learning climbs the potential (Monderer and Shapley 1996)</td></tr>
<tr><td>Dominance-solvable game</td><td>Yes</td><td>Dominated actions die out</td></tr>
<tr><td>Strictly monotone (diagonally strictly concave) continuous game</td><td>Yes</td><td>Unique equilibrium; gradient play contracts (Rosen 1965)</td></tr>
<tr><td>Two-player zero-sum, no-regret learning</td><td>Time-average yes, day-to-day no</td><td>Module 6, lesson 2</td></tr>
<tr><td>Same models with large learning steps</td><td>Often no</td><td>Flip bifurcations, cycles, chaos (Module 7)</td></tr>
<tr><td>Many actions, competitive, long memory</td><td>Often no</td><td>Galla and Farmer 2013</td></tr>
<tr><td>Games with best-reply cycles</td><td>Often no</td><td>Pangallo et al. 2019</td></tr></table>

<h3>Rosen's condition</h3>
<p>For continuous games, a powerful sufficient condition is <b>diagonal strict concavity</b> (Rosen 1965):</p>
<p>$$(x - x')^\top\big(\omega(x) - \omega(x')\big) &lt; 0 \quad \text{for all } x \ne x'$$</p>
<p>where $\omega$ is the stacked gradient vector. It says: the pseudo-gradient always points "back toward" other points, like a ball in a bowl. Then the equilibrium is unique and continuous-time gradient play converges to it. A local version: the symmetric part $S$ of the game Jacobian is negative definite.</p>
<p><b>Check for Cournot.</b> With $\omega = (a - c - 2bq_1 - bq_2,\ a - c - 2bq_2 - bq_1)$, the Jacobian is $H = \begin{pmatrix} -2b &amp; -b \\ -b &amp; -2b \end{pmatrix}$, symmetric with eigenvalues $-3b$ and $-b$, both negative. So Cournot with linear demand is diagonally strictly concave: gradient <b>flow</b> converges. Yet gradient <b>steps</b> become chaotic when $\alpha(a - c) &gt; 2$ (Module 7). Structure is not enough; speed matters too.</p>

<h3>Two questions to always ask</h3>
<ol><li><b>Structure:</b> does the game's structure (potential vs rotational parts) allow convergence?</li>
<li><b>Speed:</b> even if it does, is the learning step small enough to avoid overshooting?</li></ol>
<table class="tbl"><tr><th></th><th>Slow learning</th><th>Fast learning</th></tr>
<tr><td>Potential-like structure</td><td>Converges</td><td>Can overshoot: cycles, chaos (Palaiopanos et al. 2017; Cournot)</td></tr>
<tr><td>Rotation-dominated structure</td><td>Cycles or slow drift</td><td>Divergence or chaos</td></tr></table>
<p class="key">Convergence needs both a favourable structure (potential, monotone, dominance-solvable) and a small enough step. Check both before trusting an equilibrium prediction.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Potential, dominance-solvable and monotone games usually converge with small steps.</li>
<li>Rosen: $(x - x')^\top(\omega(x) - \omega(x')) &lt; 0$ gives a unique, attracting equilibrium for flows.</li>
<li>Zero-sum no-regret: time-average converges, last iterate does not.</li>
<li>Even good structure fails with large steps.</li></ul></div>`;
