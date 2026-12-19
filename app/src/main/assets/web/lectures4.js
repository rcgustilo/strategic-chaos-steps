/* Strategic Chaos Steps — full lectures, part 4 (Module 7: the Cournot learning duopoly;
   Module z1: noise, delays and networks). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 7: COURNOT LEARNING ============================== */

LECTURES.m7l1 = R`
<h3>Firms that do not know the demand curve</h3>
<p>In Module 2, two firms competed by choosing quantities (the Cournot duopoly): price $p = a - b(q_1 + q_2)$, cost $c$ per unit. The textbook says each firm calculates its best response. But real firms rarely know $a$ and $b$ exactly. What they <b>can</b> see is: "last month we produced a bit more; did profit go up or down?"</p>
<p>So each firm estimates its <b>marginal profit</b> (the extra profit from one more unit) and moves its output in that direction. This is the main worked example of the whole course.</p>

<h3>The gradient learning rule</h3>
<p>Each firm changes output in proportion to its marginal profit, also scaled by its current size:</p>
$$q_i(t+1) = q_i(t) + \alpha\,q_i(t)\,\big(a - c - 2bq_i - bq_j\big)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$q_i(t)$</td><td>Firm $i$'s output this period</td></tr>
<tr><td>$a - c - 2bq_i - bq_j$</td><td>Firm $i$'s marginal profit (from Module 2)</td></tr>
<tr><td>$\alpha$</td><td>The <b>learning speed</b>: how strongly the firm reacts to a profit signal</td></tr>
<tr><td>× $q_i$</td><td>Makes the change proportional to size, like a percentage rule ("raise output 5% if margins look good")</td></tr></table>
<p>If the marginal profit is positive, output rises. If negative, output falls. This rule has been studied by Bischi, Agiza, Elsadany and many others, and is called "bounded rationality" learning: sensible, but not perfectly informed.</p>

<h3>One round by hand</h3>
<div class="derive"><h4>Worked example</h4>
<p>Take $a = 100$, $b = 1$, $c = 10$ (so $a - c = 90$, and the Nash output is 30 each) and $\alpha = 0.01$. Start at $(q_1, q_2) = (20, 36)$.</p>
<table class="tbl small"><tr><th>Firm</th><th>Marginal profit $90 - 2q_i - q_j$</th><th>Change $\alpha \times q_i \times$ marginal</th><th>New output</th></tr>
<tr><td>1</td><td>$90 - 40 - 36 = 14$</td><td>$0.01 \times 20 \times 14 = 2.8$</td><td>22.8</td></tr>
<tr><td>2</td><td>$90 - 72 - 20 = -2$</td><td>$0.01 \times 36 \times (-2) = -0.72$</td><td>35.28</td></tr></table>
<p>Firm 1 is producing too little, so it expands. Firm 2 is producing too much, so it cuts back. Both move toward (30, 30).</p></div>

<h3>Resting points</h3>
<p>Output stops changing when $q_i(t+1) = q_i(t)$. That happens when either the firm produces nothing ($q_i = 0$) or its marginal profit is zero. This gives four fixed points:</p>
<table class="tbl"><tr><th>Fixed point</th><th>Meaning</th><th>With $a - c = 90$, $b = 1$</th></tr>
<tr><td>(0, 0)</td><td>Nobody produces</td><td>(0, 0)</td></tr>
<tr><td>$\big(\frac{a - c}{2b}, 0\big)$ and $\big(0, \frac{a - c}{2b}\big)$</td><td>One firm is a monopoly</td><td>(45, 0) and (0, 45)</td></tr>
<tr><td>$\big(\frac{a - c}{3b}, \frac{a - c}{3b}\big)$</td><td>The Cournot–Nash equilibrium</td><td>(30, 30)</td></tr></table>
<p>Only the Nash point is interesting for competition. The next lesson asks: <b>is it stable?</b></p>

<h3>One number controls everything</h3>
<p>Measure each firm's output as a fraction: $u_i = bq_i/(a - c)$. Then the rule becomes:</p>
$$u_i(t+1) = u_i + \alpha(a - c)\,u_i\,(1 - 2u_i - u_j)$$
<p>Notice that $\alpha$, $a$ and $c$ now appear only together, as one number:</p>
$$g = \alpha(a - c)$$
<p>So the behaviour depends <b>only</b> on $g$, not on $\alpha$, $a$, $b$, $c$ separately. In the example above, $g = 0.01 \times 90 = 0.9$. Two very different markets with the same $g$ behave exactly alike. The simulators use $a - c = 1$ and $b = 1$ (so the Nash output is 1/3), and every threshold in this module works for any market.</p>
<p class="key">Gradient learning: each firm moves output in proportion to its marginal profit and its size. All behaviour depends on one dimensionless number, $g = \alpha(a - c)$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Gradient learning: $q_i(t+1) = q_i + \alpha q_i(a - c - 2bq_i - bq_j)$.</li>
<li>From (20, 36) with $\alpha = 0.01$: (22.8, 35.28), moving toward (30, 30).</li>
<li>Four fixed points; the interesting one is the Nash point (30, 30).</li>
<li>Everything depends on $g = \alpha(a - c)$.</li></ul></div>`;

