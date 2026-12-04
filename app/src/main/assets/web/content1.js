/* Strategic Chaos Steps — lesson content, part 1 (modules 1–5).
   Math uses KaTeX: $...$ inline, $$...$$ display. String.raw keeps backslashes. */
var R = String.raw;
var MODULES = [];

MODULES.push({
  id: "m1", title: "Start here: the big idea", icon: "🧭",
  intro: "What this field studies, why it matters now, and how to use this app.",
  lessons: [
    { id: "m1l1", title: "Equilibrium is a destination, learning is the journey",
      body: R`<p>Classical game theory asks: <b>if every player is rational, where do they end up?</b> The answer is an equilibrium, usually a Nash equilibrium.</p>
<p>Real players (firms, radios, trading bots, students, tourists) do not jump straight to an equilibrium. They <b>adjust step by step</b>: they try something, see the result, and change. That adjustment process is a <b>dynamical system</b>, and dynamical systems do not always settle down.</p>
<p>When players learn at the same time, three things can happen:</p>
<table class="tbl"><tr><th>Outcome</th><th>What you see</th><th>Example</th></tr>
<tr><td><b>Convergence</b></td><td>Strategies settle at an equilibrium</td><td>Radios reach target power levels</td></tr>
<tr><td><b>Cycles</b></td><td>Strategies keep repeating a loop</td><td>Price wars that rise and crash in turns</td></tr>
<tr><td><b>Chaos</b></td><td>Strategies never repeat and are unpredictable long-term, though the rules are deterministic</td><td>Learning firms whose outputs jump irregularly</td></tr></table>
<p class="key"><b>The field in one sentence:</b> we study when intelligent agents that learn against each other converge, cycle or become chaotic, and how to control the outcome.</p>
<p>This matters more every year, because more and more decisions are made by <b>learning algorithms interacting with other learning algorithms</b>: pricing software, trading systems, network protocols, recommender systems and multi-agent AI.</p>`,
      formulas: [],
      quiz: [
        { q: "What does this field mainly study?", options: ["Which equilibrium is fair", "Where learning players actually go over time: convergence, cycles or chaos", "How to compute Nash equilibria faster", "How to train a single neural network"], a: 1, why: "The focus is the dynamics of learning in games, not only the equilibrium itself." },
        { q: "Chaos in a learning system means…", options: ["The rules are random", "The rules are deterministic but long-term behaviour is unpredictable and never repeats", "The players stop learning", "The system has no equilibrium at all"], a: 1, why: "Chaos is deterministic: no randomness is needed. It is sensitivity to small differences that makes it unpredictable." }
      ] },
    { id: "m1l2", title: "The three-part model: game + learning rule = dynamical system",
      body: R`<p>Every problem in this field is built from three parts:</p>
<ol><li><b>The game</b>: players, actions and payoffs (who wants what).</li>
<li><b>The learning rule</b>: how each player updates its action from experience (best response, gradient step, reinforcement learning, …).</li>
<li><b>The resulting dynamical system</b>: putting 1 and 2 together gives an update equation for the state of all players.</li></ol>
<p>In discrete time (rounds), the state $x(t)$ collects everyone's current strategies and evolves as</p>
$$x(t+1) = F\big(x(t);\ \theta\big)$$
<p>where $\theta$ holds the parameters: payoffs, learning speeds, memory, exploration rates. In continuous time we write $\dot x = f(x;\theta)$.</p>
<p>Once you have $F$, you can use all of dynamical systems and control theory:</p>
<ul><li>Find the <b>fixed points</b> $x^* = F(x^*)$. Nash equilibria are usually among them.</li>
<li>Check their <b>stability</b> using the Jacobian (Module 3).</li>
<li>Draw <b>bifurcation diagrams</b> as $\theta$ changes and measure <b>Lyapunov exponents</b> (Module 4).</li>
<li>Design <b>controllers</b> that stabilize the outcome (Module 8).</li></ul>
<p class="tip">Slow-pace tip: whenever you read a paper in this area, write down these three parts first. It turns a confusing paper into a familiar control problem.</p>`,
      formulas: [{ name: "Learning dynamics (discrete time)", tex: R`x(t+1) = F\big(x(t);\theta\big)` }, { name: "Learning dynamics (continuous time)", tex: R`\dot x = f(x;\theta)` }, { name: "Fixed point", tex: R`x^* = F(x^*;\theta)` }],
      quiz: [
        { q: "Which three parts define a problem in this field?", options: ["Players, referee, prize", "Game, learning rule, resulting dynamical system", "Data, model, loss", "Signal, noise, filter"], a: 1, why: "The game plus the learning rule gives a dynamical system, which we then analyse." },
        { q: R`In $x(t+1)=F(x(t);\theta)$, what is $\theta$?`, options: ["The time step", "The parameters such as payoffs and learning speeds", "The Nash equilibrium", "The noise"], a: 1, why: R`$\theta$ collects the parameters we vary when drawing bifurcation diagrams.` }
      ] },
    { id: "m1l3", title: "What you need, and how to use this app",
      body: R`<p>This course joins two subjects that are usually taught separately: <b>game theory</b> (how people choose when their results depend on each other) and <b>dynamical systems</b> (how things change over time, including chaos). You do not need to be an expert in either. Every tool is built up slowly, with a simulator in most lessons.</p>
<table class="tbl"><tr><th>Skill</th><th>Where it is used here</th><th>Do I need it already?</th></tr>
<tr><td>Basic game theory</td><td>Payoffs, best responses, mixed strategies (Module 2)</td><td>Helpful; Module 2 gives a refresher, and the Game Theory Steps app teaches it from scratch</td></tr>
<tr><td>Algebra and a little calculus</td><td>Derivatives of payoffs, solving for equilibria</td><td>Helpful; every step is shown</td></tr>
<tr><td>Matrices and eigenvalues</td><td>Checking whether learning settles down (Module 3)</td><td>No: explained from scratch with a simulator</td></tr>
<tr><td>Control engineering ideas</td><td>Feedback that calms down learning (Module 8)</td><td>No: explained in plain words</td></tr>
<tr><td>Programming (Python)</td><td>Reproducing results yourself (Module 10)</td><td>Optional</td></tr></table>
<p><b>How to use the app:</b></p>
<ul><li>The course has four levels: <b>Foundations</b> (Modules 1–4), <b>Core results</b> (5–7), <b>Control and applications</b> (8–9) and <b>Research toolkit</b> (10).</li>
<li>Each lesson starts with an <b>In plain words</b> box. If a formula looks heavy, read that box and the worked example first, then come back.</li>
<li>Every formula has a short explanation of what it means and what each symbol is.</li>
<li>The <b>Lab</b> tab collects every simulator. Play with them often: intuition comes from watching the dynamics move.</li>
<li>Go slowly: one lesson a day is enough. Each lesson ends with a short quiz.</li></ul>
<p class="key"><b>The whole course in one sentence:</b> when intelligent agents learn against each other, they may settle down, go round in cycles, or behave chaotically, and we can often predict and control which.</p>`,
      formulas: [],
      quiz: [
        { q: "Do you need to know eigenvalues before starting?", options: ["Yes, it is a prerequisite", "No, they are explained from scratch in Module 3", "Only for the quizzes", "Only in Module 10"], a: 1, why: "Every tool is introduced slowly, with a simulator to build intuition." },
        { q: "Where in the app can you open every simulator directly?", options: ["Progress tab", "Lab tab", "Settings", "Formulas tab"], a: 1, why: "The Lab tab lists all simulators, grouped by level." }
      ] }
  ]
});

