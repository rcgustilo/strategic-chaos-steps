/* Strategic Chaos Steps — full lectures, part 3 (Module 5: learning rules as dynamical systems;
   Module 6: when learning fails to converge). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 5: LEARNING RULES ============================== */

LECTURES.m5l1 = R`
<h3>The simplest learning rule: best response</h3>
<p>The simplest way to learn: <b>every round, switch to whatever would have been best against what the others did last round.</b> This is called <b>best-response dynamics</b>:</p>
$$s_i(t+1) = BR_i\big(s_{-i}(t)\big)$$
<p>Read it as: "player $i$'s action next round = the best response to the others' actions this round." It needs memory of only one round.</p>
<p>It sometimes works. In potential games (Module 2) where players take turns, it reaches an equilibrium. But it often goes round in circles.</p>
<div class="derive"><h4>Example: Matching Pennies cycles forever</h4>
<p>Player 1 wins if the two coins match; player 2 wins if they differ. Start at (H, H). Each round, the unhappy player switches:</p>
<table class="tbl small"><tr><th>Round</th><th>Player 1</th><th>Player 2</th><th>Who is unhappy</th></tr>
<tr><td>1</td><td>H</td><td>H</td><td>Player 2 (coins match), switches to T</td></tr>
<tr><td>2</td><td>H</td><td>T</td><td>Player 1 (coins differ), switches to T</td></tr>
<tr><td>3</td><td>T</td><td>T</td><td>Player 2, switches to H</td></tr>
<tr><td>4</td><td>T</td><td>H</td><td>Player 1, switches to H</td></tr>
<tr><td>5</td><td>H</td><td>H</td><td>…back to the start</td></tr></table>
<p>The play goes round a loop of four situations forever. The equilibrium (both mixing 50/50) is never reached. (If both switch at the same time, the cycle is even quicker.)</p></div>

<h3>Fictitious play: adding memory</h3>
<p>George Brown (1951) suggested a smarter rule: <b>keep track of how often the opponent has played each action, and best-respond to that average.</b> This is called <b>fictitious play</b>. (The name comes from imagining playing the game in your head against the opponent's past behaviour.)</p>
$$\bar y(t) = \frac1t\sum_{k=1}^{t} e_{a_{-i}(k)}, \qquad a_i(t+1) \in BR_i\big(\bar y(t)\big)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$a_{-i}(k)$</td><td>What the opponent played in round $k$</td></tr>
<tr><td>$e_a$</td><td>A tally mark: 1 in position $a$, 0 elsewhere</td></tr>
<tr><td>$\bar y(t)$</td><td>"y bar": the fraction of rounds the opponent played each action so far</td></tr>
<tr><td>$BR_i(\bar y(t))$</td><td>The best response to that history of fractions</td></tr></table>
<div class="derive"><h4>Example: what the average looks like</h4>
<p>After 10 rounds of Rock–Paper–Scissors, the opponent played Rock 5 times, Paper 3 times, Scissors 2 times. Then $\bar y = (0.5, 0.3, 0.2)$. The best response is Paper (it beats the most common action, Rock).</p></div>
<p><b>Why it is smoother.</b> The average changes only a little each round, by about $1/t$. After 100 rounds, one new observation moves it by at most 1%. So the best response changes rarely, and play drifts slowly instead of jumping around.</p>
<table class="tbl"><tr><th>Type of game</th><th>Does fictitious play converge (in the averages)?</th></tr>
<tr><td>Two-player zero-sum games</td><td>Yes (Robinson 1951)</td></tr>
<tr><td>2×2 games</td><td>Yes (Miyasawa 1961)</td></tr>
<tr><td>Potential games</td><td>Yes (Monderer and Shapley 1996)</td></tr>
<tr><td>General games</td><td>No: Shapley's 3×3 counterexample (Module 6)</td></tr></table>
<p>In Matching Pennies, the actual moves keep switching, but the <b>fractions</b> approach (½, ½), which is the equilibrium.</p>

<h3>The engineering view</h3>
<p>An engineer would describe fictitious play as a <b>best-response controller fed by a running-average filter</b>. A filter smooths a noisy signal; here, the average smooths the opponent's behaviour.</p>
<ul><li>If you replace the long-run average with one that slowly <b>forgets</b> old rounds, learning adapts faster but is less smooth, and cycles can come back.</li>
<li>If you replace the strict "always pick the best" with a softer "pick better actions more often" (softmax), you get <b>smooth fictitious play</b>, whose resting points are logit equilibria (Module 8).</li></ul>
<p class="key">Best-response dynamics are fast but often cycle; fictitious play adds memory, which smooths the dynamics and guarantees convergence in zero-sum, 2×2 and potential games, but not in general.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Best-response dynamics: switch to the best reply to last round; can cycle forever.</li>
<li>Fictitious play: best-respond to the opponent's whole history of fractions.</li>
<li>The average moves by only about $1/t$ per round, so play is smoother.</li>
<li>Fictitious play converges in zero-sum, 2×2 and potential games, but not in all games.</li></ul></div>`;

