/* Strategic Chaos Steps — full lectures, part 7 (Module 10: research toolkit; Module z3: computational methods). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

/* ============================== MODULE 10: RESEARCH TOOLKIT ============================== */

LECTURES.m10l1 = R`
<h3>From learner to researcher</h3>
<p>You now know the tools. This module shows how to turn them into research papers. Every good paper in this field follows the same seven steps. They are the same steps you followed for the Cournot example in Module 7.</p>
<ol><li><b>Model the game:</b> players, actions, payoffs. Keep it as simple as the question allows. A simple model that is fully understood beats a complicated one that is not.</li>
<li><b>Choose the learning rule</b> and explain why it is realistic: data, evidence about how people behave, or the actual algorithm used in practice.</li>
<li><b>Find the fixed points</b> (resting points) and check which ones are Nash equilibria.</li>
<li><b>Linear stability:</b> find the Jacobian and its eigenvalues, and derive an exact threshold on the key setting (like $\alpha(a-c) &lt; 2$).</li>
<li><b>Global computer analysis:</b> bifurcation diagram, $\lambda_1$ curve, basins of attraction, several starting points.</li>
<li><b>Control:</b> propose a stabilizing fix, derive when it works, show it working in simulation, and compare its cost.</li>
<li><b>Interpret and validate:</b> what does it mean for managers, engineers or regulators? Test against real data where possible.</li></ol>
<div class="derive"><h4>The seven steps applied to the Cournot example</h4>
<table class="tbl small"><tr><th>Step</th><th>In Module 7</th></tr>
<tr><td>1. Game</td><td>Two firms, price $p = a - b(q_1 + q_2)$</td></tr>
<tr><td>2. Learning rule</td><td>Gradient learning, a percentage rule firms really use</td></tr>
<tr><td>3. Fixed points</td><td>Four; the Nash point is (30, 30)</td></tr>
<tr><td>4. Stability</td><td>Eigenvalues $1 - g$ and $1 - g/3$; stable iff $g &lt; 2$</td></tr>
<tr><td>5. Computer analysis</td><td>Period doubling, chaos from about 2.57, collapse near 2.83</td></tr>
<tr><td>6. Control</td><td>Inertia: $\kappa &gt; 1 - 2/g$, fastest at $1 - 1.5/g$</td></tr>
<tr><td>7. Meaning</td><td>Cap pricing-software sensitivity at $2/(a-c)$</td></tr></table></div>
<p>Each step becomes a section of your paper. Steps 4 and 6 (exact thresholds and controllers) are where control-engineering skills make a paper stand out, because most papers in this field only simulate.</p>

<h3>Answering reviewers before they ask</h3>
<table class="tbl"><tr><th>Reviewer question</th><th>Where you answer it</th></tr>
<tr><td>Why this learning rule?</td><td>Step 2, with references</td></tr>
<tr><td>Are the computer results reliable?</td><td>Step 5, using the checklist of Module 4, lesson 4</td></tr>
<tr><td>Is the chaos real, or created by the computer?</td><td>Converged $\lambda_1$, step-size checks, an exact threshold as anchor</td></tr>
<tr><td>So what?</td><td>Step 7</td></tr></table>
<p class="key">A strong paper in this field = a simple game + a justified learning rule + an exact stability threshold + careful computer analysis + a controller + practical meaning.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Seven steps: game, learning rule, fixed points, stability, computer analysis, control, meaning.</li>
<li>The exact threshold (step 4) anchors all the computer results.</li>
<li>Controllers (step 6) are where engineers add the most value.</li>
<li>Plan answers to reviewers' standard questions in advance.</li></ul></div>`;

LECTURES.m10l2 = R`
<h3>The whole worked example in one script</h3>
<p>The code below reproduces the main figures of Modules 7 and 8: the bifurcation diagram, the Lyapunov curve, and inertia control of the Cournot learning duopoly. Copy it into a Jupyter notebook (a free tool for running Python step by step, also available online through Google Colab) and run it.</p>
<pre><code>import numpy as np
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
            return [], np.nan          # learning collapsed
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
    print(f'kappa={k:.2f}  lambda1={le:.3f}')</code></pre>

<h3>What each part does</h3>
<table class="tbl"><tr><th>Part</th><th>What it does</th><th>Course link</th></tr>
<tr><td><code>F(q, al, k)</code></td><td>One step of gradient learning, with inertia <code>k</code> (κ)</td><td>Module 7 lesson 1; Module 8 lesson 2</td></tr>
<tr><td><code>J(q, al, k)</code></td><td>The Jacobian of that step at any point</td><td>Module 7 lesson 2</td></tr>
<tr><td><code>run(...)</code></td><td>Runs 800 steps, throws away the first 400 (transient), records outputs, and computes $\lambda_1$ by the Benettin method</td><td>Module 4 lessons 1–2</td></tr>
<tr><td>The collapse check</td><td>Stops if an output becomes zero, negative or huge, and returns an empty list and NaN ("not a number")</td><td>Module 7 lesson 3</td></tr>
<tr><td>The <code>alphas</code> loop</td><td>Draws the bifurcation diagram (top) and the $\lambda_1$ curve (bottom) for 600 speeds</td><td>Module 4 lesson 2</td></tr>
<tr><td>The last loop</td><td>Tries four inertia values at the chaotic speed 2.7</td><td>Module 8 lesson 2</td></tr></table>

<h3>What you should see</h3>
<ul><li>$\lambda_1$ touches 0 at $\alpha = 2$ (the flip) and becomes positive near 2.58 (chaos).</li>
<li>With $\alpha = 2.7$ and inertia: the system converges to the Nash point once κ exceeds about 0.26, with the fastest convergence near κ ≈ 0.44.</li>
<li>Careful: κ = 0.2 still leaves a stable cycle. So $\lambda_1$ can be negative <b>without</b> convergence to Nash. A negative exponent means "not chaotic", not necessarily "settled at equilibrium".</li></ul>
<div class="derive"><h4>Try these changes</h4>
<ul><li>Change <code>q0=(0.30, 0.36)</code> to <code>(0.30, 0.30)</code>: the firms start equal and stay equal, so you are running the logistic map with $r = 1 + \alpha$ (Module 7 lesson 3).</li>
<li>Change the inertia list to <code>[0.25, 0.26, 0.27]</code> and watch the switch happen near $1 - 2/2.7 = 0.259$.</li></ul></div>
<p class="tip">Save figures at 300 dpi (dots per inch, the quality journals ask for). Publish the notebook on GitHub with a DOI (for example through Zenodo) so others can cite your code.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>One script reproduces the bifurcation diagram, $\lambda_1$ curve and inertia control.</li>
<li><code>run()</code> returns an empty list and NaN when learning collapses.</li>
<li>Expect the flip at 2, chaos near 2.58, and control above κ ≈ 0.26.</li>
<li>Share code with a DOI to make your work reproducible and citable.</li></ul></div>`;