MODULES.push({
  id: "m2", title: "Game theory essentials", icon: "🎲",
  intro: "Only the game theory you need for learning dynamics: best responses, mixed strategies, important game families, and games with continuous actions.",
  lessons: [
    { id: "m2l1", title: "Best responses and Nash equilibrium",
      body: R`<p>A game has players $i = 1,\dots,n$, each choosing an action $s_i$ and receiving payoff $u_i(s_i, s_{-i})$, where $s_{-i}$ means everyone else's actions.</p>
<p>A <b>best response</b> is the action that gives the highest payoff against what the others are doing:</p>
$$BR_i(s_{-i}) = \arg\max_{s_i} u_i(s_i, s_{-i})$$
<p>A <b>Nash equilibrium</b> is a profile where everyone is already best-responding, so nobody wants to change alone:</p>
$$s_i^* \in BR_i(s_{-i}^*) \quad \text{for every player } i$$
<p>Notice something important for us: a Nash equilibrium is a <b>fixed point</b> of the best-response map. That is exactly why learning dynamics and Nash equilibria are linked: equilibria are where learning <i>could</i> stop. Whether learning actually gets there is a separate question, and the subject of this app.</p>`,
      formulas: [{ name: "Best response", tex: R`BR_i(s_{-i}) = \arg\max_{s_i} u_i(s_i,s_{-i})` }, { name: "Nash equilibrium", tex: R`s_i^* \in BR_i(s_{-i}^*)\ \ \forall i` }],
      quiz: [
        { q: "A Nash equilibrium is…", options: ["The outcome with the highest total payoff", "A profile where no player gains by changing alone", "Always reached by learning", "Unique in every game"], a: 1, why: "No unilateral deviation helps. It need not be efficient, unique, or reachable by learning." },
        { q: "Why are Nash equilibria fixed points?", options: ["Because payoffs are constant", "Because at a Nash equilibrium the best-response map returns the same profile", "Because players stop playing", "They are not fixed points"], a: 1, why: R`If $s^*$ is a Nash equilibrium, applying best responses gives $s^*$ again.` }
      ] },
    { id: "m2l2", title: "Mixed strategies and the simplex",
      body: R`<p>Players can randomize. A <b>mixed strategy</b> over $k$ actions is a probability vector $x = (x_1,\dots,x_k)$ with $x_j \ge 0$ and $\sum_j x_j = 1$. The set of all such vectors is the <b>simplex</b> $\Delta$. For 3 actions it is a triangle, which is why you will see many triangle plots in this field.</p>
<p>With payoff matrices $A$ (row player) and $B$ (column player), and mixed strategies $x$ and $y$, expected payoffs are</p>
$$u_1 = x^\top A\, y, \qquad u_2 = x^\top B\, y$$
<p>The payoff of pure action $j$ against $y$ is $(Ay)_j$. This vector of “action payoffs” drives almost every learning rule.</p>
<p><b>Rock–Paper–Scissors</b> (win +1, lose −1, tie 0) has no pure equilibrium. Its unique Nash equilibrium is to mix equally: $x^* = (1/3, 1/3, 1/3)$. RPS will be our favourite laboratory, because learning around this equilibrium can converge, cycle or become chaotic depending on small details.</p>
<table class="payoff"><tr><th></th><th>Rock</th><th>Paper</th><th>Scissors</th></tr>
<tr><th>Rock</th><td>ε</td><td>−1</td><td>+1</td></tr>
<tr><th>Paper</th><td>+1</td><td>ε</td><td>−1</td></tr>
<tr><th>Scissors</th><td>−1</td><td>+1</td><td>ε</td></tr></table>
<p class="muted small">Row player's payoffs. We add a tie payoff ε on the diagonal; ε = 0 is the standard game.</p>`,
      formulas: [{ name: "Simplex", tex: R`\Delta = \{x \in \mathbb{R}^k : x_j \ge 0,\ \textstyle\sum_j x_j = 1\}` }, { name: "Expected payoff", tex: R`u_1 = x^\top A y,\quad u_2 = x^\top B y` }, { name: "RPS equilibrium", tex: R`x^* = y^* = \left(\tfrac13,\tfrac13,\tfrac13\right)` }],
      quiz: [
        { q: "For a game with 3 actions, the simplex looks like…", options: ["A line segment", "A triangle", "A cube", "A circle"], a: 1, why: "Three probabilities that sum to 1 live on a triangle." },
        { q: R`What does $(Ay)_j$ mean?`, options: ["The probability of action j", "The expected payoff of pure action j against the opponent's mix y", "The Nash equilibrium", "The learning rate"], a: 1, why: R`Row $j$ of $A$ times $y$ is action $j$'s average payoff.` }
      ] },
    { id: "m2l3", title: "Game families that decide whether learning settles",
      body: R`<p>The <b>structure</b> of the game strongly predicts what learning does. Learn to recognise these families:</p>
<table class="tbl"><tr><th>Family</th><th>Definition (plain words)</th><th>Typical learning behaviour</th></tr>
<tr><td><b>Potential games</b></td><td>One function $\Phi$ tracks every player's incentive: any unilateral gain raises $\Phi$</td><td>Usually converges (learning climbs $\Phi$ like gradient ascent). Congestion and many power-control games are here</td></tr>
<tr><td><b>Zero-sum games</b></td><td>One player's gain is the other's loss: $B = -A$</td><td>Rotation around the equilibrium: cycles, or divergence for discrete-step learners</td></tr>
<tr><td><b>Coordination games</b></td><td>Players gain by matching</td><td>Converges, but to which equilibrium depends on the start</td></tr>
<tr><td><b>Dominance-solvable</b></td><td>Removing dominated actions leaves one profile</td><td>Converges for most reasonable rules</td></tr>
<tr><td><b>General / “complicated” games</b></td><td>Many actions, mixed competitive and cooperative parts</td><td>Cycles and chaos are common (Module 6)</td></tr></table>
<p>A useful mental picture: every game's learning dynamics have a <b>“climbing” part</b> (potential-like, pulls toward equilibrium) and a <b>“rotating” part</b> (zero-sum-like, swirls around it). Convergence depends on which part wins. We make this precise in Module 5.</p>`,
      formulas: [{ name: "Potential game condition", tex: R`u_i(s_i', s_{-i}) - u_i(s_i, s_{-i}) = \Phi(s_i', s_{-i}) - \Phi(s_i, s_{-i})` }, { name: "Zero-sum", tex: R`B = -A` }],
      quiz: [
        { q: "In which family does learning typically converge, because it behaves like climbing one function?", options: ["Zero-sum games", "Potential games", "RPS", "Shapley's game"], a: 1, why: R`In potential games every improvement raises $\Phi$, so learning acts like gradient ascent.` },
        { q: "What is the typical behaviour of learning in zero-sum games?", options: ["Fast convergence", "Rotation: cycles or outward spirals", "Immediate collapse", "Nothing moves"], a: 1, why: "The adversarial structure creates rotation around the equilibrium." }
      ] },
    { id: "m2l4", title: "Games with continuous actions: the Cournot duopoly",
      body: R`<p>Many engineering and business games have <b>continuous actions</b>: quantity, price, transmit power, marketing budget. Payoffs are smooth functions, so we can use derivatives.</p>
<p><b>Cournot duopoly.</b> Two firms choose outputs $q_1, q_2 \ge 0$. The market price is $p = a - b(q_1+q_2)$ and each unit costs $c$. Firm $i$'s profit is</p>
$$\pi_i = q_i\big(a - b(q_1+q_2) - c\big)$$
<p>Setting $\partial \pi_i / \partial q_i = a - c - 2bq_i - bq_j = 0$ gives the best response</p>
$$q_i = BR(q_j) = \frac{a - c - b\,q_j}{2b}$$
<p>Solving both best responses together gives the Nash equilibrium</p>
$$q_1^* = q_2^* = \frac{a-c}{3b}$$
<div class="derive"><h4>Step by step: where 30 and 40 come from</h4>
<p>Take $a = 100$ (the highest price anyone would pay), $b = 1$ (each extra unit on the market lowers the price by ₱1) and $c = 10$ (cost of one unit). These are round numbers chosen so you can check by hand.</p>
<ol><li>Marginal profit of firm 1: $a - c - 2bq_1 - bq_2 = 90 - 2q_1 - q_2$.</li>
<li>Set it to zero: $q_1 = (90 - q_2)/2$. By symmetry $q_2 = (90 - q_1)/2$.</li>
<li>At the equilibrium $q_1 = q_2 = q^*$, so $q^* = (90 - q^*)/2$, giving $3q^* = 90$ and $q^* = 30$.</li>
<li>Total output $60$, so the price is $p = 100 - 60 = 40$.</li>
<li>Profit of each firm: $(40 - 10) \times 30 = 900$.</li></ol></div>
<p>The <b>marginal profit</b> $\partial \pi_i/\partial q_i$ tells a firm which way to move. A firm that does not know the demand curve can still estimate this slope from experience and move uphill. That is <b>gradient learning</b>, our main worked example in Module 7.</p>`,
      formulas: [{ name: "Cournot profit", tex: R`\pi_i = q_i\big(a - b(q_1+q_2) - c\big)` }, { name: "Marginal profit", tex: R`\frac{\partial \pi_i}{\partial q_i} = a - c - 2bq_i - bq_j` }, { name: "Cournot best response", tex: R`q_i = \frac{a-c-bq_j}{2b}` }, { name: "Cournot–Nash output", tex: R`q^* = \frac{a-c}{3b}` }],
      quiz: [
        { q: "With a = 100, b = 1, c = 10, the Cournot–Nash output of each firm is…", options: ["45", "30", "33.3", "90"], a: 1, why: R`$q^*=(a-c)/(3b) = 90/3 = 30$.` },
        { q: "Gradient learning means a firm…", options: ["Copies its rival", "Moves its output in the direction of its marginal profit", "Chooses randomly", "Solves for the Nash equilibrium directly"], a: 1, why: "It follows the local slope of its profit, without needing the full model." }
      ] }
  ]
});

