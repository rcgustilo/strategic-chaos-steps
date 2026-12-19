/* Strategic Chaos Steps — full lectures, part 5 (Module 8: controlling learning dynamics; Module 9: applications). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 8: CONTROLLING LEARNING ============================== */

LECTURES.m8l1 = R`
<h3>From watching to steering</h3>
<p>So far we have <b>watched</b> learning: does it settle, cycle or become chaotic? Now we ask an engineer's question: <b>can we steer it?</b> This is called <b>control</b>. A thermostat is a controller: it watches the room temperature and switches the heater on or off to keep it steady.</p>
<p>In control language, the system we want to steer is called the <b>plant</b>. Here the plant is the learning system:</p>
$$x(t+1) = F\big(x(t);\ \theta\big)$$

<h3>The knobs we can turn</h3>
<table class="tbl"><tr><th>Knob</th><th>Who controls it</th><th>Example</th></tr>
<tr><td>Learning speed / step size</td><td>The algorithm designer</td><td>A smaller step η in pricing software</td></tr>
<tr><td>Inertia / averaging</td><td>The designer, or company policy</td><td>Move output only part of the way toward the new target</td></tr>
<tr><td>Feedback of past states</td><td>The designer, or a regulator</td><td>Delayed feedback control (Pyragas)</td></tr>
<tr><td>Looking ahead / prediction</td><td>The algorithm designer</td><td>Extragradient and optimistic updates</td></tr>
<tr><td>Payoffs and rules</td><td>A regulator or platform</td><td>Taxes, caps and fees that change the game itself</td></tr></table>

<h3>Two different goals</h3>
<ol><li><b>Stabilize the equilibrium:</b> make the Nash point attracting, so learning settles there.</li>
<li><b>Control chaos:</b> a chaotic system contains many hidden <b>unstable cycles</b> (repeating patterns it keeps passing near but never stays on). With tiny, well-timed pushes, we can make it stay on one of them. The classic methods are <b>OGY</b> (Ott, Grebogi and Yorke 1990) and <b>delayed feedback</b> (Pyragas 1992).</li></ol>
<div class="derive"><h4>Balancing a stick: an everyday picture</h4>
<p>Balancing a broomstick on your hand is "controlling an unstable state". The upright position is a fixed point, but unstable: left alone, the stick falls. Yet small, quick hand movements keep it up. You do not change where "upright" is; you only make it stable. Controlling chaos works the same way.</p></div>

<h3>The best controllers are non-invasive</h3>
<p class="key">The best controllers are <b>non-invasive</b>: the control effort goes to zero once the target is reached, so the equilibrium itself is unchanged; only its stability is.</p>
<p>Why does this matter? Players chose the Nash equilibrium because it is best for each of them. A controller that moved it somewhere else would force players away from their best choices, and they would resist. A non-invasive controller keeps the same destination but makes the journey reach it. Inertia, delayed feedback and optimism (the next lessons) are all non-invasive.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Control means steering the learning system (the plant) with knobs.</li>
<li>Knobs: step size, inertia, feedback, prediction, and the game's rules.</li>
<li>Goals: stabilize the equilibrium, or tame chaos onto a hidden cycle.</li>
<li>Non-invasive control vanishes at the target: same equilibrium, new stability.</li></ul></div>`;