LECTURES.m10l3 = R`
<h3>A review paper built from this course</h3>
<p>A <b>review</b> (or <b>survey</b>) paper collects and organizes what is known about a topic, so others can learn it quickly. Good reviews are among the most cited papers in any field. A review titled something like <b>"Chaos and Stability in Multi-Agent Learning"</b> can follow exactly the structure of this app:</p>
<table class="tbl"><tr><th>Section</th><th>Content</th><th>App module</th></tr>
<tr><td>1. Introduction</td><td>Learning agents that interact; equilibrium vs dynamics; contributions</td><td>1</td></tr>
<tr><td>2. Background</td><td>Games and equilibria; maps, stability, bifurcations, chaos</td><td>2, 3</td></tr>
<tr><td>3. Learning rules as dynamical systems</td><td>Replicator, MWU, Q-learning, gradient play; game Jacobian</td><td>5</td></tr>
<tr><td>4. When learning fails</td><td>Shapley, zero-sum rotation, chaos, large games</td><td>6</td></tr>
<tr><td>5. Worked example</td><td>Cournot learning: threshold, cascade, chaos</td><td>7</td></tr>
<tr><td>6. Detecting chaos</td><td>Lyapunov exponents, bifurcation diagrams, data tests, checklist</td><td>4</td></tr>
<tr><td>7. Noise, delays and networks</td><td>Stochastic approximation, logit learning, networks, delays</td><td>z1</td></tr>
<tr><td>8. Controlling learning</td><td>Inertia, delayed feedback, optimism, game design</td><td>8</td></tr>
<tr><td>9. Proving convergence</td><td>Lyapunov functions, decompositions, contraction</td><td>z2</td></tr>
<tr><td>10. Applications</td><td>Wireless, pricing, machine learning, tourism, education</td><td>9</td></tr>
<tr><td>11. Open problems</td><td>Research agenda</td><td>10</td></tr></table>

<h3>Where to submit</h3>
<p>Choose a journal that publishes reviews or tutorials and reaches engineers. <b>Always check each journal's current scope, article types and fees before submitting</b>, since these change. Candidates include:</p>
<ul><li>IEEE Transactions on Neural Networks and Learning Systems (publishes surveys on learning systems)</li>
<li>IEEE Control Systems Magazine, IEEE Signal Processing Magazine</li>
<li>Annual Reviews in Control</li>
<li>Chaos (AIP); Chaos, Solitons &amp; Fractals</li>
<li>IEEE Access (broad scope, open access)</li></ul>

<h3>What makes a review get cited</h3>
<table class="tbl"><tr><th>Feature</th><th>Why it helps</th></tr>
<tr><td>One consistent notation throughout</td><td>Readers do not have to translate between papers</td></tr>
<tr><td>Worked examples with exact numbers</td><td>Readers can check and teach from them</td></tr>
<tr><td>Clear figures (bifurcation + $\lambda_1$ + controlled vs uncontrolled)</td><td>Figures get reused in talks and other papers</td></tr>
<tr><td>A comparison table of learning rules</td><td>Becomes the "go-to" summary</td></tr>
<tr><td>Released code</td><td>Others build on it and cite it</td></tr>
<tr><td>A forward-looking research agenda</td><td>Others cite it when starting new projects</td></tr></table>
<p class="key">A review organized like this course, with one notation, worked examples, clear figures, comparison tables, released code and a research agenda, is the kind of paper others cite first.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A review paper can follow this app's module order section by section.</li>
<li>Check each journal's current scope, article types and fees before submitting.</li>
<li>Worked examples, clear figures, comparison tables and code earn citations.</li>
<li>End with open problems to guide future research.</li></ul></div>`;

