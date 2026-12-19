/* Strategic Chaos Steps — full lectures, part 1 (Module 1: the big idea; Module 2: game theory essentials).
   Written for a high school reader: simple words, every symbol explained, every formula worked with numbers.
   Each lecture replaces the short lesson body (see course.js). Math uses KaTeX. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 1: THE BIG IDEA ============================== */

LECTURES.m1l1 = R`
<h3>Two ways to look at a game</h3>
<p>A <b>game</b> is any situation where your result depends on what other people choose: two shops setting prices, two drivers choosing a road, two phones sharing the same Wi-Fi channel.</p>
<p>Classical game theory asks: <b>if every player thinks perfectly, where do they end up?</b> The answer is called an <b>equilibrium</b>. The most famous kind is the <b>Nash equilibrium</b>: a situation where nobody can do better by changing their own choice alone. Think of it as the <b>destination</b> on a map.</p>
<p>But real players rarely jump straight to the destination. A shop owner does not solve equations; she tries a price, sees how many customers come, and adjusts. Wi-Fi routers, pricing software, students and tourists all do the same: <b>try, look at the result, adjust, repeat</b>. That step-by-step adjusting is the <b>journey</b>, and we call it <b>learning</b>.</p>
<p class="tip">This whole course is about one question: <b>does the journey actually reach the destination?</b></p>

<h3>Three possible outcomes</h3>
<p>When players keep adjusting to each other, one of three things happens:</p>
<table class="tbl"><tr><th>Outcome</th><th>What you see</th><th>Everyday picture</th></tr>
<tr><td><b>Convergence</b></td><td>Choices settle down at an equilibrium and stay there</td><td>A ball rolling into a bowl and stopping at the bottom</td></tr>
<tr><td><b>Cycles</b></td><td>Choices repeat the same loop forever</td><td>Two shops taking turns: high price, low price, high price, low price…</td></tr>
<tr><td><b>Chaos</b></td><td>Choices never repeat and cannot be predicted far ahead, even though the rules are simple and fixed</td><td>Like the weather: we know the rules of air, yet we cannot forecast a month ahead</td></tr></table>
<p>The word <b>chaos</b> here has a special meaning. It does not mean "random" or "messy". It means a system that follows exact rules, but where tiny differences grow so fast that long-term prediction becomes impossible.</p>

<h3>A tiny example: two coffee shops</h3>
<p>Two coffee shops each decide how many cups to prepare every morning. Each owner uses a simple rule: "If yesterday the last extra cup made me money, prepare a few more cups today. If it lost money, prepare fewer."</p>
<ul><li>If both owners react <b>gently</b> (change only a little each day), they settle at the best amounts. <b>Convergence.</b></li>
<li>If they react <b>strongly</b>, they overshoot: too many cups, so the price falls, so both cut back too much, so the price jumps, so both prepare too many again… <b>A cycle.</b></li>
<li>If they react <b>even more strongly</b>, the pattern never repeats. <b>Chaos.</b></li></ul>
<p>Module 7 works this out exactly. Amazingly, the only thing that changes between the three outcomes is <b>how strongly they react</b>, which we call the <b>reaction speed</b>:</p>
<table class="tbl"><tr><th>Reaction speed (scaled)</th><th>What happens in the long run</th></tr>
<tr><td>1.5</td><td>Settles at the equilibrium</td></tr>
<tr><td>2.2</td><td>A two-day cycle: high, low, high, low</td></tr>
<tr><td>2.7</td><td>Chaos</td></tr></table>
<p>Same shops, same customers, same rule. Only the size of the reaction changed.</p>

<h3>Why this matters now</h3>
<p>More and more decisions are made by <b>computer programs that learn while competing with other learning programs</b>:</p>
<ul><li>Pricing software on online shopping sites, changing prices every few minutes.</li>
<li>Trading programs on stock markets, buying and selling in milliseconds.</li>
<li>Wi-Fi and mobile networks that adjust their signal power to avoid interfering with each other.</li>
<li>Recommendation systems and AI agents that learn from each other's behaviour.</li></ul>
<p>None of these programs knows the whole game. All of them learn from experience. Whether their interaction <b>settles, cycles or becomes chaotic</b> affects the prices you pay, how fast your internet is, and even safety.</p>
<p class="key">The field in one sentence: we study when intelligent agents that learn against each other converge, cycle or become chaotic, and how to control the outcome.</p>
<p>This course joins two toolkits: <b>game theory</b> (who wants what) and <b>dynamical systems and control</b> (how things change over time, and how to steer them). The equilibrium is still important, but as one <b>possible</b> end of the journey, not a guaranteed answer.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>An equilibrium is the destination; learning is the step-by-step journey.</li>
<li>Learning can converge, cycle forever, or become chaotic.</li>
<li>Chaos means simple fixed rules but unpredictable, never-repeating behaviour.</li>
<li>Often, just changing the reaction speed switches between the three outcomes.</li></ul></div>`;