LECTURES.m7l2 = R`
<h3>Is the Nash point stable?</h3>
<p>From Module 3: to check stability, find the Jacobian (the table of how each output reacts to small changes) at the fixed point, then check its eigenvalues.</p>

<h3>Step 1: the Jacobian</h3>
<p>Firm 1's rule is $F_1 = q_1 + \alpha q_1(a - c - 2bq_1 - bq_2)$. We need two slopes:</p>
<ul><li><b>How $F_1$ changes with $q_1$:</b> $1 + \alpha(a - c - 2bq_1 - bq_2) - 2\alpha b q_1$. At the Nash point the bracket (the marginal profit) is zero, leaving $1 - 2\alpha bq^*$.</li>
<li><b>How $F_1$ changes with $q_2$:</b> $-\alpha b q_1$, which is $-\alpha bq^*$ at Nash.</li></ul>
<p>Firm 2 is the mirror image. So the Jacobian at Nash is:</p>
$$J^* = \begin{pmatrix} 1 - 2\alpha bq^* &amp; -\alpha bq^* \\ -\alpha bq^* &amp; 1 - 2\alpha bq^* \end{pmatrix}$$

<h3>Step 2: the eigenvalues</h3>
<p>This table has two special directions:</p>
<ul><li><b>(1, 1): both firms move together</b>, both up or both down. Multiplier: $1 - 3\alpha bq^*$.</li>
<li><b>(1, −1): the firms move oppositely</b>, one up, one down. Multiplier: $1 - \alpha bq^*$.</li></ul>
<p>At Nash, $bq^* = (a - c)/3$. Using $g = \alpha(a - c)$:</p>
$$\lambda_1 = 1 - g, \qquad \lambda_2 = 1 - \frac{g}{3}$$
<div class="derive"><h4>Checking with g = 1.5</h4>
<p>$\alpha bq^* = g/3 = 0.5$. The Jacobian is $\begin{pmatrix} 1 - 1 &amp; -0.5 \\ -0.5 &amp; 1 - 1 \end{pmatrix} = \begin{pmatrix} 0 &amp; -0.5 \\ -0.5 &amp; 0 \end{pmatrix}$.</p>
<p>Push both firms up together by 1: the table gives $(0 \times 1 - 0.5 \times 1,\ -0.5 \times 1 + 0) = (-0.5, -0.5)$. Multiplied by −0.5 ✓, matching $\lambda_1 = 1 - 1.5 = -0.5$.</p>
<p>Push them oppositely, (1, −1): result $(0 + 0.5,\ -0.5 + 0) = (0.5, -0.5)$. Multiplied by 0.5 ✓, matching $\lambda_2 = 1 - 0.5 = 0.5$.</p></div>

<h3>Step 3: the exact threshold</h3>
<p>Stability needs both multipliers between −1 and 1. $\lambda_2 = 1 - g/3$ stays above −1 until $g = 6$, so the one that fails first is $\lambda_1 = 1 - g$, which reaches −1 at $g = 2$:</p>
$$\boxed{\ \alpha(a - c) &lt; 2\ }$$
<table class="tbl"><tr><th>$g = \alpha(a - c)$</th><th>$\lambda_1$</th><th>$\lambda_2$</th><th>Behaviour near Nash</th></tr>
<tr><td>0.5</td><td>0.5</td><td>0.83</td><td>Smooth, slow convergence (shrinks to 83% per step)</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>0.5</td><td>Fastest convergence (shrinks to 50% per step)</td></tr>
<tr><td>1.9</td><td>−0.9</td><td>0.37</td><td>Converges, with strong back-and-forth swings</td></tr>
<tr><td>2.0</td><td>−1</td><td>0.33</td><td>Flip bifurcation</td></tr>
<tr><td>2.2</td><td>−1.2</td><td>0.27</td><td>Unstable: a 2-cycle takes over</td></tr></table>
<p>At $g = 2$, $\lambda_1$ crosses −1: a <b>flip bifurcation</b> (Module 3). The direction that fails is (1, 1), so both firms overshoot <b>together</b>: both produce too much → price crashes → both cut back too much → price spikes → both produce too much again. A boom–bust cycle created purely by over-reaction, with no outside shock.</p>

<h3>In real units</h3>
<p>With $a = 100$, $c = 10$ ($a - c = 90$), firms are stable only if:</p>
$$\alpha &lt; \frac{2}{90} \approx 0.022$$
<p>A bigger market (larger $a - c$) needs <b>more cautious</b> learning. The same reaction rule that is safe in a small market can destabilize a large one.</p>
<p class="key">The Nash point of Cournot gradient learning is stable exactly when $\alpha(a - c) &lt; 2$. At the threshold, a flip bifurcation makes both firms overshoot together.</p>
<p>This threshold is your "anchor result": the computer pictures in the next lesson must show the first split at exactly $\alpha(a - c) = 2$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>At Nash, the eigenvalues are $\lambda_1 = 1 - g$ (together) and $\lambda_2 = 1 - g/3$ (opposite).</li>
<li>Stable exactly when $g = \alpha(a - c) &lt; 2$.</li>
<li>At $g = 2$: flip bifurcation, both firms overshoot together (boom–bust).</li>
<li>With $a - c = 90$: $\alpha$ must be below about 0.022.</li></ul></div>`;