LECTURES.m10l4 = R`
<h3>Becoming known for one thing</h3>
<p>In research, people become known for a clear <b>niche</b>: a specific topic they own. The trick is consistency.</p>
<p class="key"><b>Use one phrase everywhere</b> (Google Scholar, LinkedIn, ORCID, talk titles): "Chaos and stability in multi-agent learning" or "Control of chaotic strategic systems".</p>
<p>When people search that phrase, they should find you. When they think of the topic, they should think of your name.</p>

<h3>A realistic timeline</h3>
<table class="tbl"><tr><th>When</th><th>Output</th><th>Purpose</th></tr>
<tr><td>Months 1–6</td><td>Review paper submitted; Python toolbox on GitHub; this app shared with students</td><td>Become the reference point</td></tr>
<tr><td>Months 6–12</td><td>Two applied papers in areas you know (for example wireless power control, or tourism with Kalman filter + MPC control)</td><td>Show the method works in more than one field</td></tr>
<tr><td>Year 2</td><td>An elective course at your university; a special session proposal at an IEEE conference; one international collaboration</td><td>Teaching and network</td></tr>
<tr><td>Years 2–3</td><td>Algorithmic pricing paper; grant proposal; invited talks</td><td>Visibility beyond academia</td></tr></table>

<h3>Monthly habits</h3>
<ul><li><b>Explain once:</b> one short public explainer per month (a LinkedIn post or a 2-minute video), for example "Why pricing bots can create chaotic markets".</li>
<li><b>Read once:</b> one key paper from the reference list, with notes.</li>
<li><b>Try once:</b> one new simulation idea in the Lab or in Python.</li></ul>
<p>Small, steady output works better than bursts, which is the same lesson as the learning dynamics in this course: moderate, consistent steps converge; huge, irregular jumps overshoot.</p>

<h3>Usefulness beats self-promotion</h3>
<p>Reputation in a niche comes from <b>consistent output under one label</b>, not from one brilliant paper. Being <b>useful</b> matters most: the paper everyone cites first, the code everyone uses, the course everyone recommends. Useful work spreads on its own.</p>
<div class="derive"><h4>Which outputs collect citations early?</h4>
<table class="tbl small"><tr><th>Output</th><th>Typical early citations</th><th>Why</th></tr>
<tr><td>Clear review or tutorial with code</td><td>High</td><td>Everyone starting in the area reads it</td></tr>
<tr><td>Open-source toolbox</td><td>Steady</td><td>Cited each time it is used</td></tr>
<tr><td>Narrow technical paper</td><td>Lower at first</td><td>Fewer people work on exactly that question</td></tr></table></div>
<div class="derive"><h4>Key points</h4>
<ul><li>Use one clear phrase for your niche everywhere.</li>
<li>Plan outputs over 1–3 years: review, applications, teaching, collaborations.</li>
<li>Monthly: explain once, read once, try once.</li>
<li>Consistent, useful output under one label builds a reputation fastest.</li></ul></div>`;

LECTURES.m10l5 = R`
<h3>Where new discoveries are waiting</h3>
<p>An <b>open problem</b> is a question nobody has fully answered yet. Here are promising ones where engineers can contribute, with a plain explanation of each.</p>
<ol><li><b>Stability certificates for learning.</b> Find Lyapunov functions or contraction weightings (Module z2) that <b>prove</b> specific learning rules converge in whole classes of games. Today, most results only simulate.</li>
<li><b>Robust control of learning.</b> Design controllers (inertia, MPC, delayed feedback) that keep learning stable even when payoffs are uncertain or change over time.</li>
<li><b>Chaos in wireless learning.</b> With realistic data-rate or energy goals, many users and Q-learning radios, map where power control cycles or becomes chaotic.</li>
<li><b>Detecting learning-induced chaos in data.</b> In markets, tourism arrivals or network traffic: can we tell volatility caused by learning from volatility caused by outside shocks?</li>
<li><b>Algorithmic collusion dynamics.</b> Draw phase diagrams of competitive, collusive and cycling outcomes as learning settings change (Module 9 lesson 2).</li>
<li><b>Mechanism design for stability.</b> Design rules that make good outcomes not only equilibria but <b>attractors</b> that learning actually reaches.</li>
<li><b>Populations of AI agents.</b> Do interacting AI assistants (including large language model agents) show the same convergence, cycling and chaos as classical learners?</li>
<li><b>Noise and chaos together.</b> When does randomness calm learning near chaotic regimes, and when does it make things worse (Module z1)?</li></ol>

<h3>How to choose your first problem</h3>
<p class="tip">Pick one problem and one application area you already know (for example wireless networks, markets or tourism). That combination is your first flagship paper after the review.</p>
<div class="derive"><h4>Matching problems to backgrounds</h4>
<table class="tbl small"><tr><th>Your background</th><th>A good first problem</th></tr>
<tr><td>Wireless communications</td><td>3: chaos and stability in wireless learning with many users</td></tr>
<tr><td>Control systems</td><td>2: robust control of learning; or 1: stability certificates</td></tr>
<tr><td>Signal processing</td><td>4: detecting learning-induced chaos in data</td></tr>
<tr><td>Economics or tourism</td><td>5: algorithmic collusion; or 6: mechanism design for stability</td></tr>
<tr><td>Machine learning</td><td>7: populations of AI agents</td></tr></table></div>
<p>"Mechanism design for stability" deserves a special mention: it asks for rules under which good outcomes are <b>equilibria that are also attractors</b> of learning. Most of classical mechanism design only asks for the first half.</p>
<p class="key">Open problems combine this course's tools with a real domain: proving convergence, controlling learning robustly, mapping chaos in wireless or pricing, detecting it in data, and designing rules that make good outcomes stable.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Eight open problems, from stability proofs to AI agent populations.</li>
<li>Pick one problem plus one domain you know for your first flagship paper.</li>
<li>Wireless engineers fit problem 3; control engineers fit problems 1–2.</li>
<li>Good rules should make good outcomes both equilibria and attractors.</li></ul></div>`;