LECTURES.m5l2 = R`
<h3>Learning as evolution</h3>
<p>Imagine a huge population of players. Each one always plays the same strategy, like animals with fixed behaviours. Strategies that earn more than average spread (more copies of them); strategies that earn less shrink. This is the idea of natural selection, and its formula is called the <b>replicator dynamics</b> (Taylor and Jonker 1978):</p>
$$\dot x_i = x_i\big[(Ax)_i - x^\top Ax\big]$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x_i$</td><td>The share of the population playing strategy $i$</td></tr>
<tr><td>$\dot x_i$</td><td>How fast that share is changing (positive = growing)</td></tr>
<tr><td>$(Ax)_i$</td><td>The payoff of strategy $i$ against the current population</td></tr>
<tr><td>$x^\top Ax$</td><td>The average payoff of the whole population</td></tr>
<tr><td>$(Ax)_i - x^\top Ax$</td><td>How much better (or worse) than average strategy $i$ is doing</td></tr></table>
<p>In words: <i>a strategy's share grows in proportion to how much it beats the average.</i> The $x_i$ in front means rare strategies change slowly at first (there are few of them to copy).</p>
<p>For two separate populations (player X and player Y, with payoff matrices $A$ and $B$), the same rule applies to each:</p>
$$\dot x_i = x_i\big[(Ay)_i - x^\top Ay\big]$$$$\dot y_j = y_j\big[(B^\top x)_j - x^\top By\big]$$

<h3>One moment of replicator dynamics in RPS</h3>
<div class="derive"><h4>Worked example</h4>
<p>The population plays Rock 50%, Paper 30%, Scissors 20%: $x = (0.5, 0.3, 0.2)$, with tie payoff $\varepsilon = 0$.</p>
<p>From Module 2, each strategy's payoff: $Ax = (-0.1, 0.3, -0.2)$.</p>
<p>Average payoff: $x^\top Ax = 0.5(-0.1) + 0.3(0.3) + 0.2(-0.2) = -0.05 + 0.09 - 0.04 = 0$.</p>
<table class="tbl small"><tr><th>Strategy</th><th>Payoff − average</th><th>Rate of change $\dot x_i$</th></tr>
<tr><td>Rock</td><td>−0.1 − 0 = −0.1</td><td>$0.5 \times (-0.1) = -0.05$</td></tr>
<tr><td>Paper</td><td>+0.3</td><td>$0.3 \times 0.3 = +0.09$</td></tr>
<tr><td>Scissors</td><td>−0.2</td><td>$0.2 \times (-0.2) = -0.04$</td></tr></table>
<p>Paper grows (it beats the common Rock). Rock and Scissors shrink. The three rates add to $-0.05 + 0.09 - 0.04 = 0$, so the shares still add up to 100%.</p>
<p>As Paper spreads, Scissors (which beats Paper) becomes the best and grows next. Then Rock. And so on round the triangle.</p></div>

<h3>Key facts</h3>
<ul><li>Every Nash equilibrium is a resting point. But not every resting point is a Nash equilibrium: each corner (everyone playing one pure strategy) is also a resting point, because a strategy nobody plays can never appear by copying.</li>
<li>A resting point inside the triangle that is <b>stable</b> is always a Nash equilibrium.</li>
<li>In RPS, the tiny tie payoff ε decides everything:</li></ul>
<table class="tbl"><tr><th>Tie payoff ε</th><th>Replicator behaviour around (1/3, 1/3, 1/3)</th></tr>
<tr><td>ε &lt; 0 (ties feel like small losses)</td><td>Spirals inward: converges to the equilibrium</td></tr>
<tr><td>ε = 0</td><td>Closed loops forever: the product $x_1x_2x_3$ never changes</td></tr>
<tr><td>ε &gt; 0 (ties feel like small wins)</td><td>Spirals outward toward the edges of the triangle</td></tr></table>
<div class="derive"><h4>Why the product stays the same when ε = 0 (optional)</h4>
<p>The growth rate of $\ln(x_1x_2x_3)$ is the sum of the three "payoff − average" values: $\sum_i [(Ax)_i - x^\top Ax]$. In standard RPS, each column of the matrix adds to zero, so $\sum_i (Ax)_i = 0$; and the average is also 0. So the total is $0 - 3 \times 0 = 0$. The product never changes, which forces the orbit to be a closed loop.</p></div>

<h3>Not only biology</h3>
<p>The replicator dynamics are the smooth "small-step" version of many learning algorithms used in AI, including multiplicative weights and Boltzmann Q-learning (next lesson). That is why results about replicator dynamics, such as cycling in zero-sum games, predict what real learning algorithms do.</p>
<p class="key">Replicator dynamics: a strategy grows at the rate its payoff exceeds the average. In RPS a tiny tie payoff decides between convergence, endless cycles and drift to the edges.</p>
<p>In the simulator, change ε and watch the three behaviours.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Replicator: $\dot x_i = x_i[(Ax)_i - x^\top Ax]$; above-average strategies grow.</li>
<li>At (0.5, 0.3, 0.2) in RPS: Paper grows (+0.09), Rock and Scissors shrink.</li>
<li>Corners are resting points; stable interior resting points are Nash equilibria.</li>
<li>RPS: ε &lt; 0 converges, ε = 0 cycles, ε &gt; 0 drifts to the edges.</li></ul></div>`;