LECTURES.m7l3 = R`
<h3>After the threshold, computers take over</h3>
<p>The Jacobian tells us exactly what happens at $g = \alpha(a - c) = 2$. Beyond that point, the behaviour is too complicated for simple formulas, so we use the bifurcation diagram and the Lyapunov exponent (Module 4). With $a - c = 1$, $b = 1$ and a start near the Nash point:</p>
<table class="tbl"><tr><th>Learning speed $\alpha(a - c)$</th><th>Behaviour</th></tr>
<tr><td>Below 2</td><td>Converges to the Nash output</td></tr>
<tr><td>Exactly 2</td><td>Flip bifurcation: a 2-cycle is born</td></tr>
<tr><td>About 2 to 2.5</td><td>Period doubling: 2 → 4 → 8 …</td></tr>
<tr><td>About 2.58 to 2.83</td><td>Mostly chaos ($\lambda_1$ up to about 0.4), with calm windows</td></tr>
<tr><td>Above about 2.83</td><td>Learning breaks down: output goes negative and collapses</td></tr></table>
<p class="muted small">Values computed with the app's simulator ($\lambda_1$ by the Benettin method). Report your own computed values in a paper.</p>

<h3>Why it looks exactly like the logistic map</h3>
<p>If both firms start at the same output, they stay equal forever (the rule treats them the same). Call the shared fraction $u$. Then:</p>
$$u(t+1) = u + g\,u\,(1 - 3u)$$
<p>A clever change of scale, $u = \frac{1 + g}{3g}\,x$, turns this into the logistic map from Module 3:</p>
$$x(t+1) = r\,x(1 - x), \qquad r = 1 + g$$
<div class="derive"><h4>Matching the events</h4>
<p>Since $r = 1 + g$, every event of the logistic map happens at $g = r - 1$:</p>
<table class="tbl small"><tr><th>Cournot $g$</th><th>Logistic $r = 1 + g$</th><th>Event</th></tr>
<tr><td>2</td><td>3</td><td>First flip</td></tr>
<tr><td>2.449</td><td>3.449</td><td>Period 4</td></tr>
<tr><td>2.570</td><td>3.570</td><td>Chaos begins</td></tr>
<tr><td>2.828</td><td>3.828</td><td>Period-3 window</td></tr>
<tr><td>3</td><td>4</td><td>Full chaos, then escape</td></tr></table></div>
<p>When the firms are equal, the duopoly <b>is</b> a logistic map. And if they start unequal? The "opposite" direction (1, −1) has multiplier $1 - g/3$, which is small, so differences between the firms shrink quickly. The firms are pulled toward moving together, and the logistic behaviour takes over. That is why the cascade has exactly the logistic thresholds and Feigenbaum's ratio 4.669.</p>

<h3>What the firms experience</h3>
<ul><li><b>2-cycle:</b> high-output years and low-output years alternate; prices alternate low and high.</li>
<li><b>Chaos:</b> outputs and prices jump around irregularly; no pattern repeats; forecasting more than a few periods ahead is impossible, even for someone who knows the exact rule.</li>
<li><b>Collapse:</b> a huge overshoot makes a firm's output negative (it would exit the market), which means learning breaks down.</li></ul>
<p>Open the simulator on the Cournot model and compare it with the logistic map. The cascade is the same universal pattern.</p>
<p class="key">Beyond $\alpha(a - c) = 2$, Cournot learning follows the logistic period-doubling cascade exactly (with $r = 1 + \alpha(a - c)$): cycles, chaos from about 2.57, windows, and collapse near 3.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Beyond $g = 2$: period doubling, chaos (about 2.58–2.83), then collapse.</li>
<li>With equal firms, the model is the logistic map with $r = 1 + g$.</li>
<li>Differences between firms shrink, so the logistic behaviour dominates.</li>
<li>Chaos means irregular booms and busts that cannot be forecast far ahead.</li></ul></div>`;

LECTURES.m7l4 = R`
<h3>Seeing each regime</h3>
<p>Use the simulator to see each type of behaviour two ways: as a <b>time series</b> (output over time) and as a <b>return map</b> (each output plotted against the next one, $q_1(t+1)$ against $q_1(t)$). With $a - c = 1$, the setting $\alpha$ is the scaled speed $g$.</p>
<table class="tbl"><tr><th>$\alpha$</th><th>Time series</th><th>Return map</th><th>Meaning</th></tr>
<tr><td>1.5</td><td>Settles at 1/3</td><td>One dot on the diagonal</td><td>Convergence</td></tr>
<tr><td>2.2</td><td>Alternates between two values</td><td>Two dots</td><td>Stable 2-cycle</td></tr>
<tr><td>2.5</td><td>Repeats every 4 periods</td><td>Four dots</td><td>Longer cycle</td></tr>
<tr><td>2.7</td><td>Never repeats</td><td>A thin curved arc, not a cloud</td><td>Deterministic chaos</td></tr></table>
<p>The thin arc at $\alpha = 2.7$ is important. If the irregularity came from random shocks, the points would scatter into a cloud. A curve means each output is (almost) decided by the previous one: the irregularity has a <b>deterministic</b> cause, not a random one.</p>

<h3>What this means for managers</h3>
<p>Markets can become volatile <b>without any outside shock</b>, purely because firms adjust too aggressively. Two things push the system toward instability:</p>
<ul><li><b>Faster reaction</b> (high $\alpha$): reacting to each profit signal more strongly.</li>
<li><b>Bigger markets</b> (high $a - c$): bigger margins make the same percentage rule produce bigger swings.</li></ul>
<div class="derive"><h4>Example: pricing software</h4>
<p>A software company sells an output-adjustment tool with a "sensitivity" setting $\alpha$. A client's market has $a - c = ₱6{,}000$.</p>
<table class="tbl small"><tr><th>Sensitivity α (per peso)</th><th>$g = \alpha(a - c)$</th><th>Result</th></tr>
<tr><td>0.0002</td><td>0.0002 × 6000 = 1.2</td><td>Smooth convergence</td></tr>
<tr><td>0.00025</td><td>1.5</td><td>Fastest smooth convergence</td></tr>
<tr><td>0.0004</td><td>2.4</td><td>A 2-cycle of booms and busts</td></tr>
<tr><td>0.0005</td><td>3.0</td><td>Chaotic, close to collapse</td></tr></table>
<p>The vendor should cap the setting at $2/(a - c)$ for each client's market. Better still, set it near $1.5/(a - c)$, which gives the fastest smooth convergence.</p></div>

<h3>The research template</h3>
<p>This worked example is the template for a research paper in this field:</p>
<ol><li>Define the game.</li>
<li>Define the learning rule (and explain why it is realistic).</li>
<li>Find the Nash point and its Jacobian.</li>
<li>Derive the stability threshold.</li>
<li>Map the route to chaos with the computer.</li>
<li>Design a controller (next module).</li>
<li>Explain the meaning for practitioners and test against data.</li></ol>
<p>Replace "two firms" with "two radios", "two tourist destinations" or "two trading bots", and the same seven steps apply (Modules 10 and 12).</p>
<p class="key">The return map tells chaos (a thin curve) from noise (a cloud). Volatility can be self-generated by over-reaction; the practical fix is to keep $\alpha(a - c)$ below 2, ideally near 1.5.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Return map: one dot = convergence, two dots = 2-cycle, thin curve = chaos, cloud = noise.</li>
<li>Over-reaction alone can create market volatility.</li>
<li>Keep $\alpha(a - c)$ below 2, ideally near 1.5.</li>
<li>The seven-step template works for firms, radios, destinations and trading bots.</li></ul></div>`;