LECTURES.m10l6 = R`
<h3>How to use this reference list</h3>
<p>These are the core papers and books behind this course, grouped by topic. Before citing any of them in your own work, <b>check the details against the original</b> (volume, pages, year), because small errors in references are common and reviewers notice.</p>

<h3>Chaos and non-convergence in learning</h3>
<ul class="small">
<li>Sato, Y., Akiyama, E., Farmer, J. D. (2002). Chaos in learning a simple two-person game. <i>PNAS</i> 99(7), 4748–4751. <b>(Module 6)</b></li>
<li>Sato, Y., Crutchfield, J. P. (2003). Coupled replicator equations for the dynamics of learning in multiagent systems. <i>Physical Review E</i> 67, 015206.</li>
<li>Galla, T., Farmer, J. D. (2013). Complex dynamics in learning complicated games. <i>PNAS</i> 110(4), 1232–1236.</li>
<li>Sanders, J. B. T., Farmer, J. D., Galla, T. (2018). The prevalence of chaotic dynamics in games with many players. <i>Scientific Reports</i> 8, 4902.</li>
<li>Pangallo, M., Heinrich, T., Farmer, J. D. (2019). Best reply structure and equilibrium convergence in generic games. <i>Science Advances</i> 5, eaat1328.</li>
<li>Shapley, L. S. (1964). Some topics in two-person games. <i>Advances in Game Theory</i>, Annals of Mathematics Studies 52.</li>
<li>Hart, S., Mas-Colell, A. (2003). Uncoupled dynamics do not lead to Nash equilibrium. <i>American Economic Review</i> 93(5), 1830–1836.</li></ul>

<h3>Online learning and zero-sum games</h3>
<ul class="small">
<li>Bailey, J. P., Piliouras, G. (2018). Multiplicative weights update in zero-sum games. <i>ACM EC</i>.</li>
<li>Mertikopoulos, P., Papadimitriou, C., Piliouras, G. (2018). Cycles in adversarial regularized learning. <i>SODA</i>.</li>
<li>Palaiopanos, G., Panageas, I., Piliouras, G. (2017). Multiplicative weights update with constant step-size in congestion games. <i>NeurIPS</i>.</li>
<li>Cheung, Y. K., Piliouras, G. (2019). Vortices instead of equilibria in minmax optimization. <i>COLT</i>.</li>
<li>Daskalakis, C., Ilyas, A., Syrgkanis, V., Zeng, H. (2018). Training GANs with optimism. <i>ICLR</i>.</li>
<li>Balduzzi, D. et al. (2018). The mechanics of n-player differentiable games. <i>ICML</i>.</li>
<li>Mazumdar, E., Ratliff, L. J., Sastry, S. S. (2020). On gradient-based learning in continuous games. <i>SIAM J. Mathematics of Data Science</i> 2(1), 103–131.</li></ul>

<h3>Textbooks</h3>
<ul class="small">
<li>Fudenberg, D., Levine, D. K. (1998). <i>The Theory of Learning in Games</i>. MIT Press.</li>
<li>Hofbauer, J., Sigmund, K. (1998). <i>Evolutionary Games and Population Dynamics</i>. Cambridge University Press.</li>
<li>Sandholm, W. H. (2010). <i>Population Games and Evolutionary Dynamics</i>. MIT Press.</li>
<li>Bischi, G. I., Chiarella, C., Kopel, M., Szidarovszky, F. (2010). <i>Nonlinear Oligopolies: Stability and Bifurcations</i>. Springer.</li>
<li>Strogatz, S. H. (2015). <i>Nonlinear Dynamics and Chaos</i> (2nd ed.). Westview Press. <b>(the friendliest start for dynamics)</b></li>
<li>Han, Z., Niyato, D., Saad, W., Başar, T., Hjørungnes, A. (2012). <i>Game Theory in Wireless and Communication Networks</i>. Cambridge University Press.</li></ul>

<h3>Multi-agent learning, pricing and applications</h3>
<ul class="small">
<li>Bloembergen, D., Tuyls, K., Hennes, D., Kaisers, M. (2015). Evolutionary dynamics of multi-agent learning: a survey. <i>JAIR</i> 53, 659–697.</li>
<li>Calvano, E., Calzolari, G., Denicolò, V., Pastorello, S. (2020). Artificial intelligence, algorithmic pricing, and collusion. <i>American Economic Review</i> 110(10), 3267–3297.</li>
<li>Foschini, G. J., Miljanic, Z. (1993). A simple distributed autonomous power control algorithm and its convergence. <i>IEEE Trans. Vehicular Technology</i> 42(4), 641–646.</li></ul>

<h3>Controlling and measuring chaos</h3>
<ul class="small">
<li>Ott, E., Grebogi, C., Yorke, J. A. (1990). Controlling chaos. <i>Physical Review Letters</i> 64, 1196.</li>
<li>Pyragas, K. (1992). Continuous control of chaos by self-controlling feedback. <i>Physics Letters A</i> 170, 421–428.</li>
<li>Boccaletti, S., Grebogi, C., Lai, Y.-C., Mancini, H., Maza, D. (2000). The control of chaos: theory and applications. <i>Physics Reports</i> 329, 103–197.</li>
<li>Rosenstein, M. T., Collins, J. J., De Luca, C. J. (1993). A practical method for calculating largest Lyapunov exponents from small data sets. <i>Physica D</i> 65, 117–134.</li>
<li>Gottwald, G. A., Melbourne, I. (2004). A new test for chaos in deterministic systems. <i>Proc. Royal Society A</i> 460, 603–611.</li></ul>

<h3>Glossary in plain words</h3>
<table class="tbl small"><tr><th>Term</th><th>Plain meaning</th><th>Module</th></tr>
<tr><td>Attractor</td><td>Where learning ends up: a set nearby paths approach and stay in</td><td>3</td></tr>
<tr><td>Basin of attraction</td><td>All starting points that end up at a given attractor</td><td>3, z3</td></tr>
<tr><td>Bifurcation</td><td>A sudden change in behaviour as a setting crosses a critical value</td><td>3</td></tr>
<tr><td>Eigenvalue</td><td>The multiplier applied to a small push in a special direction each step</td><td>3</td></tr>
<tr><td>Flip (period-doubling)</td><td>An eigenvalue crosses −1; a 2-cycle is born (over-reaction)</td><td>3</td></tr>
<tr><td>Game Jacobian</td><td>Table of how each player's payoff slope reacts to each action; splits into climbing and rotating parts</td><td>5</td></tr>
<tr><td>Hamiltonian dynamics</td><td>Conservative dynamics that keep a quantity fixed; no attractors</td><td>6</td></tr>
<tr><td>Jacobian</td><td>Table of how the next state reacts to small changes in the current state</td><td>3</td></tr>
<tr><td>Last iterate vs time average</td><td>Today's strategy vs the running average of past strategies</td><td>6, z2</td></tr>
<tr><td>Lyapunov exponent</td><td>The average rate at which nearby paths separate; positive means chaos</td><td>4</td></tr>
<tr><td>Lyapunov function</td><td>A quantity that can only go down along learning paths, proving convergence</td><td>z2</td></tr>
<tr><td>MWU / Hedge</td><td>Multiplicative weights learning: boost each action by $e^{\eta \times \text{payoff}}$</td><td>5</td></tr>
<tr><td>Non-invasive control</td><td>Control that vanishes at the target and changes only its stability</td><td>8</td></tr>
<tr><td>Potential game</td><td>A game where one shared score rises with every player's improvement</td><td>2</td></tr>
<tr><td>Replicator dynamics</td><td>Strategies grow in proportion to how much their payoff beats the average</td><td>5</td></tr>
<tr><td>Spectral radius</td><td>The biggest eigenvalue size; below 1 means a stable map</td><td>3</td></tr>
<tr><td>Strange attractor</td><td>A detailed, never-repeating attractor with chaotic motion</td><td>3</td></tr>
<tr><td>Uncoupled dynamics</td><td>Each player's rule uses only its own payoffs</td><td>6</td></tr></table>
<p class="key">Start with Strogatz for dynamics and Fudenberg–Levine for learning in games; then read Sato–Akiyama–Farmer (2002) and Galla–Farmer (2013) for chaos in learning. Always check reference details against the original before citing.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The core papers are grouped by topic: chaos, online learning, textbooks, applications, control.</li>
<li>Sato, Akiyama and Farmer (2002) first showed chaos in a two-person learning game.</li>
<li>"Last iterate" means today's strategy; "time average" means the running average.</li>
<li>Check reference details against the original before citing.</li></ul></div>`;