LECTURES.m5l3 = R`
<h3>The workhorse of online learning</h3>
<p>Computer scientists' favourite learning rule is called <b>multiplicative weights update</b> (MWU, also called Hedge or exponential weights). The idea: <b>each round, multiply each action's probability by a factor that is bigger when the action did well</b>, then rescale so the probabilities add up to 1:</p>
$$x_i(t+1) = \frac{x_i(t)\,e^{\eta\,u_i(t)}}{\sum_k x_k(t)\,e^{\eta\,u_k(t)}}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x_i(t)$</td><td>The probability of action $i$ this round</td></tr>
<tr><td>$u_i(t)$</td><td>Action $i$'s payoff against the opponent this round, $(Ay(t))_i$</td></tr>
<tr><td>$\eta$</td><td>"eta": the step size (how strongly to react)</td></tr>
<tr><td>$e^{\eta u_i}$</td><td>The boost factor: above 1 for positive payoffs, below 1 for negative</td></tr>
<tr><td>Bottom sum</td><td>Rescales so all probabilities add up to 1</td></tr></table>
<div class="derive"><h4>One step by hand</h4>
<p>Start with equal probabilities $x = (\frac13, \frac13, \frac13)$ in RPS, step size $\eta = 0.5$. Against the opponent, the action payoffs are $u = (-0.1, 0.3, -0.2)$.</p>
<table class="tbl small"><tr><th>Action</th><th>Boost $e^{\eta u_i}$</th><th>$\frac13$ × boost</th><th>New probability</th></tr>
<tr><td>Rock</td><td>$e^{-0.05} = 0.951$</td><td>0.317</td><td>0.317 ÷ 1.006 = 0.315</td></tr>
<tr><td>Paper</td><td>$e^{0.15} = 1.162$</td><td>0.387</td><td>0.385</td></tr>
<tr><td>Scissors</td><td>$e^{-0.10} = 0.905$</td><td>0.302</td><td>0.300</td></tr>
<tr><td colspan="2"><b>Total</b></td><td>1.006</td><td>1.000</td></tr></table>
<p>Paper gained a little probability because it earned the most. Dividing by 1.006 rescales the numbers to add to 1.</p></div>
<p>When the step size $\eta$ is very small, MWU becomes exactly the replicator dynamics of the last lesson. <b>The replicator is the small-step version of MWU.</b></p>
<p>MWU has a famous guarantee called <b>no regret</b>: in the long run, its average payoff is as good as the best single action in hindsight, whatever the opponent does. But a guarantee about <b>averages</b> says little about what happens day to day, as Module 6 shows.</p>

<h3>Softmax choice</h3>
<p>In <b>reinforcement learning</b> (learning from rewards, as in game-playing AI), each agent keeps a <b>value estimate</b> $Q_i$ for each action: "how good do I think action $i$ is?" It then chooses with <b>softmax</b> (also called Boltzmann) probabilities:</p>
$$x_i = \frac{e^{\beta Q_i}}{\sum_k e^{\beta Q_k}}$$
<p>$\beta$ (beta) is the <b>intensity of choice</b>: $\beta = 0$ means completely random play; a large $\beta$ means almost always picking the best-valued action.</p>
<div class="derive"><h4>Example</h4>
<p>Two actions with values $Q = (1, 2)$ and $\beta = 1$:</p>
<p>$x_1 = \frac{e^1}{e^1 + e^2} = \frac{2.72}{2.72 + 7.39} = 0.27$, and $x_2 = 0.73$.</p>
<p>The better action is chosen 73% of the time, not 100%. With $\beta = 3$: $x_2 = \frac{e^6}{e^3 + e^6} = 0.95$. Sharper.</p></div>

<h3>Q-learning: payoff push plus exploration pull</h3>
<p>When Q-learning learns slowly, its behaviour follows the replicator dynamics plus an extra <b>exploration term</b> (Tuyls and others 2003; Sato and Crutchfield 2003):</p>
$$\begin{aligned}\frac{\dot x_i}{x_i} = \;&\beta\big[(Ay)_i - x^\top Ay\big] \\ +\;&\alpha\Big[-\ln x_i + \sum_k x_k\ln x_k\Big]\end{aligned}$$
<ul><li><b>First bracket</b> (the replicator part): pushes toward actions with better payoffs.</li>
<li><b>Second bracket</b> (the exploration part, scaled by the forgetting rate $\alpha$): pulls toward equal play. For a rare action (small $x_i$), $-\ln x_i$ is large, so it gets a boost; common actions are slowed down. This keeps the agent trying everything.</li></ul>
<p>The balance between the two decides whether learning converges, cycles or becomes chaotic. The resting points are <b>logit equilibria</b> (a "softer" version of Nash equilibria); as exploration fades, they approach Nash equilibria.</p>
<table class="tbl"><tr><th>Rule</th><th>Time</th><th>Resting points</th><th>In zero-sum RPS</th></tr>
<tr><td>Replicator</td><td>Continuous</td><td>Nash (and corners)</td><td>Cycles</td></tr>
<tr><td>MWU, fixed step η</td><td>Steps</td><td>Same</td><td>Spirals outward</td></tr>
<tr><td>Q-learning with exploration</td><td>Continuous limit</td><td>Logit equilibria</td><td>Exploration calms the cycles toward the centre</td></tr></table>
<p class="key">MWU, softmax and Q-learning are close relatives of the replicator dynamics. Step size and exploration act as bifurcation parameters: they decide between convergence, cycles and chaos.</p>
<p>Try MWU in the simulator: at ε = 0 the replicator cycles, but MWU with any fixed η spirals outward (the Euler-step effect from Module 3).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>MWU multiplies each probability by $e^{\eta u_i}$, then rescales.</li>
<li>As $\eta \to 0$, MWU becomes the replicator dynamics.</li>
<li>Softmax: $x_i \propto e^{\beta Q_i}$; with $Q=(1,2)$, $\beta=1$: (0.27, 0.73).</li>
<li>Q-learning = replicator push + exploration pull toward equal play.</li></ul></div>`;