LECTURES.m1l2 = R`
<h3>Every problem has three parts</h3>
<p>Every problem in this course is built from three parts. Learn to spot them, and every paper in the field becomes easier to read.</p>
<ol><li><b>The game:</b> who the players are, what they can choose, and what they get (their <b>payoffs</b>).</li>
<li><b>The learning rule:</b> how each player changes its choice after seeing results. For example: "move toward whatever earned more yesterday."</li>
<li><b>The dynamical system:</b> put parts 1 and 2 together, and you get one formula that takes today's choices and gives tomorrow's.</li></ol>
<p>A <b>dynamical system</b> is just a rule that says how something changes from one moment to the next. A bank account with interest is a dynamical system: next year's balance = this year's balance × 1.05.</p>

<h3>Writing the dynamical system as a formula</h3>
<p>Collect everyone's current choices into one list called the <b>state</b>, written $x(t)$. Then the learning rules combine into one formula:</p>
$$x(t+1) = F\big(x(t);\ \theta\big)$$
<table class="tbl"><tr><th>Symbol</th><th>Read it as</th><th>Meaning</th></tr>
<tr><td>$t$</td><td>"t"</td><td>The round number: day 1, day 2, … (t stands for time)</td></tr>
<tr><td>$x(t)$</td><td>"x of t"</td><td>Everyone's choices in round $t$: prices, quantities, probabilities, signal powers</td></tr>
<tr><td>$x(t+1)$</td><td>"x of t plus one"</td><td>Everyone's choices in the <b>next</b> round</td></tr>
<tr><td>$F$</td><td>"F"</td><td>The combined learning rule: the "machine" that turns today into tomorrow</td></tr>
<tr><td>$\theta$</td><td>"theta"</td><td>The <b>parameters</b>: fixed settings like payoffs, reaction speeds, memory</td></tr></table>
<p>So the formula says: <i>tomorrow's choices = the learning rule applied to today's choices, using the current settings.</i> Applying $F$ again and again is called <b>iterating</b> the map. ("Map" is another word for this kind of rule.)</p>
<p>Sometimes steps are tiny and happen continuously, like water flowing. Then we write $\dot x = f(x; \theta)$, where $\dot x$ ("x dot") means <b>how fast</b> $x$ is changing right now.</p>

<h3>A worked example: two coffee shops</h3>
<div class="derive"><h4>Part 1: the game</h4>
<p>Shops 1 and 2 choose how many cups to sell, $q_1$ and $q_2$. The more cups on the market, the lower the price people pay:</p>
$$p = 100 - (q_1 + q_2)$$
<p>Each cup costs ₱10 to make. So each shop's profit is (price − cost) × cups:</p>
$$\begin{aligned}\pi_i &= q_i\,(100 - q_1 - q_2 - 10) \\ &= q_i\,(90 - q_1 - q_2)\end{aligned}$$
<p>($\pi_i$, "pi i", is shop $i$'s profit.)</p></div>
<div class="derive"><h4>Part 2: the learning rule</h4>
<p>Each shop asks: "Would one more cup raise my profit?" That extra profit from one more cup is called the <b>marginal profit</b>. For shop $i$ it is $90 - 2q_i - q_j$ (where $q_j$ is the other shop's cups). The shop then changes its cups in proportion to it:</p>
$$q_i(t+1) = q_i + \alpha\,q_i\,(90 - 2q_i - q_j)$$
<p>Here $\alpha$ (alpha) is the <b>reaction speed</b>: how strongly the shop reacts. If the marginal profit is positive, the shop adds cups; if negative, it removes cups.</p></div>
<div class="derive"><h4>Part 3: one round of the dynamical system</h4>
<p>Take $\alpha = 0.01$, and start with shop 1 at 20 cups and shop 2 at 25 cups.</p>
<p><b>Shop 1:</b> marginal profit = $90 - 2(20) - 25 = 90 - 40 - 25 = 25$. Positive, so add cups. New amount: $20 + 0.01 \times 20 \times 25 = 20 + 5 = 25$.</p>
<p><b>Shop 2:</b> marginal profit = $90 - 2(25) - 20 = 90 - 50 - 20 = 20$. New amount: $25 + 0.01 \times 25 \times 20 = 25 + 5 = 30$.</p>
<p>So $(20, 25)$ became $(25, 30)$. That is one turn of the machine $F$. Repeat it to see the whole journey.</p></div>

<h3>What you can do once you have F</h3>
<ol><li><b>Find the resting points.</b> A <b>fixed point</b> is a state that the rule does not change: $x^* = F(x^*)$. Nash equilibria are usually fixed points. In the coffee example, $(30, 30)$: marginal profit = $90 - 60 - 30 = 0$, so nobody changes.</li>
<li><b>Check stability:</b> if the shops are pushed a little away from (30, 30), do they come back? (Module 3.)</li>
<li><b>Map the big picture:</b> see how behaviour changes as the reaction speed changes, and measure chaos (Module 4).</li>
<li><b>Control:</b> design a gentle push that keeps learning calm (Module 9).</li></ol>
<table class="tbl"><tr><th>Game-theory word</th><th>Dynamical-systems word</th></tr>
<tr><td>Nash equilibrium</td><td>Fixed point (usually)</td></tr>
<tr><td>Players adjusting</td><td>Iterating a map</td></tr>
<tr><td>Learning speed, memory</td><td>Parameters $\theta$</td></tr>
<tr><td>Equilibrium is reached</td><td>Fixed point is stable</td></tr>
<tr><td>Price war cycles</td><td>Periodic orbit (a loop)</td></tr></table>
<p class="key">Slow-pace tip: whenever you read a paper in this area, write down the game, the learning rule and the resulting map first. It turns a confusing paper into a familiar problem.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Game + learning rule = dynamical system.</li>
<li>$x(t+1) = F(x(t); \theta)$: tomorrow's choices from today's, with settings $\theta$.</li>
<li>A fixed point satisfies $x^* = F(x^*)$; Nash equilibria are usually fixed points.</li>
<li>Coffee example: (20, 25) → (25, 30) in one round; (30, 30) is the resting point.</li></ul></div>`;

