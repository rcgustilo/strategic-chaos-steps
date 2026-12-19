/* Strategic Chaos Steps — second worked example for every lesson, part 1 (Modules 1–7).
   Attached after the first example by course.js. All numbers checked by computer. */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m1l1 = { t: "A market that learns: the cobweb", b: R`<p>Buyers pay $p = 100 - q$ for quantity $q$. Each season, farmers plant $q = s \times p$ based on <b>last</b> season's price. The equilibrium price makes $p = 100 - sp$, so $p^* = 100/(1 + s)$. Start at $p = 60$.</p>
<table class="tbl"><tr><th>Season</th><th>$s = 0.5$: $(q, p)$</th><th>$s = 1$</th><th>$s = 1.5$</th></tr>
<tr><td>1</td><td>(30, 70)</td><td>(60, 40)</td><td>(90, 10)</td></tr>
<tr><td>2</td><td>(35, 65)</td><td>(40, 60)</td><td>(15, 85)</td></tr>
<tr><td>3</td><td>(32.5, 67.5)</td><td>(60, 40)</td><td>(127.5, −27.5)</td></tr>
<tr><td>4</td><td>(33.75, 66.25)</td><td>(40, 60)</td><td>breaks down</td></tr>
<tr><td>Result</td><td>Settles at $p^* = 66.7$</td><td>Cycles forever</td><td>Explodes</td></tr></table>
<p>Each season the price error is multiplied by $-s$. The equilibrium is the same kind of point in all three markets; only the learning (how strongly farmers react) decides whether it is reached.</p>` };

EX2.m1l2 = { t: "One step of the three-part model", b: R`<p><b>Game:</b> Rock–Paper–Scissors, $A = \begin{pmatrix} 0 &amp; -1 &amp; 1 \\ 1 &amp; 0 &amp; -1 \\ -1 &amp; 1 &amp; 0 \end{pmatrix}$. <b>Learning rule:</b> multiplicative weights with $\eta = 0.1$. <b>State:</b> a population mix $x = (0.5, 0.3, 0.2)$.</p>
<ol><li>Payoffs against the mix: $u = Ax = (-0.3 + 0.2,\ 0.5 - 0.2,\ -0.5 + 0.3) = (-0.1, 0.3, -0.2)$.</li>
<li>Weights: $x_i e^{\eta u_i}$ = $0.5e^{-0.01} = 0.4950$, $0.3e^{0.03} = 0.3091$, $0.2e^{-0.02} = 0.1960$.</li>
<li>Normalize (sum 1.0001): new $x = (0.4949, 0.3091, 0.1960)$.</li></ol>
<p>Paper (the best reply to a Rock-heavy mix) grew. Repeating this map $x(t+1) = F(x(t))$ is the dynamical system; changing η or the payoffs changes $F$ and therefore the long-run behaviour.</p>` };

EX2.m1l3 = { t: "A realistic study plan", b: R`<p>The course has 13 modules and 58 lessons. At one lesson per weekday:</p>
<table class="tbl"><tr><th>Phase</th><th>Modules</th><th>Lessons</th><th>Weeks (5 per week)</th></tr>
<tr><td>Foundations</td><td>1–4</td><td>16</td><td>about 3</td></tr>
<tr><td>Core results</td><td>5–8</td><td>18</td><td>about 4</td></tr>
<tr><td>Control, proofs, applications</td><td>9–11</td><td>14</td><td>about 3</td></tr>
<tr><td>Research toolkit</td><td>12–13</td><td>10</td><td>about 2</td></tr></table>
<p>That is roughly 12 weeks, a university term. Add one review day per module (13 days) and you finish in about 3½ months while keeping every lesson's quiz at 100%.</p>` };