/* ============================== MODULE z3: COMPUTATIONAL METHODS ============================== */

LECTURES.z3l1 = R`
<h3>From one exponent to all of them</h3>
<p>The Benettin method (Module 4) gives the <b>largest</b> Lyapunov exponent, $\lambda_1$. But a learning system with $n$ variables has $n$ exponents, $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$. Picture a tiny ball of starting points: as learning runs, the ball is stretched in some directions and squeezed in others, turning into an egg shape. Each exponent measures the stretch or squeeze in one direction. Together they are called the <b>Lyapunov spectrum</b>.</p>
<p>The full spectrum tells you more than $\lambda_1$ alone: how chaotic the system is, how strongly it pulls things together, and how complex the attractor is.</p>

<h3>The QR method</h3>
<p>Follow $n$ arrows at once, stored as the columns of a table $Q$. Each step, push them all with the Jacobian, then "straighten them out" so they stay independent, using a standard calculation called <b>QR decomposition</b>:</p>
$$J(x_t)\,Q_t = Q_{t+1}R_t, \qquad \lambda_k = \frac1N\sum_t\ln|R_t^{(kk)}|$$
<table class="tbl"><tr><th>Piece</th><th>Meaning</th></tr>
<tr><td>$J(x_t)Q_t$</td><td>All the arrows pushed one step forward</td></tr>
<tr><td>$Q_{t+1}$</td><td>Fresh arrows of length 1, all at right angles to each other</td></tr>
<tr><td>$R_t$</td><td>A triangular table whose diagonal entries $R_t^{(kk)}$ are the stretch factors in each direction</td></tr>
<tr><td>$\lambda_k$</td><td>The average log-stretch in direction $k$: the $k$-th exponent</td></tr></table>
<p>In Python: <code>Q, R = np.linalg.qr(J(x) @ Q)</code>, then add up <code>np.log(np.abs(np.diag(R)))</code> each step and divide by the number of steps. The exponents come out already sorted.</p>

<h3>A built-in check</h3>
<p>The exponents must add up to the average rate at which areas (or volumes) shrink or grow, which is the average of $\ln|\det J|$:</p>
$$\sum_k\lambda_k = \Big\langle \ln|\det J(x_t)|\Big\rangle$$
<p>The angle brackets $\langle \cdot \rangle$ mean "the average along the path", and $\det J$ is the determinant from Module 3. If your computed exponents do not pass this check, there is a bug.</p>

<h3>Example: the Cournot duopoly at g = 2.7</h3>
<p>Running the QR method (60,000 steps after a 2,000-step transient) gives:</p>
$$\lambda_1 \approx +0.354, \qquad \lambda_2 \approx -0.786$$
<p>Their sum, −0.432, matches the average $\ln|\det J|$ ✓. Two observations:</p>
<ul><li>$\lambda_1 = 0.354$ is exactly the Lyapunov exponent of the logistic map at $r = 1 + g = 3.7$. The chaotic attractor lies on the diagonal $q_1 = q_2$ (Module 7): the firms are <b>synchronized</b>, both following the same chaotic logistic path.</li>
<li>$\lambda_2 = -0.786$ is the <b>transverse</b> exponent ("across" the diagonal). It measures whether small differences between the firms shrink. Negative means the synchronized chaos is stable: identical firms stay identical even while chaotic.</li></ul>

<h3>When synchrony breaks: blowout</h3>
<p>In any symmetric game with a synchronized attractor, split the exponents into those <b>along</b> the symmetric set and those <b>across</b> it. If the transverse exponent becomes positive as a setting changes, the synchronized state breaks apart. This is called a <b>blowout bifurcation</b>.</p>
<p>Just before it, you see <b>on–off intermittency</b>: long stretches where the players move in sync, interrupted by sudden bursts where they drift apart. This is a useful model of competitors who usually behave alike but occasionally diverge.</p>

<h3>The Kaplan–Yorke dimension, with care</h3>
<p>The Kaplan–Yorke formula estimates the "dimension" of an attractor (how much space it fills) from the exponents: $D_{KY} = k + \sum_{i \le k}\lambda_i/|\lambda_{k+1}|$, where $k$ is the number of exponents whose running sum stays positive. Applied blindly to the Cournot case: $1 + 0.354/0.786 = 1.45$.</p>
<p>But the attractor lies on a line (the diagonal), so its true dimension is at most 1! The formula assumes no special symmetric sets. In symmetric learning games, compute dimensions on the symmetric set separately.</p>
<table class="tbl"><tr><th>Spectrum pattern (2D map)</th><th>Meaning</th></tr>
<tr><td>(−, −)</td><td>Stable fixed point or cycle</td></tr>
<tr><td>(0, −)</td><td>Steady wobbling, or right at a bifurcation</td></tr>
<tr><td>(+, −) with sum &lt; 0</td><td>Dissipative chaos (a strange attractor)</td></tr>
<tr><td>(+, −) with sum = 0</td><td>Conservative (area-keeping) chaos</td></tr></table>
<div class="derive"><h4>Quick check</h4>
<p>Exponents (0.2, −0.5): one positive (chaos), sum −0.3 &lt; 0 (areas shrink). So: dissipative chaos.</p></div>
<p class="key">The QR method computes all Lyapunov exponents; their sum must match the average log-determinant. In symmetric games, separate exponents along and across the synchronized set; a positive transverse exponent breaks synchrony.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>An $n$-variable system has $n$ Lyapunov exponents: the spectrum.</li>
<li>QR method: push $n$ arrows with $J$, straighten with QR, average the log diagonal of $R$.</li>
<li>Check: the exponents add up to the average $\ln|\det J|$.</li>
<li>Cournot at 2.7: (+0.354, −0.786), synchronized chaos; a positive transverse exponent would cause blowout.</li></ul></div>`;