LECTURES.m1l3 = R`
<h3>Two subjects in one course</h3>
<p>This course joins two subjects that are usually taught separately:</p>
<ul><li><b>Game theory:</b> how people choose when their results depend on each other.</li>
<li><b>Dynamical systems:</b> how things change over time, including chaos.</li></ul>
<p>You do <b>not</b> need to be an expert in either. Every tool is built up slowly, with numbers you can check by hand and a simulator in most lessons.</p>
<table class="tbl"><tr><th>Skill</th><th>Where it is used here</th><th>Do I need it already?</th></tr>
<tr><td>Basic game theory</td><td>Payoffs, best responses, mixed strategies (Module 2)</td><td>Helpful; Module 2 gives a refresher, and Game Theory Steps teaches it from scratch</td></tr>
<tr><td>Algebra and a little calculus</td><td>Marginal payoffs, solving for equilibria</td><td>Helpful; every step is shown</td></tr>
<tr><td>Matrices and eigenvalues</td><td>Checking whether learning settles (Module 3)</td><td>No: explained from scratch with a simulator</td></tr>
<tr><td>Chaos theory</td><td>Bifurcations, Lyapunov exponents (Modules 3–4)</td><td>No; Chaos Theory Steps goes deeper if you want</td></tr>
<tr><td>Control engineering</td><td>Feedback that calms learning (Module 9)</td><td>No: explained in plain words</td></tr>
<tr><td>Programming (Python)</td><td>Reproducing results yourself (Modules 12 and 13)</td><td>Optional</td></tr></table>
<p class="tip">Do not worry about words like "eigenvalue" or "Lyapunov exponent" yet. Each one is introduced slowly, with a simple meaning first. For example, an eigenvalue will turn out to be "the number that tells you whether a small push grows or shrinks each round".</p>

<h3>How the course is organized</h3>
<table class="tbl"><tr><th>Level</th><th>Modules</th><th>What you learn</th></tr>
<tr><td>Foundations</td><td>1–4</td><td>The big idea; game theory and dynamical systems essentials; measuring chaos</td></tr>
<tr><td>Core results</td><td>5–8</td><td>Learning rules as dynamical systems; famous results where learning fails; the Cournot worked example; noise, memory, delays and networks</td></tr>
<tr><td>Control and applications</td><td>9–11</td><td>Calming learning; wireless, pricing, AI, tourism, education; proving that learning settles</td></tr>
<tr><td>Research toolkit</td><td>12–13</td><td>Workflow, code, papers, open problems; computational methods</td></tr></table>

<h3>How to use each lesson</h3>
<ol><li>Read the <b>In plain words</b> box first. It gives the idea in two or three sentences.</li>
<li>Read the lecture. If a formula looks heavy, skip to the worked example with numbers, then come back.</li>
<li>Check each formula's explanation: what it means, what each symbol is, and a small example.</li>
<li>Play with the simulator. Intuition comes from <b>watching</b> the dynamics move.</li>
<li>Answer the discussion questions in your own words before opening the model answers.</li>
<li>Take the quiz. A lesson counts as done when the quiz is right.</li></ol>
<p>The <b>Lab</b> tab collects every simulator. The <b>Formulas</b> tab is a searchable study sheet. The <b>Progress</b> tab shows your streak and which lessons are worth reviewing.</p>

<h3>Pace</h3>
<p>One lesson a day is enough. At that pace the course takes about two months. A good rhythm:</p>
<ul><li><b>Weekdays:</b> one lesson.</li>
<li><b>Weekends:</b> revisit two simulators and redo one hard quiz.</li></ul>
<p>Learning this way is itself a kind of "gentle reaction speed": small, steady steps converge; cramming too much at once tends to overshoot and be forgotten.</p>
<p class="key">The whole course in one sentence: when intelligent agents learn against each other, they may settle down, go round in cycles, or behave chaotically, and we can often predict and control which.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>You need no expert background; every tool is explained from scratch.</li>
<li>The course has four levels: foundations, core results, control and applications, research.</li>
<li>Read, check formulas, play with the simulator, then take the quiz.</li>
<li>One lesson a day takes about two months.</li></ul></div>`;