EX2.m2l1 = { t: "Finding all equilibria of the Stag Hunt", b: R`<p>Two hunters choose Stag (S) or Hare (H). Payoffs (row, column):</p>
<table class="payoff"><tr><th></th><th>S</th><th>H</th></tr><tr><th>S</th><td>4, 4</td><td>0, 3</td></tr><tr><th>H</th><td>3, 0</td><td>3, 3</td></tr></table>
<ul><li>(S, S): switching to H gives 3 &lt; 4. No one wants to switch: <b>Nash</b>.</li>
<li>(H, H): switching to S gives 0 &lt; 3: <b>Nash</b>.</li>
<li>Mixed: the other hunts stag with probability $p$. Stag pays $4p$, hare pays 3. Indifferent when $p = 0.75$.</li></ul>
<p>Three equilibria. Learning decides which one a group reaches: if players start believing more than 75% will hunt stag, best responses lead to (S, S); otherwise to (H, H).</p>` };

EX2.m2l2 = { t: "The mixed equilibrium of a coordination game with conflict", b: R`<p>Battle of the Sexes: both want to meet, but row prefers A and column prefers B.</p>
<table class="payoff"><tr><th></th><th>A</th><th>B</th></tr><tr><th>A</th><td>2, 1</td><td>0, 0</td></tr><tr><th>B</th><td>0, 0</td><td>1, 2</td></tr></table>
<ul><li>Row plays A with probability $p$. Column is indifferent when $1 \cdot p = 2(1 - p)$, so $p = 2/3$.</li>
<li>Column plays A with probability $q$. Row is indifferent when $2q = 1 \cdot (1 - q)$, so $q = 1/3$.</li>
<li>Each player's expected payoff: row gets $2q = 2/3$, column gets $1 \cdot p = 2/3$.</li></ul>
<p>The mixed point $(2/3, 1/3)$ is a point inside the square of strategy pairs. Both players earn less than in either pure equilibrium (payoffs 1 or 2), which is one reason learning tends to move away from it.</p>` };

EX2.m2l3 = { t: "The Prisoner's Dilemma is a potential game", b: R`<p>Payoffs: (C, C) = (3, 3), (C, D) = (0, 5), (D, C) = (5, 0), (D, D) = (1, 1). Try the potential $\Phi$: CC = 0, DC = 2, CD = 2, DD = 3.</p>
<table class="tbl"><tr><th>Switch</th><th>Gain to the switcher</th><th>Change in Φ</th></tr>
<tr><td>Row: CC → DC</td><td>5 − 3 = 2</td><td>2 − 0 = 2 ✓</td></tr>
<tr><td>Row: CD → DD</td><td>1 − 0 = 1</td><td>3 − 2 = 1 ✓</td></tr>
<tr><td>Column: CC → CD</td><td>5 − 3 = 2</td><td>2 − 0 = 2 ✓</td></tr>
<tr><td>Column: DC → DD</td><td>1 − 0 = 1</td><td>3 − 2 = 1 ✓</td></tr></table>
<p>Every unilateral gain equals the change in Φ, so it is a potential game, and improving moves must end at Φ's maximum, (D, D). "Potential" means learning converges, not that the outcome is good.</p>` };

EX2.m2l4 = { t: "Cournot versus monopoly", b: R`<p>Price $P = 120 - Q$, unit cost $c = 30$, so $a - c = 90$ and $b = 1$.</p>
<ul><li><b>Cournot:</b> best response $q_i = (90 - q_j)/2$, so $q^* = 30$ each, $Q = 60$, $P = 60$, profit $30 \times 30 = 900$ each.</li>
<li><b>Monopoly</b> (one firm or a cartel): $Q = 45$, $P = 75$, profit $45 \times 45 = 2025$, or 1012.5 per firm if split.</li></ul>
<p>Each firm would earn 12.5% more by colluding, but at the cartel output (22.5 each), a firm's best response is $(90 - 22.5)/2 = 33.75$, so the cartel is unstable. This tension is behind the algorithmic-collusion questions of Module 10.</p>` };