MODULES.push({
  id: "m3", title: "Dynamical systems essentials", icon: "🌀",
  intro: "Maps and flows, stability by eigenvalues, bifurcations, and what chaos really is, with the logistic map as a guide.",
  lessons: [
    { id: "m3l1", title: "Maps and flows",
      body: R`<p>A <b>map</b> updates the state in discrete steps: $x(t+1) = F(x(t))$. A <b>flow</b> changes it continuously: $\dot x = f(x)$. Learning in rounds (repeated games, algorithm iterations) gives maps; learning in large populations or with tiny steps gives flows.</p>
<p>The two are linked by the step size. An Euler step of a flow with step $h$ gives the map</p>
$$x(t+1) = x(t) + h\, f\big(x(t)\big)$$
<p>This simple fact explains a lot in this field: a flow that only <b>circles</b> around an equilibrium becomes, after discretization, a map that <b>spirals outward</b>. Large learning rates make discrete learners less stable than their continuous-time idealization.</p>
<p>Key vocabulary:</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Trajectory / orbit</td><td>The sequence of states from one starting point</td></tr>
<tr><td>Fixed point</td><td>$x^* = F(x^*)$ (map) or $f(x^*) = 0$ (flow)</td></tr>
<tr><td>Periodic orbit</td><td>Returns to the same state after $p$ steps: $F^p(x) = x$</td></tr>
<tr><td>Attractor</td><td>The set that nearby trajectories approach and stay in</td></tr>
<tr><td>Basin of attraction</td><td>All starting points that end up on a given attractor</td></tr></table>`,
      formulas: [{ name: "Map", tex: R`x(t+1)=F\big(x(t)\big)` }, { name: "Flow", tex: R`\dot x = f(x)` }, { name: "Euler discretization", tex: R`x(t+1)=x(t)+h\,f\big(x(t)\big)` }, { name: "Period-p orbit", tex: R`F^{p}(x)=x` }],
      quiz: [
        { q: "Learning that updates once per round is best described as…", options: ["A flow", "A map", "A stochastic differential equation only", "A static game"], a: 1, why: "Round-by-round updates are discrete-time maps." },
        { q: "Why can discrete learners be less stable than continuous ones?", options: ["They use less data", "A finite step size turns gentle circling into an outward spiral", "They cannot have fixed points", "They are random"], a: 1, why: "Discretizing a rotation with step h multiplies the radius by a factor larger than 1." }
      ] },
    { id: "m3l2", title: "Stability by linearization",
      body: R`<p>Near a fixed point $x^*$, a smooth map behaves like a linear map. Let $z = x - x^*$ be the small deviation. Then</p>
$$z(t+1) \approx J\, z(t), \qquad J = \frac{\partial F}{\partial x}\Big|_{x^*}$$
<p>$J$ is the <b>Jacobian</b>. Its eigenvalues $\lambda_k$ decide the local behaviour:</p>
<table class="tbl"><tr><th>System</th><th>Stable if</th><th>Boundary of stability</th></tr>
<tr><td>Map $x(t+1)=F(x)$</td><td>all $|\lambda_k| < 1$ (inside the unit circle)</td><td>an eigenvalue reaches $|\lambda| = 1$</td></tr>
<tr><td>Flow $\dot x = f(x)$</td><td>all $\text{Re}\,\lambda_k < 0$ (left half-plane)</td><td>an eigenvalue reaches $\text{Re}\,\lambda = 0$</td></tr></table>
<p>This is the same idea as poles of a discrete-time or continuous-time system in control: <b>unit circle for maps, left half-plane for flows</b>. The largest $|\lambda|$ (the <b>spectral radius</b> $\rho$) is also the convergence rate: the deviation shrinks roughly like $\rho^t$.</p>
<p>For a 2×2 Jacobian you can read stability from the trace $\tau$ and determinant $\Delta$ (the Jury conditions): the map is stable if and only if</p>
$$|\tau| < 1 + \Delta \quad\text{and}\quad \Delta < 1$$
<p>Try the simulator: move the entries of $J$ and watch the eigenvalues cross the unit circle.</p>`,
      widget: "stability", labName: "Eigenvalues and stability of a 2-D map",
      formulas: [{ name: "Linearization", tex: R`z(t+1)\approx J z(t),\quad J=\frac{\partial F}{\partial x}\Big|_{x^*}` }, { name: "Map stability", tex: R`\rho(J)=\max_k|\lambda_k|<1` }, { name: "Flow stability", tex: R`\max_k \operatorname{Re}\lambda_k < 0` }, { name: "Jury conditions (2×2 map)", tex: R`|\operatorname{tr}J| < 1+\det J,\quad \det J < 1` }],
      quiz: [
        { q: "A fixed point of a MAP is locally stable when…", options: ["All eigenvalues have negative real part", "All eigenvalues lie inside the unit circle", "The trace is zero", "The determinant is negative"], a: 1, why: R`For maps the condition is $|\lambda|<1$; negative real parts is the condition for flows.` },
        { q: "The spectral radius ρ = 0.5 means the deviation shrinks roughly…", options: ["by half every step", "linearly", "not at all", "by 5% every step"], a: 0, why: R`The deviation behaves like $\rho^t = 0.5^t$.` },
        { q: R`A 2×2 map has $\operatorname{tr}J = 0.4$ and $\det J = 0.3$. Is it stable?`, options: ["Yes", "No"], a: 0, why: R`$|0.4| < 1.3$ and $0.3 < 1$: both Jury conditions hold.` }
      ] },
    { id: "m3l3", title: "Bifurcations: how stability is lost",
      body: R`<p>A <b>bifurcation</b> is a qualitative change in behaviour when a parameter $\theta$ crosses a critical value. For maps, it happens exactly when an eigenvalue of the Jacobian crosses the unit circle. Where it crosses tells you what happens next:</p>
<table class="tbl"><tr><th>Eigenvalue crosses at</th><th>Name</th><th>What you see</th></tr>
<tr><td>$\lambda = +1$</td><td>Fold (saddle-node), or transcritical / pitchfork</td><td>Fixed points appear, disappear or exchange stability</td></tr>
<tr><td>$\lambda = -1$</td><td><b>Flip</b> (period-doubling)</td><td>A 2-cycle is born: the state alternates high, low, high, low</td></tr>
<tr><td>Complex pair, $|\lambda| = 1$</td><td>Neimark–Sacker</td><td>A closed invariant curve: quasi-periodic oscillation</td></tr></table>
<p>For flows the analogue of the complex-pair case is the <b>Hopf bifurcation</b> (a limit cycle is born when a complex pair crosses the imaginary axis).</p>
<p class="key">In learning games the <b>flip bifurcation</b> is the classic warning sign of over-reaction: players adjust so strongly that they overshoot the equilibrium every round. Repeated flips (2, 4, 8, … cycles) are the famous <b>period-doubling route to chaos</b>.</p>
<p>The ratios between successive period-doubling parameter values approach the <b>Feigenbaum constant</b> $\delta \approx 4.669$, the same number for a large class of smooth one-hump maps.</p>`,
      formulas: [{ name: "Flip bifurcation condition", tex: R`\lambda(\theta_c) = -1` }, { name: "Fold condition", tex: R`\lambda(\theta_c) = +1` }, { name: "Feigenbaum constant", tex: R`\delta=\lim_{n\to\infty}\frac{\theta_{n}-\theta_{n-1}}{\theta_{n+1}-\theta_{n}}\approx 4.669` }],
      quiz: [
        { q: "An eigenvalue crossing the unit circle at λ = −1 produces…", options: ["A fold", "A period-2 cycle (flip / period-doubling)", "A Hopf limit cycle", "Nothing"], a: 1, why: "λ = −1 means the deviation flips sign each step, which grows into a 2-cycle." },
        { q: "In learning games, a flip bifurcation usually signals…", options: ["Players learning too slowly", "Players over-reacting and overshooting", "A new Nash equilibrium", "Cooperation"], a: 1, why: "Over-reaction makes the state jump past the equilibrium each round." }
      ] },
    { id: "m3l4", title: "The logistic map: a route to chaos you can watch",
      body: R`<p>The logistic map is the simplest system that shows the whole story:</p>
$$x(t+1) = r\,x(t)\,\big(1 - x(t)\big), \qquad 0 \le x \le 1$$
<p>It has a nonzero fixed point $x^* = 1 - 1/r$ with slope $f'(x^*) = 2 - r$.</p>
<div class="derive"><h4>Step by step: the fixed point and its slope</h4>
<ol><li>A fixed point satisfies $x = r x(1 - x)$. Divide by $x \ne 0$: $1 = r(1 - x)$, so $x^* = 1 - 1/r$.</li>
<li>The slope of $f(x) = rx - rx^2$ is $f'(x) = r - 2rx = r(1 - 2x)$.</li>
<li>At $x^*$: $1 - 2x^* = 1 - 2 + 2/r = -1 + 2/r$, so $f'(x^*) = r(-1 + 2/r) = 2 - r$.</li>
<li>Example $r = 2.8$: $x^* = 1 - 1/2.8 \approx 0.643$ and slope $-0.8$, so the deviation shrinks to 80% each step while flipping sign. That is why the cobweb spirals inward.</li></ol></div>
<p>So:</p>
<ul><li>For $1 < r < 3$: $|2 - r| < 1$, the fixed point is stable.</li>
<li>At $r = 3$: slope $= -1$, a <b>flip bifurcation</b>; a 2-cycle appears.</li>
<li>Further doublings at $r \approx 3.449$ (period 4), $3.544$ (period 8), …</li>
<li>From $r_\infty \approx 3.5699$: <b>chaos</b>, interrupted by periodic windows (the period-3 window starts at $r = 1 + \sqrt 8 \approx 3.828$).</li></ul>
<p>In the simulator, two runs start only 0.000001 apart. In the regular regime they stay together; in chaos they separate completely after a few dozen steps. The <b>cobweb</b> plot shows how each step is built: go up to the curve, across to the diagonal, repeat.</p>
<p class="tip">Why this matters for games: the Cournot learning model in Module 7 follows exactly this pattern, with the learning speed playing the role of $r$.</p>`,
      widget: "logistic", labName: "Logistic map: cobweb and sensitivity",
      formulas: [{ name: "Logistic map", tex: R`x(t+1)=r\,x(t)\big(1-x(t)\big)` }, { name: "Fixed point and slope", tex: R`x^*=1-\tfrac1r,\quad f'(x^*)=2-r` }, { name: "Onset of chaos", tex: R`r_\infty \approx 3.5699` }],
      quiz: [
        { q: "At which r does the logistic map's fixed point lose stability?", options: ["r = 1", "r = 2", "r = 3", "r = 4"], a: 2, why: R`The slope $2-r$ reaches $-1$ at $r=3$.` },
        { q: "What happens to two runs that start 0.000001 apart when r = 3.9?", options: ["They stay identical", "They separate to completely different values within a few dozen steps", "They both go to zero", "They both go to 1"], a: 1, why: "That is sensitive dependence on initial conditions, the hallmark of chaos." }
      ] },
    { id: "m3l5", title: "What chaos is (and is not)",
      body: R`<p>A system is called <b>chaotic</b> when its long-run behaviour is:</p>
<ol><li><b>Deterministic</b>: no randomness in the rules.</li>
<li><b>Bounded</b>: it does not blow up.</li>
<li><b>Aperiodic</b>: it never settles into a fixed point or exact cycle.</li>
<li><b>Sensitive to initial conditions</b>: tiny differences grow exponentially, like $e^{\lambda t}$ with $\lambda > 0$.</li></ol>
<p>Sensitivity limits prediction. If your measurement error is $\delta_0$ and you can tolerate error $\Delta$, you can predict only about</p>
$$T_{\text{pred}} \approx \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$$
<p>steps ahead. Ten times better measurement adds only $\ln 10/\lambda$ steps.</p>
<div class="derive"><h4>Step by step: the prediction horizon</h4>
<ol><li>An error of size $\delta_0$ grows like $\delta_0 e^{\lambda t}$.</li>
<li>Prediction fails when the error reaches the tolerance $\Delta$: $\delta_0 e^{\lambda T} = \Delta$.</li>
<li>Take logs: $\lambda T = \ln(\Delta/\delta_0)$, so $T = \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$.</li>
<li>Example: $\lambda = 0.5$, $\delta_0 = 0.001$, $\Delta = 0.1$ gives $T = 2\ln 100 \approx 9.2$ steps. With $\delta_0 = 0.0001$: $T = 2\ln 1000 \approx 13.8$, only 4.6 steps more.</li></ol></div>
<p>Two kinds of chaos appear in learning games:</p>
<table class="tbl"><tr><th>Kind</th><th>Where</th><th>Picture</th></tr>
<tr><td><b>Dissipative</b> chaos</td><td>Systems that contract volume (e.g. learning with damping, Cournot learning)</td><td>A <b>strange attractor</b>: trajectories from many starts converge onto a fractal set and move chaotically on it</td></tr>
<tr><td><b>Conservative</b> (Hamiltonian) chaos</td><td>Systems that preserve a quantity (e.g. replicator learning in zero-sum games)</td><td>No attractor; chaotic regions mixed with regular tori; behaviour depends strongly on the start</td></tr></table>
<p class="warn"><b>Chaos is not noise.</b> Noisy data can look irregular without being chaotic. You must test for determinism and positive Lyapunov exponents (Module 4) before claiming chaos in a paper.</p>`,
      formulas: [{ name: "Exponential separation", tex: R`\|\delta(t)\| \approx \|\delta(0)\|\,e^{\lambda t}` }, { name: "Prediction horizon", tex: R`T_{\text{pred}}\approx \frac1\lambda \ln\frac{\Delta}{\delta_0}` }],
      quiz: [
        { q: "Which is NOT a property of chaos?", options: ["Deterministic rules", "Sensitive dependence", "Random external shocks are required", "Bounded, aperiodic behaviour"], a: 2, why: "Chaos needs no randomness: it is generated by deterministic rules." },
        { q: "If λ = 0.5 per step, improving measurement accuracy 10× extends the prediction horizon by about…", options: ["10× longer", "4.6 steps", "0.5 steps", "It does not help"], a: 1, why: R`$\ln 10/\lambda = 2.303/0.5 \approx 4.6$ steps.` }
      ] }
  ]
});