LECTURES.z3l2 = R`
<h3>Following an equilibrium as settings change</h3>
<p>A brute-force bifurcation diagram (Module 4) shows where learning ends up, but it misses <b>unstable</b> equilibria (learning never stays near them, so they never show up) and can be slow. <b>Numerical continuation</b> is smarter: it follows one fixed point as a setting changes, keeps track of its eigenvalues, and stops exactly where a bifurcation happens.</p>
<p>It is like walking along a mountain path in fog, checking your footing at each step.</p>
<ol><li>Start from a known fixed point $x_0^*$ at setting $\theta_0$.</li>
<li><b>Predict:</b> change the setting a little to $\theta_1 = \theta_0 + \Delta\theta$, and guess that the fixed point barely moved: $x_1^* \approx x_0^*$.</li>
<li><b>Correct:</b> improve the guess with <b>Newton's method</b>, which solves the fixed-point equation $F(x; \theta_1) - x = 0$ by repeating: $x \leftarrow x - (J - I)^{-1}(F(x) - x)$.</li>
<li><b>Check:</b> compute the eigenvalues of $J$ at the new point. If one crossed $+1$, $-1$ or the unit circle since the last step, narrow down exactly where (by repeatedly halving the interval) and record the bifurcation.</li>
<li>Repeat.</li></ol>
<div class="derive"><h4>Newton's method on a simple example</h4>
<p>Find the fixed point of the logistic map at $r = 2.8$, starting from the guess $x = 0.5$. The equation is $g(x) = F(x) - x = 2.8x(1-x) - x$, with slope $g'(x) = 2.8(1 - 2x) - 1$.</p>
<p>At $x = 0.5$: $g = 0.7 - 0.5 = 0.2$, slope $= 0 - 1 = -1$. New guess: $0.5 - 0.2/(-1) = 0.7$.</p>
<p>At $x = 0.7$: $g = 0.588 - 0.7 = -0.112$, slope $= 2.8(-0.4) - 1 = -2.12$. New guess: $0.7 - (-0.112)/(-2.12) = 0.647$.</p>
<p>One more step gives 0.643, the exact answer $1 - 1/2.8$. Newton's method homes in very quickly.</p></div>
<p>Software such as MatCont, AUTO and BifurcationKit.jl does all this automatically, including following cycles and switching between branches.</p>

<h3>Two-setting stability charts</h3>
<p>Most real questions involve <b>two</b> knobs: learning speed and inertia, speed and delay, speed and network strength. A <b>two-parameter stability chart</b> colours each point of the plane of settings by what learning does there: converges, period 2, period 4, chaos, collapse. Bifurcation points become <b>curves</b> on the chart.</p>
<div class="derive"><h4>Example: Cournot learning with inertia</h4>
<p>From Module 8, the flip happens where $(1 - \kappa)\alpha(a - c) = 2$:</p>
$$\kappa = 1 - \frac{2}{\alpha(a - c)}$$
<table class="tbl small"><tr><th>$\alpha(a - c)$</th><th>Flip boundary $\kappa$</th><th>Fastest-convergence curve $\kappa^* = 1 - 1.5/\alpha(a-c)$</th></tr>
<tr><td>2.0</td><td>0</td><td>0.25</td></tr>
<tr><td>2.5</td><td>0.20</td><td>0.40</td></tr>
<tr><td>3.0</td><td>0.33</td><td>0.50</td></tr>
<tr><td>4.0</td><td>0.50</td><td>0.625</td></tr></table>
<p>Above the flip curve: convergence. Below it: cycles and chaos, arranged in tongue shapes and cascades that mirror the one-setting diagram. The chart turns a policy question ("how much inertia do these firms need?") into reading a map.</p></div>
<div class="derive"><h4>Example: speed and delay</h4>
<p>From Module z1, the boundary for a delay of $d$ periods is $g = 2\sin(\pi/(2(2d + 1)))$. On a chart with $g$ across and $d$ up, the stable region shrinks quickly: 2, 1, 0.62, 0.45, … Combining both charts tells a designer which combinations of speed, inertia and information delay are safe.</p></div>

<h3>Good practice</h3>
<ul><li>Draw the exact (analytical) curves on top of the computer chart. If they agree, that agreement is your anchor, and it convinces reviewers.</li>
<li>Use colours that clearly distinguish period 2, 4, chaos and collapse.</li>
<li>Report the grid resolution, transient length and starting points.</li>
<li>Where several attractors exist side by side, show charts for more than one starting point.</li></ul>
<p class="key">Continuation tracks fixed points and their eigenvalues to find bifurcations exactly; two-parameter charts turn those bifurcations into curves that show safe operating regions for pairs of design knobs.</p>
<p>The lab draws the speed–inertia chart for Cournot learning with the exact flip curve drawn on top.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Continuation follows a fixed point as a setting changes: predict, correct (Newton), check eigenvalues.</li>
<li>Newton's method solves $F(x) - x = 0$ very quickly.</li>
<li>Two-parameter charts show safe regions; the Cournot flip curve is $\kappa = 1 - 2/(\alpha(a-c))$.</li>
<li>Draw exact curves over computer charts to anchor them.</li></ul></div>`;