LECTURES.m8l2 = R`
<h3>Move only part of the way</h3>
<p>The simplest way to calm over-reacting learners: ask each one to move only <b>part of the way</b> toward its new target. Keep a fraction $\kappa$ (kappa) of last round's output, and move the rest:</p>
$$q(t+1) = (1-\kappa)\,F\big(q(t)\big) + \kappa\, q(t)$$<p>with $0 \le \kappa &lt; 1$.</p>
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$F(q(t))$</td><td>Where the learning rule wants to go next</td></tr>
<tr><td>$q(t)$</td><td>Where we are now</td></tr>
<tr><td>$\kappa$</td><td>The <b>inertia</b>: how much of the old value to keep. 0 = no inertia, 0.5 = go halfway</td></tr></table>
<p>This is also called relaxation or averaging. It is like a cautious driver who turns the steering wheel only halfway each time instead of yanking it.</p>
<div class="derive"><h4>Example</h4>
<p>A firm produces 30 units. Its learning rule says "go to 40". With $\kappa = 0.4$: next output $= 0.6 \times 40 + 0.4 \times 30 = 24 + 12 = 36$. It moved 60% of the way.</p></div>

<h3>Why it is non-invasive</h3>
<p>At the Nash point, the rule wants to stay put: $F(q^*) = q^*$. Then $(1 - \kappa)q^* + \kappa q^* = q^*$. The equilibrium does not move. Only its stability changes.</p>

<h3>How inertia changes the eigenvalues</h3>
<p>Each eigenvalue (multiplier) $\lambda$ of the learning rule becomes a weighted average of $\lambda$ and 1:</p>
$$\lambda \ \to\ (1-\kappa)\lambda + \kappa$$
<div class="derive"><h4>Example</h4>
<p>Chaotic firms with $\lambda_1 = 1 - 2.7 = -1.7$ (unstable, since its size is above 1). With $\kappa = 0.44$: new $\lambda_1 = 0.56 \times (-1.7) + 0.44 = -0.952 + 0.44 = -0.51$. Size below 1: <b>stable</b>!</p>
<p>Inertia pulls every multiplier toward 1, which shrinks large negative multipliers (the over-reaction ones).</p></div>
<p>For the Cournot model, the "together" multiplier becomes $\lambda_1 = 1 - (1-\kappa)\alpha(a-c)$. So inertia simply reduces the effective learning speed to $(1 - \kappa)\alpha(a-c)$. Stability needs this below 2:</p>
$$\kappa_{\min} = 1 - \frac{2}{\alpha(a-c)}$$
<p>That is the smallest inertia that stabilizes the Nash point.</p>

<h3>The fastest convergence</h3>
<p>How fast does learning settle? The slowest-shrinking direction decides: the rate is the bigger of $|\lambda_1|$ and $|\lambda_2|$. We want to make this as small as possible.</p>
<div class="derive"><h4>Step by step: where 3/2 and the rate 0.5 come from</h4>
<p>Let $g = (1-\kappa)\alpha(a-c)$ be the effective learning speed. The two multipliers are $\lambda_1 = 1 - g$ (together) and $\lambda_2 = 1 - g/3$ (opposite).</p>
<ol><li>For small $g$, $\lambda_2$ is bigger in size (it is close to 1). As $g$ grows, $\lambda_1$ turns negative and its size grows.</li>
<li>The worse of the two is smallest when they are equal in size but opposite in sign: $1 - g = -(1 - g/3)$.</li>
<li>So $1 - g = -1 + g/3$, which gives $2 = g + g/3 = 4g/3$, and $g = 3/2$.</li>
<li>Then $\lambda_1 = -0.5$ and $\lambda_2 = 0.5$: the push <b>halves</b> every round.</li>
<li>Solve $(1-\kappa)\alpha(a-c) = 1.5$ for $\kappa$:</li></ol>
$$\kappa^{*} = 1 - \frac{1.5}{\alpha(a-c)}$$</div>
<div class="derive"><h4>Example: taming chaotic firms</h4>
<p>Firms with $\alpha(a-c) = 2.7$ are chaotic.</p>
<p>Minimum inertia: $\kappa &gt; 1 - 2/2.7 = 1 - 0.74 = 0.26$.</p>
<p>Fastest choice: $\kappa^* = 1 - 1.5/2.7 = 1 - 0.56 = 0.44$.</p>
<p>Another: $\alpha(a-c) = 4$ needs $\kappa &gt; 1 - 2/4 = 0.5$.</p></div>
<p>In the simulator, set α = 2.7 (chaos), then raise κ. Watch the outcome change from chaos to cycles to convergence exactly when $(1-\kappa)\alpha$ drops below 2.</p>
<p class="key">Inertia multiplies the effective learning speed by $(1 - \kappa)$. The minimum stabilizing inertia is $1 - 2/(\alpha(a-c))$, and the fastest convergence comes at $1 - 1.5/(\alpha(a-c))$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Inertia: $q(t+1) = (1-\kappa)F(q) + \kappa q$; move only part of the way.</li>
<li>Non-invasive: the Nash point stays the same.</li>
<li>Each multiplier becomes $(1-\kappa)\lambda + \kappa$, pulled toward 1.</li>
<li>Stabilize with $\kappa &gt; 1 - 2/g$; fastest with $\kappa^* = 1 - 1.5/g$ (rate 0.5).</li></ul></div>`;

