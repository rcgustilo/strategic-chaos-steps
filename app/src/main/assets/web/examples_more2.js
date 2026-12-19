/* Strategic Chaos Steps — second worked example for every lesson, part 2 (Modules 7, 9, 10, 12). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m7l3 = { t: "The cascade in Cournot units", b: R`<p>Because gradient Cournot learning on the diagonal is the logistic map with $r = 1 + g$, every logistic landmark has a Cournot value:</p>
<table class="tbl"><tr><th>Event</th><th>Logistic $r$</th><th>Cournot $g$</th></tr>
<tr><td>First flip (period 2)</td><td>3</td><td>2</td></tr>
<tr><td>Period 4</td><td>3.4495</td><td>2.4495</td></tr>
<tr><td>Period 8</td><td>3.5441</td><td>2.5441</td></tr>
<tr><td>End of cascade (chaos)</td><td>3.5699</td><td>2.5699</td></tr>
<tr><td>Period-3 window</td><td>3.8284</td><td>2.8284</td></tr></table>
<p>The step from stable to chaotic is short: learning only 28% faster than the first flip already gives chaos.</p>` };

EX2.m7l4 = { t: "What firms actually produce in a 2-cycle", b: R`<p>Normalize $a - c = 1$, $b = 1$, so Nash output is $q^* = 1/3 = 0.333$ each. Simulating with $g = 2.2$ after a long transient gives outputs alternating</p>
<p>$$0.388 \to 0.249 \to 0.388 \to 0.249 \ldots$$</p>
<p>for both firms. Total output swings between 0.776 and 0.497 around the Nash total 0.667, and price swings with it. At $g = 2.5$ the outputs visit four values: 0.408, 0.179, 0.386, 0.234. A manager sees "boom and bust" years caused by nothing but the learning rule.</p>` };

EX2.m7l5 = { t: "Estimating α from two observations", b: R`<p>A firm produced 30 units when its estimated marginal profit was 10, and next period it produced 33. From $q(t+1) - q(t) = \alpha\,q(t)\,\partial\pi/\partial q$:</p>
<p>$$\alpha = \frac{33 - 30}{30 \times 10} = 0.01$$</p>
<p>With $a - c = 90$: $g = \alpha(a - c) = 0.9$, well below 2, so this market should converge. In practice, estimate α by regression over many periods and report its confidence interval; if the interval reaches past $g = 2$, say so.</p>` };

EX2.m8l1 = { t: "Feedback gain in a learning loop", b: R`<p>With $g = 2.4$ the together mode is $z(t+1) = -1.4\,z(t)$: unstable. Add inertia κ (keep a share κ of the old output):</p>
<p>$$z(t+1) = \big[(1 - \kappa)(-1.4) + \kappa\big]z(t) = (-1.4 + 2.4\kappa)\,z(t)$$</p>
<p>Stable when $|-1.4 + 2.4\kappa| &lt; 1$, i.e. $\kappa &gt; 0.167$ (and $\kappa &lt; 1$). With $\kappa = 0.3$: multiplier $-0.68$, stable. This is a controller: κ is the gain, the learning rule is the plant.</p>` };

EX2.m8l2 = { t: "The fastest inertia", b: R`<p>For $g = 3$, the inertia eigenvalues are $(1 - \kappa)(1 - g) + \kappa$ and $(1 - \kappa)(1 - g/3) + \kappa$.</p>
<table class="tbl"><tr><th>κ</th><th>Together mode</th><th>Opposite mode</th><th>Slowest decay</th></tr>
<tr><td>0.4</td><td>−0.8</td><td>0.4</td><td>0.8</td></tr>
<tr><td>0.5</td><td>−0.5</td><td>0.5</td><td>0.5</td></tr>
<tr><td>0.7</td><td>0.1</td><td>0.7</td><td>0.7</td></tr></table>
<p>κ = 0.5 balances the two modes, so errors shrink fastest (by half each step). More inertia is not always better: too much makes the opposite mode slow.</p>` };

EX2.m8l3 = { t: "Delayed feedback on the logistic map", b: R`<p>At $r = 3.7$ the fixed point $x^* = 0.730$ is unstable (slope −1.7). Add $u = K(x_t - x_{t-1})$. Near $x^*$:</p>
<p>$$z_{t+1} = (K - 1.7)\,z_t - K\,z_{t-1} \;\Rightarrow\; \lambda^2 - (K - 1.7)\lambda + K = 0$$</p>
<p>The Jury conditions give $|K| &lt; 1$ and $2K - 0.7 &gt; 0$, so $0.35 &lt; K &lt; 1$. With $K = 0.6$: $\lambda^2 + 1.1\lambda + 0.6 = 0$, complex roots of size $\sqrt{0.6} = 0.77$: stable. The control signal vanishes once $x$ sits at $x^*$, so the equilibrium itself is unchanged.</p>` };

EX2.m8l4 = { t: "Comparing fixes for the bilinear game", b: R`<p>For $f = xy$, the spectral radius (worst error multiplier per step):</p>
<table class="tbl"><tr><th>Method</th><th>η = 0.1</th><th>η = 0.3</th></tr>
<tr><td>Simultaneous gradient</td><td>1.005 (diverges)</td><td>1.044 (diverges)</td></tr>
<tr><td>Extragradient</td><td>0.995</td><td>0.958</td></tr>
<tr><td>Optimistic gradient</td><td>0.995</td><td>0.949</td></tr></table>
<p>Both fixes converge, and both converge faster with larger steps here (within their limits). Optimism needs one gradient per step (it reuses the last), extragradient needs two.</p>` };

EX2.m8l5 = { t: "A speed limit as game design", b: R`<p>A platform limits how much a seller can change output each period, which halves the effective learning rate. A market at $g = 2.6$ (chaotic) becomes $g = 1.3$:</p>
<ul><li>Eigenvalues $1 - 1.3 = -0.3$ and $1 - 1.3/3 = 0.567$: stable.</li>
<li>The equilibrium (30 each, in the earlier example) is unchanged; only the path to it changes.</li></ul>
<p>Design changes either the equilibrium (taxes, prices, rewards) or the dynamics (speed, information, timing). Good design checks both.</p>` };

EX2.m9l1 = { t: "Power control that converges", b: R`<p>Two links, own gain 1, cross gain 0.1, noise 0.01, target SINR $\gamma = 2$. Foschini–Miljanic: $p_i \leftarrow (\gamma/\text{SINR}_i)\,p_i$.</p>
<ul><li>Normalized interference matrix $F = \gamma\begin{pmatrix} 0 &amp; 0.1 \\ 0.1 &amp; 0 \end{pmatrix}$; spectral radius 0.2 &lt; 1: feasible, converges.</li>
<li>Fixed point: $p^* = 0.02/(1 - 0.2) = 0.025$ each.</li>
<li>Check: SINR $= 0.025/(0.01 + 0.1 \times 0.025) = 0.025/0.0125 = 2$ ✓.</li></ul>
<p>If cross gains grew to 0.6, the radius would be 1.2: no power levels can meet the target, and powers climb without bound.</p>` };

EX2.m9l2 = { t: "Measuring collusion", b: R`<p>Researchers use the profit gain index</p>
<p>$$\Delta = \frac{\pi - \pi_{\text{Nash}}}{\pi_{\text{monopoly}} - \pi_{\text{Nash}}}$$</p>
<p>If learning bots earn 0.25 per period, Nash gives 0.20 and monopoly 0.30, then $\Delta = 0.05/0.10 = 0.5$: halfway to full collusion. $\Delta = 0$ is competitive, 1 is a perfect cartel. Report Δ with its spread across runs, since learning outcomes vary.</p>` };

EX2.m9l3 = { t: "A one-dimensional GAN that spirals out", b: R`<p>The "Dirac GAN" reduces to $f(\theta, \psi) = \theta\psi$: generator parameter θ, discriminator parameter ψ. Simultaneous gradient steps multiply the distance to equilibrium by $\sqrt{1 + \eta^2}$ per step.</p>
<p>With $\eta = 0.05$ the factor per step is $\sqrt{1.0025} \approx 1.00125$, so after 1,000 steps the distance has grown by $1.0025^{500} \approx 3.5$; after 4,000 steps, by about 150. Training "explodes" slowly even with a tiny learning rate. Optimistic Adam or extragradient (Module 9) fixes this toy case, and the same fixes help real GANs.</p>` };

EX2.m9l4 = { t: "Visitor numbers near carrying capacity", b: R`<p>Visitors adjust to crowding: $V(t+1) = V + \alpha V(1 - V/K)$ with capacity $K = 10{,}000$, starting at 2,000.</p>
<table class="tbl"><tr><th>Season</th><th>α = 1.5</th><th>α = 2.6</th></tr>
<tr><td>1</td><td>4,400</td><td>6,160</td></tr><tr><td>2</td><td>8,096</td><td>12,310</td></tr>
<tr><td>3</td><td>10,408</td><td>4,916</td></tr><tr><td>4</td><td>9,771</td><td>11,414</td></tr>
<tr><td>5</td><td>10,107</td><td>7,217</td></tr><tr><td>8</td><td>9,986</td><td>10,998</td></tr></table>
<p>With moderate reaction (α = 1.5) visitors settle at capacity; with strong reaction (α = 2.6, beyond the limit 2) arrivals swing chaotically, overshooting capacity by up to 24%. Slowing reactions (booking caps, smoothed pricing) is a control lever.</p>` };

EX2.m9l5 = { t: "Effort in a graded contest", b: R`<p>Two students; grade share $e_i/(e_1 + e_2)$, effort cost $c\,e_i$. Setting $\partial u_i/\partial e_i = e_j/(e_1 + e_2)^2 - c = 0$ with $e_1 = e_2$ gives $e^* = 1/(4c)$.</p>
<ul><li>$c = 0.25$: $e^* = 1$ each, and each gets half the grade.</li>
<li>Relative grading makes the game partly zero-sum: one student's gain is the other's loss.</li></ul>
<p>If students adjust effort by large steps in response to last term's results, the same overshooting analysis applies; absolute grading (a common-interest component) reduces it.</p>` };

EX2.m10l1 = { t: "The workflow on one project", b: R`<table class="tbl"><tr><th>Step</th><th>Example choice (tourism destinations)</th></tr>
<tr><td>1. Question</td><td>Can competing resorts' learning about prices cause visitor cycles?</td></tr>
<tr><td>2. Game</td><td>Two-destination price game with congestion</td></tr>
<tr><td>3. Learning rule</td><td>Gradient price adjustment with speed α</td></tr>
<tr><td>4. Analysis</td><td>Fixed point, Jacobian, flip threshold in α</td></tr>
<tr><td>5. Numerics</td><td>Bifurcation diagram, Lyapunov exponent, basin map</td></tr>
<tr><td>6. Data</td><td>Calibrate demand from visitor statistics</td></tr>
<tr><td>7. Policy</td><td>Which speed or inertia keeps the market stable?</td></tr></table>` };

EX2.m10l2 = { t: "Adding a Lyapunov exponent to the code", b: R`<p>Extend the Cournot simulation with the derivative of the diagonal map $s \mapsto s + g\,s(1 - 3s)$ (normalized):</p>
<pre class="code">import numpy as np
def lyap(g, s=0.3, burn=2000, n=20000):
    for _ in range(burn):
        s = s + g*s*(1 - 3*s)
    total = 0.0
    for _ in range(n):
        total += np.log(abs(1 + g*(1 - 6*s)))
        s = s + g*s*(1 - 3*s)
    return total/n

for g in [1.8, 2.2, 2.5, 2.7]:
    print(g, round(lyap(g), 3))</pre>
<p>Expected signs: negative for 1.8, 2.2 and 2.5 (periodic), positive (about +0.35) for 2.7. The derivative $1 + g(1 - 6s)$ comes from differentiating the update.</p>` };

EX2.m10l3 = { t: "A page budget for a 12-page survey", b: R`<table class="tbl"><tr><th>Section</th><th>Pages</th></tr>
<tr><td>Introduction and contributions</td><td>1</td></tr>
<tr><td>Background: games and dynamics</td><td>1.5</td></tr>
<tr><td>Taxonomy of learning rules</td><td>1.5</td></tr>
<tr><td>Non-convergence results</td><td>2</td></tr>
<tr><td>Chaos results and measurement</td><td>2</td></tr>
<tr><td>Control and stabilization</td><td>1.5</td></tr>
<tr><td>Applications</td><td>1</td></tr>
<tr><td>Open problems, conclusion, AI-use disclosure</td><td>1</td></tr>
<tr><td>References</td><td>0.5–1 (often extra pages)</td></tr></table>
<p>Write the taxonomy table first; it organizes everything else.</p>` };

EX2.m10l4 = { t: "A two-year niche plan", b: R`<table class="tbl"><tr><th>Period</th><th>Output</th></tr>
<tr><td>Months 1–6</td><td>Survey paper submitted; open-source toolbox v0.1</td></tr>
<tr><td>Months 7–12</td><td>Method paper (new stabilizing algorithm); one conference talk</td></tr>
<tr><td>Months 13–18</td><td>Application paper with real data; toolbox v1.0 with DOI</td></tr>
<tr><td>Months 19–24</td><td>Special session or workshop proposal; student theses on the topic</td></tr></table>
<p>Each output cites and feeds the others: the survey defines the area, the toolbox makes your methods the default, and applications show impact.</p>` };

EX2.m10l5 = { t: "From open problem to project", b: R`<p><b>Open problem:</b> how do delays and network structure together affect chaos in learning?</p>
<ul><li><b>Model:</b> network Cournot (Module 8) with delay $d$.</li>
<li><b>First result:</b> combine the two thresholds: stability needs $2 + \delta\mu_{\min} &gt; 0$ and a delay-reduced speed limit.</li>
<li><b>Numerics:</b> two-parameter charts in (speed, delay) for rings, complete and bipartite graphs.</li>
<li><b>Contribution:</b> a design rule linking network spectrum, delay and safe learning speed.</li></ul>` };

EX2.m10l6 = { t: "A first reading path", b: R`<p>Start with three items from the library, in this order:</p>
<ol><li>A survey of learning in games for the big picture of what converges.</li>
<li>Sato, Akiyama and Farmer (2002) for chaos in simple learning.</li>
<li>Mertikopoulos, Papadimitriou and Piliouras (2018) for cycles in adversarial learning.</li></ol>
<p>For each, write five lines: question, model, method, main result, open issue. After ten papers, these notes become your survey's related-work table.</p>` };