LECTURES.z3l3 = R`
<h3>Where you start decides where you end</h3>
<p>Many learning systems have <b>more than one</b> attractor: two conventions in a coordination game, a good and a bad equilibrium, an equilibrium and a cycle, or a chaotic attractor and "collapse" (a firm's output going negative). Having several attractors is called <b>multistability</b>.</p>
<p>The <b>basin of attraction</b> of an attractor is the set of all starting points that end up on it. Picture rain falling on mountains: every drop flows to some valley. The area that drains into one valley is that valley's basin.</p>
<p>Mapping basins answers practical questions: <b>how robust is the good outcome?</b> And <b>how big a shock would push the system into the bad one?</b></p>

<h3>How to map a basin</h3>
<ol><li>Choose a grid of starting points, for example 200 × 200 = 40,000 points in the plane of strategies.</li>
<li>Run learning from each one for a fixed time.</li>
<li>Classify where it ended up (which equilibrium, cycle, chaos, or collapse) and colour that starting point.</li></ol>

<h3>Example 1: coordination with logit learning</h3>
<p>In the matching game of Module z1 with $\beta = 3$, the QREs are 0.071, 0.5 and 0.929, and the middle one is unstable.</p>
<ul><li>Starting with $p &gt; 0.5$ leads to convention A (p → 0.929).</li>
<li>Starting with $p &lt; 0.5$ leads to convention B (p → 0.071).</li></ul>
<p>The boundary between the basins is the unstable QRE at 0.5: simple and smooth, like a ridge between two valleys. With two populations starting differently, the boundary becomes a curve in the plane.</p>

<h3>Example 2: Cournot learning near collapse</h3>
<p>For gradient learning at $\alpha(a - c) = 2.7$, starting points in the square $0 &lt; q_1, q_2 &lt; 0.6$ (in scaled units) either settle on the chaotic attractor or overshoot so far that an output goes negative (collapse). A computer scan gives:</p>
<table class="tbl"><tr><th>$\alpha(a - c)$</th><th>Share of starts that stay feasible</th></tr>
<tr><td>2.0</td><td>91%</td></tr>
<tr><td>2.5</td><td>84%</td></tr>
<tr><td>2.7</td><td>82%</td></tr>
<tr><td>2.8</td><td>80%</td></tr></table>
<p>Faster learning shrinks the safe basin, and its edges become ragged: two starting points very close together can have different fates. Very large starting outputs overshoot into negative values in one step.</p>

<h3>Fractal and riddled basins</h3>
<ul><li><b>Fractal boundaries</b> (see the Chaos Theory Steps app): the boundary is infinitely detailed, like a coastline. Near it, the outcome is unpredictable even when the final behaviour is simple, and better measurement helps only slowly.</li>
<li><b>Riddled basins:</b> in symmetric games with synchronized chaotic attractors (Module z3 lesson 1), <b>every</b> neighbourhood of the attractor, however small, can contain points that escape to a different outcome. Even a tiny push may change the ending: a severe form of fragility (Alexander, Yorke, You and Kan 1992).</li></ul>

<h3>Measuring robustness</h3>
<table class="tbl"><tr><th>Measure</th><th>Meaning</th></tr>
<tr><td><b>Basin size</b></td><td>The share of realistic starting points that reach the good outcome</td></tr>
<tr><td><b>Basin stability</b> (Menck and others 2013)</td><td>The probability of returning to the good outcome after a random shock of a given size</td></tr>
<tr><td><b>Distance to the boundary</b></td><td>The smallest shock that tips the system into the bad outcome</td></tr></table>
<div class="derive"><h4>Basin stability in practice</h4>
<p>Start at the good outcome, apply 1,000 random shocks of a chosen size, and count how many runs return. If 940 return, the basin stability is 0.94 for that shock size. Repeat for bigger shocks to see how quickly robustness falls.</p></div>
<p class="key">Basins show which outcomes are robust. Map them on a grid of starts; fast learning shrinks and roughens safe basins, and symmetric chaos can produce riddled basins where any small shock may change the outcome.</p>
<p>The basin explorer colours starting points for Cournot learning by their fate.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A basin of attraction is all starting points that end at a given attractor.</li>
<li>Map basins by running learning from a grid of starts and colouring by outcome.</li>
<li>In the β = 3 coordination game, the unstable QRE at 0.5 separates the two basins.</li>
<li>Riddled basins: every neighbourhood of the attractor contains escaping points.</li></ul></div>`;