LECTURES.m8l3 = R`
<h3>Control using only measurements</h3>
<p>Inertia changes the learning rule itself. What if you cannot change the rule, but you can add a small correction from outside? Kęstutis Pyragas (1992) invented a clever method called <b>delayed feedback control</b>: add a push proportional to how much the state changed since last round.</p>
$$x(t+1) = f\big(x(t)\big) + K\big(x(t) - x(t-1)\big)$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$f(x(t))$</td><td>What the system would do on its own</td></tr>
<tr><td>$x(t) - x(t-1)$</td><td>How much the state changed since last round</td></tr>
<tr><td>$K$</td><td>The <b>gain</b>: how strongly the controller reacts to that change</td></tr></table>
<p>Two great features:</p>
<ul><li><b>Non-invasive:</b> at a fixed point the state does not change, so $x(t) - x(t-1) = 0$ and the control does nothing.</li>
<li><b>Needs no model:</b> you only need to measure the state now and one round ago. You do not need to know the formula $f$.</li></ul>

<h3>When does it work?</h3>
<p>Near the fixed point, the system's own slope is $s = f'(x^*)$. A small push $z$ then follows:</p>
$$z(t+1) = (s + K)z(t) - Kz(t-1)$$
<p>Trying $z(t) = \lambda^t$ gives a quadratic equation (the "characteristic polynomial"):</p>
$$\lambda^2 - (s+K)\lambda + K = 0$$
<div class="derive"><h4>Step by step: the stability window</h4>
<p>For a quadratic $\lambda^2 + c_1\lambda + c_0 = 0$, both roots are inside the unit circle when (Jury conditions): $c_0 &lt; 1$, $1 + c_1 + c_0 &gt; 0$ and $1 - c_1 + c_0 &gt; 0$. Here $c_1 = -(s + K)$ and $c_0 = K$.</p>
<ol><li>$c_0 &lt; 1$ gives $K &lt; 1$.</li>
<li>$1 - (s + K) + K = 1 - s &gt; 0$ gives $s &lt; 1$. True for the logistic map when $r &gt; 1$ (since $s = 2 - r$).</li>
<li>$1 + (s + K) + K = 1 + s + 2K &gt; 0$ gives $K &gt; -(1 + s)/2$.</li>
<li>For the logistic map, $s = 2 - r$, so $K &gt; -(3 - r)/2 = (r - 3)/2$.</li></ol></div>
<p>So for the logistic map, delayed feedback stabilizes the hidden fixed point when:</p>
$$\frac{r-3}{2} &lt; K &lt; 1$$
<div class="derive"><h4>Examples</h4>
<p><b>r = 3.8 (chaos):</b> the slope is $s = 2 - 3.8 = -1.8$, outside (−1, 1), so the fixed point is unstable without control. Window: $(3.8 - 3)/2 = 0.4 &lt; K &lt; 1$.</p>
<p><b>r = 3.6:</b> window $0.3 &lt; K &lt; 1$.</p></div>
<p>In theory, any $K$ in the window works. In practice, starting from chaos, the controller only "catches" the system once it wanders close enough to the fixed point, so values near the low end of the window usually work best.</p>

<h3>OGY: tiny, well-timed nudges</h3>
<p>The <b>OGY method</b> (Ott, Grebogi and Yorke 1990) takes a different approach. A chaotic system keeps wandering, and sooner or later it passes close to any target point. OGY <b>waits</b> until the system comes close to the target cycle. Then it makes a tiny, calculated change to a setting, just enough to push the state onto the path that leads into the target. It needs a local model (the Jacobian near the target) but uses very small inputs.</p>
<table class="tbl"><tr><th></th><th>Delayed feedback (Pyragas)</th><th>OGY</th></tr>
<tr><td>Needs a model?</td><td>No, only measurements</td><td>Yes, a local Jacobian</td></tr>
<tr><td>When it acts</td><td>Every step</td><td>Only when close to the target</td></tr>
<tr><td>Size of inputs</td><td>Small near the target</td><td>Very small</td></tr></table>
<p class="key">Delayed feedback adds $K(x(t) - x(t-1))$: non-invasive and model-free. For the logistic map it stabilizes the fixed point when $(r-3)/2 &lt; K &lt; 1$. OGY waits for the system to come close and then nudges a parameter.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Delayed feedback: $x(t+1) = f(x) + K(x(t) - x(t-1))$.</li>
<li>It vanishes at a fixed point and needs only measurements.</li>
<li>Logistic map window: $(r-3)/2 &lt; K &lt; 1$; e.g. 0.4–1 at $r = 3.8$.</li>
<li>OGY nudges a parameter only when the system passes near the target.</li></ul></div>`;

LECTURES.m8l4 = R`
<h3>When slowing down does not help</h3>
<p>For over-reaction (flip bifurcations), slowing down learning works. But in zero-sum and rotation-dominated games, Module 5 showed that simultaneous gradient steps <b>always</b> spiral outward, however small the step. We need a different cure: <b>anticipate</b> the opponent.</p>

<h3>The simplest rotating game</h3>
<p>Take $f(x, y) = xy$. Player X chooses $x$ and wants $f$ small; player Y chooses $y$ and wants $f$ big. The equilibrium is $(0, 0)$.</p>
<ul><li>X's slope is $\partial f/\partial x = y$. To make $f$ smaller, X steps against it: $x' = x - \eta y$.</li>
<li>Y's slope is $\partial f/\partial y = x$. To make $f$ bigger, Y steps with it: $y' = y + \eta x$.</li></ul>
<p>This is <b>simultaneous gradient descent–ascent</b> (GDA): X goes down, Y goes up, at the same time.</p>
<div class="derive"><h4>Step by step: why GDA spirals out by √(1 + η²)</h4>
<ol><li>The updates are $x' = x - \eta y$ and $y' = y + \eta x$.</li>
<li>This is exactly the Euler-step circle from Module 3.</li>
<li>Using complex numbers, $z = x + iy$: $z' = (x - \eta y) + i(y + \eta x) = (1 + i\eta)z$.</li>
<li>Each step multiplies the distance from the equilibrium by $|1 + i\eta| = \sqrt{1 + \eta^2}$, which is above 1.</li>
<li>Example $\eta = 0.1$: factor $\sqrt{1.01} \approx 1.005$. After 300 steps: $1.005^{300} \approx 4.4$. A start at (1, 1), distance 1.414, ends near distance 6.3.</li></ol></div>

<h3>Four methods compared</h3>
<table class="tbl"><tr><th>Method</th><th>Update</th><th>Result</th></tr>
<tr><td>Simultaneous GDA</td><td>$x' = x - \eta y,\ y' = y + \eta x$</td><td class="bad">Spirals out (distance × $\sqrt{1+\eta^2}$ per step)</td></tr>
<tr><td>Alternating GDA</td><td>$x' = x - \eta y,\ y' = y + \eta x'$ (Y uses X's <b>new</b> value)</td><td>Cycles (stays bounded, but no convergence)</td></tr>
<tr><td><b>Extragradient</b> (Korpelevich 1976)</td><td>Take a trial step, then update using the slope at the trial point</td><td class="good">Converges</td></tr>
<tr><td><b>Optimistic GDA</b> (Daskalakis and others 2018)</td><td>$x' = x - 2\eta\nabla_t + \eta\nabla_{t-1}$</td><td class="good">Converges</td></tr></table>

<h3>Extragradient: look before you leap</h3>
<p>Extragradient takes a <b>trial step</b> to see where things are heading, then uses the slope <b>at that future point</b> for the real step. It is like a chess player thinking "if I move here, my opponent will move there", then choosing based on that.</p>
<div class="derive"><h4>One step from (1, 0) with η = 0.5</h4>
<p><b>Trial step:</b> $\tilde x = 1 - 0.5 \times 0 = 1$, $\tilde y = 0 + 0.5 \times 1 = 0.5$.</p>
<p><b>Real step, using slopes at the trial point:</b> $x' = 1 - 0.5 \times 0.5 = 0.75$, $y' = 0 + 0.5 \times 1 = 0.5$.</p>
<p>New distance: $\sqrt{0.5625 + 0.25} = 0.90$. It moved <b>inward</b> (from 1 to 0.90). Plain GDA would have moved out to $\sqrt{1 + 0.25} = 1.12$.</p></div>

<h3>Optimism: use the last slope as a forecast</h3>
<p>Optimistic GDA uses $2\nabla_t - \nabla_{t-1}$: the current slope, plus the change since last round. It guesses where the slope is heading, like a driver who notices the road curving and starts turning a bit early.</p>
<p>In control-engineering terms, optimism adds a <b>predictor</b> (like derivative action in a PID controller), which cancels the delay that causes rotation. These ideas came from optimization and are now standard in GAN training and multi-agent reinforcement learning.</p>
<p class="key">Rotation cannot be cured by smaller steps, because the growth factor $\sqrt{1 + \eta^2}$ stays above 1. Anticipation cures it: extragradient looks ahead, optimism forecasts with the previous gradient.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>In $f = xy$, simultaneous GDA multiplies distance by $\sqrt{1+\eta^2} &gt; 1$ every step.</li>
<li>Alternating updates cycle; they do not converge.</li>
<li>Extragradient: trial step, then use the slope at the trial point. Converges.</li>
<li>Optimistic GDA: $x' = x - 2\eta\nabla_t + \eta\nabla_{t-1}$. Converges.</li></ul></div>`;

