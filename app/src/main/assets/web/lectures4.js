/* Strategic Chaos Steps — full lectures, part 4 (Module 7: the Cournot learning duopoly;
   Module 9: controlling learning dynamics). Lesson m7l5 keeps its original full text. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m7l1 = R`
<h3>Firms that do not know the demand curve</h3>
<p>Two firms compete à la Cournot (Module 2): price $p = a - b(q_1 + q_2)$, unit cost $c$. In the textbook, each firm computes its best response. Real firms rarely know $a$ and $b$. What they can observe is whether producing a bit more last period raised or lowered profit. So each firm estimates its <b>marginal profit</b> and adjusts output in that direction.</p>

<h3>The gradient learning rule</h3>
<p>Each firm changes output in proportion to its marginal profit, scaled by its current output (the "bounded rationality" rule studied by Bischi, Agiza, Elsadany and others):</p>
<p>$$q_i(t+1) = q_i(t) + \alpha\,q_i(t)\,\frac{\partial\pi_i}{\partial q_i}\Big|_t = q_i + \alpha\,q_i\big(a - c - 2bq_i - bq_j\big)$$</p>
<ul><li>$\alpha &gt; 0$ is the <b>learning speed</b>: how strongly a firm reacts to a profit signal.</li>
<li>Multiplying by $q_i$ makes the change proportional: a large firm adjusts by more units, like a percentage rule ("raise output 5% if margins look good").</li>
<li>If the marginal profit is positive, output rises; if negative, it falls.</li></ul>

<h3>One round by hand</h3>
<p>Take $a = 100$, $b = 1$, $c = 10$ (so $a - c = 90$, Nash output 30 each) and $\alpha = 0.01$. Start at $(q_1, q_2) = (20, 36)$.</p>
<table class="tbl"><tr><th>Firm</th><th>Marginal profit $90 - 2q_i - q_j$</th><th>Change $\alpha q_i \times$ marginal</th><th>New output</th></tr>
<tr><td>1</td><td>$90 - 40 - 36 = 14$</td><td>$0.01 \times 20 \times 14 = 2.8$</td><td>22.8</td></tr>
<tr><td>2</td><td>$90 - 72 - 20 = -2$</td><td>$0.01 \times 36 \times (-2) = -0.72$</td><td>35.28</td></tr></table>
<p>Firm 1 is producing too little and expands; firm 2 too much and cuts back. Both move toward (30, 30).</p>

<h3>Fixed points</h3>
<p>Setting $q_i(t+1) = q_i(t)$: for each firm, either $q_i = 0$ or the marginal profit is zero. That gives four fixed points:</p>
<table class="tbl"><tr><th>Fixed point</th><th>Meaning</th></tr>
<tr><td>(0, 0)</td><td>Nobody produces</td></tr>
<tr><td>$\big(\frac{a - c}{2b}, 0\big)$ and $\big(0, \frac{a - c}{2b}\big)$</td><td>One firm is a monopolist (45 units)</td></tr>
<tr><td>$\big(\frac{a - c}{3b}, \frac{a - c}{3b}\big)$</td><td>The Cournot–Nash point (30, 30)</td></tr></table>
<p>Only the interior Nash point is interesting for competition; the next lesson asks when it is stable.</p>

<h3>A useful scaling</h3>
<p>Write $u_i = bq_i/(a - c)$ (output as a fraction of the "competitive" output). The map becomes</p>
<p>$$u_i(t+1) = u_i + \alpha(a - c)\,u_i\,(1 - 2u_i - u_j)$$</p>
<p>So the behaviour depends only on the single number $g = \alpha(a - c)$, not on $\alpha$, $a$, $b$, $c$ separately. In the example above, $g = 0.01 \times 90 = 0.9$. The simulators use $a - c = 1$, $b = 1$ (so $q^* = 1/3$), and every threshold below holds for any market after multiplying by $a - c$.</p>
<p class="key">Gradient learning: each firm moves output in proportion to its marginal profit and its size. All behaviour depends on one dimensionless number, $g = \alpha(a - c)$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Rule: $q_i(t+1) = q_i + \alpha q_i(a - c - 2bq_i - bq_j)$.</li>
<li>Firms climb their own profit hill without knowing demand.</li>
<li>Fixed points: (0, 0), two monopoly points, and the Nash point $(a - c)/(3b)$.</li>
<li>Scaling shows only $\alpha(a - c)$ matters.</li></ul></div>`;

LECTURES.m7l2 = R`
<h3>Linearizing at the Nash point</h3>
<p>Firm 1's map is $F_1 = q_1 + \alpha q_1(a - c - 2bq_1 - bq_2)$. Differentiate using the product rule:</p>
<ul><li>$\frac{\partial F_1}{\partial q_1} = 1 + \alpha(a - c - 2bq_1 - bq_2) + \alpha q_1(-2b)$. At Nash the bracket is zero, so this equals $1 - 2\alpha bq^*$.</li>
<li>$\frac{\partial F_1}{\partial q_2} = \alpha q_1(-b) = -\alpha bq^*$ at Nash.</li></ul>
<p>Firm 2 is the mirror image. So</p>
<p>$$J^* = I + \alpha q^*\begin{pmatrix} -2b &amp; -b \\ -b &amp; -2b \end{pmatrix}$$</p>

<h3>The eigenvalues</h3>
<p>The matrix $\begin{pmatrix} -2b &amp; -b \\ -b &amp; -2b \end{pmatrix}$ has two eigenvectors:</p>
<ul><li>$(1, 1)$, both firms moving together, with eigenvalue $-3b$;</li>
<li>$(1, -1)$, firms moving oppositely, with eigenvalue $-b$.</li></ul>
<p>Since $bq^* = (a - c)/3$, write $g = \alpha(a - c)$. Then</p>
<p>$$\lambda_1 = 1 - g, \qquad \lambda_2 = 1 - \frac{g}{3}$$</p>
<p><b>Check with $g = 1.5$:</b> $J^* = \begin{pmatrix} 1 - 1 &amp; -0.5 \\ -0.5 &amp; 1 - 1 \end{pmatrix} = \begin{pmatrix} 0 &amp; -0.5 \\ -0.5 &amp; 0 \end{pmatrix}$, whose eigenvalues are $\pm 0.5$; the formulas give $1 - 1.5 = -0.5$ and $1 - 0.5 = 0.5$. ✓</p>

<h3>The exact threshold</h3>
<p>Both eigenvalues are real and below 1. $\lambda_2$ stays above −1 until $g = 6$, so the binding condition is $\lambda_1 &gt; -1$:</p>
<p>$$\boxed{\ \alpha(a - c) &lt; 2\ }$$</p>
<table class="tbl"><tr><th>$g = \alpha(a - c)$</th><th>$\lambda_1$</th><th>$\lambda_2$</th><th>Behaviour near Nash</th></tr>
<tr><td>0.5</td><td>0.5</td><td>0.83</td><td>Smooth, slow convergence (rate 0.83)</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>0.5</td><td>Fastest convergence (rate 0.5)</td></tr>
<tr><td>1.9</td><td>−0.9</td><td>0.37</td><td>Converges with strong oscillation</td></tr>
<tr><td>2.0</td><td>−1</td><td>0.33</td><td>Flip bifurcation</td></tr>
<tr><td>2.2</td><td>−1.2</td><td>0.27</td><td>Unstable: a 2-cycle takes over</td></tr></table>
<p>At $g = 2$, $\lambda_1$ crosses −1: a <b>flip bifurcation</b>. The direction lost is $(1, 1)$, so both firms overshoot <b>together</b>: high output, price crash, low output, price spike, and so on. That is a boom–bust cycle created purely by over-reaction.</p>

<h3>In real units</h3>
<p>With $a = 100$, $c = 10$ ($a - c = 90$), firms are stable only if $\alpha &lt; 2/90 \approx 0.022$. A bigger market (larger $a - c$) needs <b>more cautious</b> learning: the same reaction rule that is safe in a small market can destabilize a large one.</p>
<p class="key">The Nash point of Cournot gradient learning is stable exactly when $\alpha(a - c) &lt; 2$. At the threshold, a flip bifurcation makes both firms overshoot together.</p>
<p>This analytical threshold is your anchor result: the numerics in the next lesson must show the first split at exactly $\alpha(a - c) = 2$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$J^* = I + \alpha q^*\begin{pmatrix} -2b &amp; -b \\ -b &amp; -2b\end{pmatrix}$ at Nash.</li>
<li>Eigenvalues $1 - \alpha(a - c)$ (together) and $1 - \alpha(a - c)/3$ (opposite).</li>
<li>Stable iff $\alpha(a - c) &lt; 2$; flip bifurcation at 2.</li>
<li>Fastest convergence at $\alpha(a - c) = 1.5$.</li></ul></div>`;

LECTURES.m7l3 = R`
<h3>After the threshold, numerics take over</h3>
<p>The Jacobian tells us what happens at $g = \alpha(a - c) = 2$. Beyond that, the behaviour is too complicated for formulas, and we use the bifurcation diagram and the Lyapunov exponent (Module 4). With $a - c = 1$, $b = 1$ and a start near the Nash point:</p>
<table class="tbl"><tr><th>Learning speed $\alpha(a - c)$</th><th>Behaviour</th></tr>
<tr><td>below 2</td><td>Convergence to the Nash output</td></tr>
<tr><td>2 (exactly)</td><td>Flip bifurcation: a 2-cycle is born</td></tr>
<tr><td>about 2 to 2.5</td><td>Period-doubling cascade: 2 → 4 → 8 …</td></tr>
<tr><td>about 2.58 to 2.83</td><td>Mostly chaos ($\lambda_1$ up to about 0.4), with periodic windows</td></tr>
<tr><td>above about 2.83</td><td>Learning breaks down: output leaves the feasible region and collapses</td></tr></table>
<p class="muted small">Values computed with the app's simulator ($\lambda_1$ by the Benettin method). Report your own computed values in a paper.</p>

<h3>Why it looks like the logistic map</h3>
<p>If both firms start equal, they stay equal (the map is symmetric), and $u_1 = u_2 = u$ obeys</p>
<p>$$u(t+1) = u + g\,u\,(1 - 3u)$$</p>
<p>Substituting $u = \frac{1 + g}{3g}\,x$ turns this into the logistic map $x(t+1) = r\,x(1 - x)$ with $r = 1 + g$. So:</p>
<table class="tbl"><tr><th>Cournot $g$</th><th>Logistic $r = 1 + g$</th><th>Event</th></tr>
<tr><td>2</td><td>3</td><td>First flip</td></tr>
<tr><td>2.449</td><td>3.449</td><td>Period 4</td></tr>
<tr><td>2.570</td><td>3.570</td><td>Onset of chaos</td></tr>
<tr><td>2.828</td><td>3.828</td><td>Period-3 window</td></tr>
<tr><td>3</td><td>4</td><td>Full chaos, then escape</td></tr></table>
<p>Along the symmetric direction, the duopoly <b>is</b> a logistic map. Off the diagonal, the second eigen-direction $(1, -1)$ is strongly contracting (eigenvalue $1 - g/3$), so orbits are pulled toward the diagonal and the logistic behaviour dominates. That is why the cascade has exactly the logistic thresholds and Feigenbaum's constant.</p>

<h3>What the firms experience</h3>
<ul><li><b>2-cycle:</b> alternating high-output and low-output years; prices alternate low and high.</li>
<li><b>Chaos:</b> outputs and prices jump irregularly; no pattern repeats; forecasting more than a few periods ahead is impossible, even for someone who knows the rule.</li>
<li><b>Collapse:</b> an overshoot makes a firm's output negative (exit), which in the model means learning breaks down.</li></ul>
<p>Open the simulator on the Cournot model and compare it with the logistic map. The cascade is the same universal pattern.</p>
<p class="key">Beyond $\alpha(a - c) = 2$, Cournot learning follows the logistic period-doubling cascade exactly (with $r = 1 + \alpha(a - c)$): cycles, chaos from about 2.57, windows, and collapse near 3.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cascade: 2-cycle at 2, period 4 near 2.45, chaos from about 2.57.</li>
<li>On the diagonal the map is logistic with $r = 1 + \alpha(a - c)$.</li>
<li>The opposite-moving direction contracts, so the logistic behaviour dominates.</li>
<li>Above about 2.83, output can leave the feasible region.</li></ul></div>`;

LECTURES.m7l4 = R`
<h3>Seeing each regime</h3>
<p>Use the simulator to see each regime as a time series and a return map ($q_1(t+1)$ against $q_1(t)$), with $a - c = 1$ so that $\alpha$ is the scaled speed:</p>
<table class="tbl"><tr><th>$\alpha$</th><th>Time series</th><th>Return map</th><th>Meaning</th></tr>
<tr><td>1.5</td><td>Settles at 1/3</td><td>One dot on the diagonal</td><td>Convergence</td></tr>
<tr><td>2.2</td><td>Alternates between two values</td><td>Two dots</td><td>Stable 2-cycle</td></tr>
<tr><td>2.5</td><td>Repeats every 4 periods</td><td>Four dots</td><td>Longer cycle</td></tr>
<tr><td>2.7</td><td>Never repeats</td><td>A thin curved arc, not a cloud</td><td>Deterministic chaos</td></tr></table>
<p>The thin arc at $\alpha = 2.7$ is important. Random shocks would scatter points into a cloud. A curve means $q_1(t+1)$ is (almost) a function of $q_1(t)$: the irregularity has a deterministic cause.</p>

<h3>Managerial meaning</h3>
<p>Markets can become volatile <b>without any external shock</b>, purely because firms adjust too aggressively. Two things push the system toward instability:</p>
<ul><li><b>Faster reaction</b> (high $\alpha$): reacting to each profit signal more strongly.</li>
<li><b>Bigger markets</b> (high $a - c$): larger margins make the same percentage rule produce larger swings.</li></ul>
<p><b>Example: pricing software.</b> A software vendor offers an output-adjustment tool with a "sensitivity" setting. In a market with $a - c = 6000$ pesos, a sensitivity of $\alpha = 0.0004$ per peso gives $\alpha(a - c) = 2.4$: a 2-cycle of booms and busts (and 0.0005 per peso, giving 3.0, would be chaotic and close to collapse). Lowering the setting to 0.0002 gives 1.2: smooth convergence. The vendor should cap the setting at $2/(a - c)$ for each client's market, or better, at $1.5/(a - c)$ for the fastest smooth convergence.</p>

<h3>The research template</h3>
<p>This worked example is the template for a research paper in this field:</p>
<ol><li>Define the game.</li>
<li>Define the learning rule (and justify it).</li>
<li>Find the Nash point and its Jacobian.</li>
<li>Derive the stability threshold.</li>
<li>Map the route to chaos numerically.</li>
<li>Design a controller (next module).</li>
<li>Interpret for practitioners and test against data.</li></ol>
<p>Replace "two firms" with "two radios", "two destinations" or "two trading bots", and the same seven steps apply (Modules 10 and 12).</p>
<p class="key">The return map tells chaos (a thin curve) from noise (a cloud). Volatility can be self-generated by over-reaction; the practical fix is to keep $\alpha(a - c)$ below 2, ideally near 1.5.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Regimes: convergence (1.5), 2-cycle (2.2), longer cycles (2.5), chaos (2.7).</li>
<li>A thin return-map curve indicates deterministic chaos.</li>
<li>Faster reaction and bigger markets both destabilize.</li>
<li>Seven-step template: game, rule, Jacobian, threshold, cascade, control, interpretation.</li></ul></div>`;

LECTURES.m8l1 = R`
<h3>Learning as a plant to be controlled</h3>
<p>Control engineers think of a system as a <b>plant</b> with inputs. Treat the learning system the same way:</p>
<p>$$x(t+1) = F\big(x(t);\theta\big) + u(t)$$</p>
<p>$u(t)$ is a control input: anything that changes the next state. The question becomes: which inputs make the desired outcome (usually the Nash equilibrium, or a socially good state) stable?</p>

<h3>The knobs</h3>
<table class="tbl"><tr><th>Knob</th><th>Who controls it</th><th>Example</th><th>Lesson</th></tr>
<tr><td>Learning speed / step size</td><td>Algorithm designer</td><td>Smaller η in pricing software</td><td>Module 7</td></tr>
<tr><td>Inertia / averaging</td><td>Designer, firm policy</td><td>Move output only partly toward the new target</td><td>Lesson 2</td></tr>
<tr><td>Feedback of past states</td><td>Designer, regulator</td><td>Delayed feedback control (Pyragas)</td><td>Lesson 3</td></tr>
<tr><td>Look-ahead / prediction</td><td>Algorithm designer</td><td>Extragradient, optimistic updates</td><td>Lesson 4</td></tr>
<tr><td>Payoffs and rules</td><td>Regulator, platform</td><td>Taxes, caps, fees that reshape the game</td><td>Lesson 5</td></tr></table>

<h3>Two control goals</h3>
<ul><li><b>Stabilize the equilibrium:</b> make the Nash point attracting where it was unstable.</li>
<li><b>Control chaos:</b> stabilize one of the many unstable periodic orbits embedded in a chaotic attractor, using small inputs. Classic methods are OGY (Ott, Grebogi and Yorke 1990) and delayed feedback (Pyragas 1992); see the reviews by Boccaletti et al. (2000) and Fradkov and Evans (2005).</li></ul>

<h3>Non-invasive control</h3>
<p>The best controllers are <b>non-invasive</b>: the control effort goes to zero once the target is reached. The equilibrium itself is unchanged; only its stability is. This matters in economics and engineering: a regulator who wants competitive prices should not move the equilibrium price, only make it reachable.</p>
<table class="tbl"><tr><th>Controller</th><th>Control at the target</th><th>Invasive?</th></tr>
<tr><td>Inertia: $u = \kappa(x - F(x))$</td><td>0 (since $x^* = F(x^*)$)</td><td>No</td></tr>
<tr><td>Delayed feedback: $u = K(x(t) - x(t - 1))$</td><td>0 (no change at a fixed point)</td><td>No</td></tr>
<tr><td>Constant tax shifting payoffs</td><td>Not zero</td><td>Yes: moves the equilibrium</td></tr></table>

<h3>A first example</h3>
<p>Cournot firms with $\alpha(a - c) = 2.7$ are chaotic. Three possible responses:</p>
<ul><li>Lower α to below $2/(a - c)$: works, but needs every firm to change its algorithm.</li>
<li>Add inertia $\kappa &gt; 0.26$ (lesson 2): works and leaves the equilibrium unchanged.</li>
<li>Impose a quantity cap: changes the outcome itself, possibly away from Nash.</li></ul>
<p class="key">Viewing learning as a controlled plant gives a menu of knobs: step size, inertia, delayed feedback, look-ahead and game design. Prefer non-invasive controllers that stabilize the target without moving it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Controlled learning: $x(t+1) = F(x(t); \theta) + u(t)$.</li>
<li>Knobs: step size, inertia, delayed feedback, prediction, game design.</li>
<li>Goals: stabilize the equilibrium, or stabilize an orbit inside chaos.</li>
<li>Non-invasive control vanishes at the target.</li></ul></div>`;

LECTURES.m8l2 = R`
<h3>Move only part of the way</h3>
<p>Ask each firm to keep a fraction $\kappa$ of last round's output and move only the rest of the way toward its learning rule's suggestion. This is called inertia, relaxation, or Mann averaging:</p>
<p>$$q(t+1) = (1 - \kappa)\,F\big(q(t)\big) + \kappa\,q(t), \qquad 0 \le \kappa &lt; 1$$</p>
<p>At the Nash point $F(q^*) = q^*$, so the right-hand side is $q^*$: the equilibrium is unchanged (non-invasive).</p>

<h3>How inertia moves the eigenvalues</h3>
<p>The Jacobian becomes $(1 - \kappa)J^* + \kappa I$, so each eigenvalue moves:</p>
<p>$$\lambda \ \to\ (1 - \kappa)\lambda + \kappa$$</p>
<p>Geometrically, every eigenvalue is pulled a fraction $\kappa$ of the way toward +1. An eigenvalue at −1.7 with $\kappa = 0.5$ moves to $0.5(-1.7) + 0.5 = -0.35$: back inside the unit circle.</p>

<h3>The Cournot case</h3>
<p>For Cournot learning, $\lambda_1 = 1 - (1 - \kappa)\alpha(a - c)$ and $\lambda_2 = 1 - (1 - \kappa)\alpha(a - c)/3$. The effective learning speed is $g = (1 - \kappa)\alpha(a - c)$, and stability needs $g &lt; 2$:</p>
<p>$$\kappa_{\min} = 1 - \frac{2}{\alpha(a - c)}$$</p>

<h3>The fastest convergence</h3>
<p>The convergence rate is $\max(|\lambda_1|, |\lambda_2|)$. With $g = (1 - \kappa)\alpha(a - c)$, $\lambda_1 = 1 - g$ and $\lambda_2 = 1 - g/3$. For small $g$, $\lambda_2$ is larger; as $g$ grows, $\lambda_1$ becomes negative and its size grows. The worst of the two is smallest when they are equal in size and opposite in sign:</p>
<p>$$1 - g = -(1 - g/3) \ \Rightarrow\ 2 = \tfrac{4g}{3} \ \Rightarrow\ g = \tfrac32$$</p>
<p>Then $\lambda_1 = -0.5$, $\lambda_2 = 0.5$: the deviation halves every round. Solving $(1 - \kappa)\alpha(a - c) = 1.5$:</p>
<p>$$\kappa^* = 1 - \frac{1.5}{\alpha(a - c)}$$</p>

<h3>Taming chaotic firms</h3>
<p>Firms with $\alpha(a - c) = 2.7$ are chaotic.</p>
<table class="tbl"><tr><th>$\kappa$</th><th>Effective $g = 2.7(1 - \kappa)$</th><th>$\lambda_1$</th><th>Outcome</th></tr>
<tr><td>0</td><td>2.70</td><td>−1.70</td><td>Chaos</td></tr>
<tr><td>0.2</td><td>2.16</td><td>−1.16</td><td>Stable 2-cycle (still no convergence)</td></tr>
<tr><td>0.26</td><td>2.00</td><td>−1.00</td><td>Threshold: $\kappa_{\min} = 1 - 2/2.7 \approx 0.26$</td></tr>
<tr><td>0.44</td><td>1.51</td><td>−0.51</td><td>Fastest convergence: $\kappa^* = 1 - 1.5/2.7 \approx 0.44$</td></tr>
<tr><td>0.8</td><td>0.54</td><td>0.46</td><td>Converges, but slowly ($\lambda_2 = 0.82$)</td></tr></table>
<p>Too little inertia leaves cycles; too much makes convergence sluggish. The best value balances the two eigenvalues.</p>

<h3>Inertia in practice</h3>
<ul><li>Firms: change production plans only partly each quarter; adjustment costs act as natural inertia.</li>
<li>Algorithms: momentum-free "damped" updates; exponential smoothing of targets.</li>
<li>Networks: partial power updates in wireless power control (Module 10).</li></ul>
<p class="key">Inertia $\kappa$ pulls every eigenvalue toward +1 without moving the equilibrium. For Cournot learning, $\kappa &gt; 1 - 2/\alpha(a - c)$ stabilizes, and $\kappa^* = 1 - 1.5/\alpha(a - c)$ converges fastest.</p>
<p>In the simulator, set α = 2.7 (chaos), then raise κ. Watch chaos become cycles and then convergence exactly when $(1 - \kappa)\alpha$ drops below 2.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Inertia: $q(t+1) = (1 - \kappa)F(q) + \kappa q$; equilibrium unchanged.</li>
<li>Eigenvalues move: $\lambda \to (1 - \kappa)\lambda + \kappa$.</li>
<li>Minimum: $\kappa_{\min} = 1 - 2/\alpha(a - c)$; fastest: $\kappa^* = 1 - 1.5/\alpha(a - c)$.</li>
<li>Chaotic firms at 2.7 need $\kappa &gt; 0.26$; best $\kappa \approx 0.44$.</li></ul></div>`;

LECTURES.m8l3 = R`
<h3>Feedback without a model</h3>
<p><b>Delayed feedback control</b> (Pyragas 1992) adds a term proportional to the difference between the current state and the state one period ago:</p>
<p>$$x(t+1) = f\big(x(t)\big) + K\big(x(t) - x(t-1)\big)$$</p>
<p>At a fixed point the difference is zero, so the control is non-invasive. It needs no model of $f$, only measurements: perfect for systems whose equations are unknown.</p>

<h3>Analysis</h3>
<p>Linearize with slope $s = f'(x^*)$. The deviation $z$ obeys $z(t+1) = (s + K)z(t) - Kz(t-1)$, a second-order recursion with characteristic polynomial</p>
<p>$$\lambda^2 - (s + K)\lambda + K = 0$$</p>
<p>For $\lambda^2 + c_1\lambda + c_0 = 0$, the Jury conditions (both roots inside the unit circle) are $|c_0| &lt; 1$, $1 + c_1 + c_0 &gt; 0$ and $1 - c_1 + c_0 &gt; 0$. Here $c_1 = -(s + K)$ and $c_0 = K$:</p>
<ol><li>$|K| &lt; 1$.</li>
<li>$1 - (s + K) + K = 1 - s &gt; 0$, i.e. $s &lt; 1$: true for an overshooting (flip-type) instability.</li>
<li>$1 + (s + K) + K = 1 + s + 2K &gt; 0$, i.e. $K &gt; -\frac{1 + s}{2}$.</li></ol>
<p>For the logistic map, $s = 2 - r$, so the window is</p>
<p>$$\frac{r - 3}{2} &lt; K &lt; 1$$</p>
<table class="tbl"><tr><th>$r$</th><th>Slope $s$</th><th>Gain window</th></tr>
<tr><td>3.2</td><td>−1.2</td><td>0.1 &lt; K &lt; 1</td></tr>
<tr><td>3.5</td><td>−1.5</td><td>0.25 &lt; K &lt; 1</td></tr>
<tr><td>3.8</td><td>−1.8</td><td>0.4 &lt; K &lt; 1</td></tr>
<tr><td>4.0</td><td>−2.0</td><td>0.5 &lt; K &lt; 1</td></tr></table>
<p><b>Check $r = 3.8$, $K = 0.6$:</b> $\lambda^2 - (-1.8 + 0.6)\lambda + 0.6 = \lambda^2 + 1.2\lambda + 0.6 = 0$, so $\lambda = -0.6 \pm \sqrt{0.36 - 0.6} = -0.6 \pm 0.49i$, with $|\lambda| = \sqrt{0.6} = 0.77 &lt; 1$. Stable. ✓</p>
<p>In theory any $K$ in the window stabilizes the hidden fixed point; in practice the basin of attraction is limited, so values near the low end usually work best from a chaotic start. For a Cournot duopoly, apply the same feedback to each firm's output.</p>

<h3>OGY: tiny, well-timed nudges</h3>
<p>Ott, Grebogi and Yorke (1990) proposed a different approach. A chaotic attractor contains infinitely many unstable periodic orbits, and the chaotic trajectory comes close to each of them again and again. So:</p>
<ol><li>Wait until the trajectory comes close to the target orbit.</li>
<li>Apply a tiny, computed change to a parameter that pushes the state onto the orbit's stable direction.</li>
<li>Repeat when it drifts.</li></ol>
<p>OGY needs a local model (the Jacobian at the target and the sensitivity to the parameter) but uses very small inputs. For the logistic map at $r = 3.9$, changes of only about 2% in $r$, applied when $x$ is within 0.01 of the fixed point, capture and hold the orbit at $x^* = 0.744$.</p>
<table class="tbl"><tr><th></th><th>Delayed feedback</th><th>OGY</th></tr>
<tr><td>Needs a model?</td><td>No</td><td>Yes (local)</td></tr>
<tr><td>Acts</td><td>Every step</td><td>Only near the target</td></tr>
<tr><td>Effort at target</td><td>Zero</td><td>Zero</td></tr>
<tr><td>Main limit</td><td>Gain window; limited basin</td><td>Waiting time; noise sensitivity</td></tr></table>
<p class="key">Delayed feedback adds $K(x(t) - x(t-1))$: model-free, non-invasive, stable for $\frac{r-3}{2} &lt; K &lt; 1$ in the logistic map. OGY waits for the orbit to come close, then nudges a parameter slightly.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Pyragas: $x(t+1) = f(x) + K(x(t) - x(t-1))$.</li>
<li>Characteristic polynomial $\lambda^2 - (s + K)\lambda + K = 0$; Jury gives the gain window.</li>
<li>Logistic map: $\frac{r-3}{2} &lt; K &lt; 1$.</li>
<li>OGY: small parameter nudges near the target orbit.</li></ul></div>`;

LECTURES.m8l4 = R`
<h3>When slowing down is not enough</h3>
<p>In zero-sum or rotation-dominated games, damping the step size does not help: simultaneous gradient steps <b>always</b> spiral out (Module 5). The cure is to <b>anticipate</b> the opponent. Take the simplest zero-sum game, $f(x, y) = xy$: X minimizes, Y maximizes, and the equilibrium is the origin.</p>

<h3>Why simultaneous GDA spirals out</h3>
<p>The gradients are $\partial f/\partial x = y$ and $\partial f/\partial y = x$. Simultaneous gradient descent–ascent (GDA): $x' = x - \eta y$, $y' = y + \eta x$. Write $z = x + iy$. Then</p>
<p>$$z' = (x - \eta y) + i(y + \eta x) = (1 + i\eta)z$$</p>
<p>Each step multiplies the distance by $|1 + i\eta| = \sqrt{1 + \eta^2} &gt; 1$:</p>
<p>$$\|z(t+1)\| = \sqrt{1 + \eta^2}\,\|z(t)\|$$</p>
<p><b>Example $\eta = 0.1$:</b> factor 1.005; after 300 steps $1.005^{300} \approx 4.4$, so a start at distance 1.414 ends near 6.3.</p>

<h3>Four methods compared</h3>
<table class="tbl"><tr><th>Method</th><th>Update</th><th>Result on $f = xy$</th></tr>
<tr><td>Simultaneous GDA</td><td>$x' = x - \eta y$, $y' = y + \eta x$</td><td>Spirals out (× $\sqrt{1 + \eta^2}$ per step)</td></tr>
<tr><td>Alternating GDA</td><td>$x' = x - \eta y$, $y' = y + \eta x'$</td><td>Bounded cycles, no convergence</td></tr>
<tr><td>Extragradient (Korpelevich 1976)</td><td>Trial step, then update with the gradient at the trial point</td><td>Converges</td></tr>
<tr><td>Optimistic GDA (Daskalakis et al. 2018)</td><td>$x' = x - 2\eta\nabla_t + \eta\nabla_{t-1}$</td><td>Converges</td></tr></table>

<h3>Extragradient: look before you leap</h3>
<p>$$\hat z = z - \eta\,\omega(z), \qquad z' = z - \eta\,\omega(\hat z)$$</p>
<p>(Here $\omega$ is the vector field each player follows: $(y, -x)$ for this game, written as a descent direction.) The first step is a trial; the second uses the gradient at the trial point. For $f = xy$, one extragradient step multiplies $z$ by $1 - \eta^2 + i\eta$, whose size is $\sqrt{(1 - \eta^2)^2 + \eta^2} = \sqrt{1 - \eta^2 + \eta^4}$. For $\eta = 0.1$: $\sqrt{0.9901} = 0.995 &lt; 1$. It converges.</p>

<h3>Optimism: use the last gradient as a predictor</h3>
<p>$$z(t+1) = z(t) - 2\eta\,\omega\big(z(t)\big) + \eta\,\omega\big(z(t-1)\big)$$</p>
<p>Optimistic GDA takes the current gradient twice and subtracts the previous one, an estimate of where the gradient is heading. It needs only one gradient per step (cheaper than extragradient) and also converges on $f = xy$ for small $\eta$.</p>

<h3>The control-theory view</h3>
<p>Rotation is a phase-lag problem: each player responds to where the other <b>was</b>, so responses arrive a quarter turn late and keep the orbit circling. Optimism uses the previous gradient as a predictor, like adding <b>derivative action</b> in a PID controller, which cancels the lag. Extragradient does the same with an explicit look-ahead step. These ideas came from optimization and are now standard in GAN training and multi-agent reinforcement learning.</p>
<p class="key">For rotational games, use look-ahead: extragradient and optimistic gradient methods converge where simultaneous gradient descent–ascent spirals out.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>On $f = xy$, simultaneous GDA grows by $\sqrt{1 + \eta^2}$ per step.</li>
<li>Alternating GDA cycles; extragradient and optimistic GDA converge.</li>
<li>Extragradient shrinks by $\sqrt{1 - \eta^2 + \eta^4}$ per step on $f = xy$.</li>
<li>Prediction cancels the phase lag behind rotation.</li></ul></div>`;

LECTURES.m8l5 = R`
<h3>When you cannot change the algorithms</h3>
<p>Competing firms will not let a regulator rewrite their pricing software. But a regulator or a platform can change the <b>game</b>: the rules, fees, caps and information that shape payoffs. This is mechanism-level control.</p>
<table class="tbl"><tr><th>Problem in the dynamics</th><th>Design remedy</th></tr>
<tr><td>Overshooting (flip bifurcation)</td><td>Slow the information flow: update prices less often, minimum holding periods; adjustment costs act like inertia</td></tr>
<tr><td>Rotation (zero-sum-like structure)</td><td>Add a common-interest component: shared rewards, cooperative contracts, so the game moves toward a potential game</td></tr>
<tr><td>Chaos from strong competition</td><td>Caps, quotas or taxes that make payoffs more concave around the target (Pigouvian taxes)</td></tr>
<tr><td>Learning that needs to settle eventually</td><td>Decreasing step sizes (stochastic approximation)</td></tr>
<tr><td>Collusion by algorithms</td><td>Monitoring, mandated exploration, randomized audits (Module 10)</td></tr></table>

<h3>Why concavity stabilizes</h3>
<p>Suppose a regulator adds a quadratic penalty $-\frac{\gamma}{2}(q_i - \bar q)^2$ to each firm's payoff, where $\bar q$ is the target output. The game Jacobian gains $-\gamma I$:</p>
<p>$$H \ \to\ H - \gamma I$$</p>
<p>Every eigenvalue's real part shifts left by $\gamma$, strengthening the climbing part relative to rotation. In continuous time this always helps. In discrete time, beware: shifting left also pushes eigenvalues of $I + \eta H$ toward −1, so the step size must stay small enough.</p>
<p><b>Example: a rotational game.</b> $H = \begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}$ has eigenvalues $\pm i$: pure rotation, unstable for any gradient step. With $\gamma = 0.5$: eigenvalues $-0.5 \pm i$. With $\eta = 0.5$: $|1 + 0.5(-0.5 \pm i)| = |0.75 \pm 0.5i| = 0.90 &lt; 1$. Stable. A modest penalty turned divergence into convergence. If the target $\bar q$ is the Nash output, the penalty is zero at equilibrium: non-invasive.</p>

<h3>Decreasing step sizes</h3>
<p>If learning must settle eventually, use step sizes that shrink over time with</p>
<p>$$\eta_t \to 0, \qquad \sum_t \eta_t = \infty, \qquad \sum_t \eta_t^2 &lt; \infty$$</p>
<p>The first condition removes overshooting; the second makes sure learning still travels far enough; the third controls accumulated noise. $\eta_t = 1/t$ satisfies all three. Stochastic approximation theory (Benaïm 1999) then says the learning path tracks the continuous-time flow. Caution: if the flow itself cycles (zero-sum replicator), decreasing steps make learning track the cycles, not converge. Module 8 explains this in detail.</p>
<p class="key">Regulators and platforms can stabilize learning by redesigning the game: slower information, common-interest components, concave penalties and decreasing step sizes. A penalty $\gamma$ shifts the game Jacobian by $-\gamma I$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Change the game when you cannot change the algorithms.</li>
<li>Remedies: slower updates, shared rewards, caps and taxes, decreasing steps, audits.</li>
<li>A quadratic penalty shifts $H$ to $H - \gamma I$, damping rotation.</li>
<li>Step sizes with $\sum\eta_t = \infty$ and $\sum\eta_t^2 &lt; \infty$ make learning follow the flow.</li></ul></div>`;