LECTURES.m7l5 = R`
<h3>Where do the numbers come from?</h3>
<p>The simulators use tidy numbers like $a - c = 1$ and $\alpha = 2.7$. In a research paper, a reviewer will ask: <b>where did your parameters come from?</b> This lesson shows how to get every number of the Cournot learning model from real data, using two resorts in Boracay as the example. (The figures are illustrative; in a real study they come from records.)</p>

<h3>Step 1: the demand line, a and b</h3>
<p>You need two observations: how much was sold in total and at what price. Suppose:</p>
<ul><li>On low-season nights, the two resorts together sold <b>400</b> room-nights at <b>₱6,000</b> each.</li>
<li>On busier nights, they sold <b>600</b> at <b>₱5,000</b>.</li></ul>
<div class="derive"><h4>Finding b (the slope)</h4>
<p>$b$ is how much the price drops for each extra room-night sold:</p>
$$b = \frac{6000 - 5000}{600 - 400} = \frac{1000}{200} = 5$$<p>That is ₱5 per room-night.</p>
<p>Selling 200 more nights lowered the price by ₱1,000, so each extra night lowers it by ₱5.</p></div>
<div class="derive"><h4>Finding a (the top price)</h4>
<p>$a$ is the price where the line would reach zero quantity. From $p = a - bQ$, rearrange: $a = p + bQ$. Using the first observation:</p>
$$a = 6000 + 5 \times 400 = 8000\ \text{pesos}$$
<p>Check with the second: $5000 + 5 \times 600 = 8000$ ✓.</p></div>
<p>With more than two observations, draw the best-fitting straight line through all of them (a method called <b>least squares</b>).</p>

<h3>Step 2: the unit cost c</h3>
<p>$c$ is the cost of <b>one more</b> room-night: cleaning, laundry, electricity, staff hours. It is <b>not</b> the average cost including the building, because the building is paid for whether or not one more room is sold. From the resorts' accounts, say $c = ₱2{,}000$. Then:</p>
$$a - c = 8000 - 2000 = 6000\ \text{pesos}$$

<h3>Step 3: check the equilibrium</h3>
$$q^* = \frac{a-c}{3b} = \frac{6000}{15} = 400\ \text{each}$$
$$p^* = a - 2b\,q^* = 8000 - 2 \times 5 \times 400 = 4000$$
<p>Profit at Nash: $(4000 - 2000) \times 400 = ₱800{,}000$ per night each. If this is far from what the resorts actually earn, the model or the data needs another look before going further.</p>

<h3>Step 4: the learning speed α</h3>
<p>The learning rule says the <b>percentage</b> change in output equals $\alpha$ times the marginal profit:</p>
$$\frac{q_i(t+1) - q_i(t)}{q_i(t)} = \alpha\,\big(a - c - 2b\,q_i - b\,q_j\big)$$
<div class="derive"><h4>Estimating α from one season</h4>
<p>One season, resort 1 offered <b>300</b> room-nights and resort 2 offered <b>350</b>.</p>
<p><b>Resort 1's marginal profit:</b> $6000 - 2(5)(300) - 5(350) = 6000 - 3000 - 1750 = ₱1{,}250$. Positive, so adding rooms paid.</p>
<p><b>Next season</b>, resort 1 offered <b>330</b>: a change of 30, or $30/300 = 0.10$ (10%).</p>
<p>So: $0.10 = \alpha \times 1250$, giving</p>
$$\alpha = \frac{0.10}{1250} = 0.00008\ \text{per peso}$$</div>
<p>With many seasons, use all of them: if $g_t$ is the percentage change and $m_t$ the marginal profit in season $t$, the best estimate is $\hat\alpha = \sum_t m_t g_t \big/ \sum_t m_t^2$ (a regression through zero). Report a range (confidence interval), not just one number.</p>

<h3>Step 5: the one number that matters</h3>
$$g = \alpha(a-c) = 0.00008 \times 6000 = 0.48$$
<p>$\alpha$ is "per peso" and $a - c$ is in pesos, so the pesos cancel and $g$ has <b>no units</b>. That is why the simulators can use $a - c = 1$: any market with the same $g$ behaves the same.</p>
<div class="derive"><h4>What 0.48 tells us</h4>
<p>$0.48 &lt; 2$, so the resorts converge. The multipliers are $\lambda_1 = 1 - 0.48 = 0.52$ and $\lambda_2 = 1 - 0.48/3 = 0.84$. So a disturbance shrinks to about 84% of its size each season.</p>
<p>The largest safe learning speed for this market: $\alpha &lt; 2/6000 \approx 0.00033$ per peso. That is about 4 times the current 0.00008. A resort that reacted <b>more than about 4 times</b> as strongly would start a boom-and-bust cycle.</p></div>

<h3>Five rules for parameters in your papers</h3>
<ol><li>State the <b>units</b> of every parameter (pesos, room-nights, per season).</li>
<li>Report the <b>unit-free</b> combination ($\alpha(a-c)$ here); it is what decides the behaviour.</li>
<li>Estimate from <b>many periods</b>, not one, and give a range.</li>
<li>Run the analysis at the <b>low and high ends</b> of that range: does the behaviour change type?</li>
<li>Label <b>illustrative</b> numbers clearly, and say how a practitioner would get the real ones.</li></ol>
<p>The <b>Model builder</b> below does Steps 1–5 for any inputs and then simulates your market. Try the three examples: calm resorts, over-reacting rice mills and chaotic pricing software.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$b$ = price drop ÷ quantity increase; $a = p + bQ$.</li>
<li>$c$ is the cost of one more unit, not the average cost.</li>
<li>$\alpha$ = percentage change in output ÷ marginal profit.</li>
<li>Boracay example: $g = 0.48 &lt; 2$, stable; the safe limit is about 4 times higher.</li></ul></div>`;