LECTURES.m8l5 = R`
<h3>Change the game, not the players</h3>
<p>Sometimes you cannot change the players' learning algorithms: they belong to competing companies who keep them secret. But a <b>regulator</b> (like a government agency) or a <b>platform</b> (like an online marketplace) can change the <b>rules of the game</b>. Designing rules so that self-interested players reach good outcomes is called <b>mechanism design</b>. Here we add a new goal: the good outcome must also be <b>stable under learning</b>.</p>
<table class="tbl"><tr><th>Problem in the dynamics</th><th>Design remedy</th></tr>
<tr><td>Overshooting (flip bifurcation)</td><td>Slow the information flow: allow price changes less often, require minimum holding periods. Adjustment costs act like inertia</td></tr>
<tr><td>Rotation (zero-sum-like structure)</td><td>Add shared interests: shared rewards or cooperative contracts, moving the game toward a potential game</td></tr>
<tr><td>Chaos from strong competition</td><td>Caps, quotas or taxes that make payoffs more "bowl-shaped" around the target</td></tr>
<tr><td>Learning that needs to settle eventually</td><td>Shrinking step sizes ($\eta_t \to 0$ with $\sum \eta_t = \infty$), so learning follows the smooth flow (Benaïm 1999)</td></tr>
<tr><td>Collusion by algorithms</td><td>Monitoring, required exploration, or random audits (Module 9)</td></tr></table>

<h3>Why a penalty helps: making the bowl steeper</h3>
<p>Suppose a regulator adds a penalty for straying far from a target level $\bar q$ ("q bar"):</p>
$$\text{new payoff} = \text{old payoff} - \frac{\gamma}{2}(q_i - \bar q)^2$$
<p>The penalty is zero at the target and grows the further you go, like a bowl. $\gamma$ (gamma) sets how steep it is.</p>
<div class="derive"><h4>What it does to the game Jacobian</h4>
<p>The penalty's slope is $-\gamma(q_i - \bar q)$, and how that slope changes with $q_i$ is $-\gamma$. So every diagonal entry of the game Jacobian gets an extra $-\gamma$:</p>
$$H \to H - \gamma I$$
<p>Every eigenvalue moves left by $\gamma$ (its real part decreases). That strengthens the "climbing" part (pulling toward the equilibrium) compared with the "rotating" part.</p>
<p><b>Example:</b> a purely rotating game has eigenvalues $\pm i$. With $\gamma = 0.5$, they become $-0.5 \pm i$. Now gradient play has a pull toward the centre, and (from Module 5) it converges for small enough steps.</p></div>

<h3>Shared rewards</h3>
<p>Remember from Module 2: every game = a same-interest part + a zero-sum part. Shared rewards (for example, a bonus that both firms receive when the market is stable, or a revenue-sharing contract) increase the same-interest part. The game becomes more like a potential game, where learning climbs one shared hill and converges.</p>
<p class="key">When you cannot change the learners, change the game: slow the information flow, add shared interests, or add penalties that shift the game Jacobian by $-\gamma I$. The goal is outcomes that are both good and stable under learning.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Regulators and platforms can change the game's rules instead of the players' algorithms.</li>
<li>Slower information flow acts like inertia against overshooting.</li>
<li>A quadratic penalty shifts the game Jacobian by $-\gamma I$, moving eigenvalues left.</li>
<li>Shared rewards move the game toward a potential game, which favours convergence.</li></ul></div>`;

