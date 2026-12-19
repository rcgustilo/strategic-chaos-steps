/* Strategic Chaos Steps — full lectures, part 1 (Module 1: the big idea; Module 2: game theory essentials).
   Each lecture replaces the short lesson text (see course.js). Plain words, every symbol explained,
   every formula worked out with numbers. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m1l1 = R`
<h3>Two ways to look at a game</h3>
<p>Classical game theory asks: if every player is rational and knows the game, where do they end up? The answer is an <b>equilibrium</b>, usually a Nash equilibrium, where nobody can gain by changing alone. It is a description of a <b>destination</b>.</p>
<p>Real players rarely jump straight there. Firms, radios, trading bots, students and tourists <b>adjust step by step</b>: they try something, see the result, and change. That adjustment is a <b>journey</b>, and mathematically it is a dynamical system: a rule that turns today's choices into tomorrow's. Dynamical systems do not always settle down.</p>

<h3>Three possible outcomes</h3>
<table class="tbl"><tr><th>Outcome</th><th>What you see</th><th>Example</th></tr>
<tr><td>Convergence</td><td>Strategies settle at an equilibrium</td><td>Radios reach their target power levels</td></tr>
<tr><td>Cycles</td><td>Strategies repeat a loop forever</td><td>Price wars that rise and crash in turns</td></tr>
<tr><td>Chaos</td><td>Strategies never repeat and cannot be predicted far ahead, though the rules are deterministic</td><td>Learning firms whose outputs jump irregularly</td></tr></table>

<h3>A tiny example</h3>
<p>Two coffee shops choose how many cups to prepare each morning. Each shop looks at yesterday's profit and adds more cups if the last extra cup was profitable, removes cups if not. If both react gently, they settle at the Nash quantities. If they react strongly, they overshoot: too many cups, prices fall, both cut back too much, prices jump, and so on. React even more strongly and the pattern never repeats. Module 7 works this out exactly: the only thing that changes between the three outcomes is the <b>speed of reaction</b>.</p>
<table class="tbl"><tr><th>Reaction speed (scaled)</th><th>Long-run behaviour</th></tr>
<tr><td>1.5</td><td>Settles at the equilibrium</td></tr>
<tr><td>2.2</td><td>A two-day cycle: high, low, high, low</td></tr>
<tr><td>2.7</td><td>Chaos</td></tr></table>

<h3>Why this matters now</h3>
<p>More and more decisions are made by <b>learning algorithms interacting with other learning algorithms</b>: pricing software on online marketplaces, high-frequency trading systems, wireless protocols that adapt power and channels, recommender systems, and multi-agent AI. None of these knows the full game, and all of them adjust from experience. Whether their interaction settles, cycles or becomes chaotic affects prices, network quality and safety.</p>
<p class="key">The field in one sentence: we study when intelligent agents that learn against each other converge, cycle or become chaotic, and how to control the outcome.</p>
<p>This course joins two toolkits: <b>game theory</b> (who wants what) and <b>dynamical systems and control</b> (how things change, and how to steer them). The equilibrium is still important, but as one possible end of the journey, not as a guaranteed answer.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Equilibrium describes where rational players could end up; learning describes how they move.</li>
<li>Learning is a dynamical system: it may converge, cycle or become chaotic.</li>
<li>The speed of reaction often decides which outcome happens.</li>
<li>Interacting algorithms make this question urgent in markets, networks and AI.</li></ul></div>`;

LECTURES.m1l2 = R`
<h3>Every problem has three parts</h3>
<ol><li><b>The game:</b> players, actions and payoffs (who wants what).</li>
<li><b>The learning rule:</b> how each player updates its action from experience (best response, gradient step, reinforcement learning, …).</li>
<li><b>The resulting dynamical system:</b> putting 1 and 2 together gives an update equation for the state of all players.</li></ol>

<h3>Writing the dynamical system</h3>
<p>In discrete time (rounds), collect everyone's current strategies into a state vector $x(t)$. The learning rules combine into one map:</p>
<p>$$x(t+1) = F\big(x(t);\ \theta\big)$$</p>
<ul><li>$x(t)$: everyone's strategies in round $t$ (prices, quantities, probabilities, power levels).</li>
<li>$F$: the combined learning rule.</li>
<li>$\theta$: parameters: payoffs, learning speeds, memory, exploration rates.</li></ul>
<p>In continuous time (very small steps, or large populations), we write $\dot x = f(x; \theta)$, where $\dot x$ is the rate of change.</p>

<h3>A worked example: two coffee shops</h3>
<ul><li><b>Game:</b> shops 1 and 2 choose quantities $q_1, q_2$. Price $p = 100 - (q_1 + q_2)$, cost ₱10 per cup. Profit $\pi_i = q_i(90 - q_1 - q_2)$.</li>
<li><b>Learning rule:</b> each shop changes its quantity in proportion to its marginal profit: $q_i(t+1) = q_i + \alpha\,q_i\,(90 - 2q_i - q_j)$.</li>
<li><b>Dynamical system:</b> the two rules together form a 2D map $F(q_1, q_2; \alpha)$.</li></ul>
<p>With $\alpha = 0.01$ and $(q_1, q_2) = (20, 25)$: shop 1's marginal profit is $90 - 40 - 25 = 25$, so $q_1$ becomes $20 + 0.01 \times 20 \times 25 = 25$. Shop 2's is $90 - 50 - 20 = 20$, so $q_2$ becomes $25 + 0.01 \times 25 \times 20 = 30$. One round of the dynamical system.</p>

<h3>What you can do once you have $F$</h3>
<ol><li><b>Fixed points:</b> solve $x^* = F(x^*; \theta)$. Nash equilibria are usually among them. Here, $(30, 30)$: marginal profit $90 - 60 - 30 = 0$, so nothing changes.</li>
<li><b>Stability:</b> compute the Jacobian at $x^*$ and its eigenvalues (Module 3).</li>
<li><b>Global behaviour:</b> draw bifurcation diagrams as $\theta$ changes and measure Lyapunov exponents (Module 4).</li>
<li><b>Control:</b> design interventions that stabilize the desired outcome (Module 9).</li></ol>
<table class="tbl"><tr><th>Game-theory word</th><th>Dynamical-systems word</th></tr>
<tr><td>Nash equilibrium</td><td>Fixed point (usually)</td></tr>
<tr><td>Players adjusting</td><td>Iterating a map</td></tr>
<tr><td>Learning speed, memory</td><td>Parameters $\theta$</td></tr>
<tr><td>Equilibrium is reached</td><td>Fixed point is stable</td></tr>
<tr><td>Price war cycles</td><td>Periodic orbit</td></tr></table>
<p class="key">Slow-pace tip: whenever you read a paper in this area, write down the game, the learning rule and the resulting map first. It turns a confusing paper into a familiar control problem.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Game + learning rule = dynamical system.</li>
<li>Discrete time: $x(t+1) = F(x(t); \theta)$; continuous time: $\dot x = f(x; \theta)$.</li>
<li>Nash equilibria are usually fixed points $x^* = F(x^*)$.</li>
<li>Then use stability, bifurcation and control tools.</li></ul></div>`;

LECTURES.m1l3 = R`
<h3>Two subjects in one course</h3>
<p>This course joins two subjects that are usually taught separately: <b>game theory</b> (how people choose when their results depend on each other) and <b>dynamical systems</b> (how things change over time, including chaos). You do not need to be an expert in either. Every tool is built up slowly, with worked numbers and a simulator in most lessons.</p>
<table class="tbl"><tr><th>Skill</th><th>Where it is used here</th><th>Do I need it already?</th></tr>
<tr><td>Basic game theory</td><td>Payoffs, best responses, mixed strategies (Module 2)</td><td>Helpful; Module 2 gives a refresher, and Game Theory Steps teaches it from scratch</td></tr>
<tr><td>Algebra and a little calculus</td><td>Derivatives of payoffs, solving for equilibria</td><td>Helpful; every step is shown</td></tr>
<tr><td>Matrices and eigenvalues</td><td>Checking whether learning settles (Module 3)</td><td>No: explained from scratch with a simulator</td></tr>
<tr><td>Chaos theory</td><td>Bifurcations, Lyapunov exponents (Modules 3–4)</td><td>No; Chaos Theory Steps goes deeper if you want</td></tr>
<tr><td>Control engineering</td><td>Feedback that calms learning (Module 9)</td><td>No: explained in plain words</td></tr>
<tr><td>Programming (Python)</td><td>Reproducing results yourself (Modules 12 and 13)</td><td>Optional</td></tr></table>

<h3>How the course is organized</h3>
<table class="tbl"><tr><th>Level</th><th>Modules</th><th>What you learn</th></tr>
<tr><td>Foundations</td><td>1–4</td><td>The big idea; game theory and dynamical systems essentials; measuring chaos</td></tr>
<tr><td>Core results</td><td>5–8</td><td>Learning rules as dynamical systems; famous non-convergence results; the Cournot worked example; noise, memory, delays and networks</td></tr>
<tr><td>Control and applications</td><td>9–11</td><td>Stabilizing learning; wireless, pricing, AI, tourism, education; proving convergence</td></tr>
<tr><td>Research toolkit</td><td>12–13</td><td>Workflow, code, papers, open problems; computational methods</td></tr></table>

<h3>How to use each lesson</h3>
<ol><li>Read the <b>In plain words</b> box first.</li>
<li>Read the lecture. If a formula looks heavy, skip to the worked example, then come back.</li>
<li>Check each formula's explanation (what it means, what each symbol is, a small example).</li>
<li>Play with the simulator. Intuition comes from watching the dynamics move.</li>
<li>Answer the discussion questions in your own words before opening the model answers.</li>
<li>Take the quiz. A lesson counts as done when the quiz is right.</li></ol>
<p>The <b>Lab</b> tab collects every simulator; the <b>Formulas</b> tab is a searchable study sheet; the <b>Progress</b> tab shows your streak and which lessons are worth reviewing.</p>
<p><b>Pace.</b> One lesson a day is enough. At that pace the course takes about two months. A good rhythm is: weekdays, one lesson; weekends, revisit two simulators and redo one hard quiz.</p>
<p class="key">The whole course in one sentence: when intelligent agents learn against each other, they may settle down, go round in cycles, or behave chaotically, and we can often predict and control which.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The course joins game theory with dynamical systems and control.</li>
<li>Prerequisites are explained from scratch; Python is optional.</li>
<li>Four levels: foundations, core results, control and applications, research toolkit.</li>
<li>Go slowly: plain words, lecture, examples, simulator, discussion, quiz.</li></ul></div>`;

LECTURES.m2l1 = R`
<h3>Players, actions, payoffs</h3>
<p>A game has players $i = 1, \dots, n$. Each chooses an action $s_i$ and receives a payoff $u_i(s_i, s_{-i})$. The notation $s_{-i}$ means "everyone else's actions". Your payoff depends on your choice <b>and</b> theirs: that is what makes it a game.</p>

<h3>Best responses</h3>
<p>A <b>best response</b> is an action that gives the highest payoff against what the others are doing:</p>
<p>$$BR_i(s_{-i}) = \arg\max_{s_i} u_i(s_i, s_{-i})$$</p>
<p>$\arg\max$ means "the action that achieves the maximum" (not the maximum value itself).</p>
<p><b>Example.</b> Two tricycle drivers choose a terminal, Market or School. Payoffs (₱ per day):</p>
<table class="payoff"><tr><th></th><th>Market</th><th>School</th></tr>
<tr><th>Market</th><td>(300, 300)</td><td>(500, 400)</td></tr>
<tr><th>School</th><td>(400, 500)</td><td>(250, 250)</td></tr></table>
<p>If driver 2 goes to Market, driver 1's best response is School (400 &gt; 300). If driver 2 goes to School, driver 1's best response is Market (500 &gt; 250). So $BR_1(\text{Market}) = \text{School}$ and $BR_1(\text{School}) = \text{Market}$.</p>

<h3>Nash equilibrium</h3>
<p>A <b>Nash equilibrium</b> is a profile where everyone is already best-responding, so nobody wants to change alone:</p>
<p>$$s_i^* \in BR_i(s_{-i}^*) \quad \text{for every player } i$$</p>
<p>In the tricycle game, (Market, School) and (School, Market) are both Nash equilibria: in each, both drivers are already playing their best response to the other.</p>

<h3>The key link: equilibria are fixed points</h3>
<p>Define the best-response map $BR(s) = (BR_1(s_{-1}), \dots, BR_n(s_{-n}))$. A Nash equilibrium satisfies $s^* \in BR(s^*)$: it is a <b>fixed point</b> of this map. This is why learning dynamics and Nash equilibria are linked. Equilibria are where learning <b>could</b> stop. Whether learning actually gets there is a separate question, and the subject of this course.</p>
<p><b>Best-response learning in the tricycle game.</b> Suppose both start at Market and each day both switch to the best response to yesterday:</p>
<table class="tbl"><tr><th>Day</th><th>Driver 1</th><th>Driver 2</th></tr>
<tr><td>1</td><td>Market</td><td>Market</td></tr>
<tr><td>2</td><td>School</td><td>School</td></tr>
<tr><td>3</td><td>Market</td><td>Market</td></tr>
<tr><td>4</td><td>School</td><td>School</td></tr></table>
<p>They never reach either equilibrium: they cycle, always mismatching. If only one driver adjusts each day (taking turns), they reach an equilibrium in one step. The <b>timing</b> of the learning rule changed the outcome, even though the game and its equilibria did not change.</p>
<p class="key">Nash equilibria are fixed points of the best-response map. Learning may or may not reach them; the answer depends on the learning rule, its timing and its speed.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Best response: $BR_i(s_{-i}) = \arg\max_{s_i} u_i(s_i, s_{-i})$.</li>
<li>Nash equilibrium: everyone best-responds at once.</li>
<li>Nash equilibria are fixed points of the best-response map.</li>
<li>Simultaneous best responses can cycle forever, even when equilibria exist.</li></ul></div>`;

LECTURES.m2l2 = R`
<h3>Randomizing</h3>
<p>Players can randomize. A <b>mixed strategy</b> over $k$ actions is a probability vector $x = (x_1, \dots, x_k)$ with each $x_j \ge 0$ and $\sum_j x_j = 1$. The set of all such vectors is the <b>simplex</b>:</p>
<p>$$\Delta = \{x \in \mathbb{R}^k : x_j \ge 0,\ \textstyle\sum_j x_j = 1\}$$</p>
<ul><li>With 2 actions, the simplex is a line segment: $x = (p, 1 - p)$.</li>
<li>With 3 actions, it is a triangle. Each corner is a pure action; the centre is $(\frac13, \frac13, \frac13)$. That is why learning papers are full of triangle plots.</li></ul>

<h3>Expected payoffs with matrices</h3>
<p>With payoff matrices $A$ (row player) and $B$ (column player) and mixed strategies $x$ and $y$:</p>
<p>$$u_1 = x^\top A\,y, \qquad u_2 = x^\top B\,y$$</p>
<p>The payoff of pure action $j$ against $y$ is $(Ay)_j$, the $j$-th entry of the vector $Ay$. This vector of "action payoffs" drives almost every learning rule: actions that do better than average get played more.</p>

<h3>Rock–Paper–Scissors, our laboratory</h3>
<table class="payoff"><tr><th></th><th>Rock</th><th>Paper</th><th>Scissors</th></tr>
<tr><th>Rock</th><td>ε</td><td>−1</td><td>+1</td></tr>
<tr><th>Paper</th><td>+1</td><td>ε</td><td>−1</td></tr>
<tr><th>Scissors</th><td>−1</td><td>+1</td><td>ε</td></tr></table>
<p class="muted small">Row player's payoffs. A tie pays ε; ε = 0 is the standard game.</p>
<p><b>Worked example.</b> The opponent plays $y = (0.5, 0.3, 0.2)$ (Rock 50%, Paper 30%, Scissors 20%), and $\varepsilon = 0$:</p>
<ul><li>Rock: $0(0.5) - 1(0.3) + 1(0.2) = -0.1$</li>
<li>Paper: $1(0.5) + 0(0.3) - 1(0.2) = 0.3$</li>
<li>Scissors: $-1(0.5) + 1(0.3) + 0(0.2) = -0.2$</li></ul>
<p>So $Ay = (-0.1, 0.3, -0.2)$: Paper is best against this opponent. If you play $x = (0.2, 0.6, 0.2)$, your expected payoff is $x^\top Ay = 0.2(-0.1) + 0.6(0.3) + 0.2(-0.2) = 0.12$.</p>

<h3>The mixed equilibrium</h3>
<p>RPS has no pure equilibrium: any pure action is beaten by another. Its unique Nash equilibrium is to mix equally:</p>
<p>$$x^* = y^* = \left(\tfrac13, \tfrac13, \tfrac13\right)$$</p>
<p>Against $y^*$, every action earns the same: Rock $= -\frac13 + \frac13 = 0$, and likewise Paper and Scissors. Nobody can gain by changing, so it is an equilibrium.</p>
<p class="key">RPS will be our favourite laboratory, because learning around its mixed equilibrium can converge, cycle or become chaotic, depending on small details like the tie payoff ε and the learning rule.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A mixed strategy is a probability vector; the set of them is the simplex.</li>
<li>Expected payoffs: $u_1 = x^\top Ay$; action payoffs $(Ay)_j$ drive learning.</li>
<li>RPS's unique equilibrium is $(\frac13, \frac13, \frac13)$.</li>
<li>Three-action strategies are drawn as points in a triangle.</li></ul></div>`;

LECTURES.m2l3 = R`
<h3>The structure of the game predicts the learning</h3>
<p>Before simulating anything, look at what kind of game you have. A few families behave very differently under learning.</p>
<table class="tbl"><tr><th>Family</th><th>Definition (plain words)</th><th>Typical learning behaviour</th></tr>
<tr><td>Potential games</td><td>One function $\Phi$ tracks every player's incentive: any gain from a unilateral change raises $\Phi$ by the same amount</td><td>Usually converges: learning climbs $\Phi$ like gradient ascent</td></tr>
<tr><td>Zero-sum games</td><td>One player's gain is the other's loss: $B = -A$</td><td>Rotation around the equilibrium: cycles, or divergence for discrete-step learners</td></tr>
<tr><td>Coordination games</td><td>Players gain by matching</td><td>Converges, but which equilibrium depends on the start</td></tr>
<tr><td>Dominance-solvable</td><td>Removing dominated actions leaves one profile</td><td>Converges for most reasonable rules</td></tr>
<tr><td>General ("complicated") games</td><td>Many actions, mixed competitive and cooperative parts</td><td>Cycles and chaos are common (Module 6)</td></tr></table>

<h3>Potential games in detail</h3>
<p>A game is a (exact) potential game if there is a function $\Phi$ with</p>
<p>$$u_i(s_i', s_{-i}) - u_i(s_i, s_{-i}) = \Phi(s_i', s_{-i}) - \Phi(s_i, s_{-i})$$</p>
<p>for every player and every unilateral change. Then every improvement by any player increases $\Phi$, and since $\Phi$ cannot increase forever in a finite game, improvement paths must stop at a Nash equilibrium.</p>
<p><b>Example: route choice.</b> Two drivers each pick road A or B. A road's travel time is 10 minutes with one car, 15 with two; payoff = −time. Potential (Rosenthal's): add up, for each road, $10 + 15$ for the cars on it in order: both on A gives $\Phi = -(10 + 15) = -25$; one on each gives $\Phi = -(10 + 10) = -20$. Moving from "both on A" to "one on each" raises the mover's payoff from −15 to −10 (+5) and raises $\Phi$ by +5. ✓ Congestion games, many power-control games and Cournot games with linear demand are potential games.</p>

<h3>Zero-sum games in detail</h3>
<p>With $B = -A$, whatever one gains the other loses. In Matching Pennies, if I lean toward Heads, you lean toward Tails to exploit me; then I lean toward Tails; then you lean toward Heads; round and round. There is no $\Phi$ that both want to increase. Learning <b>rotates</b>.</p>

<h3>The two forces in every game</h3>
<p>A useful picture: every game's learning dynamics have a <b>climbing</b> part (potential-like, pulling toward equilibrium) and a <b>rotating</b> part (zero-sum-like, swirling around it). For two-player games this split is exact: any game $(A, B)$ is the sum of a common-interest game and a zero-sum game:</p>
<p>$$(A, B) = \Big(\tfrac{A + B}{2},\ \tfrac{A + B}{2}\Big) + \Big(\tfrac{A - B}{2},\ -\tfrac{A - B}{2}\Big)$$</p>
<p>Convergence depends on which part wins, and on how fast players learn. Module 5 makes this precise with the game Jacobian, and Module 11 studies decompositions further.</p>
<p class="key">Potential and coordination games pull learning toward equilibria; zero-sum games make it rotate; complicated games mix both and often produce cycles or chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Potential games: one function $\Phi$ tracks all unilateral gains; learning usually converges.</li>
<li>Zero-sum ($B = -A$): learning rotates around the equilibrium.</li>
<li>Any two-player game = common-interest part + zero-sum part.</li>
<li>The balance of climbing and rotating decides convergence.</li></ul></div>`;

LECTURES.m2l4 = R`
<h3>Continuous actions</h3>
<p>Many engineering and business games have continuous actions: quantity, price, transmit power, marketing budget. Payoffs are smooth functions, so we can use derivatives instead of tables.</p>

<h3>The Cournot duopoly</h3>
<p>Two firms choose outputs $q_1, q_2 \ge 0$. The market price falls as total output rises: $p = a - b(q_1 + q_2)$. Each unit costs $c$ to make. Firm $i$'s profit is</p>
<p>$$\pi_i = q_i\big(a - b(q_1 + q_2) - c\big)$$</p>
<ul><li>$a$: the highest price anyone would pay (when nothing is sold).</li>
<li>$b$: how much the price drops per extra unit on the market.</li>
<li>$c$: the cost of one more unit.</li></ul>

<h3>Best responses from calculus</h3>
<p>Firm $i$'s <b>marginal profit</b> (the extra profit from one more unit) is</p>
<p>$$\frac{\partial\pi_i}{\partial q_i} = a - c - 2bq_i - bq_j$$</p>
<p>Setting it to zero gives the best response:</p>
<p>$$q_i = BR(q_j) = \frac{a - c - bq_j}{2b}$$</p>
<p>The more the rival produces, the less you should produce: quantities are <b>strategic substitutes</b>.</p>

<h3>Step by step: where 30 and 40 come from</h3>
<p>Take $a = 100$, $b = 1$, $c = 10$, round numbers chosen so you can check by hand.</p>
<ol><li>Marginal profit of firm 1: $90 - 2q_1 - q_2$. Set it to zero: $q_1 = (90 - q_2)/2$.</li>
<li>By symmetry $q_2 = (90 - q_1)/2$.</li>
<li>At equilibrium $q_1 = q_2 = q^*$, so $q^* = (90 - q^*)/2$, giving $3q^* = 90$ and $q^* = 30$.</li>
<li>Total output 60, so the price is $p = 100 - 60 = 40$.</li>
<li>Profit of each firm: $(40 - 10) \times 30 = 900$.</li></ol>
<p>In general:</p>
<p>$$q_1^* = q_2^* = \frac{a - c}{3b}$$</p>
<table class="tbl"><tr><th>Outcome</th><th>Each firm's output</th><th>Price</th><th>Each firm's profit</th></tr>
<tr><td>Cournot–Nash</td><td>30</td><td>40</td><td>900</td></tr>
<tr><td>Monopoly split (collusion)</td><td>22.5</td><td>55</td><td>1,012.5</td></tr>
<tr><td>Perfect competition (price = cost)</td><td>45</td><td>10</td><td>0</td></tr></table>

<h3>Why the marginal profit matters for learning</h3>
<p>The marginal profit tells a firm which way to move. At $(q_1, q_2) = (20, 25)$, firm 1's marginal profit is $90 - 40 - 25 = 25 &gt; 0$: producing more would raise profit. A firm that does not know the demand curve can still <b>estimate</b> this slope from experience (try a little more, see what happens) and move uphill. That is <b>gradient learning</b>, our main worked example in Module 7. The whole question of that module is: if both firms climb their own profit hill at the same time, do they reach (30, 30)?</p>
<p class="key">In continuous games, the marginal payoff points each player uphill. Nash equilibrium is where every marginal payoff is zero; learning is the process of climbing toward it, which may or may not succeed.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cournot profit: $\pi_i = q_i(a - b(q_1 + q_2) - c)$.</li>
<li>Marginal profit $a - c - 2bq_i - bq_j$; best response $\frac{a - c - bq_j}{2b}$.</li>
<li>Nash output $q^* = \frac{a - c}{3b}$: 30 each with $a = 100$, $b = 1$, $c = 10$.</li>
<li>Gradient learning follows the marginal profit uphill.</li></ul></div>`;