/* ============================== MODULE z1: NOISE, DELAYS AND NETWORKS ============================== */

LECTURES.z1l1 = R`
<h3>Real learning is noisy</h3>
<p>So far, learners saw exact payoffs. Real players only see <b>noisy samples</b>: one day's sales (affected by weather), one game's result (affected by luck), one measurement of signal strength (affected by interference). So each learning step looks like:</p>
$$x(t+1) = x(t) + \eta_t\big[f\big(x(t)\big) + \xi_t\big]$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$f(x)$</td><td>The "true" direction of improvement: the average signal</td></tr>
<tr><td>$\xi_t$</td><td>"xi": random noise, sometimes positive, sometimes negative, averaging zero</td></tr>
<tr><td>$\eta_t$</td><td>"eta": the step size at time $t$ (it may change over time)</td></tr></table>

<h3>The ODE method: noise averages out</h3>
<p>A powerful theory called <b>stochastic approximation</b> (Robbins and Monro 1951; Benaïm 1999; Borkar 2008) gives a clear answer. If the steps get smaller over time in the right way:</p>
$$\eta_t \to 0, \qquad \sum_t \eta_t = \infty, \qquad \sum_t \eta_t^2 &lt; \infty$$
<p>then the noisy learning path ends up following the smooth, noise-free flow $\dot x = f(x)$. ("ODE" means "ordinary differential equation", which is another name for a flow.)</p>
<table class="tbl"><tr><th>Condition</th><th>Meaning</th></tr>
<tr><td>$\eta_t \to 0$</td><td>Steps get smaller and smaller</td></tr>
<tr><td>$\sum \eta_t = \infty$</td><td>…but not too fast: the total distance you can travel is unlimited, so you can still reach any target</td></tr>
<tr><td>$\sum \eta_t^2 &lt; \infty$</td><td>…and fast enough that the total effect of the noise stays limited</td></tr></table>
<div class="derive"><h4>Which step sizes work?</h4>
<p>$\eta_t = 1/t$: steps 1, 1/2, 1/3, 1/4, … They shrink. Their sum $1 + 1/2 + 1/3 + \dots$ grows forever (slowly) ✓. Their squares $1 + 1/4 + 1/9 + \dots$ add up to about 1.64, a finite number ✓. <b>Works.</b></p>
<p>$\eta_t = 0.1$ (constant): never shrinks ✗. <b>Does not satisfy the conditions.</b></p>
<p>$\eta_t = 1/t^2$: sum is finite (about 1.64), so you might stop before reaching the target ✗.</p></div>
<p>Why does the noise disappear? Many small random kicks, some forward and some backward, mostly cancel out, like many people pushing a car in random directions: the car barely moves.</p>
<table class="tbl"><tr><th>The smooth flow $\dot x = f(x)$ has…</th><th>Noisy learning with shrinking steps…</th></tr>
<tr><td>One stable equilibrium that attracts everything</td><td>Converges to it</td></tr>
<tr><td>Several stable equilibria</td><td>Converges to one of them, chosen partly by chance</td></tr>
<tr><td>Unstable equilibria</td><td>Avoids them: the noise pushes it away</td></tr>
<tr><td>Cycles (like zero-sum replicator)</td><td>Keeps cycling: it follows the cycles, does not converge</td></tr></table>
<div class="derive"><h4>A simple example: estimating average demand</h4>
<p>A shop wants to know its average daily sales $\mu$. Each day it sees sales $s_t$ (noisy) and updates its estimate:</p>
$$x(t+1) = x(t) + \frac{1}{t+1}\big(s_t - x(t)\big)$$
<p>This is exactly the <b>running average</b> of all days so far. Here $f(x) = \mu - x$ (move toward the true average), and the estimate converges to $\mu$.</p>
<p>Example: sales of 10, 14, 12 give estimates 10, then $10 + \frac12(14 - 10) = 12$, then $12 + \frac13(12 - 12) = 12$. The average of 10, 14, 12 is 12 ✓.</p></div>

<h3>Constant steps: the noise never fully disappears</h3>
<p>Many algorithms keep a <b>constant</b> step $\eta$ so they can keep adapting to change. Then the state settles into a <b>noisy cloud</b> around the equilibrium instead of a point. For a simple pull toward the equilibrium of strength $\mu$ and noise of size $\sigma$ (sigma, the standard deviation), the size of the cloud is:</p>
$$\text{Var}(x) = \frac{\eta\,\sigma^2}{2\mu - \eta\mu^2}$$
<p>"Var" is the <b>variance</b>: the average squared distance from the centre. Its square root (the standard deviation) is the typical distance.</p>
<table class="tbl"><tr><th>Step $\eta$ (with $\mu = 1$, $\sigma = 1$)</th><th>Variance</th><th>Typical distance</th></tr>
<tr><td>0.1</td><td>$0.1/(2 - 0.1) = 0.1/1.9 = 0.053$</td><td>0.23</td></tr>
<tr><td>0.01</td><td>$0.01/1.99 = 0.005$</td><td>0.071</td></tr>
<tr><td>1.9</td><td>$1.9/(3.8 - 3.61) = 1.9/0.19 = 10$</td><td>3.2</td></tr></table>
<p><b>Small steps:</b> a tight cloud, but slow to follow changes. <b>Steps near the stability limit</b> ($\eta\mu = 2$): the cloud explodes, because the multiplier $1 - \eta\mu$ is close to −1, so the system barely recovers between kicks. This gives an <b>early warning</b>: fluctuations grow before a flip bifurcation happens.</p>

<h3>Noise and chaos together</h3>
<ul><li>Near a bifurcation, noise blurs it: small cycles appear "early" as noisy oscillations.</li>
<li>In chaotic regimes, small noise usually does not change the overall statistics, but it changes the individual path completely.</li>
<li>Noise can help: it can knock learners out of poor equilibria or unstable points.</li></ul>
<p class="key">With decreasing steps, noisy learning follows the deterministic flow (the ODE method). With constant steps, it forms a noise cloud whose size grows sharply near the stability limit.</p>
<p>The simulator runs noisy Cournot learning with decreasing or constant steps and shows the noise cloud.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Noisy update: $x(t+1) = x + \eta_t[f(x) + \xi_t]$.</li>
<li>With shrinking steps (like $1/t$), noisy learning follows the smooth flow.</li>
<li>Noise does not cure cycles: learning still follows them.</li>
<li>Constant step: cloud size $\eta\sigma^2/(2\mu - \eta\mu^2)$, exploding near the stability limit.</li></ul></div>`;