/* ============================== MODULE 9: APPLICATIONS ============================== */

LECTURES.m9l1 = R`
<h3>Radios that learn against each other</h3>
<p>Phones, Wi-Fi routers and cell towers constantly adjust how loudly they "speak" (their <b>transmit power</b>). A phone that raises its power gets a clearer signal, but it also adds <b>interference</b> (noise) for nearby phones, who then raise their power too. This is a learning game between radios (see Han and others 2012; Lasaulce and Tembine 2011).</p>
<p>The key measure is the <b>SINR</b>: signal-to-interference-plus-noise ratio. It compares the useful signal with everything that gets in the way:</p>
$$\text{SINR} = \frac{\text{useful signal power}}{\text{interference} + \text{noise}}$$
<p>A higher SINR means faster, more reliable data. Each link wants to reach a target SINR, called $\gamma$ (gamma).</p>

<h3>Target-SINR power control</h3>
<p>Foschini and Miljanic (1993) proposed a beautifully simple rule: each transmitter scales its power by the ratio of target to measured SINR.</p>
$$p_i(t+1) = \frac{\gamma}{\text{SINR}_i(t)}\,p_i(t)$$
<p>If the SINR is half the target, double the power. If it is twice the target, halve the power. This works whenever the target is achievable. Real systems often add a <b>gain</b> $\beta$ (beta) to speed things up:</p>
$$p_i(t+1) = (1 - \beta)p_i + \beta\,\frac{\gamma}{\text{SINR}_i}\,p_i$$
<p>$\beta = 1$ is the original rule; $\beta &lt; 1$ adds inertia (Module 8); $\beta &gt; 1$ over-corrects.</p>

<h3>Step by step: two links side by side</h3>
<ol><li>Set each link's own signal strength to 1 and noise to $N$. The <b>cross-gain</b> $g$ is how much each link's power leaks into the other. Then $\text{SINR}_1 = p_1/(g p_2 + N)$.</li>
<li>Substitute into the rule: $\frac{\gamma}{\text{SINR}_1}p_1 = \gamma(g p_2 + N)$. So the update is $p_1' = (1 - \beta)p_1 + \beta\gamma(g p_2 + N)$. It is a straight-line (linear) rule!</li>
<li><b>Resting point</b> with both powers equal: $p^* = \gamma(g p^* + N)$, so $p^* = \frac{\gamma N}{1 - \gamma g}$. This is positive only if $\gamma g &lt; 1$. That is the <b>feasibility condition</b>: if links interfere too much, no power level can satisfy both.</li>
<li>The update table is $\begin{pmatrix} 1 - \beta &amp; \beta\gamma g \\ \beta\gamma g &amp; 1 - \beta \end{pmatrix}$, with eigenvalues $1 - \beta \pm \beta\gamma g$.</li>
<li>The one that fails first is $1 - \beta - \beta\gamma g &gt; -1$, which gives:</li></ol>
$$\beta &lt; \frac{2}{1 + \gamma g}$$
<div class="derive"><h4>With the simulator's numbers</h4>
<p>$\gamma = 3$ (about 4.8 decibels), $g = 0.08$, $N = 0.1$.</p>
<p>Feasibility: $\gamma g = 0.24 &lt; 1$ ✓. Resting power: $p^* = 0.3/0.76 \approx 0.395$. Stability: $\beta &lt; 2/1.24 \approx 1.61$.</p>
<table class="tbl small"><tr><th>Gain β</th><th>Eigenvalues $1 - \beta \pm 0.24\beta$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>0.62, 0.38</td><td>Smooth convergence</td></tr>
<tr><td>1.0</td><td>0.24, −0.24</td><td>Fast convergence (original rule)</td></tr>
<tr><td>1.5</td><td>−0.14, −0.86</td><td>Converges with oscillation</td></tr>
<tr><td>1.7</td><td>−0.29, −1.11</td><td>Unstable: power oscillations</td></tr></table>
<p>Another example: with $\gamma = 3$ and $g = 0.1$, the limit is $\beta &lt; 2/1.3 \approx 1.54$.</p></div>
<p>Too aggressive a gain produces power oscillations (a flip bifurcation): the <b>same</b> overshooting mechanism as the Cournot firms, in a completely different technology.</p>

<h3>Beyond the simple case</h3>
<p>With more realistic goals (for example, data rate $\log(1 + \text{SINR})$ minus a power cost), many users, channel selection, or radios using Q-learning, the rules become nonlinear, and cycles and chaos become possible. This is a rich and under-explored research area, ideal for engineers who know both wireless systems and dynamics.</p>
<p class="key">Wireless power control is a learning game. With gain $\beta$, two symmetric links are stable only if $\beta &lt; 2/(1 + \gamma g)$; above that, powers oscillate.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>SINR = signal ÷ (interference + noise); each link aims for target γ.</li>
<li>Foschini–Miljanic: scale power by target ÷ measured SINR.</li>
<li>Feasible only if $\gamma g &lt; 1$; resting power $p^* = \gamma N/(1 - \gamma g)$.</li>
<li>Stable if $\beta &lt; 2/(1 + \gamma g)$; above that, power oscillations.</li></ul></div>`;