MODULES.push({
  id: "m4", title: "Measuring chaos", icon: "📏",
  intro: "Lyapunov exponents, bifurcation diagrams, tests for data, and a checklist so your claims survive peer review.",
  lessons: [
    { id: "m4l1", title: "Lyapunov exponents",
      body: R`<p>The <b>Lyapunov exponent</b> $\lambda$ is the average exponential rate at which nearby trajectories separate. It is the single most important number for claiming chaos.</p>
<p><b>One-dimensional map.</b> Along a trajectory, small errors are multiplied by $|f'(x_t)|$ each step, so</p>
$$\lambda = \lim_{N\to\infty}\frac1N\sum_{t=0}^{N-1}\ln\big|f'(x_t)\big|$$
<p><b>Higher dimensions</b> (the case for games). Follow a tangent vector $v$ with the Jacobian and renormalize it every step (the Benettin method):</p>
$$w = J(x_t)\,v_t,\qquad v_{t+1} = \frac{w}{\|w\|},\qquad \lambda_1 = \frac1N\sum_{t}\ln\|w\|$$
<p>This gives the <b>largest</b> Lyapunov exponent $\lambda_1$. How to read it:</p>
<table class="tbl"><tr><th>$\lambda_1$</th><th>Meaning</th></tr>
<tr><td>$< 0$</td><td>Converges to a fixed point or stable cycle</td></tr>
<tr><td>$\approx 0$</td><td>Neutral: quasi-periodic motion, or right at a bifurcation</td></tr>
<tr><td>$> 0$</td><td>Chaos (for a bounded trajectory)</td></tr></table>
<p>For flows the same idea applies in continuous time: integrate two nearby trajectories, measure their separation every $\Delta t$, renormalize, and average $\ln(\text{growth})/\Delta t$.</p>`,
      formulas: [{ name: "Lyapunov exponent (1-D map)", tex: R`\lambda=\lim_{N\to\infty}\frac1N\sum_{t=0}^{N-1}\ln|f'(x_t)|` }, { name: "Benettin method", tex: R`w=J(x_t)v_t,\ \ v_{t+1}=\frac{w}{\|w\|},\ \ \lambda_1=\frac1N\sum_t\ln\|w\|` }],
      quiz: [
        { q: "A bounded trajectory with λ₁ = +0.3 is…", options: ["Converging", "Periodic", "Chaotic", "Diverging to infinity"], a: 2, why: "Positive largest Lyapunov exponent on a bounded trajectory indicates chaos." },
        { q: "Why do we renormalize the tangent vector each step?", options: ["To make it random", "To prevent numerical overflow or underflow while keeping its direction", "To find the Nash equilibrium", "It is optional decoration"], a: 1, why: "Without renormalization the vector would explode or vanish numerically." }
      ] },
    { id: "m4l2", title: "Bifurcation diagrams",
      body: R`<p>A <b>bifurcation diagram</b> shows the long-run behaviour for every value of a parameter in one picture. It is the figure that reviewers expect in every paper of this field.</p>
<p><b>Recipe:</b></p>
<ol><li>Choose a grid of parameter values $\theta_1, \dots, \theta_M$.</li>
<li>For each $\theta$, iterate from a fixed start and <b>discard the transient</b> (for example the first 500 steps).</li>
<li>Plot the next few hundred values of one state variable above $\theta$.</li>
<li>Compute $\lambda_1$ for the same $\theta$ and plot it below with the same horizontal axis.</li></ol>
<p>Reading it: one dot per $\theta$ means a fixed point; two dots means a 2-cycle; a vertical smear means chaos. Where $\lambda_1$ touches 0 you find bifurcations; where it is positive you find chaos.</p>
<p>Switch the simulator between the logistic map and the Cournot learning duopoly and compare. Notice the same period-doubling cascade appears in both.</p>`,
      widget: "bifurc", widgetOpts: { model: "logistic" }, labName: "Bifurcation diagram and Lyapunov exponent",
      formulas: [],
      quiz: [
        { q: "In a bifurcation diagram, a vertical smear of points above a parameter value means…", options: ["A fixed point", "A 2-cycle", "Chaos (or a very long cycle)", "Divergence"], a: 2, why: "Many distinct long-run values indicates chaos; confirm with λ₁ > 0." },
        { q: "Why discard the first few hundred iterations?", options: ["They are wrong", "They are transients, not the long-run behaviour", "To save memory only", "They contain the Nash equilibrium"], a: 1, why: "The diagram should show where the system settles, not how it got there." }
      ] },
    { id: "m4l3", title: "Testing for chaos in data",
      body: R`<p>Sometimes you only have a time series (prices, tourist arrivals, measured strategies), not the equations. Use several tests together:</p>
<table class="tbl"><tr><th>Tool</th><th>Idea</th><th>Chaos looks like</th></tr>
<tr><td><b>Return map</b></td><td>Plot $x(t+1)$ against $x(t)$</td><td>A thin curve or structured set (determinism), not a cloud (noise)</td></tr>
<tr><td><b>Power spectrum</b></td><td>FFT of the series</td><td>Broadband spectrum, unlike the sharp peaks of periodic motion</td></tr>
<tr><td><b>Delay embedding</b> (Takens)</td><td>Rebuild the state from lagged copies: $(x_t, x_{t-\tau}, \dots, x_{t-(m-1)\tau})$</td><td>A low-dimensional attractor</td></tr>
<tr><td><b>Largest Lyapunov from data</b> (Rosenstein et al. 1993; Wolf et al. 1985)</td><td>Track how nearest neighbours in the embedding separate</td><td>Linear growth of mean log-distance with slope $\lambda_1 > 0$</td></tr>
<tr><td><b>0–1 test</b> (Gottwald &amp; Melbourne 2004)</td><td>Drive a 2-D walk with the series and measure its growth</td><td>$K \approx 1$ (regular gives $K \approx 0$)</td></tr></table>
<p>The 0–1 test is attractive for engineers: it needs no embedding and works directly on the series. It builds</p>
$$p(n)=\sum_{j=1}^{n}\phi(j)\cos(jc),\quad s(n)=\sum_{j=1}^{n}\phi(j)\sin(jc)$$
<p>and measures how fast the mean squared displacement of $(p,s)$ grows. Bounded growth gives $K\approx 0$; diffusive growth gives $K\approx 1$.</p>
<p class="warn">With short, noisy social or economic data, be modest: claim “evidence consistent with low-dimensional chaos”, and show surrogate-data tests, rather than claiming proof.</p>`,
      formulas: [{ name: "Delay embedding", tex: R`\mathbf{y}_t=\big(x_t,x_{t-\tau},\dots,x_{t-(m-1)\tau}\big)` }, { name: "0–1 test translation variables", tex: R`p(n)=\sum_{j=1}^{n}\phi(j)\cos(jc),\ \ s(n)=\sum_{j=1}^{n}\phi(j)\sin(jc)` }],
      quiz: [
        { q: "The 0–1 test gives K ≈ 1 for…", options: ["Periodic data", "Chaotic data", "Constant data", "Any data"], a: 1, why: "K near 1 indicates chaos; near 0 indicates regular dynamics." },
        { q: "A return map that is a shapeless cloud suggests…", options: ["Low-dimensional chaos", "Noise or high-dimensional dynamics", "A fixed point", "A 2-cycle"], a: 1, why: "Deterministic low-dimensional chaos leaves visible structure in the return map." }
      ] },
    { id: "m4l4", title: "A checklist that survives peer review",
      body: R`<p>Before you claim chaos (or convergence) in a paper, go through this list:</p>
<ol><li><b>Transients removed</b>: say how many iterations you discarded.</li>
<li><b>Several initial conditions</b>: report whether results depend on the start (multiple attractors are common).</li>
<li><b>Numerical accuracy</b>: for flows, use RK4 or an adaptive solver and check that halving the step changes nothing. Use log-coordinates for probabilities near 0.</li>
<li><b>Convergence of λ₁</b>: plot the running estimate and show it has settled; report it with an uncertainty.</li>
<li><b>Bifurcation diagram + λ₁ curve</b> on the same axis.</li>
<li><b>Analytical anchor</b>: derive at least the first bifurcation by hand (Jacobian, eigenvalues) and show the numerics agree.</li>
<li><b>Robustness to noise</b>: add small noise and check that the qualitative picture survives.</li>
<li><b>Code and parameters available</b>: share them; it increases trust and citations.</li></ol>
<p>Starter code for the largest Lyapunov exponent of any 2-D map (Python):</p>
<pre><code>import numpy as np

def lyapunov(F, J, x0, n=20000, burn=2000):
    x = np.array(x0, float)
    v = np.array([1.0, 0.0])
    total = 0.0
    for t in range(n):
        w = J(x) @ v          # push the tangent vector
        x = F(x)              # move the state
        norm = np.linalg.norm(w)
        v = w / norm          # renormalize
        if t &gt;= burn:
            total += np.log(norm)
    return total / (n - burn)</code></pre>
<p>Module 10 gives complete scripts for the worked example.</p>`,
      formulas: [],
      quiz: [
        { q: "Why check several initial conditions?", options: ["Reviewers like long tables", "Learning systems often have several attractors, so results may depend on the start", "It changes the Nash equilibrium", "It is never needed"], a: 1, why: "Multistability is common in nonlinear learning dynamics." },
        { q: "What is the strongest way to anchor your numerical results?", options: ["Use more colours", "Derive the first bifurcation analytically and show the numerics agree", "Run one very long simulation", "Use a bigger computer"], a: 1, why: "An analytical result (e.g. flip at a computed parameter value) validates the code." }
      ] }
  ]
});