LECTURES.m5l4 = R`
<h3>Learning when actions are numbers</h3>
<p>When each player's action is a number (a quantity, a price, a signal power, or the settings of an AI model), the natural learning rule is <b>gradient play</b>: each player takes a small step uphill on its <b>own</b> payoff:</p>
$$x_i(t+1) = x_i(t) + \eta\,\nabla_{x_i}u_i\big(x(t)\big)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x_i$</td><td>Player $i$'s action (a number)</td></tr>
<tr><td>$\nabla_{x_i}u_i$</td><td>"nabla": the slope of player $i$'s payoff when only player $i$'s own action changes (the marginal payoff)</td></tr>
<tr><td>$\eta$</td><td>The step size</td></tr></table>
<p>Each player climbs its own hill. Nobody climbs a shared hill. That is the big difference between a game and ordinary optimization.</p>

<h3>The game Jacobian</h3>
<p>Put all the players' slopes into one list, $\omega(x) = (\nabla_{x_1}u_1, \dots, \nabla_{x_n}u_n)$. Its Jacobian (Module 3) is called the <b>game Jacobian</b> $H$: a table showing how each player's slope reacts to small changes in each action.</p>
<p>In ordinary optimization, this table is always <b>symmetric</b> (the entry in row 1, column 2 equals the entry in row 2, column 1). In a game it usually is <b>not</b>, because how my slope reacts to your action can differ from how yours reacts to mine. We can split any table into a symmetric part and an antisymmetric part:</p>
$$H = \underbrace{\tfrac12(H + H^\top)}_{S:\ \text{climbing part}} + \underbrace{\tfrac12(H - H^\top)}_{A:\ \text{rotating part}}$$
<p>$H^\top$ ("H transpose") is the table flipped across its diagonal.</p>
<ul><li>If $A = 0$ (no rotating part), the game behaves like a potential game: gradient play is like climbing one hill.</li>
<li>If $S = 0$ (no climbing part), the game behaves like a zero-sum game: gradient play goes round and round the equilibrium.</li></ul>
<div class="derive"><h4>Splitting a table, with numbers</h4>
<p>$H = \begin{pmatrix} -1 &amp; 1 \\ -1 &amp; -1 \end{pmatrix}$. Its flip is $H^\top = \begin{pmatrix} -1 &amp; -1 \\ 1 &amp; -1 \end{pmatrix}$.</p>
<p>Climbing part $S = \frac12(H + H^\top) = \begin{pmatrix} -1 &amp; 0 \\ 0 &amp; -1 \end{pmatrix}$. Rotating part $A = \frac12(H - H^\top) = \begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}$.</p>
<p>Check: $S + A = \begin{pmatrix} -1 &amp; 1 \\ -1 &amp; -1 \end{pmatrix} = H$ ✓.</p></div>

<h3>When is gradient play stable?</h3>
<p>Near an equilibrium, gradient play multiplies a small push by $I + \eta H$ each step ($I$ is the "do nothing" identity table). Each eigenvalue $\mu$ of $H$ becomes $1 + \eta\mu$. From Module 3, stability needs every one of these inside the unit circle:</p>
$$|1 + \eta\mu_k| &lt; 1 \quad \text{for all eigenvalues } \mu_k \text{ of } H$$
<div class="derive"><h4>Worked example</h4>
<p>For the $H$ above, the eigenvalues are complex numbers: $\mu = -1 \pm i$ (where $i = \sqrt{-1}$; the $-1$ is the climbing part pulling inward, the $\pm i$ is the rotating part).</p>
<p>Size of $1 + \eta\mu$: $|1 + \eta(-1 \pm i)|^2 = (1 - \eta)^2 + \eta^2$.</p>
<table class="tbl small"><tr><th>Step size $\eta$</th><th>$|1 + \eta\mu|$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>$\sqrt{0.25 + 0.25} = 0.71$</td><td>Converges, spiralling in</td></tr>
<tr><td>1</td><td>$\sqrt{0 + 1} = 1$</td><td>Neutral circles</td></tr>
<tr><td>1.5</td><td>$\sqrt{0.25 + 2.25} = 1.58$</td><td>Spirals outward</td></tr></table>
<p>Solving $(1-\eta)^2 + \eta^2 &lt; 1$ gives $2\eta^2 - 2\eta &lt; 0$, so <b>stable exactly when $0 &lt; \eta &lt; 1$</b>.</p></div>

<h3>Pure rotation is never stable</h3>
<p>If the climbing part is zero, the eigenvalues are purely imaginary: $\mu = \pm i\omega$. Then</p>
$$|1 + i\eta\omega| = \sqrt{1 + \eta^2\omega^2} &gt; 1 \quad \text{for every } \eta &gt; 0$$
<p>So simultaneous gradient play in a purely rotating game <b>always spirals outward</b>, no matter how small the step. This is the Euler-step effect from Module 3 (the circle that grows), now in game form. It is the mathematical reason why training GANs (two AI networks competing to create and detect fake images) is unstable, and why competitive learning cycles. Module 9 shows the cures.</p>
<p class="key">The game Jacobian splits into a climbing (symmetric) and a rotating (antisymmetric) part. Gradient play is stable when every $1 + \eta\mu$ lies inside the unit circle; pure rotation is never stable for simultaneous steps.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Gradient play: each player steps up its own payoff slope.</li>
<li>The game Jacobian $H$ = climbing part $S$ + rotating part $A$.</li>
<li>Stable if every $|1 + \eta\mu| &lt; 1$; for $\mu = -1 \pm i$, that means $0 &lt; \eta &lt; 1$.</li>
<li>Pure rotation always spirals outward with simultaneous steps.</li></ul></div>`;