LECTURES.m9l2 = R`
<h3>When algorithms set prices</h3>
<p>Many prices you see online are set by computer programs: airline tickets, ride-hailing fares, items on shopping sites, hotel rooms, even petrol in some countries. Each program learns from its own sales and revenue, and every competitor's program is doing the same. The result is a learning game played by machines.</p>

<h3>The Calvano experiment</h3>
<p>Emilio Calvano and colleagues (2020, published in the American Economic Review) let independent <b>Q-learning</b> programs (reinforcement learners, Module 5) set prices in a simulated market, repeated many times. Each program saw only past prices and its own profits. It never "talked" to the others. What happened?</p>
<ul><li>The programs learned to charge prices <b>above</b> the competitive level, often capturing a large share of the extra profit a monopoly would earn. This is called <b>tacit collusion</b>: acting like a cartel without any agreement.</li>
<li>When one program was forced to cut its price, the others answered with a temporary <b>price war</b>, then slowly returned to high prices. They had discovered punishment strategies (like the "grim trigger" from repeated games) purely by trial and error.</li>
<li>The outcome depended on the learning rate and the exploration schedule. These act as <b>bifurcation parameters</b>.</li></ul>

<h3>Price cycles in practice</h3>
<p><b>Edgeworth cycles</b> are a well-known pattern in petrol markets. Stations undercut each other step by step, each going slightly below its rival, until profit margins almost vanish. Then one station suddenly jumps its price back up, the others follow, and the cycle starts again. In a learning model, this appears as a stable repeating cycle instead of convergence.</p>
<table class="tbl"><tr><th>Week</th><th>Station A</th><th>Station B</th><th>Phase</th></tr>
<tr><td>1</td><td>₱70</td><td>₱69.5</td><td>Undercutting</td></tr>
<tr><td>2</td><td>₱69</td><td>₱68.5</td><td>Undercutting</td></tr>
<tr><td>3</td><td>₱68</td><td>₱67.5</td><td>Margins nearly gone</td></tr>
<tr><td>4</td><td>₱70.5</td><td>₱67.5</td><td>A gives up and jumps up</td></tr>
<tr><td>5</td><td>₱70</td><td>₱70</td><td>B follows; cycle restarts</td></tr></table>

<h3>Research questions</h3>
<ol><li>When does learning lead to collusive, competitive or cycling prices?</li>
<li>How do learning speed, exploration rate and memory change the outcome (bifurcation analysis)?</li>
<li>Can regulators <b>detect</b> algorithmic collusion from price data using the tools of Module 4 (return maps, Lyapunov exponents, the shape of cycles)?</li>
<li>Which controls (audits, required exploration, limits on how often prices can change) push the system toward competitive outcomes?</li></ol>
<div class="derive"><h4>A paper idea</h4>
<p>Run Q-learning pricing agents. Try many combinations of exploration rate and learning rate on a grid. Label each run as competitive, collusive, cycling or chaotic. Draw the result as a coloured map (a "phase diagram"). Then use the smooth Q-learning equation from Module 5 to predict where the colour boundaries should be, and compare. This combines simulation, dynamical analysis and policy relevance.</p></div>
<p class="key">Pricing algorithms that learn against each other can collude tacitly, cycle or behave erratically. The learning parameters act as bifurcation parameters, and regulators can treat them as control knobs.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Calvano and colleagues: independent Q-learners learned above-competitive prices without talking.</li>
<li>They even discovered punishment price wars by trial and error.</li>
<li>Edgeworth cycles: step-by-step undercutting, then a sudden jump back up.</li>
<li>Learning rate, exploration and memory are bifurcation parameters and control knobs.</li></ul></div>`;