MODULES.push({
  id: "m5", title: "Learning rules as dynamical systems", icon: "🤖",
  intro: "The main learning rules, written as maps and flows: best response, fictitious play, replicator, multiplicative weights, Q-learning and gradient play.",
  lessons: [
    { id: "m5l1", title: "Best-response dynamics and fictitious play",
      body: R`<p><b>Best-response dynamics</b>: each round, players switch to their best response to what others did last round:</p>
$$s_i(t+1) = BR_i\big(s_{-i}(t)\big)$$
<p>Simple, but it often cycles: in Matching Pennies it jumps around forever.</p>
<p><b>Fictitious play</b> (Brown 1951): each player tracks the <b>empirical frequency</b> of the opponent's past actions and best-responds to that average:</p>
$$\bar y(t) = \frac1t\sum_{k=1}^{t} e_{a_{-i}(k)}, \qquad a_i(t+1) \in BR_i\big(\bar y(t)\big)$$
<p>Because the average changes slowly (by about $1/t$ each round), fictitious play is much smoother. It is known to converge (in empirical frequencies) in two-player zero-sum games, 2×2 games, and potential games. But it does <b>not</b> converge in general, as Shapley's example in Module 6 shows.</p>
<p class="tip">Engineering view: fictitious play is a best-response controller fed by a running-average filter. The filter's memory is what makes it smoother than plain best response.</p>`,
      formulas: [{ name: "Best-response dynamics", tex: R`s_i(t+1)=BR_i\big(s_{-i}(t)\big)` }, { name: "Fictitious play", tex: R`a_i(t+1)\in BR_i\big(\bar y(t)\big),\ \ \bar y(t)=\tfrac1t\textstyle\sum_{k\le t} e_{a_{-i}(k)}` }],
      quiz: [
        { q: "Fictitious play best-responds to…", options: ["The opponent's last action only", "The empirical average of the opponent's past actions", "A random action", "The Nash equilibrium"], a: 1, why: "It uses the running frequency of the opponent's past play." },
        { q: "Fictitious play is guaranteed to converge in…", options: ["All games", "Two-player zero-sum games (among others)", "No games", "Only Shapley's game"], a: 1, why: "Robinson (1951) proved convergence for two-player zero-sum games; Shapley showed it fails in general." }
      ] },
    { id: "m5l2", title: "Replicator dynamics",
      body: R`<p>The <b>replicator dynamics</b> (Taylor &amp; Jonker 1978) come from evolution: strategies that earn more than average grow in the population. With mixed strategy $x$ and payoff matrix $A$ (one population playing itself):</p>
$$\dot x_i = x_i\big[(Ax)_i - x^\top A x\big]$$
<p>Read it as: <b>growth rate of strategy $i$ = its payoff minus the average payoff</b>. For two players (two populations) with matrices $A$ and $B$:</p>
$$\dot x_i = x_i\big[(Ay)_i - x^\top A y\big], \qquad \dot y_j = y_j\big[(B^\top x)_j - x^\top B y\big]$$
<p>Key facts:</p>
<ul><li>Every Nash equilibrium is a rest point (fixed point), but not every rest point is Nash (all pure strategies are rest points).</li>
<li>Stable interior rest points are Nash equilibria.</li>
<li>It is not only biology: replicator dynamics are the <b>continuous-time limit of many learning algorithms</b>, including multiplicative weights and Boltzmann Q-learning (next lesson).</li></ul>
<p>The simulator shows single-population RPS. Change the tie payoff ε: for ε &lt; 0 learning converges to (1/3, 1/3, 1/3); at ε = 0 it cycles forever around it; for ε &gt; 0 it drifts out to a cycle along the edges.</p>`,
      widget: "simplex", widgetOpts: { eps: 0, rule: "rep" }, labName: "RPS learning on the simplex",
      formulas: [{ name: "Replicator dynamics (one population)", tex: R`\dot x_i=x_i\big[(Ax)_i-x^\top Ax\big]` }, { name: "Replicator dynamics (two players)", tex: R`\dot x_i=x_i\big[(Ay)_i-x^\top Ay\big],\ \ \dot y_j=y_j\big[(B^\top x)_j-x^\top By\big]` }],
      quiz: [
        { q: "In the replicator equation, a strategy grows when…", options: ["It is played often", "Its payoff is above the population average", "It is a pure strategy", "Its payoff is negative"], a: 1, why: "The bracket is payoff minus average payoff." },
        { q: "In standard RPS (ε = 0), replicator dynamics…", options: ["Converge to (1/3,1/3,1/3)", "Cycle around the equilibrium forever", "Go to a pure strategy", "Become chaotic"], a: 1, why: "The orbits are closed cycles around the interior equilibrium (a conserved quantity exists)." }
      ] },
    { id: "m5l3", title: "Multiplicative weights, softmax and Q-learning",
      body: R`<p><b>Multiplicative weights update</b> (MWU, also called Hedge or exponential weights) is the workhorse of online learning and AI. Each action's weight is multiplied by the exponential of its payoff:</p>
$$x_i(t+1) = \frac{x_i(t)\,e^{\eta\,u_i(t)}}{\sum_k x_k(t)\,e^{\eta\,u_k(t)}}$$
<p>where $u_i(t) = (Ay(t))_i$ and $\eta$ is the step size. Equivalently, $x(t)$ is the <b>softmax</b> of $\eta$ times the cumulative payoffs. As $\eta \to 0$ this becomes exactly the replicator dynamics: <b>replicator is the small-step limit of MWU</b>.</p>
<p><b>Q-learning with Boltzmann (softmax) exploration.</b> Each agent keeps value estimates $Q_i$ and plays $x_i \propto e^{\beta Q_i}$. In the limit of slow learning, the strategy follows the replicator dynamics plus an <b>entropy (exploration) term</b> (Tuyls et al. 2003; Sato &amp; Crutchfield 2003):</p>
$$\frac{\dot x_i}{x_i} = \beta\big[(Ay)_i - x^\top A y\big] + \alpha\Big[-\ln x_i + \sum_k x_k \ln x_k\Big]$$
<p>The first bracket pushes toward better payoffs; the second, scaled by the memory-loss rate $\alpha$, pulls toward uniform play. Their balance decides whether learning converges, cycles or turns chaotic. The rest points are <b>quantal response</b> (logit) equilibria rather than Nash equilibria (Kianercy &amp; Galstyan 2012).</p>
<p>Try MWU in the simulator (switch the rule): at ε = 0 the replicator cycles, but MWU with any fixed η spirals <b>outward</b>.</p>`,
      widget: "simplex", widgetOpts: { eps: 0, rule: "mwu" }, labName: "Multiplicative weights vs replicator",
      formulas: [{ name: "Multiplicative weights (Hedge)", tex: R`x_i(t+1)=\frac{x_i(t)e^{\eta u_i(t)}}{\sum_k x_k(t)e^{\eta u_k(t)}}` }, { name: "Softmax / logit choice", tex: R`x_i=\frac{e^{\beta Q_i}}{\sum_k e^{\beta Q_k}}` }, { name: "Q-learning dynamics with exploration", tex: R`\frac{\dot x_i}{x_i}=\beta\big[(Ay)_i-x^\top Ay\big]+\alpha\Big[-\ln x_i+\sum_k x_k\ln x_k\Big]` }],
      quiz: [
        { q: "As the step size η → 0, MWU becomes…", options: ["Best-response dynamics", "Replicator dynamics", "Fictitious play", "Random play"], a: 1, why: "The continuous-time limit of exponential weights is the replicator equation." },
        { q: "In Boltzmann Q-learning dynamics, the entropy term…", options: ["Pushes toward the best action", "Pulls strategies toward uniform (exploration)", "Has no effect", "Makes payoffs larger"], a: 1, why: R`The term $-\ln x_i + \sum x_k\ln x_k$ favours rarely played actions, i.e. exploration.` }
      ] },
    { id: "m5l4", title: "Gradient play and the game Jacobian",
      body: R`<p>With continuous actions, the natural rule is <b>gradient play</b>: each player takes a small step up its own payoff gradient:</p>
$$x_i(t+1) = x_i(t) + \eta\, \nabla_{x_i} u_i\big(x(t)\big)$$
<p>Stack all the individual gradients into one vector field $\omega(x) = \big(\nabla_{x_1}u_1, \dots, \nabla_{x_n}u_n\big)$. Its Jacobian $H = \partial\omega/\partial x$ is the <b>game Jacobian</b> (Balduzzi et al. 2018; Mazumdar, Ratliff &amp; Sastry 2020). Unlike a Hessian in optimization, $H$ is generally <b>not symmetric</b>. Split it:</p>
$$H = \underbrace{\tfrac12(H + H^\top)}_{S:\ \text{climbing part}} + \underbrace{\tfrac12(H - H^\top)}_{A:\ \text{rotating part}}$$
<ul><li>If $A = 0$, the game is locally a <b>potential game</b>: gradient play behaves like optimization.</li>
<li>If $S = 0$, the game is locally <b>zero-sum-like (Hamiltonian)</b>: gradient play rotates around the equilibrium.</li></ul>
<p>Near an equilibrium, gradient play is the linear map $z(t+1) = (I + \eta H)z(t)$. It is stable when every eigenvalue $\mu$ of $H$ satisfies $|1 + \eta\mu| < 1$. For a purely rotating game, $\mu = \pm i\omega$, so $|1 + \eta\mu| = \sqrt{1 + \eta^2\omega^2} > 1$: <b>simultaneous gradient play always spirals outward</b>, however small $\eta$ is. That is the mathematical root of unstable GAN training and of cycling in competitive learning.</p>`,
      formulas: [{ name: "Gradient play", tex: R`x_i(t+1)=x_i(t)+\eta\,\nabla_{x_i}u_i\big(x(t)\big)` }, { name: "Game Jacobian decomposition", tex: R`H=S+A,\ \ S=\tfrac12(H+H^\top),\ \ A=\tfrac12(H-H^\top)` }, { name: "Local stability of gradient play", tex: R`|1+\eta\mu_k|<1\ \ \text{for all eigenvalues }\mu_k\text{ of }H` }],
      quiz: [
        { q: "The antisymmetric part of the game Jacobian causes…", options: ["Climbing toward equilibrium", "Rotation around the equilibrium", "Faster convergence", "Nothing"], a: 1, why: "Antisymmetric matrices have imaginary eigenvalues: pure rotation." },
        { q: R`For a purely rotating game, simultaneous gradient play with any $\eta>0$…`, options: ["Converges", "Spirals outward", "Stays exactly on a circle", "Stops"], a: 1, why: R`$|1+i\eta\omega|=\sqrt{1+\eta^2\omega^2}>1$, so the distance grows each step.` }
      ] }
  ]
});