/* ============================== MODULE 6: WHEN LEARNING FAILS ============================== */

LECTURES.m6l1 = R`
<h3>A small game that broke a hope</h3>
<p>In the 1950s, many researchers hoped that fictitious play (Module 5) would always reach a Nash equilibrium. In 1964, Lloyd Shapley (later a Nobel winner) showed a simple 3×3 game where it never does:</p>
<table class="payoff"><tr><th></th><th>1</th><th>2</th><th>3</th></tr>
<tr><th>1</th><td>(1, 0)</td><td>(0, 1)</td><td>(0, 0)</td></tr>
<tr><th>2</th><td>(0, 0)</td><td>(1, 0)</td><td>(0, 1)</td></tr>
<tr><th>3</th><td>(0, 1)</td><td>(0, 0)</td><td>(1, 0)</td></tr></table>
<p>Each cell is (row player's payoff, column player's payoff).</p>
<ul><li>The <b>row player</b> wins (gets 1) on the diagonal: when both pick the same number.</li>
<li>The <b>column player</b> wins one step to the right: column picks 2 when row picks 1, 3 when row picks 2, and 1 when row picks 3.</li></ul>
<p>They never win in the same cell, so someone always wants to switch. The only Nash equilibrium is for both to mix equally: (1/3, 1/3, 1/3).</p>

<h3>What fictitious play does</h3>
<div class="derive"><h4>Following the play</h4>
<p>Start with row playing 1 and column playing 2. Column is winning.</p>
<ol><li>Row's history is all "1", so column keeps playing 2 (its best response to 1).</li>
<li>Column's history slowly fills with "2". Eventually row's best response to that history becomes 2 (to win on the diagonal). Row switches.</li>
<li>Row's history now contains many 2s, so column switches to 3.</li>
<li>Then row switches to 3, then column to 1, then row to 1, and so on.</li></ol>
<p>The play moves around a loop of six cells: (1,2) → (2,2) → (2,3) → (3,3) → (3,1) → (1,1) → (1,2) → …</p></div>
<p>Here is the key point. Each "run" (time spent in one cell) must last long enough to change the <b>average of the whole history</b> enough to flip someone's best response. But the history keeps getting longer, so each new run must be longer than the last one, by a roughly constant factor.</p>
<table class="tbl"><tr><th>Run number</th><th>Typical length (grows like compound interest)</th></tr>
<tr><td>1</td><td>a few rounds</td></tr>
<tr><td>6</td><td>tens of rounds</td></tr>
<tr><td>12</td><td>hundreds of rounds</td></tr>
<tr><td>18</td><td>thousands of rounds</td></tr></table>
<p>So the averages swing around (1/3, 1/3, 1/3) in loops that get <b>wider and slower</b>, and never settle. In the simulator, the frequency triangle traces widening loops.</p>

<h3>The deeper lesson: Hart and Mas-Colell</h3>
<p>Maybe fictitious play is just a bad rule, and a smarter one would work? In 2003, Sergiu Hart and Andreu Mas-Colell proved something much stronger.</p>
<p>A learning rule is <b>uncoupled</b> if each player uses only their <b>own</b> payoffs, not the other players' payoff tables. That is realistic: a shop knows its own profits, not its rival's. Hart and Mas-Colell showed:</p>
<p class="tip">No uncoupled learning rule can be guaranteed to reach a Nash equilibrium in every game.</p>
<p>They used games like Shapley's to prove it. So failing to converge is not a bug of one particular rule. It is built into the problem whenever players do not know each other's payoffs.</p>
<p>That is why the rest of this course asks "<b>when</b> does learning converge, and how can we <b>make</b> it converge?" instead of assuming it does.</p>
<p class="key">Shapley's game shows fictitious play can cycle forever with growing run lengths. Hart and Mas-Colell showed no uncoupled learning rule converges to Nash in every game.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In Shapley's game, row wins on the diagonal and column wins one step right.</li>
<li>Fictitious play cycles through six cells with runs that keep getting longer.</li>
<li>The averages swing in widening loops and never settle.</li>
<li>No uncoupled rule can guarantee convergence to Nash in all games.</li></ul></div>`;