LECTURES.m9l3 = R`
<h3>AI is full of games</h3>
<p>Many modern AI systems are not one learner with one goal, but several learners with <b>different</b> goals, all learning at once. That makes them games, and their training is a learning dynamics problem.</p>

<h3>GANs: a forger and a detective</h3>
<p>A <b>generative adversarial network</b> (GAN) creates realistic fake images, voices or text. It has two parts:</p>
<ul><li>The <b>generator</b> $G$: a forger that makes fake samples.</li>
<li>The <b>discriminator</b> $D$: a detective that tries to tell real from fake.</li></ul>
<p>Their contest is written as:</p>
$$\begin{aligned}\min_G\max_D\ \;&\mathbb{E}_x\big[\log D(x)\big] \\ +\;&\mathbb{E}_z\big[\log\big(1 - D(G(z))\big)\big]\end{aligned}$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$D(x)$</td><td>The detective's belief (0 to 1) that $x$ is real</td></tr>
<tr><td>$G(z)$</td><td>A fake made by the forger from random input $z$</td></tr>
<tr><td>$\mathbb{E}$</td><td>"Expected value": the average over many samples</td></tr>
<tr><td>$\max_D$</td><td>The detective wants this score high (say "1" for real, "0" for fake)</td></tr>
<tr><td>$\min_G$</td><td>The forger wants it low (fool the detective)</td></tr></table>
<p>Training updates both by gradient steps at the same time: <b>simultaneous gradient play in a zero-sum game</b>, exactly the situation of Module 5.</p>

<h3>Why GAN training oscillates</h3>
<div class="derive"><h4>The simplest possible GAN</h4>
<p>Mescheder and colleagues (2018) studied a tiny "Dirac GAN": the real data is a single point at 0, the forger outputs one point $\theta$, and the detective is $D(x) = \text{sigmoid}(\psi x)$ (an S-shaped curve with steepness $\psi$).</p>
<p>Near the equilibrium $(\theta, \psi) = (0, 0)$, the game Jacobian is <b>purely rotating</b>: its eigenvalues are $\pm i\,c$ for some constant $c$. From Module 5, simultaneous gradient steps then spiral outward for <b>every</b> learning rate. The forger's output circles around the real data and drifts away.</p></div>
<p>The fixes come straight from this course: gradient penalties (the $H - \gamma I$ shift, Module 8), optimistic or extragradient updates (Module 8), and two learning speeds (Module z1).</p>

<h3>Multi-agent reinforcement learning</h3>
<p>When several reinforcement-learning agents learn at once (robots, game-playing AIs, trading bots), each agent's "environment" includes the other agents, who keep changing. This is called <b>non-stationarity</b>: the world keeps shifting under your feet. The usual guarantees for single learners no longer apply.</p>
<p>Evolutionary game theory helps: Boltzmann Q-learning follows the replicator-plus-exploration equation (Module 5), so we can predict cycles and chaos (Bloembergen and others 2015).</p>

<h3>Differentiable games</h3>
<p>Balduzzi and colleagues (2018) split the game Jacobian into its climbing part and its rotating part (Module 5), and proposed <b>symplectic gradient adjustment</b>: add a correction that steers "along" the rotation toward the equilibrium. In the purely rotating game $f = xy$, this turns circling into convergence.</p>

<h3>AI agents in the economy</h3>
<ul><li>Trading bots learning from each other's buying and selling.</li>
<li>Recommendation systems and users adapting to each other (what is shown shapes what is clicked, which shapes what is shown).</li>
<li>AI assistants that negotiate, bid or set prices on behalf of people.</li></ul>
<table class="tbl"><tr><th>AI setting</th><th>Game type</th><th>Typical learning problem</th><th>Tool from this course</th></tr>
<tr><td>GAN training</td><td>Zero-sum</td><td>Oscillation, "mode collapse"</td><td>Optimism, extragradient, penalties</td></tr>
<tr><td>Self-play RL</td><td>Zero-sum or general</td><td>Strategies that cycle</td><td>Averaging, regret methods</td></tr>
<tr><td>Cooperative multi-agent RL</td><td>Potential-like</td><td>Slow coordination, poor equilibria</td><td>Potential analysis, step size</td></tr>
<tr><td>Pricing bots</td><td>General-sum</td><td>Collusion, cycles</td><td>Bifurcation maps, mechanism design</td></tr></table>
<p class="key">More and more AI systems learn against each other. Training one model is only half the story; explaining and controlling what happens when AI systems interact is exactly what this course teaches.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A GAN is a zero-sum game between a forger (generator) and a detective (discriminator).</li>
<li>Its Jacobian is rotating near equilibrium, so simultaneous steps spiral out.</li>
<li>Multi-agent RL is hard because each agent's environment keeps changing.</li>
<li>Fixes: penalties, optimism, extragradient, two learning speeds, symplectic adjustment.</li></ul></div>`;

LECTURES.m9l4 = R`
<h3>Destinations that compete and cooperate</h3>
<p>Neighbouring islands, resorts or provinces <b>compete</b> for the same tourists, but they also <b>share</b> airports, roads, promotion budgets and the environment. Competing and cooperating at the same time is called <b>coopetition</b>. Each season, destinations adjust their capacity, prices and marketing based on last season's arrivals and revenue: a learning game.</p>

<h3>A simple model</h3>
<p>Destination $i$ chooses an <b>effort level</b> $e_i$ (marketing spending, number of rooms). Its value depends on both destinations' efforts, and crowding near the <b>carrying capacity</b> (the most visitors a place can handle well) lowers satisfaction. If each destination adjusts by a gradient rule:</p>
$$e_i(t+1) = e_i + \alpha\,e_i\,\frac{\partial V_i}{\partial e_i}$$
<p>where $V_i$ is destination $i$'s value and $\frac{\partial V_i}{\partial e_i}$ is its marginal value, then we get the same structure as the Cournot model.</p>
<div class="derive"><h4>Example: it is Cournot in disguise</h4>
<p>Let $V_i = e_i\big(A - B(e_i + e_j)\big) - k e_i$. The value per unit of effort falls as total effort rises (crowding), and effort costs $k$ per unit.</p>
<p>Compare with Cournot's profit $q_i(a - b(q_i + q_j) - c)$: it is the same formula with $a - c \to A - k$ and $b \to B$.</p>
<p>With $A = 50$, $k = 10$, $B = 1$:</p>
<ul><li>Equilibrium effort: $(A - k)/(3B) = 40/3 \approx 13.3$ each.</li>
<li>Stable learning only if $\alpha(A - k) &lt; 2$, so $\alpha &lt; 2/40 = 0.05$.</li></ul>
<p>Reacting faster than that gives <b>boom–bust seasons</b>: over-investment one year, cuts the next.</p></div>

<h3>Adding cooperation</h3>
<p>Shared regional promotion helps both: each destination benefits from the other's marketing of the region. This adds a term like $+\,s\,e_j$ to $V_i$. It adds a <b>same-interest</b> (potential-like) part to the game. From Module 6, such parts favour convergence.</p>
<p>A research question: how much cooperation $s$ is needed to stabilize learning at a given reaction speed?</p>

<h3>Estimation and control: Kalman filter + MPC</h3>
<p>Real destinations never see true demand directly; arrival numbers are noisy and seasonal. A control layer can help:</p>
<ul><li>A <b>Kalman filter</b> estimates the hidden true state (real demand, trend, seasonal level) from noisy arrival counts, like a GPS that combines noisy signals into a smooth position.</li>
<li><b>Model predictive control</b> (MPC) plans capacity or marketing over the next several seasons, while respecting carrying-capacity limits, then re-plans each season with new data.</li></ul>
<p>Together they replace naive "react to last season" learning with forecasting and limit-aware planning. A natural paper: show that the estimator–controller removes the oscillations that naive learning produces, while reaching the same equilibrium.</p>

<h3>Seasonal forcing</h3>
<p>Tourism has strong seasons: dry and wet seasons, holidays, monsoon or khareef seasons. Seasons act like a regular <b>push</b> on the learning dynamics (called periodic forcing). From chaos theory (Chaos Theory Steps, Module 7), a regularly pushed system can lock onto the season's rhythm, oscillate at multiples of it, or become chaotic. So learning destinations with seasonal demand are a natural place to study these effects.</p>

<h3>Data first</h3>
<p>Before claiming chaos in tourism, test arrival data (for example, Boracay monthly arrivals) with the tools of Module 4: return maps, embedding, Lyapunov estimates and surrogate data. Remove the known seasonal pattern first, and be modest with short data series.</p>
<p class="key">Destination competition maps onto Cournot learning: a stability threshold on the adjustment speed, period doubling and possible chaotic seasons. Cooperation and Kalman filter + MPC control are stabilizing levers.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Destinations compete and cooperate (coopetition), adjusting effort each season.</li>
<li>The model is Cournot with $a - c \to A - k$: stable if $\alpha(A - k) &lt; 2$.</li>
<li>Shared promotion adds a same-interest part that favours convergence.</li>
<li>Kalman filter + MPC can replace naive reaction and remove oscillations.</li></ul></div>`;