/* ============================== MODULE 2: GAME THEORY ESSENTIALS ============================== */

LECTURES.m2l1 = R`
<h3>Players, actions, payoffs</h3>
<p>A game has <b>players</b>, numbered $i = 1, 2, \dots, n$. Each player chooses an <b>action</b> $s_i$ and receives a <b>payoff</b>: a number that shows how good the result is for them (money, points, minutes saved).</p>
<p>We write player $i$'s payoff as $u_i(s_i, s_{-i})$:</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$u_i$</td><td>Player $i$'s payoff</td></tr>
<tr><td>$s_i$</td><td>Player $i$'s own action</td></tr>
<tr><td>$s_{-i}$</td><td>The actions of <b>everyone except</b> player $i$ (the minus means "without $i$")</td></tr></table>
<p>Your payoff depends on your choice <b>and</b> on theirs. That is what makes it a game.</p>

<h3>Best responses</h3>
<p>A <b>best response</b> is your best action <b>if you knew</b> what the others will do:</p>
$$BR_i(s_{-i}) = \arg\max_{s_i} u_i(s_i, s_{-i})$$
<p>Read it as: "player $i$'s best response to the others is the action $s_i$ that gives the biggest payoff". The word $\arg\max$ means "the <b>action</b> that achieves the maximum", not the maximum value itself.</p>
<div class="derive"><h4>Example: two tricycle drivers</h4>
<p>Two drivers each choose where to wait: the Market terminal or the School gate. Payoffs are pesos per day, written (driver 1, driver 2):</p>
<table class="payoff"><tr><th></th><th>Market</th><th>School</th></tr>
<tr><th>Market</th><td>(300, 300)</td><td>(500, 400)</td></tr>
<tr><th>School</th><td>(400, 500)</td><td>(250, 250)</td></tr></table>
<p>If both wait at the same place, they share the passengers and earn less. Splitting up is better.</p>
<p><b>If driver 2 goes to Market:</b> driver 1 compares Market (300) with School (400). 400 is bigger, so the best response is <b>School</b>.</p>
<p><b>If driver 2 goes to School:</b> driver 1 compares Market (500) with School (250). Best response: <b>Market</b>.</p>
<p>So $BR_1(\text{Market}) = \text{School}$ and $BR_1(\text{School}) = \text{Market}$. Driver 1's best choice depends on what driver 2 does.</p></div>

<h3>Nash equilibrium</h3>
<p>A <b>Nash equilibrium</b> is a situation where <b>every player is already playing a best response</b>. Nobody wants to change alone:</p>
$$s_i^* \in BR_i(s_{-i}^*) \quad \text{for every player } i$$
<p>The star $*$ marks the equilibrium choices. The symbol $\in$ means "is one of" (sometimes two actions tie for best).</p>
<div class="derive"><h4>The tricycle game's equilibria</h4>
<p><b>(Market, School):</b> driver 1 gets 500; switching to School gives 250, worse. Driver 2 gets 400; switching to Market gives 300, worse. Nobody wants to switch. ✓ Equilibrium.</p>
<p><b>(School, Market):</b> the same by symmetry. ✓ Equilibrium.</p>
<p><b>(Market, Market):</b> driver 1 would switch to School (400 &gt; 300). Not an equilibrium.</p></div>

<h3>The key link: equilibria are fixed points</h3>
<p>Imagine a machine $BR$ that takes everyone's current actions and returns everyone's best responses. At a Nash equilibrium, the machine gives back <b>exactly the same actions</b>: $s^* \in BR(s^*)$. Something that a rule leaves unchanged is called a <b>fixed point</b>.</p>
<p>This is why learning and Nash equilibria are connected: equilibria are the places where learning <b>could</b> stop. Whether learning actually gets there is a different question, and it is the subject of this course.</p>

<h3>Best-response learning can miss the equilibrium</h3>
<div class="derive"><h4>Both drivers switch at the same time</h4>
<p>Suppose both start at Market. Each evening, both switch to their best response to what the other did today:</p>
<table class="tbl small"><tr><th>Day</th><th>Driver 1</th><th>Driver 2</th><th>Why</th></tr>
<tr><td>1</td><td>Market</td><td>Market</td><td>Start</td></tr>
<tr><td>2</td><td>School</td><td>School</td><td>Both saw "Market" and switched</td></tr>
<tr><td>3</td><td>Market</td><td>Market</td><td>Both saw "School" and switched</td></tr>
<tr><td>4</td><td>School</td><td>School</td><td>…and so on forever</td></tr></table>
<p>They <b>never</b> reach either equilibrium. They keep crashing into each other, always at the same place.</p></div>
<div class="derive"><h4>The drivers take turns</h4>
<p>Now only one driver adjusts each day. Day 1: both at Market. Day 2: driver 1 switches to School (best response to Market); driver 2 stays. Now (School, Market) is an equilibrium, and they stay there forever.</p></div>
<p>Same game, same equilibria, but a different <b>timing</b> of the learning rule gave a completely different result.</p>
<p class="key">Nash equilibria are fixed points of the best-response map. Learning may or may not reach them; the answer depends on the learning rule, its timing and its speed.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A best response is your best action given what others do: $BR_i(s_{-i}) = \arg\max u_i$.</li>
<li>A Nash equilibrium: everyone is already best-responding.</li>
<li>Nash equilibria are fixed points of the best-response map.</li>
<li>Switching together made the drivers cycle; taking turns reached an equilibrium.</li></ul></div>`;