LECTURES.z1l2 = R`
<h3>Better, not perfect</h3>
<p>A best response is very sharp: even a tiny payoff difference flips the choice completely. If Paper earns 0.01 more than Rock, a best-responder picks Paper 100% of the time. Real people and many algorithms choose more <b>softly</b>: better actions more often, but not always.</p>
<p>The standard model of soft choice is the <b>logit</b> (also called softmax) response:</p>
$$x_i = \frac{e^{\beta\,u_i}}{\sum_k e^{\beta\,u_k}}$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$u_i$</td><td>The payoff of action $i$</td></tr>
<tr><td>$\beta$</td><td>"beta": the <b>rationality</b> (intensity of choice). How sharply the player prefers better actions</td></tr>
<tr><td>$x_i$</td><td>The probability of choosing action $i$</td></tr></table>
<div class="derive"><h4>How β changes choices</h4>
<p>Two actions with payoffs 1 and 2:</p>
<table class="tbl small"><tr><th>β</th><th>Probability of the better action</th><th>Behaviour</th></tr>
<tr><td>0</td><td>$e^0 / (e^0 + e^0) = 0.5$</td><td>Completely random</td></tr>
<tr><td>1</td><td>$e^2/(e^1 + e^2) = 0.73$</td><td>Leans toward better</td></tr>
<tr><td>5</td><td>$e^{10}/(e^5 + e^{10}) = 0.993$</td><td>Almost always better</td></tr>
<tr><td>Very large</td><td>→ 1</td><td>Best response</td></tr></table></div>

<h3>Quantal response equilibrium</h3>
<p>A <b>logit quantal response equilibrium</b> (QRE, McKelvey and Palfrey 1995) is a situation where every player's strategy is the logit response to the others' strategies. It is a "soft" Nash equilibrium: a fixed point of soft best responses.</p>
<p>It is also exactly where Q-learning with exploration and smooth fictitious play come to rest (Module 5). As $\beta$ grows very large, QREs approach Nash equilibria.</p>

<h3>β as a bifurcation setting: a coordination game</h3>
<p>Two players each choose A or B. They each get 1 if they match, 0 otherwise. (Think of two friends choosing which café to meet at.) Let $p$ be the probability of choosing A (both players are alike). Then:</p>
<ul><li>Payoff of A = probability the other picks A = $p$.</li>
<li>Payoff of B = $1 - p$.</li></ul>
<p>The logit response to these payoffs gives the QRE condition:</p>
$$p = \frac{1}{1 + e^{-\beta(2p - 1)}}$$
<ul><li>$p = \frac12$ is always a solution (by symmetry: if the other is 50/50, A and B pay the same).</li>
<li>The slope of the right side at $p = \frac12$ is $\beta \times 2 \times \frac14 = \frac{\beta}{2}$.</li></ul>
<table class="tbl"><tr><th>β</th><th>QREs (values of p)</th><th>Picture</th></tr>
<tr><td>1</td><td>0.5 only</td><td>Too noisy to coordinate</td></tr>
<tr><td>2</td><td>0.5 (critical point)</td><td>Pitchfork bifurcation</td></tr>
<tr><td>3</td><td>0.071, 0.5, 0.929</td><td>Two coordinated equilibria appear; the middle one is unstable</td></tr>
<tr><td>5</td><td>0.007, 0.5, 0.993</td><td>Close to the pure Nash equilibria</td></tr></table>
<div class="derive"><h4>Checking p = 0.929 at β = 3</h4>
<p>$2p - 1 = 0.858$. Times β: $3 \times 0.858 = 2.574$. Then $e^{-2.574} = 0.076$. So the right side is $1/(1 + 0.076) = 0.929$ ✓.</p></div>
<p>If players learn by moving toward their logit response, the middle QRE ($p = \frac12$) is stable while its slope $\beta/2 &lt; 1$, and unstable once $\beta &gt; 2$. At $\beta = 2$ there is a <b>pitchfork bifurcation</b>: one resting point splits into three, like the prongs of a fork. As players become more rational, the population suddenly "chooses" a convention (everyone A or everyone B). Below the threshold, coordination fails, not because the game changed, but because choices are too noisy.</p>

<h3>Exploration can create or destroy cycles</h3>
<p>In Q-learning (Module 5), the amount of exploration acts like $1/\beta$. In zero-sum games, exploration calms the rotation and helps learning settle near the centre. But in some other games, reducing exploration (raising $\beta$) makes the QRE unstable through a <b>Hopf bifurcation</b>, creating a repeating cycle (Kianercy and Galstyan 2012). So "more rational" agents can produce <b>more</b> volatility!</p>
<table class="tbl"><tr><th>Game</th><th>Low β (noisy)</th><th>High β (sharp)</th></tr>
<tr><td>Coordination</td><td>One mixed QRE</td><td>Pitchfork: conventions emerge</td></tr>
<tr><td>Zero-sum RPS</td><td>Converges to the centre</td><td>Approaches endless cycling</td></tr>
<tr><td>Some general games</td><td>Stable QRE</td><td>Hopf: cycles</td></tr></table>
<p class="key">Soft (logit) choices replace Nash equilibria with quantal response equilibria. The rationality β is a bifurcation parameter: pitchforks create conventions, Hopf bifurcations create cycles.</p>
<p>The simulator plots the QREs of the coordination game against β and runs logit learning from any start.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Logit response: $x_i \propto e^{\beta u_i}$; β = 0 random, large β best response.</li>
<li>A QRE is a fixed point of logit responses: a "soft" Nash equilibrium.</li>
<li>Coordination game: pitchfork at β = 2; above it, conventions emerge.</li>
<li>Higher β can create Hopf cycles in some games.</li></ul></div>`;