LECTURES.m6l2 = R`
<h3>Why competition makes learning rotate</h3>
<p>In a zero-sum game, my gain is your loss. Picture what happens when both of us learn:</p>
<ol><li>I start leaning toward one strategy.</li>
<li>You notice and adapt to beat it.</li>
<li>That makes my strategy worse, so I adapt.</li>
<li>That makes your adaptation worse, so you adapt again…</li></ol>
<p>We go <b>around</b> the equilibrium instead of toward it, like two dogs chasing each other's tails.</p>

<h3>How different learning rules behave</h3>
<table class="tbl"><tr><th>Learning rule</th><th>Behaviour in a zero-sum game with a mixed equilibrium</th></tr>
<tr><td>Replicator (smooth, continuous)</td><td>Cycles forever: a certain "distance" from equilibrium never changes (Piliouras and Shamma 2014)</td></tr>
<tr><td>Multiplicative weights, fixed step η</td><td>Moves away from the equilibrium toward the edges (Bailey and Piliouras 2018)</td></tr>
<tr><td>Simultaneous gradient play</td><td>Spirals outward (Module 5)</td></tr>
<tr><td>"Follow-the-regularized-leader" family</td><td>Keeps cycling (Mertikopoulos, Papadimitriou and Piliouras 2018)</td></tr></table>

<h3>The quantity that never changes</h3>
<p>The <b>Kullback–Leibler (KL) divergence</b> measures how far a mixed strategy $x$ is from the equilibrium $x^*$:</p>
$$D_{KL}(x^*\|x) = \sum_i x_i^*\ln\frac{x_i^*}{x_i}$$
<p>It is zero only when $x = x^*$, and it grows as $x$ moves away. Think of it as a special kind of distance for probabilities.</p>
<div class="derive"><h4>Computing it</h4>
<p>In RPS, $x^* = (\frac13, \frac13, \frac13)$. Take $x = (0.5, 0.3, 0.2)$:</p>
$$D_{KL} = \tfrac13\Big[\ln\tfrac{1/3}{0.5} + \ln\tfrac{1/3}{0.3} + \ln\tfrac{1/3}{0.2}\Big]$$
<p>The three logs: $\ln 0.667 = -0.405$, $\ln 1.111 = 0.105$, $\ln 1.667 = 0.511$. Sum: $0.211$. Times $\frac13$: $D_{KL} \approx 0.070$.</p></div>
<p>For replicator dynamics in a two-player zero-sum game, the <b>total</b> KL distance of both players never changes:</p>
$$\frac{d}{dt}\Big[D_{KL}(x^*\|x) + D_{KL}(y^*\|y)\Big] = 0$$
<p>($\frac{d}{dt}$ means "the rate of change over time".) So learning neither gets closer nor further: it moves around a closed loop, like a planet in orbit. The orbit through the point above keeps its distance value forever.</p>
<p>Multiplicative weights, which takes finite steps, breaks this balance: each step increases the distance a little (the Euler-step effect again), so strategies drift outward toward the edges.</p>

<h3>Average versus day to day</h3>
<p>Here is a surprise. For no-regret rules like MWU in two-player zero-sum games, the <b>long-run average</b> of the strategies does converge to the equilibrium:</p>
$$\bar x(T) = \frac1T\sum_{t=1}^{T}x(t) \to x^*$$
<p>But the <b>day-to-day</b> strategy (called the "last iterate") does not.</p>
<div class="derive"><h4>Example</h4>
<p>In Matching Pennies, a strategy that alternates (0.9, 0.1), (0.1, 0.9), (0.9, 0.1), … has an average of (0.5, 0.5), exactly the equilibrium. Yet on every single day it is far from equilibrium.</p></div>
<p>For real systems (prices, signal powers, traffic), the day-to-day behaviour is what people experience. A market whose prices swing wildly is not reassured by a correct long-run average.</p>
<p class="key">Zero-sum games make learning rotate: replicator cycles (conserving KL divergence), MWU and simultaneous gradients spiral out. Time-averages may converge while day-to-day play does not.</p>
<p>Use the simulator with ε = 0: compare the replicator (closed loop) with MWU (outward spiral). Increase η and watch MWU drift out faster.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In zero-sum games, each player's adaptation provokes a counter-adaptation, so learning rotates.</li>
<li>KL divergence measures distance from equilibrium; at (0.5, 0.3, 0.2) in RPS it is 0.070.</li>
<li>Replicator keeps the total KL distance fixed (cycles); MWU increases it (drifts out).</li>
<li>Averages can converge while day-to-day play keeps swinging.</li></ul></div>`;