LECTURES.z3l4 = R`
<h3>Why reproducibility matters here</h3>
<p>Claims about chaos depend on computer details: step sizes, how much transient was thrown away, starting points, even rounding. Two groups running "the same" model can disagree because of small choices nobody wrote down. <b>Reproducible</b> research means anyone can rerun your work and get the same results. It turns your figures into something others can check and build on, and it is one of the strongest ways to become the reference in a niche.</p>

<h3>A reproducibility checklist</h3>
<table class="tbl"><tr><th>Item</th><th>What to do</th></tr>
<tr><td>Environment</td><td>Record exact package versions (a "requirements" or "environment" file), because results can change between versions</td></tr>
<tr><td>Randomness</td><td>Fix and report the random "seed" (the starting number of the random generator) for random starts, noise and random games</td></tr>
<tr><td>Parameters</td><td>Keep all settings in one configuration file, saved with each result</td></tr>
<tr><td>Numerics</td><td>Report the method, step size, transient length, number of steps and tolerances</td></tr>
<tr><td>Figures</td><td>Make every figure from a script, never by hand</td></tr>
<tr><td>Tests</td><td>Automatic tests against exact results (for example, the Cournot flip at $g = 2$, and $\lambda = \ln 2$ for the logistic map at $r = 4$)</td></tr>
<tr><td>Archiving</td><td>Release on GitHub and archive with a DOI (through Zenodo) so the exact version can be cited</td></tr></table>

<h3>Designing a learning-dynamics toolbox</h3>
<p>A good software toolbox follows the three-part model of Module 1 (game + learning rule = dynamical system), keeping each part separate:</p>
<ul><li><b>Games:</b> objects that give payoffs and slopes (matrix games, games with number actions, network games).</li>
<li><b>Learning rules:</b> functions that turn a state and payoffs into the next state (replicator, MWU, Q-learning, gradient play, with optional inertia or delay).</li>
<li><b>Analysis tools</b> that work with any combination: fixed points, Jacobians (by formula or automatic differentiation), eigenvalues, bifurcation diagrams, Lyapunov spectra (QR), basin maps, continuation, 0–1 tests.</li></ul>
<p>The payoff: any new game or learning rule immediately gets <b>every</b> analysis tool for free. It is like a phone charger with a standard plug: any new device works with every charger. An open-source project such as your own <i>stratchaos</i> toolbox can follow exactly this structure.</p>

<h3>Benchmark problems</h3>
<p>Include standard test cases with known answers, so users can check that the toolbox works correctly:</p>
<table class="tbl"><tr><th>Benchmark</th><th>Known result</th><th>Module</th></tr>
<tr><td>Logistic map</td><td>Flip at $r = 3$; $\lambda = \ln 2$ at $r = 4$</td><td>3, 4</td></tr>
<tr><td>Cournot gradient learning</td><td>Flip at $\alpha(a - c) = 2$; chaos from about 2.57</td><td>7</td></tr>
<tr><td>Zero-sum RPS replicator</td><td>Product $x_1x_2x_3$ stays fixed; $\lambda_1 \approx 0$</td><td>5</td></tr>
<tr><td>Sato–Akiyama–Farmer RPS</td><td>Positive $\lambda_1$ for $\varepsilon_x = -\varepsilon_y = 0.5$ on chaotic orbits</td><td>6</td></tr>
<tr><td>Shapley game, fictitious play</td><td>Never converges; runs grow like compound interest</td><td>6</td></tr>
<tr><td>Rotating game $xy$</td><td>GDA distance × $\sqrt{1 + \eta^2}$ per step; extragradient converges</td><td>8</td></tr>
<tr><td>Two-route MWU</td><td>Flip at $\eta = 3$ (for $c_1 = x$, $c_2 = 2(1 - x)$); time-average 2/3</td><td>z2</td></tr></table>
<div class="derive"><h4>A benchmark test in code</h4>
<p>A test for a Lyapunov routine might say: "compute $\lambda$ for the logistic map at $r = 4$ with 100,000 steps; check that the answer is within 0.01 of $\ln 2 = 0.693$." If a later code change breaks the routine, the test fails immediately and tells you.</p></div>

<h3>Documentation and teaching</h3>
<p>Write a short tutorial notebook for each benchmark, matching this course's lessons. Users learn faster, cite more, and contribute improvements back. A methods paper describing the toolbox (and any new algorithm in it) makes the software citable in its own right.</p>
<p class="key">Reproducible research = recorded environments, seeds, configuration files, scripted figures, tests against exact results and archived releases. A toolbox that separates games, rules and analysis, with benchmarks, becomes a community resource.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaos claims depend on computer details, so record and share them all.</li>
<li>Checklist: versions, seeds, configuration, numerics, scripted figures, tests, DOI.</li>
<li>Separate games, learning rules and analysis so every tool works with everything.</li>
<li>Benchmarks with known answers (like $\lambda = \ln 2$ at $r = 4$) catch bugs.</li></ul></div>`;