EX2.m3l1 = { t: "Turning a flow into a map can create instability", b: R`<p>The flow $\dot x = -0.5x$ always decays: $x(t) = x_0e^{-0.5t}$. A computer (or a learner) updates in steps of size $h$ (Euler's method): $x(t+h) = (1 - 0.5h)\,x(t)$.</p>
<table class="tbl"><tr><th>Step $h$</th><th>Multiplier $1 - 0.5h$</th><th>Behaviour of the map</th></tr>
<tr><td>1</td><td>0.5</td><td>Decays smoothly</td></tr>
<tr><td>3</td><td>−0.5</td><td>Decays with alternating sign</td></tr>
<tr><td>4</td><td>−1</td><td>Flips forever</td></tr>
<tr><td>5</td><td>−1.5</td><td>Explodes</td></tr></table>
<p>The flow is stable, yet the map is stable only for $h &lt; 4$. This is exactly why learning speed matters: a learning rule is a discretized flow, and big steps overshoot.</p>` };

EX2.m3l2 = { t: "Checking a linearization with numbers", b: R`<p>Map $F(x) = 2.5x(1 - x)$. Fixed point: $x^* = 1 - 1/2.5 = 0.6$. Slope: $F'(x^*) = 2.5(1 - 2 \times 0.6) = -0.5$.</p>
<p>Prediction: a small error is multiplied by −0.5 each step. Test with $x = 0.62$ (error +0.02):</p>
<ul><li>$F(0.62) = 2.5 \times 0.62 \times 0.38 = 0.589$: error −0.011 (prediction −0.010).</li>
<li>Next: $F(0.589) = 0.6053$: error +0.0053 (prediction +0.005).</li></ul>
<p>The errors halve and alternate sign, as the slope predicted. Since $|F'| &lt; 1$, the fixed point is stable.</p>` };

EX2.m3l3 = { t: "A fold (saddle-node) bifurcation", b: R`<p>Map $F(x) = x + \mu - x^2$. Fixed points need $\mu - x^2 = 0$, so $x = \pm\sqrt\mu$.</p>
<ul><li>$\mu = -0.04$: no fixed points; $x$ drifts down forever.</li>
<li>$\mu = 0$: one point $x = 0$, slope exactly 1 (the bifurcation).</li>
<li>$\mu = 0.04$: $x = 0.2$ with slope $1 - 2(0.2) = 0.6$ (stable) and $x = -0.2$ with slope 1.4 (unstable).</li></ul>
<p>A stable and an unstable equilibrium are born together. Run backwards, a market losing an equilibrium this way can collapse suddenly with no warning cycles, unlike the flip route.</p>` };

EX2.m3l4 = { t: "Measuring Feigenbaum's constant", b: R`<p>Period-doubling points of the logistic map: $r_1 = 3$, $r_2 = 3.4495$, $r_3 = 3.5441$, $r_4 = 3.5644$.</p>
<table class="tbl"><tr><th>Ratio</th><th>Value</th></tr>
<tr><td>$(r_2 - r_1)/(r_3 - r_2) = 0.4495/0.0946$</td><td>4.75</td></tr>
<tr><td>$(r_3 - r_2)/(r_4 - r_3) = 0.0946/0.0203$</td><td>4.66</td></tr>
<tr><td>Limit</td><td>$\delta = 4.669\ldots$</td></tr></table>
<p>Each doubling comes about 4.67 times sooner than the last, so the cascade ends at a finite value ($r_\infty = 3.5699$). The same constant appears in Cournot learning, since it is the logistic map with $r = 1 + g$.</p>` };

EX2.m3l5 = { t: "Two starts that differ by 0.0001", b: R`<p>Logistic map with $r = 4$, starting at 0.3 and at 0.3001:</p>
<table class="tbl"><tr><th>Step</th><th>From 0.3</th><th>From 0.3001</th><th>Difference</th></tr>
<tr><td>5</td><td>0.0879</td><td>0.0860</td><td>0.002</td></tr>
<tr><td>10</td><td>0.0434</td><td>0.0096</td><td>0.034</td></tr>
<tr><td>15</td><td>0.1770</td><td>0.0000</td><td>0.177</td></tr>
<tr><td>20</td><td>0.9418</td><td>0.0004</td><td>0.941</td></tr></table>
<p>By step 20 the paths are unrelated. The rule is fully deterministic, yet prediction beyond about 15 steps needs impossible accuracy. But both paths stay in [0, 1] and visit it with the same statistics: chaos is unpredictable in detail, not lawless.</p>` };