LECTURES.m6l3 = R`
<h3>Chaos in the smallest interesting game</h3>
<p>Can learning become chaotic in a game with only two players and three actions each? In 2002, Yuzuru Sato, Eizo Akiyama and Doyne Farmer showed that it can, in Rock–Paper–Scissors itself (published in PNAS, a top science journal).</p>
<p>Their twist: a <b>tie</b> can feel different to the two players. To player X, a tie might feel like a small win; to player Y, like a small loss. So each has their own tie payoff, $\varepsilon_x$ and $\varepsilon_y$:</p>
$$A = \begin{pmatrix}\varepsilon_x &amp; -1 &amp; 1\\ 1 &amp; \varepsilon_x &amp; -1\\ -1 &amp; 1 &amp; \varepsilon_x\end{pmatrix}$$$$B = \begin{pmatrix}\varepsilon_y &amp; -1 &amp; 1\\ 1 &amp; \varepsilon_y &amp; -1\\ -1 &amp; 1 &amp; \varepsilon_y\end{pmatrix}$$
<p>$A$ is player X's payoff table and $B$ is player Y's (each written from that player's own point of view). Both players learn with the replicator dynamics.</p>

<h3>What they found</h3>
<table class="tbl"><tr><th>Tie payoffs</th><th>Game type</th><th>Learning behaviour</th></tr>
<tr><td>$\varepsilon_x = \varepsilon_y = 0$</td><td>Zero-sum</td><td>Regular: smooth wobbling that never quite repeats</td></tr>
<tr><td>$\varepsilon_x + \varepsilon_y = 0$, e.g. 0.5 and −0.5</td><td>Zero-sum (conservative)</td><td><b>Chaotic</b> for many starting points, mixed with calm "islands"</td></tr>
<tr><td>$\varepsilon_x + \varepsilon_y \ne 0$</td><td>Not zero-sum</td><td>Converges, drifts to the edges, or more complex behaviour depending on the signs</td></tr></table>
<p>When $\varepsilon_x + \varepsilon_y = 0$, one player's tie bonus is exactly the other's tie loss, so the game is still zero-sum. The learning keeps a certain quantity fixed (like the KL distance in the last lesson). Systems like this are called <b>Hamiltonian</b> (or conservative): they have no attractors, but they can have chaotic "seas". The strategies wander irregularly forever, even though the game is tiny and the rule has no randomness.</p>

<h3>Reading the chaos</h3>
<ul><li><b>Room for chaos:</b> each player's mix is a point in a triangle (2 free numbers each, since the three probabilities add to 1). So the state has 4 free numbers. One quantity is fixed, leaving 3 dimensions of movement, which is enough for chaos. (A system needs at least 3 dimensions for chaos in continuous time.)</li>
<li><b>Lyapunov exponent:</b> positive for chaotic starts, close to zero for regular ones.</li>
<li><b>Butterfly effect:</b> two starts that differ by 0.001 in the probability of Rock stay close for a while, then become completely different in the chaotic case. In the regular case, they stay close.</li></ul>
<p>Later, Sato and Crutchfield (2003) studied the Q-learning version (with the exploration term from Module 5). They found that forgetting old experience changes the conservative chaos into "dissipative" behaviour: chaotic attractors, cycles or convergence, depending on the forgetting rate $\alpha$.</p>

<h3>Why it matters</h3>
<p class="key">Chaos does not need many players or complicated games. It can appear in the simplest strategic interaction once players learn instead of jumping to equilibrium. Predicting learning outcomes from the equilibrium alone can fail even in Rock–Paper–Scissors.</p>
<p>In the simulator, run $\varepsilon_x = 0.5$, $\varepsilon_y = -0.5$, then $\varepsilon_x = \varepsilon_y = 0$. Compare the Lyapunov estimates and the separation charts.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Sato, Akiyama and Farmer: RPS with different tie payoffs for each player.</li>
<li>When $\varepsilon_x + \varepsilon_y = 0$, learning is conservative (Hamiltonian) and can be chaotic.</li>
<li>4 free numbers minus 1 fixed quantity leaves 3 dimensions: enough for chaos.</li>
<li>Even a tiny game can produce unpredictable learning.</li></ul></div>`;

LECTURES.m6l4 = R`
<h3>What happens in a typical big game?</h3>
<p>Rock–Paper–Scissors and Shapley's game are special, hand-picked examples. What happens in a "typical" game with many actions or many players? Researchers studied this using <b>random games</b>: payoff tables filled with random numbers, so they could see what usually happens.</p>
<table class="tbl"><tr><th>Study</th><th>Setting</th><th>Main finding</th></tr>
<tr><td>Galla and Farmer (2013, PNAS)</td><td>Two players, many actions, a learning rule with memory</td><td>When the game is competitive and memory is long, learning usually does <b>not</b> converge: cycles or high-dimensional chaos</td></tr>
<tr><td>Sanders, Farmer and Galla (2018)</td><td>Many players</td><td>The more players, the more common chaos becomes</td></tr>
<tr><td>Pangallo, Heinrich and Farmer (2019)</td><td>Many learning rules, many games</td><td>Whether "best-reply cycles" exist predicts well whether learning converges</td></tr>
<tr><td>Palaiopanos, Panageas and Piliouras (2017)</td><td>Traffic (congestion) games, MWU</td><td>Large fixed steps produce cycles and chaos; small steps converge</td></tr>
<tr><td>Cheung and Piliouras (2019)</td><td>Online learning in zero-sum games</td><td>Butterfly effects (chaos): "vortices instead of equilibria"</td></tr></table>

<h3>The Galla–Farmer map of outcomes</h3>
<p>Galla and Farmer described what happens using two numbers:</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Range</th></tr>
<tr><td>$\Gamma$ (gamma)</td><td>How similar the two players' payoffs are (a correlation)</td><td>−1 = pure competition (zero-sum); +1 = identical interests</td></tr>
<tr><td>$\alpha$ (alpha)</td><td>How fast players forget old experience</td><td>Small α = long memory</td></tr></table>
<table class="tbl"><tr><th></th><th>Short memory (large α)</th><th>Long memory (small α)</th></tr>
<tr><td>Cooperative ($\Gamma &gt; 0$)</td><td>Converges</td><td>Converges (often to one of many equilibria)</td></tr>
<tr><td>Competitive ($\Gamma &lt; 0$)</td><td>Converges (near equal play)</td><td><b>Cycles or chaos</b></td></tr></table>
<p>Why does long memory cause trouble in competitive games? With long memory, players become sharper, closer to always picking the best response. In competitive games, sharp responses mean more chasing and rotation. Forgetting acts like friction that calms things down.</p>

<h3>Best-reply cycles: a quick check</h3>
<p>A <b>best-reply cycle</b> is a chain like: "my best reply to your A is X; your best reply to my X is B; my best reply to B is Y; your best reply to Y is A…" and back to the start. Such a chain means best responses keep chasing each other.</p>
<div class="derive"><h4>Example</h4>
<p>In Matching Pennies: my best reply to your Heads is Heads; your best reply to my Heads is Tails; my best reply to Tails is Tails; your best reply to Tails is Heads. Back to the start: a cycle of length 4.</p>
<p>In the coffee-shop pricing game (Module 2 of Game Theory Steps), every best reply leads to (₱120, ₱120), a fixed point. No cycle.</p></div>
<p>Pangallo and colleagues found that games <b>without</b> best-reply cycles almost always led learning to converge. Games dominated by cycles almost never did. This held across very different learning rules (fictitious play, reinforcement learning, replicator dynamics). So it is a quick check you can do on your own game, without choosing a learning rule first.</p>

<h3>Take-away</h3>
<p class="key">Equilibrium is the exception rather than the rule for learning in complicated, competitive games. In simple, cooperative or potential-like games with small learning steps, equilibrium is the norm.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Random-game studies show non-convergence is common in big competitive games.</li>
<li>Galla–Farmer: competitive + long memory → cycles or chaos.</li>
<li>Best-reply cycles predict non-convergence across many learning rules.</li>
<li>Even potential games can produce chaos if steps are large.</li></ul></div>`;