LECTURES.m9l5 = R`
<h3>Adaptive people, adaptive rules</h3>
<p>Classrooms and workplaces are full of people who adapt. Students adapt to grading rules. Teachers adapt rules to student behaviour. Employees adapt to promotion criteria. These are learning games, and the same questions apply: do they settle, cycle, or behave erratically?</p>

<h3>Peer evaluation</h3>
<p>In group projects, students often rate each other. Each student learns how others grade and adjusts: some inflate ratings (to be liked), some deflate them (to look better by comparison). If ratings are compared within a group, a student who rates others harshly raises their <b>own relative</b> score: a competitive incentive.</p>
<div class="derive"><h4>A learning model</h4>
<p>Let $h$ be the class's average harshness in rating. Each term, students move toward the harshness that improves their relative standing, at speed $\alpha$.</p>
<p>With a strong incentive and fast adjustment, the class can <b>overshoot</b>: very harsh one term, very lenient the next. That is a 2-cycle of grading norms, just like the Cournot flip.</p>
<p>A fix: reward agreement with the group's consensus rating. This adds a same-interest component (everyone benefits from accurate, agreed ratings), which stabilizes honest grading.</p></div>

<h3>Effort and grading policies</h3>
<p>Students choose how much effort to put in, given the grading rule. The teacher adjusts difficulty, given the students' performance. If the teacher reacts strongly ("last term was too easy, so make this term <b>much</b> harder"), the system can oscillate:</p>
<p>hard term → low scores or low effort → easy term → complacency → hard term → …</p>
<p>The fix from Module 8 is <b>inertia</b>: change the rule only partly each term.</p>
<table class="tbl"><tr><th>Teacher's reaction $\kappa$ to last term's average</th><th>Pattern of difficulty</th></tr>
<tr><td>Small</td><td>Settles at a stable level</td></tr>
<tr><td>Medium</td><td>Swings that shrink over time</td></tr>
<tr><td>Large</td><td>Alternating hard and easy terms</td></tr></table>
<p>(Here $\kappa$ measures how strongly the teacher reacts, so a large reaction plays the role of a large learning speed.)</p>

<h3>Promotion tournaments</h3>
<p>Employees compete for promotions through effort, and sometimes by undermining colleagues. Companies then adjust promotion rules based on observed behaviour. Learning dynamics can explain cycles of over-competition and burnout, followed by rule changes, followed by complacency, followed by new rules.</p>

<h3>A method you can use</h3>
<ol><li>Write the game (payoffs), as simply as possible.</li>
<li>Choose a realistic learning rule: fictitious play, reinforcement learning, or gradient adjustment.</li>
<li>Find the Jacobian at the equilibrium and the stability threshold.</li>
<li>Simulate beyond the threshold.</li>
<li>Ask the design question of Module 8: which rule makes good behaviour <b>stable</b>, not just an equilibrium?</li></ol>
<p class="key">Education and organizations are learning games between people and rules. Strong reactions to last period's outcomes can create cycles; inertia and common-interest components make good behaviour stable.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Students, teachers and employees all adapt to each other: learning games.</li>
<li>Competitive peer rating can swing between harsh and lenient terms.</li>
<li>Strongly reacting grading policies alternate hard and easy terms; inertia fixes this.</li>
<li>Good design makes good behaviour an equilibrium <b>and</b> stable under learning.</li></ul></div>`;