EX2.m4l1 = { t: "How long can we predict?", b: R`<p>The logistic map at $r = 4$ has $\lambda = \ln 2 = 0.693$: errors double every step on average. An initial error of $10^{-6}$ reaches 0.1 after</p>
<p>$$t = \frac{\ln(0.1/10^{-6})}{0.693} = \frac{11.5}{0.693} \approx 17 \text{ steps}$$</p>
<p>Measuring 1,000 times more accurately ($10^{-9}$) adds only $\ln(1000)/0.693 \approx 10$ steps. The horizon grows with the <b>logarithm</b> of precision: that is the practical meaning of a positive Lyapunov exponent.</p>` };

EX2.m4l2 = { t: "Reading the Cournot bifurcation diagram", b: R`<p>For gradient Cournot learning, $g = \alpha(a - c)$ plays the role of $r - 1$ in the logistic map. Reading the diagram from left to right:</p>
<table class="tbl"><tr><th>$g$</th><th>Long-run outputs</th></tr>
<tr><td>below 2</td><td>One branch: converge to Nash</td></tr>
<tr><td>2 to 2.449</td><td>Two branches: 2-cycle</td></tr>
<tr><td>2.449 to 2.544</td><td>Four branches</td></tr>
<tr><td>about 2.570</td><td>Cascade ends; chaos (bands)</td></tr>
<tr><td>2.828</td><td>Clear gap: period-3 window</td></tr></table>
<p>A vertical slice at any $g$ shows which outputs firms visit in the long run. Gaps inside the chaotic region are periodic windows.</p>` };

EX2.m4l3 = { t: "The 0–1 test on two series", b: R`<p>Take 2,000 points of the logistic map at $r = 3.5$ (a 4-cycle) and at $r = 3.9$ (chaos). The 0–1 test builds a random-walk-like path from the data and checks whether its spread grows with time; $K$ is the correlation between spread and time.</p>
<table class="tbl"><tr><th>Series</th><th>Median $K$ (50 values of $c$)</th><th>Verdict</th></tr>
<tr><td>$r = 3.5$</td><td>0.00</td><td>Regular</td></tr>
<tr><td>$r = 3.9$</td><td>0.99</td><td>Chaotic</td></tr></table>
<p>$K$ near 0 means bounded spread (regular); near 1 means linear growth (chaos). On real data, add noise checks and surrogates before trusting a $K$ near 1.</p>` };

EX2.m4l4 = { t: "Reviewing a weak claim", b: R`<p>A draft says: "Our 150 weekly prices are chaotic because the largest Lyapunov exponent is 0.05."</p>
<table class="tbl"><tr><th>Checklist item</th><th>Problem</th></tr>
<tr><td>Enough data?</td><td>150 points is too few for reliable exponents</td></tr>
<tr><td>Noise ruled out?</td><td>Noisy random data can give small positive estimates</td></tr>
<tr><td>Surrogates?</td><td>None shown</td></tr>
<tr><td>Model-based support?</td><td>No model shows how chaos could arise</td></tr>
<tr><td>Robustness?</td><td>No sensitivity to embedding or parameters</td></tr></table>
<p>A defensible version: "A fitted learning model shows chaos for estimated parameters; the data are consistent with it (0–1 test, surrogates)." Claim what the evidence supports.</p>` };

EX2.m5l1 = { t: "Fictitious play in Matching Pennies", b: R`<p>Row wants to match, column wants to mismatch. Each plays a best response to the other's past frequencies (start: row has seen one column H; column has seen one row T).</p>
<table class="tbl"><tr><th>Round</th><th>Row plays</th><th>Column plays</th></tr>
<tr><td>1</td><td>H</td><td>H</td></tr><tr><td>2–4</td><td>H</td><td>T</td></tr>
<tr><td>5–8</td><td>T</td><td>T</td></tr><tr><td>9–10</td><td>T</td><td>H</td></tr></table>
<p>Play runs around the four cells, H,H → H,T → T,T → T,H, and the runs get longer. The <b>frequencies</b> approach (1/2, 1/2), the mixed equilibrium (Robinson 1951), but actual play keeps cycling.</p>` };