LECTURES.z1l3 = R`
<h3>Who interacts with whom</h3>
<p>In many real systems, each player interacts only with <b>neighbours</b>: shops compete with nearby shops, Wi-Fi routers interfere with nearby routers, firms trade with their partners. The pattern of who is connected to whom is called a <b>network</b> (or <b>graph</b>): dots (players) joined by lines (connections). Its shape strongly affects learning.</p>
<p>We describe a network with an <b>adjacency matrix</b> $G$: a table where $G_{ij} = 1$ if players $i$ and $j$ are neighbours, and 0 if not.</p>

<h3>A network Cournot game</h3>
<p>Each firm $i$ competes only with its neighbours $N(i)$:</p>
$$\pi_i = q_i\Big(a - c - b\,q_i - \delta b\sum_{j \in N(i)} q_j\Big)$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>$N(i)$</td><td>The set of firm $i$'s neighbours</td></tr>
<tr><td>$\sum_{j\in N(i)} q_j$</td><td>The total output of all of $i$'s neighbours</td></tr>
<tr><td>$\delta$</td><td>"delta": how strongly neighbours' output lowers your price (0 = not at all, 1 = as much as your own)</td></tr></table>
<p>Each firm uses gradient learning, as in Module 7: $q_i(t+1) = q_i + \alpha q_i \times (\text{marginal profit})$.</p>

<h3>Stability depends on the network's eigenvalues</h3>
<p>Suppose every firm has the same number of neighbours, $d$ (a "regular" network). Then the equilibrium output is $q^* = \frac{a - c}{(2 + \delta d)b}$, and the multipliers (eigenvalues) of learning near the equilibrium come directly from the eigenvalues $\mu$ of the network's adjacency matrix:</p>
$$\lambda = 1 - g\,\frac{2 + \delta\mu}{2 + \delta d}, \qquad g = \alpha(a - c)$$
<p>Every network eigenvalue $\mu$ describes one "pattern" of movement across the network:</p>
<ul><li>The <b>largest</b> network eigenvalue is $\mu = d$: <b>everyone moving together</b>. It gives $\lambda = 1 - g$, the same as the duopoly. So the familiar condition $g &lt; 2$ still applies.</li>
<li>The <b>smallest</b> eigenvalue $\mu_{\min}$ (most negative): <b>neighbours moving opposite</b> to each other. It gives $\lambda = 1 - g\frac{2 + \delta\mu_{\min}}{2 + \delta d}$.</li></ul>
<p>Here is the surprise: if $2 + \delta\mu_{\min} &lt; 0$, this multiplier is bigger than 1 <b>for every learning speed</b>. The equilibrium is unstable no matter how slowly firms learn!</p>
<p class="key">The smallest eigenvalue of the network matters: the interior equilibrium can be stable only if $2 + \delta\mu_{\min} &gt; 0$ (Bramoullé, Kranton and D'Amours 2014 found the same eigenvalue governs uniqueness and stability in network games).</p>

<h3>Three example networks (δ = 1)</h3>
<table class="tbl"><tr><th>Network</th><th>$d$</th><th>Network eigenvalues</th><th>$2 + \mu_{\min}$</th><th>Equilibrium</th></tr>
<tr><td>4 firms, all connected</td><td>3</td><td>3, −1, −1, −1</td><td>1</td><td>Stable if $g &lt; 2$</td></tr>
<tr><td>Ring of 5 firms</td><td>2</td><td>2, 0.62, 0.62, −1.62, −1.62</td><td>0.38</td><td>Stable if $g &lt; 2$, but slow to settle</td></tr>
<tr><td>Two groups of 3, each firm linked to all 3 in the other group ($K_{3,3}$)</td><td>3</td><td>3, 0, 0, 0, 0, −3</td><td>−1</td><td>Unstable for every $g$</td></tr></table>
<div class="derive"><h4>Why the two-group network fails</h4>
<p>Each firm in group 1 competes with all three firms in group 2, and vice versa. Suppose group 1 produces a little more. Group 2's prices fall, so group 2 cuts back. That raises group 1's prices, so group 1 expands further. Then group 2 cuts back more…</p>
<p>The push pattern (+, +, +, −, −, −) keeps growing. The market splits into one active group and one idle group. This pattern is exactly the eigenvector for $\mu_{\min} = -3$.</p></div>
<div class="derive"><h4>The ring of 5: a slow pattern</h4>
<p>With $g = 1.5$:</p>
<p><b>Together pattern:</b> $\lambda = 1 - 1.5 = -0.5$. Pushes shrink by 50% per round.</p>
<p><b>Opposite pattern:</b> $\lambda = 1 - 1.5 \times \frac{0.38}{4} = 1 - 0.14 = 0.86$. Pushes shrink by only 14% per round. This pattern takes much longer to die out.</p></div>

<h3>The Theocharis problem</h3>
<p>A classic result (Theocharis 1960): with simple <b>best-response</b> learning in a market where everyone competes with everyone, Cournot competition is stable with 2 firms, borderline with 3, and unstable with 4 or more. The reason: the best-response multiplier is $-(n - 1)/2$, which is bigger than 1 in size when $n \ge 4$.</p>
<p>Gradient learning with small steps avoids this, because its condition $g &lt; 2$ does not depend on the number of firms. The learning rule and the network work together to decide stability.</p>
<p>The simulator lets you pick a network and a learning speed and shows the eigenvalues and the outputs over time.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A network says who competes with whom; $G$ is its adjacency matrix.</li>
<li>Learning multipliers: $\lambda = 1 - g(2 + \delta\mu)/(2 + \delta d)$, one per network eigenvalue.</li>
<li>Stability needs $g &lt; 2$ and $2 + \delta\mu_{\min} &gt; 0$.</li>
<li>Two-group networks can make the equilibrium unstable at any learning speed.</li></ul></div>`;