LECTURES.m2l2 = R`
<h3>Choosing with probabilities</h3>
<p>Sometimes players do not pick one action for sure. They <b>randomize</b>: for example, a goalkeeper dives left 40% of the time and right 60% of the time. A plan like this is called a <b>mixed strategy</b>.</p>
<p>With $k$ actions, a mixed strategy is a list of probabilities:</p>
$$x = (x_1, x_2, \dots, x_k)$$<p>with each $x_j \ge 0$ and $x_1 + x_2 + \dots + x_k = 1$.</p>
<p>Each $x_j$ is the probability of action $j$. Probabilities cannot be negative, and they must add up to 1 (100%), because you must do <b>something</b>.</p>

<h3>The simplex: the space of all mixes</h3>
<p>The set of all possible mixed strategies is called the <b>simplex</b>, written $\Delta$ (capital delta):</p>
$$\Delta = \{x : x_j \ge 0,\ \textstyle\sum_j x_j = 1\}$$
<p>Read the curly brackets as "the set of all $x$ such that…". The symbol $\sum_j x_j$ means "add up all the $x_j$".</p>
<ul><li><b>2 actions:</b> the simplex is a <b>line segment</b>. Every mix is $(p, 1-p)$, from "always action 1" ($p = 1$) to "always action 2" ($p = 0$).</li>
<li><b>3 actions:</b> the simplex is a <b>triangle</b>. Each corner is a pure action (100% of one action). The centre is $(\frac13, \frac13, \frac13)$, an equal mix.</li></ul>
<p>That is why learning papers are full of triangle pictures: each dot in the triangle is a possible mix, and learning draws a path inside it.</p>

<h3>Expected payoffs with matrices</h3>
<p>A <b>matrix</b> is a table of numbers. We put the row player's payoffs in a matrix $A$ and the column player's in a matrix $B$. If the row player mixes with $x$ and the column player with $y$, the average (expected) payoffs are:</p>
$$u_1 = x^\top A\,y, \qquad u_2 = x^\top B\,y$$
<p>You do not need to know matrix multiplication rules. The important piece is this:</p>
<p class="tip">$(Ay)_j$ = the expected payoff of pure action $j$ against the opponent's mix $y$. It is the $j$-th number in the list $Ay$.</p>
<p>This list of "action payoffs" drives almost every learning rule: actions that do better than average get played more.</p>

<h3>Rock–Paper–Scissors, our laboratory</h3>
<table class="payoff"><tr><th></th><th>Rock</th><th>Paper</th><th>Scissors</th></tr>
<tr><th>Rock</th><td>ε</td><td>−1</td><td>+1</td></tr>
<tr><th>Paper</th><td>+1</td><td>ε</td><td>−1</td></tr>
<tr><th>Scissors</th><td>−1</td><td>+1</td><td>ε</td></tr></table>
<p class="muted small">Row player's payoffs: +1 for a win, −1 for a loss. A tie pays ε (epsilon, a small number). The standard game has ε = 0.</p>
<div class="derive"><h4>Worked example: the payoff of each action</h4>
<p>The opponent plays Rock 50%, Paper 30%, Scissors 20%: $y = (0.5, 0.3, 0.2)$. Take $\varepsilon = 0$. For each of my actions, multiply each payoff by how often it happens, then add:</p>
<ul><li><b>Rock:</b> vs Rock 0 × 0.5, vs Paper −1 × 0.3, vs Scissors +1 × 0.2. Total: $0 - 0.3 + 0.2 = -0.1$</li>
<li><b>Paper:</b> $+1(0.5) + 0(0.3) - 1(0.2) = 0.5 - 0.2 = 0.3$</li>
<li><b>Scissors:</b> $-1(0.5) + 1(0.3) + 0(0.2) = -0.5 + 0.3 = -0.2$</li></ul>
<p>So $Ay = (-0.1, 0.3, -0.2)$. <b>Paper is best</b> against this opponent, which makes sense: the opponent plays Rock most often.</p></div>
<div class="derive"><h4>Worked example: my expected payoff</h4>
<p>If I play $x = (0.2, 0.6, 0.2)$ (Rock 20%, Paper 60%, Scissors 20%), my expected payoff is each action's payoff times how often I play it:</p>
$$\begin{aligned}x^\top Ay &= 0.2(-0.1) + 0.6(0.3) + 0.2(-0.2) \\ &= -0.02 + 0.18 - 0.04 = 0.12\end{aligned}$$</div>

<h3>The mixed equilibrium</h3>
<p>Rock–Paper–Scissors has no pure equilibrium: every action is beaten by another one. Its only Nash equilibrium is to mix equally:</p>
$$x^* = y^* = \left(\tfrac13, \tfrac13, \tfrac13\right)$$
<div class="derive"><h4>Why it is an equilibrium</h4>
<p>Against $y^* = (\frac13, \frac13, \frac13)$: Rock earns $0 \cdot \frac13 - 1 \cdot \frac13 + 1 \cdot \frac13 = 0$. Paper and Scissors also earn 0. Every action gives the same payoff, so no change can help. Nobody wants to deviate. ✓</p></div>
<p class="key">RPS will be our favourite laboratory, because learning around its mixed equilibrium can converge, cycle or become chaotic, depending on small details like the tie payoff ε and the learning rule.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A mixed strategy is a list of probabilities that add up to 1.</li>
<li>The simplex is the set of all mixes: a line for 2 actions, a triangle for 3.</li>
<li>$(Ay)_j$ is the expected payoff of action $j$ against the opponent's mix.</li>
<li>RPS's only equilibrium is $(\frac13,\frac13,\frac13)$, where every action earns the same.</li></ul></div>`;

