/* Strategic Chaos Steps — full lectures, part 5 (Module 10: applications; Module 12: research toolkit).
   Lesson m10l6 (reference library) keeps its original full text. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m9l1 = R`
<h3>Radios that learn against each other</h3>
<p>Wireless resource allocation is a natural learning game: each radio adapts its power, channel or rate from what it measures, and interference couples everyone (see Han et al. 2012; Lasaulce and Tembine 2011). A phone that raises its power improves its own signal but adds interference for its neighbours, who then raise theirs.</p>
<p>The key measure is the <b>SINR</b> (signal-to-interference-plus-noise ratio): useful signal power divided by interference plus noise. A target SINR $\gamma$ guarantees a data rate.</p>

<h3>Target-SINR power control</h3>
<p>Foschini and Miljanic (1993) proposed that each transmitter scale its power by the ratio of target to measured SINR:</p>
<p>$$p_i(t+1) = \frac{\gamma}{\text{SINR}_i(t)}\,p_i(t)$$</p>
<p>If the SINR is half the target, double the power; if it is twice the target, halve it. This converges whenever the target is feasible. Practical systems often add a gain $\beta$ to speed things up:</p>
<p>$$p_i(t+1) = (1 - \beta)p_i + \beta\,\frac{\gamma}{\text{SINR}_i}\,p_i$$</p>
<p>$\beta = 1$ is the original rule; $\beta &lt; 1$ adds inertia; $\beta &gt; 1$ over-corrects.</p>

<h3>Step by step: two symmetric links</h3>
<ol><li>Normalize own-link gains to 1 and noise to $N$; the cross-gain (how much each link interferes with the other) is $g$. Then $\text{SINR}_1 = p_1/(gp_2 + N)$.</li>
<li>Substitute: $\frac{\gamma}{\text{SINR}_1}p_1 = \gamma(gp_2 + N)$. So the update is $p_1' = (1 - \beta)p_1 + \beta\gamma(gp_2 + N)$. It is linear!</li>
<li>Fixed point with $p_1 = p_2 = p^*$: $p^* = \gamma(gp^* + N)$, so $p^* = \frac{\gamma N}{1 - \gamma g}$. It is positive only if $\gamma g &lt; 1$: the <b>feasibility condition</b>.</li>
<li>The update matrix is $\begin{pmatrix} 1 - \beta &amp; \beta\gamma g \\ \beta\gamma g &amp; 1 - \beta \end{pmatrix}$, with eigenvalues $1 - \beta \pm \beta\gamma g$.</li>
<li>The binding one is $1 - \beta - \beta\gamma g &gt; -1$, giving</li></ol>
<p>$$\beta &lt; \frac{2}{1 + \gamma g}$$</p>
<p><b>The simulator's defaults:</b> $\gamma = 3$ (about 4.8 dB), $g = 0.08$, $N = 0.1$. Then $\gamma g = 0.24 &lt; 1$ (feasible), $p^* = 0.3/0.76 \approx 0.395$, and stability needs $\beta &lt; 2/1.24 \approx 1.61$.</p>
<table class="tbl"><tr><th>Gain $\beta$</th><th>Eigenvalues $1 - \beta \pm 0.24\beta$</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>0.62, 0.38</td><td>Smooth convergence</td></tr>
<tr><td>1.0</td><td>0.24, −0.24</td><td>Fast convergence (original rule)</td></tr>
<tr><td>1.5</td><td>−0.14, −0.86</td><td>Converges with oscillation</td></tr>
<tr><td>1.7</td><td>−0.29, −1.11</td><td>Unstable: power oscillations</td></tr></table>
<p>Too aggressive a gain produces power oscillations (a flip bifurcation): the same overshooting mechanism as Cournot learning, in a completely different technology.</p>

<h3>Beyond the linear case</h3>
<p>With rate-based utilities (for example $\log(1 + \text{SINR}) - c\,p$), many users, channel selection, or Q-learning radios, the update becomes nonlinear and the door opens to cycles and chaos. This is a rich and under-explored research area, ideal for engineers who know both wireless systems and dynamics.</p>
<p class="key">Wireless power control is a learning game. With gain $\beta$, two symmetric links are stable only if $\beta &lt; 2/(1 + \gamma g)$; above that, powers oscillate.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Foschini–Miljanic: $p_i \leftarrow \frac{\gamma}{\text{SINR}_i}p_i$.</li>
<li>Feasibility $\gamma g &lt; 1$; equilibrium $p^* = \gamma N/(1 - \gamma g)$.</li>
<li>Gain-relaxed rule stable iff $\beta &lt; 2/(1 + \gamma g)$.</li>
<li>Nonlinear utilities and many users can produce cycles and chaos.</li></ul></div>`;

LECTURES.m9l2 = R`
<h3>When algorithms set prices</h3>
<p>Online sellers increasingly let algorithms set prices: airlines, ride-hailing, e-commerce marketplaces, gasoline stations, hotels. Each algorithm learns from its own sales and revenue, and every competitor is doing the same. The result is a learning game played by machines.</p>

<h3>The Calvano experiment</h3>
<p>Calvano, Calzolari, Denicolò and Pastorello (2020, American Economic Review) let independent Q-learning agents set prices in a simulated repeated oligopoly. Each agent saw only past prices and its own profits. The findings:</p>
<ul><li>Without communicating, the agents learned to charge prices <b>above</b> the competitive level, typically capturing a large share of the gap between competitive and monopoly profits.</li>
<li>When one agent was forced to cut its price, the others responded with a temporary price war, then gradually returned to high prices: punishment strategies like grim trigger, discovered by trial and error.</li>
<li>The outcome depended on the learning rate and exploration schedule: these are bifurcation parameters.</li></ul>

<h3>Price cycles in practice</h3>
<p><b>Edgeworth cycles</b> are a common pattern in gasoline markets: prices are undercut step by step (each station shaving a little below its rival), until margins vanish; then one station jumps the price back up, others follow, and the cycle restarts. In a learning model, this appears as a stable limit cycle rather than convergence.</p>
<table class="tbl"><tr><th>Week</th><th>Station A</th><th>Station B</th><th>Phase</th></tr>
<tr><td>1</td><td>₱70</td><td>₱69.5</td><td>Undercutting</td></tr>
<tr><td>2</td><td>₱69</td><td>₱68.5</td><td>Undercutting</td></tr>
<tr><td>3</td><td>₱68</td><td>₱67.5</td><td>Margins nearly gone</td></tr>
<tr><td>4</td><td>₱70.5</td><td>₱67.5</td><td>A "relents" and jumps</td></tr>
<tr><td>5</td><td>₱70</td><td>₱70</td><td>B follows; cycle restarts</td></tr></table>

<h3>Questions for this field</h3>
<ol><li>When does learning converge to collusive, competitive or cycling prices?</li>
<li>How do learning speed, exploration rate and memory change the outcome (bifurcation analysis)?</li>
<li>Can regulators detect algorithmic collusion from price time series using dynamical tools (return maps, Lyapunov exponents, symmetry of cycles)?</li>
<li>What control (audits, mandated exploration, limits on how often prices can change) moves the system to competitive outcomes?</li></ol>
<p><b>A paper idea.</b> Run Q-learning pricing agents; sweep the exploration and learning rates on a grid; classify each run as competitive, collusive, cycling or chaotic; draw the resulting "phase diagram". Pair it with a mean-field ODE analysis (the Q-learning dynamics of Module 5) that predicts the boundaries. This combines simulation, dynamical analysis and policy relevance.</p>
<p class="key">Pricing algorithms that learn against each other can collude tacitly, cycle or behave erratically. The learning parameters act as bifurcation parameters, and regulators can treat them as control knobs.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Calvano et al. (2020): Q-learning agents learned supra-competitive prices with punishments.</li>
<li>Edgeworth price cycles are learning limit cycles.</li>
<li>Learning rate, exploration and memory decide competitive vs collusive vs cyclic outcomes.</li>
<li>Phase diagrams plus mean-field analysis make strong papers.</li></ul></div>`;

LECTURES.m9l3 = R`
<h3>AI is full of games</h3>
<p>Many modern AI systems are not single optimizers but several learners pursuing different objectives at once. That makes them games, and their training is learning dynamics.</p>

<h3>GANs: a min–max game</h3>
<p>A generative adversarial network has a <b>generator</b> $G$ (makes fake samples) and a <b>discriminator</b> $D$ (tells real from fake):</p>
<p>$$\min_G\max_D\ \mathbb{E}_x\big[\log D(x)\big] + \mathbb{E}_z\big[\log\big(1 - D(G(z))\big)\big]$$</p>
<p>$D$ wants to output 1 on real data $x$ and 0 on fakes $G(z)$; $G$ wants to fool $D$. Training updates both by gradient steps at the same time: simultaneous gradient play in a zero-sum game.</p>
<p><b>Why training oscillates.</b> Mescheder et al. (2018) analysed the simplest case ("Dirac GAN"): real data is a single point at 0, the generator outputs the point $\theta$, the discriminator is $D(x) = \text{sigmoid}(\psi x)$. Near the equilibrium $(\theta, \psi) = (0, 0)$ the game Jacobian is purely rotational, with eigenvalues $\pm i\,c$ for a constant $c$. By Module 5, simultaneous gradient steps then spiral outward for every learning rate: the generator's output circles around the real data and drifts away. Fixes come straight from this course: gradient penalties (the concavity shift $H - \gamma I$, Module 9), optimistic or extragradient updates, and two-timescale learning rates.</p>

<h3>Multi-agent reinforcement learning</h3>
<p>When several agents learn at once, each agent's environment includes the others, so it keeps changing (non-stationarity). Standard single-agent convergence guarantees no longer apply. Evolutionary game theory gives the <b>mean-field dynamics</b> of these learners: Boltzmann Q-learning follows replicator-plus-entropy dynamics (Module 5), so we can predict cycles and chaos (Bloembergen et al. 2015, a survey).</p>

<h3>Differentiable games</h3>
<p>Balduzzi et al. (2018) split the game Jacobian into a potential part (symmetric) and a Hamiltonian part (antisymmetric) and proposed <b>symplectic gradient adjustment</b>: add a correction $\lambda A^\top\omega$ that steers along the rotation toward the equilibrium. In the pure-rotation game $f = xy$, this turns circling into convergence.</p>

<h3>Interacting AI agents in the economy</h3>
<ul><li>Trading bots learning from each other's order flow.</li>
<li>Recommender systems and users adapting to each other (feedback loops in what is shown and clicked).</li>
<li>Large language model agents that negotiate, bid or set prices on behalf of people.</li></ul>
<table class="tbl"><tr><th>AI setting</th><th>Game type</th><th>Typical learning problem</th><th>Tool from this course</th></tr>
<tr><td>GAN training</td><td>Zero-sum</td><td>Oscillation, mode collapse</td><td>Optimism, extragradient, penalties</td></tr>
<tr><td>Self-play RL</td><td>Zero-sum or general</td><td>Cycling strategies</td><td>Averaging, regret methods</td></tr>
<tr><td>Cooperative MARL</td><td>Potential-like</td><td>Slow coordination, poor equilibria</td><td>Potential analysis, step size</td></tr>
<tr><td>Pricing bots</td><td>General-sum</td><td>Collusion, cycles</td><td>Bifurcation maps, mechanism design</td></tr></table>
<p class="key">More and more AI systems learn against each other. Training one model is only half the story; explaining and controlling what happens when AI systems interact is exactly what this course teaches.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>GANs are min–max games; rotational Jacobians make simultaneous gradient training oscillate.</li>
<li>Multi-agent RL is non-stationary; replicator-type mean-field models predict its dynamics.</li>
<li>Symplectic gradient adjustment and optimism correct for rotation.</li>
<li>Interacting AI agents in markets raise the same convergence questions.</li></ul></div>`;

LECTURES.m9l4 = R`
<h3>Destinations that compete and cooperate</h3>
<p>Neighbouring islands, resorts or provinces compete for visitors but also share airports, roads, promotion budgets and the environment. This mix is called <b>coopetition</b>. Destinations adjust capacity, prices and marketing season by season based on observed arrivals and revenue: a learning game.</p>

<h3>A simple model</h3>
<p>Destination $i$ chooses an effort level $e_i$ (marketing, capacity). Visitor value depends on both destinations' efforts, and congestion near the carrying capacity reduces satisfaction. If each destination adjusts effort by a gradient rule,</p>
<p>$$e_i(t+1) = e_i + \alpha\,e_i\,\frac{\partial V_i}{\partial e_i}$$</p>
<p>you get the same structure as the Cournot model.</p>
<p><b>Example.</b> Let $V_i = e_i\big(A - B(e_i + e_j)\big) - k e_i$: value per unit of effort falls as total effort rises (crowding), and effort costs $k$. This is exactly Cournot with $a - c \to A - k$ and $b \to B$. With $A = 50$, $k = 10$, $B = 1$: equilibrium effort $(A - k)/(3B) = 13.3$ each, and the learning is stable only if $\alpha(A - k) &lt; 2$, i.e. $\alpha &lt; 0.05$. Faster reaction gives boom–bust seasons: over-investment one year, cuts the next.</p>

<h3>Adding cooperation</h3>
<p>Shared promotion adds a common-interest term, for example $+\,s\,e_j$ in $V_i$ (each destination benefits from the other's marketing of the region). This adds a <b>potential-like</b> component to the game. From Module 6, such components favour convergence. A research question: how much cooperation $s$ is needed to stabilize learning at a given reaction speed?</p>

<h3>Estimation and control: Kalman filter + MPC</h3>
<p>Real destinations do not observe true demand; arrivals are noisy and seasonal. A control layer can help:</p>
<ul><li>A <b>Kalman filter</b> estimates the hidden state (true demand, trend, seasonal level) from noisy arrival counts.</li>
<li><b>Model predictive control (MPC)</b> chooses capacity or marketing over a horizon while respecting carrying capacity limits.</li></ul>
<p>The combination replaces naive gradient reaction with forecasting and constraint-aware planning. A natural paper: show that the estimator–controller suppresses the oscillations that naive learning produces, at the same equilibrium.</p>

<h3>Seasonal forcing</h3>
<p>Tourism has strong seasons (dry and wet seasons, holidays, monsoon or khareef seasons). Seasonality acts like periodic forcing of the learning dynamics. From chaos theory (Chaos Theory Steps, Module 7), a forced oscillator can lock to the season, oscillate at multiples of it, or become chaotic. Learning destinations under seasonal demand are therefore a natural setting for mode locking and forced chaos.</p>

<h3>Data first</h3>
<p>Before claiming chaos in tourism, test arrival series (for example, Boracay monthly arrivals) with the tools of Module 4: return maps, embedding, Lyapunov estimates and surrogate data. Remove known seasonality first, and be modest with short series.</p>
<p class="key">Destination competition maps onto Cournot learning: a stability threshold on the adjustment speed, period doubling and possible chaotic seasons. Cooperation and Kalman filter + MPC control are stabilizing levers.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Destination effort learning has the Cournot structure: stable iff $\alpha(A - k) &lt; 2$ in the linear model.</li>
<li>Shared promotion adds a potential-like, stabilizing component.</li>
<li>Kalman filter + MPC estimates demand and respects carrying capacity.</li>
<li>Seasonality is periodic forcing; test data carefully before claiming chaos.</li></ul></div>`;

LECTURES.m9l5 = R`
<h3>Adaptive people, adaptive rules</h3>
<p>Classrooms and workplaces are full of adaptive agents. Students adapt to grading rules; teachers adapt rules to student behaviour; employees adapt to promotion criteria. These are learning games, and the same questions apply: do they settle, cycle, or behave erratically?</p>

<h3>Peer evaluation</h3>
<p>In group projects, students rate each other. Each learns how others grade and adjusts: some inflate (to be liked), some deflate (to look better by comparison). If ratings are normalized within a group, a student who rates others harshly raises their own relative score: a competitive incentive.</p>
<p><b>Learning model.</b> Let $h$ be the average harshness. Each round students move toward the harshness that maximizes their relative standing, with speed $\alpha$. With a strong incentive and fast adjustment, the class can overshoot: harsh one term, lenient the next (a 2-cycle of grading norms). Mechanisms that reward agreement with the group consensus (a common-interest component) stabilize honest grading.</p>

<h3>Effort and grading policies</h3>
<p>Students choose effort given the grading rule; the teacher adjusts difficulty given observed performance. If the teacher reacts strongly ("last term was too easy, make this term much harder"), the system can oscillate: hard term → low effort or low scores → easy term → complacency → hard term. Inertia (changing the rule only partly each term) is the Module 9 fix.</p>
<table class="tbl"><tr><th>Teacher's reaction $\kappa$ to last term's average</th><th>Pattern of difficulty</th></tr>
<tr><td>Small</td><td>Settles at a stable level</td></tr>
<tr><td>Medium</td><td>Damped oscillation</td></tr>
<tr><td>Large</td><td>Alternating hard and easy terms</td></tr></table>

<h3>Promotion tournaments</h3>
<p>Employees compete for promotions by effort and sometimes sabotage; firms adjust promotion rules to observed behaviour. Learning dynamics can explain cycles of over-competition and burnout, followed by rule changes, followed by complacency.</p>

<h3>Method</h3>
<ol><li>Write the game (payoffs), as simply as possible.</li>
<li>Choose a plausible learning rule (fictitious play, reinforcement learning, gradient adjustment).</li>
<li>Derive the Jacobian at the equilibrium and the stability threshold.</li>
<li>Simulate beyond the threshold.</li>
<li>Ask the design question of Module 9: which rule makes good behaviour <b>stable</b>, not just an equilibrium?</li></ol>
<p class="key">Education and organizations are learning games between people and rules. Strong reactions to last period's outcomes can create cycles; inertia and common-interest components make good behaviour stable.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Peer grading can cycle between harsh and lenient norms.</li>
<li>Teachers and students adapting to each other can oscillate.</li>
<li>Promotion rules and effort can cycle between over-competition and complacency.</li>
<li>Design rules that make desirable behaviour an attractor.</li></ul></div>`;

LECTURES.m10l1 = R`
<h3>A paper in seven steps</h3>
<p>Every strong paper in this field follows roughly the same path. Each step is a section.</p>
<ol><li><b>Model the game:</b> players, actions, payoffs. Keep it as simple as the question allows.</li>
<li><b>Choose the learning rule:</b> justify it with data, behavioural evidence, or the actual algorithm used in practice.</li>
<li><b>Find fixed points</b> and check which are Nash equilibria.</li>
<li><b>Linear stability:</b> Jacobian, eigenvalues, an analytical threshold on the key parameter (like $\alpha(a - c) &lt; 2$).</li>
<li><b>Global numerics:</b> bifurcation diagram, $\lambda_1$ curve, basins of attraction, several initial conditions.</li>
<li><b>Control:</b> propose a stabilizing intervention, derive its condition, show it works numerically and compare its cost.</li>
<li><b>Interpret and validate:</b> what it means for managers, engineers or regulators; test against real data where possible.</li></ol>
<p>Steps 4 and 6 (analytical thresholds and controllers) are where tools from control engineering make a paper stand out.</p>

<h3>The seven steps for wireless power control</h3>
<table class="tbl"><tr><th>Step</th><th>Content</th></tr>
<tr><td>1. Game</td><td>Two links choose transmit powers; payoff rises with SINR, falls with power</td></tr>
<tr><td>2. Rule</td><td>Gain-relaxed Foschini–Miljanic update (used in real systems)</td></tr>
<tr><td>3. Fixed point</td><td>$p^* = \gamma N/(1 - \gamma g)$, feasible if $\gamma g &lt; 1$</td></tr>
<tr><td>4. Stability</td><td>$\beta &lt; 2/(1 + \gamma g)$</td></tr>
<tr><td>5. Numerics</td><td>Bifurcation diagram in $\beta$ for nonlinear utilities and more links</td></tr>
<tr><td>6. Control</td><td>Inertia or delayed feedback; compare convergence speed</td></tr>
<tr><td>7. Interpretation</td><td>Safe gain settings for network operators</td></tr></table>

<h3>Anticipating reviewers</h3>
<table class="tbl"><tr><th>Reviewer question</th><th>Where you answer it</th></tr>
<tr><td>Why this learning rule?</td><td>Step 2, with references or data</td></tr>
<tr><td>Are the numerics reliable?</td><td>Step 5, using the checklist of Module 4</td></tr>
<tr><td>Is the chaos real or a numerical artefact?</td><td>$\lambda_1$ convergence, step-size checks, analytical anchor</td></tr>
<tr><td>Is it robust?</td><td>Noise, parameter ranges, several starts</td></tr>
<tr><td>So what?</td><td>Step 7</td></tr></table>

<h3>Time budget</h3>
<p>A realistic plan for a first paper: model and rule (2 weeks), analysis (3 weeks), numerics (3 weeks), control (2 weeks), writing and figures (4 weeks), internal review (2 weeks): about four months part-time.</p>
<p class="key">Game, rule, fixed points, linear stability, global numerics, control, interpretation: each is a section, and the analytical threshold plus the controller are what make the paper distinctive.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Seven steps from model to interpretation.</li>
<li>Always derive an analytical threshold as the anchor.</li>
<li>Back numerics with the reproducibility checklist.</li>
<li>Answer "so what?" for practitioners.</li></ul></div>`;

LECTURES.m10l2 = R`
<h3>Reproduce the worked example yourself</h3>
<p>The script below reproduces the bifurcation diagram, the Lyapunov curve and the inertia control of the Cournot learning duopoly (Modules 7 and 9). Copy it into a Jupyter notebook.</p>
<pre class="code">import numpy as np
import matplotlib.pyplot as plt

# Normalized Cournot learning: a - c = 1, b = 1, Nash q* = 1/3
def F(q, al, k=0.0):
    q1, q2 = q
    f1 = q1 + al*q1*(1 - 2*q1 - q2)
    f2 = q2 + al*q2*(1 - 2*q2 - q1)
    return np.array([(1-k)*f1 + k*q1, (1-k)*f2 + k*q2])

def J(q, al, k=0.0):
    q1, q2 = q
    M = np.array([[1 + al*(1 - 4*q1 - q2), -al*q1],
                  [-al*q2, 1 + al*(1 - 4*q2 - q1)]])
    return (1-k)*M + k*np.eye(2)

def run(al, k=0.0, n=800, burn=400, q0=(0.30, 0.36)):
    q, v, s, pts = np.array(q0), np.array([0.8, 0.6]), 0.0, []
    for t in range(n):
        w = J(q, al, k) @ v
        q = F(q, al, k)
        if not np.all(np.isfinite(q)) or q.min() &lt;= 0 or q.max() &gt; 5:
            return [], np.nan        # learning collapsed
        nrm = np.linalg.norm(w); v = w / nrm
        if t &gt;= burn:
            s += np.log(nrm); pts.append(q[0])
    return pts, s / (n - burn)

alphas = np.linspace(1.5, 2.85, 600)
fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(7, 6))
les = []
for al in alphas:
    pts, le = run(al)
    ax1.plot([al]*len(pts[:150]), pts[:150], ',k')
    les.append(le)
ax2.plot(alphas, les); ax2.axhline(0, color='r', lw=0.8)
ax1.set_ylabel('long-run $q_1$'); ax2.set_ylabel('$\\lambda_1$')
ax2.set_xlabel(r'learning speed $\alpha(a-c)$')
plt.tight_layout(); plt.savefig('cournot_bifurcation.png', dpi=300)

# Inertia control: chaos at alpha = 2.7 is removed when kappa &gt; 1 - 2/2.7
for k in [0.0, 0.2, 0.3, 0.44]:
    pts, le = run(2.7, k)
    print(f'kappa={k:.2f}  lambda1={le:.3f}')</pre>

<h3>What each part does</h3>
<table class="tbl"><tr><th>Function</th><th>Purpose</th><th>Lesson</th></tr>
<tr><td><code>F</code></td><td>One round of gradient learning, with optional inertia κ</td><td>7.1, 9.2</td></tr>
<tr><td><code>J</code></td><td>The Jacobian at any state (not only at Nash)</td><td>7.2</td></tr>
<tr><td><code>run</code></td><td>Iterate, discard the transient, collect points, and estimate $\lambda_1$ by Benettin</td><td>4.1, 4.2</td></tr>
<tr><td>Loop over <code>alphas</code></td><td>Bifurcation diagram and λ₁ curve</td><td>7.3</td></tr>
<tr><td>Final loop</td><td>Inertia control at α = 2.7</td><td>9.2</td></tr></table>
<p><b>Checking the Jacobian entries.</b> With $a - c = 1$, $b = 1$: $\partial F_1/\partial q_1 = 1 + \alpha(1 - 2q_1 - q_2) + \alpha q_1(-2) = 1 + \alpha(1 - 4q_1 - q_2)$, and $\partial F_1/\partial q_2 = -\alpha q_1$, exactly as coded.</p>

<h3>Expected output</h3>
<ul><li>$\lambda_1$ crosses 0 at α = 2 (the flip) and becomes positive near 2.58.</li>
<li>With α = 2.7: κ = 0 gives a positive $\lambda_1$ (chaos); κ = 0.2 gives a negative $\lambda_1$ but a stable 2-cycle, not convergence; κ = 0.3 converges; κ = 0.44 converges fastest ($\lambda_1 \approx \ln 0.5 = -0.69$).</li></ul>
<p>Note that a negative $\lambda_1$ does not by itself mean convergence to Nash: a stable cycle also has $\lambda_1 &lt; 0$. Check the bifurcation diagram too.</p>
<h3>Good practice</h3>
<ul><li>Save figures at 300 dpi; label axes with symbols and units.</li>
<li>Fix random seeds when using random starts.</li>
<li>Publish the notebook on GitHub with a DOI (for example via Zenodo) so others can cite your code.</li></ul>
<p class="key">Thirty lines of Python reproduce the whole worked example: the map, its Jacobian, the Benettin exponent, the bifurcation diagram and the inertia controller.</p>
<div class="derive"><h4>Key points</h4>
<ul><li><code>F</code>, <code>J</code> and <code>run</code> implement map, Jacobian and Benettin estimate.</li>
<li>Expect the flip at 2, chaos near 2.58, and stabilization for κ &gt; 0.26.</li>
<li>λ₁ &lt; 0 can mean a stable cycle, not convergence.</li>
<li>Share code with a DOI.</li></ul></div>`;

LECTURES.m10l3 = R`
<h3>From course to survey paper</h3>
<p>A survey (review) paper such as "Chaos and Stability in Multi-Agent Learning: A Survey" can follow the structure of this app closely. Surveys in IEEE Transactions journals (for example IEEE Transactions on Neural Networks and Learning Systems) are expected to organize a field, compare methods systematically, and point to open problems, not only to list papers.</p>
<table class="tbl"><tr><th>Section</th><th>Content</th><th>App module</th></tr>
<tr><td>1. Introduction</td><td>Interacting learning agents; equilibrium vs dynamics; scope; contributions; how the survey differs from earlier ones</td><td>1</td></tr>
<tr><td>2. Background</td><td>Games and equilibria; maps, stability, bifurcations, chaos</td><td>2, 3</td></tr>
<tr><td>3. Learning rules as dynamical systems</td><td>Replicator, MWU, Q-learning, gradient play; game Jacobian; noise, memory and networks</td><td>5, 8</td></tr>
<tr><td>4. When learning fails</td><td>Shapley, zero-sum rotation, chaos, large games</td><td>6</td></tr>
<tr><td>5. Guarantees</td><td>Lyapunov functions, decompositions, contraction, time averages</td><td>11</td></tr>
<tr><td>6. Detecting and measuring chaos</td><td>Lyapunov exponents, bifurcation diagrams, data tests, checklist</td><td>4, 13</td></tr>
<tr><td>7. Controlling learning</td><td>Inertia, delayed feedback, optimism, game design</td><td>9</td></tr>
<tr><td>8. Applications</td><td>Wireless, pricing, ML, tourism, education</td><td>10</td></tr>
<tr><td>9. Open problems</td><td>Research agenda</td><td>12</td></tr></table>

<h3>What makes a survey valuable</h3>
<ul><li><b>A taxonomy:</b> classify works by game class, learning rule, time model (discrete/continuous) and outcome (converge/cycle/chaos). Present it as a figure and a large comparison table.</li>
<li><b>One unified notation</b> across all reviewed works.</li>
<li><b>A worked example</b> with exact numbers (the Cournot case) that ties the theory together.</li>
<li><b>Clear figures:</b> bifurcation diagram with $\lambda_1$, controlled vs uncontrolled trajectories.</li>
<li><b>A systematic search method:</b> say which databases, keywords and years you covered, and how you selected papers.</li>
<li><b>Released code</b> for the figures.</li>
<li><b>A forward-looking agenda</b> with concrete open problems.</li></ul>

<h3>Practical points</h3>
<ul><li>Check the journal's current author guidelines for survey length, format and reference style before writing.</li>
<li>Agree on author contributions early (who writes which section, who prepares figures, who is corresponding author).</li>
<li>Include an AI-use disclosure statement if any AI tools were used in preparing the manuscript, as many journals now require.</li>
<li>Cite primary sources and verify every reference detail against the original.</li></ul>
<p class="key">A good survey organizes the field with a taxonomy, unified notation and comparison tables, adds a worked example and released code, and ends with a concrete research agenda.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Structure the survey along the app's modules: background, rules, failures, guarantees, detection, control, applications, open problems.</li>
<li>Taxonomy and comparison tables add the most value.</li>
<li>State the literature-search method.</li>
<li>Follow journal guidelines; include an AI-use disclosure.</li></ul></div>`;

LECTURES.m10l4 = R`
<h3>One label, used everywhere</h3>
<p>Expertise in a niche is built by consistent output under one recognizable label. Use the same phrase on Google Scholar, ORCID, LinkedIn, talk titles and course names, for example "Chaos and stability in multi-agent learning" or "Control of chaotic strategic systems".</p>

<h3>A realistic timeline</h3>
<table class="tbl"><tr><th>When</th><th>Output</th><th>Purpose</th></tr>
<tr><td>Months 1–6</td><td>Survey paper submitted; open-source Python toolbox on GitHub; this app shared with students</td><td>Become the reference point</td></tr>
<tr><td>Months 6–12</td><td>A methods paper (a new algorithm or analysis tool) and an applied paper in a domain you know (wireless, tourism, pricing)</td><td>Show depth and breadth with one method</td></tr>
<tr><td>Year 2</td><td>Elective course at your university; special session proposal at an IEEE conference; one international collaboration</td><td>Teaching and network</td></tr>
<tr><td>Years 2–3</td><td>Algorithmic pricing or AI-agents paper; grant proposal; invited talks</td><td>Visibility beyond academia</td></tr></table>

<h3>Monthly habits</h3>
<ul><li>One short public explainer (a LinkedIn post or a 2-minute video), for example "Why pricing bots can create chaotic markets".</li>
<li>Read one key paper from the reference list and add it to your notes, with its game, rule and result in one line.</li>
<li>Run one new simulation idea in the Lab or in Python.</li>
<li>Answer one question from a student or colleague in writing; it often becomes a paragraph of a paper.</li></ul>

<h3>Why usefulness wins</h3>
<p>Reputation in a niche comes from being <b>useful</b>: the survey everyone cites first, the toolbox everyone uses, the clear tutorial talk. That compounds over time. One brilliant paper without follow-up fades; a steady stream of useful outputs under one label does not.</p>
<table class="tbl"><tr><th>Output</th><th>Who it reaches</th><th>Effort</th></tr>
<tr><td>Survey paper</td><td>Researchers entering the field</td><td>High, once</td></tr>
<tr><td>Toolbox with documentation</td><td>Students and engineers</td><td>Medium, ongoing</td></tr>
<tr><td>Teaching app (this one)</td><td>Beginners</td><td>Medium, once</td></tr>
<tr><td>Short explainers</td><td>Practitioners and the public</td><td>Low, monthly</td></tr></table>
<p class="key">Pick one label, produce steadily under it, and prioritize outputs others can use: a survey, a toolbox, teaching materials and clear explanations.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Use one phrase for your niche everywhere.</li>
<li>Plan outputs over 6 months, 1 year and 2–3 years.</li>
<li>Keep small monthly habits: explain, read, simulate, answer.</li>
<li>Usefulness compounds; one-off brilliance fades.</li></ul></div>`;

LECTURES.m10l5 = R`
<h3>Where engineers can contribute</h3>
<p>Each problem below is open enough for several papers, and each fits an engineer who knows control, signals and learning.</p>
<table class="tbl"><tr><th>Problem</th><th>Why it is open</th><th>Possible first step</th></tr>
<tr><td>Stability certificates for learning</td><td>Few Lyapunov functions or contraction metrics exist for specific rules in general game classes</td><td>Find a certificate for gradient learning in network Cournot games</td></tr>
<tr><td>Robust control of learning</td><td>Payoffs are uncertain and time-varying in practice</td><td>Design inertia or MPC that stabilizes for a range of parameters</td></tr>
<tr><td>Chaos in wireless learning</td><td>Nonlinear rate utilities, many users and Q-learning radios are barely mapped</td><td>Bifurcation map of Q-learning power control with 3 users</td></tr>
<tr><td>Detecting learning-induced chaos in data</td><td>Telling learning-driven volatility from external shocks is hard</td><td>Apply the 0–1 test and surrogates to price or arrival series</td></tr>
<tr><td>Algorithmic collusion dynamics</td><td>Phase diagrams of competitive / collusive / cyclic outcomes are incomplete</td><td>Sweep exploration and learning rates for Q-learning pricing</td></tr>
<tr><td>Mechanism design for stability</td><td>Rules usually target equilibria, not attractors</td><td>A tax that makes the Nash point globally attracting</td></tr>
<tr><td>LLM and AI agent populations</td><td>Interacting AI agents are new</td><td>Repeated games among LLM agents: do they cycle?</td></tr>
<tr><td>Noise and chaos together</td><td>When does noise stabilize or destabilize learning?</td><td>Stochastic Cournot learning near the flip threshold</td></tr>
<tr><td>Learning on networks</td><td>Topology effects on stability are only partly understood</td><td>Eigenvalue conditions for gradient learning on graphs (Module 8)</td></tr>
<tr><td>Delays in learning</td><td>Real agents act on stale information</td><td>Stability thresholds with delayed payoffs (Module 8)</td></tr></table>

<h3>Turning a problem into a first project</h3>
<p>Pick <b>one problem</b> and <b>one application domain</b> you already know. Example: "noise and chaos together" + "wireless power control":</p>
<ol><li>Game: two links with log-rate utilities.</li>
<li>Rule: gain-relaxed power control with measurement noise of variance $\sigma^2$.</li>
<li>Question: does noise smear the flip bifurcation, shift it, or trigger early oscillations?</li>
<li>Method: linear analysis of the noisy map (variance of fluctuations grows like $1/(1 - \lambda_1^2)$ near the threshold), plus simulations.</li>
<li>Control: inertia that keeps fluctuations below a target.</li>
<li>Output: a conference paper, then a journal version with more users.</li></ol>
<p class="key">Combine one open problem with one domain you know: that combination is your first flagship paper after the survey.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Open problems: certificates, robust control, wireless chaos, data detection, collusion, mechanism design, AI agents, noise, networks, delays.</li>
<li>Each has a concrete first step.</li>
<li>Pair a problem with a familiar domain.</li>
<li>Start with a conference paper, then extend.</li></ul></div>`;