LECTURES.m6l5 = R`
<h3>A quick diagnostic map</h3>
<p>Before simulating a new model, use this table to judge whether learning is likely to settle:</p>
<table class="tbl"><tr><th>Situation</th><th>Usually converges?</th><th>Reason / reference</th></tr>
<tr><td>Potential game + small steps</td><td>Yes</td><td>Learning climbs one shared score (Monderer and Shapley 1996)</td></tr>
<tr><td>Dominance-solvable game</td><td>Yes</td><td>Always-worse actions die out</td></tr>
<tr><td>"Strictly monotone" continuous game</td><td>Yes</td><td>One equilibrium, and gradient play pulls toward it (Rosen 1965)</td></tr>
<tr><td>Two-player zero-sum, no-regret learning</td><td>Averages yes, day to day no</td><td>Module 6, lesson 2</td></tr>
<tr><td>Same models with large learning steps</td><td>Often no</td><td>Flip bifurcations, cycles, chaos (Module 7)</td></tr>
<tr><td>Many actions, competitive, long memory</td><td>Often no</td><td>Galla and Farmer 2013</td></tr>
<tr><td>Games with best-reply cycles</td><td>Often no</td><td>Pangallo and others 2019</td></tr></table>

<h3>Rosen's condition: a bowl shape for games</h3>
<p>For games with number-valued actions, J. B. Rosen (1965) found a condition that guarantees one equilibrium that smooth gradient learning always reaches. It is called <b>diagonal strict concavity</b>:</p>
$$(x - x')^\top\big(\omega(x) - \omega(x')\big) &lt; 0 \quad \text{for all } x \ne x'$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$x$, $x'$</td><td>Any two different situations (lists of everyone's actions)</td></tr>
<tr><td>$\omega(x)$</td><td>Everyone's payoff slopes at situation $x$ (the list from Module 5)</td></tr>
<tr><td>$(\dots)^\top(\dots) &lt; 0$</td><td>A "dot product" that is negative: the slopes point back toward each other</td></tr></table>
<p>In plain words: the payoff slopes always point "back toward the middle", like the walls of a bowl. A ball in a bowl always rolls to the bottom. A simpler local test: the <b>climbing part</b> $S$ of the game Jacobian has only negative eigenvalues.</p>
<div class="derive"><h4>Check for the Cournot duopoly</h4>
<p>The slopes are $\omega = (a - c - 2bq_1 - bq_2,\ a - c - 2bq_2 - bq_1)$. The game Jacobian (how each slope changes with each quantity) is:</p>
$$H = \begin{pmatrix} -2b &amp; -b \\ -b &amp; -2b \end{pmatrix}$$
<p>It is symmetric (so it is all climbing part, no rotation). Its eigenvalues are $-3b$ and $-b$, both negative. So Cournot with straight-line demand passes Rosen's test: smooth gradient <b>flow</b> converges.</p>
<p>Yet gradient <b>steps</b> become chaotic when $\alpha(a - c) &gt; 2$ (Module 7)! A perfect bowl, but if you take giant leaps, you jump over the bottom.</p></div>

<h3>Two questions to always ask</h3>
<ol><li><b>Structure:</b> does the game's shape (climbing vs rotating parts) allow convergence?</li>
<li><b>Speed:</b> even if it does, is the learning step small enough to avoid overshooting?</li></ol>
<table class="tbl"><tr><th></th><th>Slow learning</th><th>Fast learning</th></tr>
<tr><td>Potential-like (climbing) structure</td><td>Converges</td><td>Can overshoot: cycles, chaos (Palaiopanos and others 2017; Cournot)</td></tr>
<tr><td>Rotation-dominated structure</td><td>Cycles or slow drift</td><td>Divergence or chaos</td></tr></table>
<p class="key">Convergence needs both a favourable structure (potential, monotone, dominance-solvable) and a small enough step. Check both before trusting an equilibrium prediction.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Potential, dominance-solvable and monotone games usually converge with small steps.</li>
<li>Rosen's condition: payoff slopes point back toward each other, like a bowl.</li>
<li>Cournot passes Rosen's test, yet large steps cause chaos.</li>
<li>Always ask two questions: is the structure good, and is the step small enough?</li></ul></div>`;