LECTURES.m2l3 = R`
<h3>The type of game predicts the learning</h3>
<p>Before running any simulation, look at what <b>kind</b> of game you have. A few families of games behave very differently when players learn.</p>
<table class="tbl"><tr><th>Family</th><th>In plain words</th><th>Typical learning behaviour</th></tr>
<tr><td><b>Potential games</b></td><td>One single score $\Phi$ goes up whenever any player improves their own payoff</td><td>Usually converges: learning climbs the score like walking uphill</td></tr>
<tr><td><b>Zero-sum games</b></td><td>One player's gain is exactly the other's loss</td><td>Goes round and round the equilibrium: cycles, or spirals outward</td></tr>
<tr><td><b>Coordination games</b></td><td>Players gain by matching each other</td><td>Converges, but where it ends depends on where it starts</td></tr>
<tr><td><b>Dominance-solvable</b></td><td>Crossing out always-worse actions leaves one answer</td><td>Converges for most sensible rules</td></tr>
<tr><td><b>General ("complicated") games</b></td><td>Many actions, mixing competition and cooperation</td><td>Cycles and chaos are common (Module 6)</td></tr></table>

<h3>Potential games: everyone climbs the same hill</h3>
<p>A game is a <b>potential game</b> if there is one function $\Phi$ (capital phi, the "potential") such that whenever any single player changes their action, their payoff changes by <b>exactly the same amount</b> as $\Phi$:</p>
$$\begin{aligned}&u_i(s_i', s_{-i}) - u_i(s_i, s_{-i}) \\ &= \Phi(s_i', s_{-i}) - \Phi(s_i, s_{-i})\end{aligned}$$
<p>Left side: how much player $i$ gains by switching from $s_i$ to $s_i'$. Right side: how much the potential goes up. They must be equal for every player and every switch.</p>
<p>Why this guarantees convergence: every improvement by any player raises $\Phi$. In a game with finitely many choices, $\Phi$ cannot keep rising forever. So the improvements must stop, and where they stop, nobody can improve: a Nash equilibrium.</p>
<div class="derive"><h4>Example: choosing a road</h4>
<p>Two drivers each pick road A or road B. A road takes 10 minutes with one car and 15 minutes with two. Payoff = minus the travel time (less time is better).</p>
<p><b>The potential</b> (Rosenthal's): for each road, add the times faced by its 1st car, 2nd car, … then put a minus sign.</p>
<ul><li>Both on A: the 1st car faces 10 and the 2nd faces 15, so $\Phi = -(10 + 15) = -25$.</li>
<li>One on each road: $\Phi = -(10 + 10) = -20$.</li></ul>
<p><b>Check:</b> moving from "both on A" to "one on each", the driver who switches goes from 15 minutes to 10: payoff from −15 to −10, a gain of <b>+5</b>. The potential goes from −25 to −20, also <b>+5</b>. ✓ Equal, as the definition requires.</p></div>
<p>Traffic (congestion) games, many Wi-Fi power-control games and Cournot games with a straight-line demand are potential games.</p>

<h3>Zero-sum games: going in circles</h3>
<p>In a zero-sum game, the column player's payoffs are the negative of the row player's: $B = -A$. Whatever one gains, the other loses.</p>
<p>Think of Matching Pennies: I win if our coins match, you win if they differ. If I lean toward Heads, you lean toward Tails to beat me. Then I lean toward Tails. Then you lean toward Heads. Round and round. There is no shared score that both of us want to increase, so learning <b>rotates</b> instead of climbing.</p>

<h3>Every game has two forces</h3>
<p>A helpful picture: every game's learning has a <b>climbing</b> part (like a potential game, pulling toward the equilibrium) and a <b>rotating</b> part (like a zero-sum game, swirling around it). For two-player games this split is exact. Any game $(A, B)$ equals a "same-interest" game plus a zero-sum game:</p>
$$(A, B) = \Big(\tfrac{A + B}{2},\ \tfrac{A + B}{2}\Big) + \Big(\tfrac{A - B}{2},\ -\tfrac{A - B}{2}\Big)$$
<div class="derive"><h4>Check with one cell</h4>
<p>Suppose in one cell the payoffs are $A = 5$ and $B = 1$.</p>
<p>Same-interest part: both get $(5 + 1)/2 = 3$. Zero-sum part: row gets $(5 - 1)/2 = 2$, column gets $-2$.</p>
<p>Add them: row $3 + 2 = 5$ ✓, column $3 - 2 = 1$ ✓.</p></div>
<p>Whether learning converges depends on which part is stronger, and on how fast players learn. Module 5 makes this precise, and Module 11 studies these splits further.</p>
<p class="key">Potential and coordination games pull learning toward equilibria; zero-sum games make it rotate; complicated games mix both and often produce cycles or chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The type of game predicts how learning behaves.</li>
<li>Potential games: one score rises with every improvement, so learning converges.</li>
<li>Zero-sum games ($B = -A$): learning rotates around the equilibrium.</li>
<li>Every two-player game = a same-interest part + a zero-sum part.</li></ul></div>`;