LECTURES.z1l4 = R`
<h3>Acting on old information</h3>
<p>Real players rarely see today's situation. Sales reports arrive a month late. Network measurements lag. Tourism bookings reflect last season. When learning uses <b>delayed</b> (old) information, overshooting gets worse, like adjusting the shower temperature when the water takes a few seconds to change: you keep turning the knob too far.</p>

<h3>A delayed learning rule</h3>
<p>Take the Cournot "together" pattern from Module 7, where a small push $z$ away from equilibrium obeys $z(t+1) = z(t) - g\,z(t)$, with $g = \alpha(a - c)$. Now suppose firms react to marginal profits observed $d$ periods ago:</p>
$$z(t+1) = z(t) - g\,z(t - d)$$
<p>$z(t - d)$ is the push from $d$ periods in the past. The exact stability limit is known:</p>
$$g &lt; 2\sin\!\Big(\frac{\pi}{2(2d + 1)}\Big)$$
<p>($\sin$ is the sine function from trigonometry; $\pi \approx 3.14$.)</p>
<table class="tbl"><tr><th>Delay $d$ (periods)</th><th>Largest stable $g$</th><th>Compared with no delay</th></tr>
<tr><td>0</td><td>$2\sin(\pi/2) = 2 \times 1 = 2$</td><td>100%</td></tr>
<tr><td>1</td><td>$2\sin(\pi/6) = 2 \times 0.5 = 1$</td><td>50%</td></tr>
<tr><td>2</td><td>$2\sin(\pi/10) = 2 \times 0.309 = 0.618$</td><td>31%</td></tr>
<tr><td>3</td><td>$2\sin(\pi/14) = 2 \times 0.223 = 0.445$</td><td>22%</td></tr></table>
<p>A one-period delay <b>halves</b> the safe learning speed. Firms that were safe at $g = 1.5$ with fresh data become unstable with data one period old.</p>
<div class="derive"><h4>Checking d = 1 (optional)</h4>
<p>Try a solution of the form $z(t) = \lambda^t$. Then $\lambda^{t+1} = \lambda^t - g\lambda^{t-1}$. Divide by $\lambda^{t-1}$: $\lambda^2 = \lambda - g$, so $\lambda^2 - \lambda + g = 0$.</p>
<p>For a quadratic $\lambda^2 + c_1\lambda + c_0 = 0$ (here $c_1 = -1$, $c_0 = g$), both roots are inside the unit circle when $|c_0| &lt; 1$, $1 + c_1 + c_0 &gt; 0$ and $1 - c_1 + c_0 &gt; 0$. These give $g &lt; 1$, $g &gt; 0$ and $2 + g &gt; 0$. The one that matters is <b>$g &lt; 1$</b> ✓.</p>
<p>At $g = 1$, the roots are complex numbers of size 1 (at angles ±60°), so the instability is a <b>slow oscillation</b> with period 6, not a 2-cycle flip.</p></div>
<p>So delays turn overshooting into slower <b>oscillations</b>. This kind of instability is called a <b>Neimark–Sacker bifurcation</b> (Module 3).</p>

<h3>Memory: averaging the past</h3>
<p>Memory is different from delay. A learner with memory <b>averages</b> past signals (like fictitious play, or a moving average). It reacts to smoothed information.</p>
<ul><li><b>Moderate memory</b> acts like inertia (resistance to sudden change) and stabilizes.</li>
<li><b>Very long memory</b> makes the learner slow to notice change. And in competitive games, long memory makes responses sharper, which supports cycles and chaos (Galla and Farmer, Module 6).</li></ul>
<table class="tbl"><tr><th>Ingredient</th><th>Typical effect on stability</th></tr>
<tr><td>Delay in information</td><td>Destabilizing: lower safe learning speed, oscillations</td></tr>
<tr><td>Short averaging (inertia)</td><td>Stabilizing</td></tr>
<tr><td>Long memory in competitive games</td><td>Can destabilize (sharper responses)</td></tr></table>

<h3>Two speeds: fast and slow learners</h3>
<p>If one player learns much more slowly than the other, the fast player is always near its best response. So the slow player effectively faces a one-player problem: it optimizes knowing the fast player will react, like a Stackelberg leader (who moves first and anticipates the follower). This trick, called <b>two-timescale learning</b> (Borkar 1997), is used to stabilize the training of GANs and of "actor–critic" AI algorithms.</p>
<p>In a purely rotating game, making one player faster does not remove the rotation by itself. But combined with a small amount of friction (called regularization), it converges, while equal-speed simultaneous learning spirals out.</p>
<p class="key">Delays shrink the stable learning speed: $g &lt; 2\sin(\pi/(2(2d+1)))$, halving it for a one-period delay. Moderate memory stabilizes; separating timescales turns games into nested optimization.</p>
<p>The simulator shows the stability boundary and trajectories for each delay.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Delayed learning: $z(t+1) = z(t) - g\,z(t - d)$.</li>
<li>Stable iff $g &lt; 2\sin(\pi/(2(2d+1)))$: 2, 1, 0.618, 0.445 for $d$ = 0, 1, 2, 3.</li>
<li>Delays cause slow oscillations (Neimark–Sacker), not flips.</li>
<li>Moderate memory stabilizes; two learning speeds turn games into nested optimization.</li></ul></div>`;