EX2.m5l2 = { t: "Hawk–Dove with replicator dynamics", b: R`<p>Resource value $V = 2$, fight cost $C = 4$. Payoffs: Hawk vs Hawk −1, Hawk vs Dove 2, Dove vs Hawk 0, Dove vs Dove 1. Let $x$ be the share of Hawks; start at $x = 0.2$.</p>
<ul><li>Hawk payoff: $-1(0.2) + 2(0.8) = 1.4$. Dove payoff: $0(0.2) + 1(0.8) = 0.8$.</li>
<li>Average: $0.2(1.4) + 0.8(0.8) = 0.92$.</li>
<li>Rate: $\dot x = x(u_H - \bar u) = 0.2(1.4 - 0.92) = 0.096$: Hawks grow.</li></ul>
<p>Growth stops where payoffs are equal: $-x + 2(1 - x) = 1 - x$, giving $x^* = 0.5 = V/C$, a stable mixed population.</p>` };

EX2.m5l3 = { t: "Softmax sharpness", b: R`<p>Three actions with values $Q = (1, 0.5, 0)$. Softmax probabilities $e^{\beta Q_i}/\sum e^{\beta Q_k}$:</p>
<table class="tbl"><tr><th>β</th><th>Probabilities</th></tr>
<tr><td>0</td><td>(0.333, 0.333, 0.333)</td></tr>
<tr><td>1</td><td>$(2.718, 1.649, 1)/5.367$ = (0.506, 0.307, 0.186)</td></tr>
<tr><td>5</td><td>$(148.4, 12.2, 1)/161.6$ = (0.918, 0.075, 0.006)</td></tr></table>
<p>Higher β exploits more and explores less. In learning dynamics, β acts like a gain: higher gain means sharper responses and, often, less stability (see Module 8).</p>` };

EX2.m5l4 = { t: "A game whose Jacobian spirals", b: R`<p>Payoffs $u_1 = -x^2 + xy$, $u_2 = -y^2 - xy$. Gradients: $\omega = (-2x + y,\ -2y - x)$, so</p>
<p>$$H = \begin{pmatrix} -2 &amp; 1 \\ -1 &amp; -2 \end{pmatrix} = \underbrace{\begin{pmatrix} -2 &amp; 0 \\ 0 &amp; -2 \end{pmatrix}}_{S} + \underbrace{\begin{pmatrix} 0 &amp; 1 \\ -1 &amp; 0 \end{pmatrix}}_{A}$$</p>
<p>Eigenvalues $-2 \pm i$: the flow spirals in. For gradient steps $z \leftarrow z + \eta\,\omega$, the eigenvalues are $1 + \eta(-2 \pm i)$ with size squared $(1 - 2\eta)^2 + \eta^2 = 1 - 4\eta + 5\eta^2$. Stable when this is below 1: $\eta &lt; 0.8$. The rotation part $A$ is what lowers the limit below the $\eta &lt; 1$ that $S$ alone would allow.</p>` };

EX2.m6l1 = { t: "Run lengths in Shapley's game", b: R`<p>Simulating fictitious play in Shapley's game and recording how many rounds each pure profile lasts:</p>
<p>2, 4, 6, 10, 16, 24, 36, 54, 80, 118, 174, 256, 376, 552, 810, 1188, …</p>
<p>Each run is about 1.47 times the previous one (1188/810 = 1.47). Play cycles through six cells forever, with runs growing geometrically, so the empirical frequencies swing around and never settle at the equilibrium (1/3, 1/3, 1/3).</p>` };

EX2.m6l2 = { t: "How fast simultaneous gradient play spirals out", b: R`<p>In $f(x, y) = xy$, each simultaneous gradient step multiplies the distance from equilibrium by $\sqrt{1 + \eta^2}$.</p>
<table class="tbl"><tr><th>η</th><th>Per step</th><th>After 100 steps</th></tr>
<tr><td>0.1</td><td>× 1.005</td><td>× $1.01^{50}$ = 1.64</td></tr>
<tr><td>0.05</td><td>× 1.00125</td><td>× 1.13 (and × 3.5 after 1,000 steps)</td></tr></table>
<p>Smaller steps slow the divergence but never stop it: the continuous flow circles, and every discrete step adds a little outward push.</p>` };