LECTURES.m2l4 = R`
<h3>Actions that are numbers</h3>
<p>In many business and engineering games, the choice is not "A or B" but <b>a number</b>: how much to produce, what price to charge, how much signal power to use, how much to spend on ads. These are <b>continuous actions</b>. Instead of tables, we use formulas.</p>

<h3>The Cournot duopoly</h3>
<p>Two firms (a <b>duopoly</b>) choose how much to produce, $q_1$ and $q_2$. The more they produce in total, the lower the price:</p>
$$p = a - b\,(q_1 + q_2)$$
<p>Each unit costs $c$ to make. Firm $i$'s profit is (price − cost) × units:</p>
$$\pi_i = q_i\big(a - b(q_1 + q_2) - c\big)$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$a$</td><td>The highest price anyone would pay (when almost nothing is sold)</td><td>₱100</td></tr>
<tr><td>$b$</td><td>How much the price drops for each extra unit on the market</td><td>₱1</td></tr>
<tr><td>$c$</td><td>The cost of making one more unit</td><td>₱10</td></tr>
<tr><td>$\pi_i$</td><td>Firm $i$'s profit</td><td></td></tr></table>

<h3>Marginal profit: which way to move</h3>
<p>Firm $i$'s <b>marginal profit</b> is the extra profit from producing one more unit. Using calculus (the derivative of profit with respect to $q_i$), it is:</p>
$$\frac{\partial\pi_i}{\partial q_i} = a - c - 2b\,q_i - b\,q_j$$
<p>The symbol $\partial\pi_i / \partial q_i$ means "how much profit changes when only $q_i$ changes a little". If you have not studied calculus, just use the formula: positive means "producing more would raise profit"; negative means "produce less".</p>
<div class="derive"><h4>Checking the formula without calculus</h4>
<p>With $a = 100$, $b = 1$, $c = 10$, and the rival producing $q_2 = 25$:</p>
<p>Profit at $q_1 = 20$: price $= 100 - 45 = 55$, profit $= (55 - 10) \times 20 = 900$.</p>
<p>Profit at $q_1 = 21$: price $= 100 - 46 = 54$, profit $= 44 \times 21 = 924$.</p>
<p>One more unit raised profit by 24. The formula gives $90 - 2(20) - 25 = 25$, very close (the formula measures the change for a tiny step). ✓</p></div>

<h3>Best responses</h3>
<p>The best amount is where producing more no longer helps: marginal profit = 0. Solving for $q_i$:</p>
$$q_i = BR(q_j) = \frac{a - c - b\,q_j}{2b}$$
<p>The more the rival produces, the less you should produce. Economists call this <b>strategic substitutes</b>.</p>

<h3>Step by step: where 30 and 40 come from</h3>
<p>Take $a = 100$, $b = 1$, $c = 10$, so $a - c = 90$.</p>
<ol><li>Firm 1's marginal profit: $90 - 2q_1 - q_2$. Set it to zero: $q_1 = (90 - q_2)/2$.</li>
<li>By symmetry, firm 2: $q_2 = (90 - q_1)/2$.</li>
<li>At the equilibrium both produce the same amount $q^*$, so $q^* = (90 - q^*)/2$. Multiply by 2: $2q^* = 90 - q^*$, so $3q^* = 90$ and $q^* = 30$.</li>
<li>Total output is 60, so the price is $p = 100 - 60 = 40$.</li>
<li>Each firm's profit: $(40 - 10) \times 30 = 900$.</li></ol>
<p>The general formula:</p>
$$q_1^* = q_2^* = \frac{a - c}{3b}$$
<table class="tbl"><tr><th>Outcome</th><th>Each firm's output</th><th>Price</th><th>Each firm's profit</th></tr>
<tr><td>Cournot–Nash</td><td>30</td><td>40</td><td>900</td></tr>
<tr><td>Monopoly split (collusion)</td><td>22.5</td><td>55</td><td>1,012.5</td></tr>
<tr><td>Perfect competition (price = cost)</td><td>45</td><td>10</td><td>0</td></tr></table>

<h3>Why marginal profit matters for learning</h3>
<p>The marginal profit tells a firm <b>which way to move</b>. At $(q_1, q_2) = (20, 25)$, firm 1's marginal profit is $90 - 40 - 25 = 25 &gt; 0$: producing more would raise profit.</p>
<p>A real firm does not know the formula for demand. But it can <b>estimate</b> the slope from experience: "last month we produced a bit more, and profit rose, so let's produce a bit more again." Moving in the direction of the marginal profit is called <b>gradient learning</b> (the "gradient" is the slope).</p>
<p>It is like climbing a hill in thick fog: you cannot see the top, but you can feel which way the ground slopes under your feet. Module 7 asks: if <b>both</b> firms climb their own profit hill at the same time, do they reach (30, 30)?</p>
<p class="key">In continuous games, the marginal payoff points each player uphill. Nash equilibrium is where every marginal payoff is zero; learning is the process of climbing toward it, which may or may not succeed.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cournot: price $p = a - b(q_1+q_2)$, profit $\pi_i = q_i(p - c)$.</li>
<li>Marginal profit $a - c - 2bq_i - bq_j$ shows which way to move.</li>
<li>Equilibrium: $q^* = (a-c)/(3b)$; with $a=100, b=1, c=10$: 30 each, price 40, profit 900.</li>
<li>Gradient learning moves output in the direction of marginal profit.</li></ul></div>`;