EX2.m6l3 = { t: "Conservative versus dissipative learning", b: R`<p>In the Sato–Akiyama–Farmer model, the tie payoffs $\varepsilon_x$ and $\varepsilon_y$ decide the character of the dynamics.</p>
<table class="tbl"><tr><th>Case</th><th>Lyapunov exponents</th><th>Character</th></tr>
<tr><td>$\varepsilon_x + \varepsilon_y = 0$ (e.g. 0.5, −0.5)</td><td>Come in ± pairs, sum 0</td><td>Conservative (Hamiltonian): chaos and tori mixed</td></tr>
<tr><td>Both negative</td><td>Sum negative</td><td>Dissipative: settles toward an attractor</td></tr>
<tr><td>$\varepsilon_x = \varepsilon_y = 0$</td><td>All 0</td><td>Pure rotation, regular orbits</td></tr></table>
<p>With $\varepsilon_x = -\varepsilon_y$, some starting points give chaotic orbits (positive $\lambda_1$) and others regular ones, as in the standard map.</p>` };

EX2.m6l4 = { t: "How many pure equilibria does a random game have?", b: R`<p>In an $N \times N$ game with random continuous payoffs, a cell is a pure Nash equilibrium if the row entry is the best in its column (probability $1/N$) and the column entry is the best in its row (probability $1/N$). With $N^2$ cells:</p>
<p>$$E[\#\text{pure NE}] = N^2 \times \frac1N \times \frac1N = 1$$</p>
<p>So on average there is one pure equilibrium, but for large $N$ there is about a 37% chance ($1/e$) of none at all. Learning has no "nearby" pure equilibrium to settle on, one reason complicated games often show cycles and chaos (Galla and Farmer 2013).</p>` };

EX2.m6l5 = { t: "Using the map on four cases", b: R`<table class="tbl"><tr><th>Situation</th><th>Game type</th><th>Prediction</th></tr>
<tr><td>Commuters choosing routes, small steps</td><td>Potential</td><td>Converges</td></tr>
<tr><td>Two pricing bots, aggressive updates</td><td>Cournot-like, large $g$</td><td>Cycles or chaos</td></tr>
<tr><td>GAN with plain gradient steps</td><td>Zero-sum</td><td>Rotation, possible divergence; use optimism</td></tr>
<tr><td>Ten agents, many actions, long memory</td><td>Complicated competitive game</td><td>Chaos likely</td></tr></table>
<p>The map gives a first guess; stability analysis confirms it.</p>` };

EX2.m7l1 = { t: "One learning step with numbers", b: R`<p>Let $a - c = 90$, $b = 1$, $\alpha = 0.02$ (so $g = 1.8$). Start at $q = (20, 40)$.</p>
<ul><li>Firm 1: marginal profit $90 - 2(20) - 40 = 10$; new $q_1 = 20 + 0.02 \times 20 \times 10 = 24$.</li>
<li>Firm 2: marginal profit $90 - 2(40) - 20 = -10$; new $q_2 = 40 + 0.02 \times 40 \times (-10) = 32$.</li></ul>
<p>Both move toward the Nash output 30. Note the $\alpha q_i$ factor: bigger firms adjust in bigger absolute steps.</p>` };

EX2.m7l2 = { t: "Eigenvalues for two learning speeds", b: R`<p>The eigenvalues are $1 - g$ (both firms moving together) and $1 - g/3$ (firms moving oppositely).</p>
<table class="tbl"><tr><th>$g$</th><th>$1 - g$</th><th>$1 - g/3$</th><th>Verdict</th></tr>
<tr><td>1.8</td><td>−0.8</td><td>0.4</td><td>Stable; total output oscillates slowly into place</td></tr>
<tr><td>2.4</td><td>−1.4</td><td>0.2</td><td>Unstable: total output flips and grows</td></tr></table>
<p>The "together" mode loses stability first, at $g = 2$, so instability shows up as both firms over- and under-producing in step.</p>` };
