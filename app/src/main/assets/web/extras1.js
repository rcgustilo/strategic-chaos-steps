/* Strategic Chaos Steps — plain-language summaries, worked examples and discussion questions (modules 1–5). */
var EXTRAS = {};

EXTRAS.m1l1 = {
  plain: "Players who learn step by step do not always reach an equilibrium: they may settle, go round in cycles, or move chaotically.",
  ex: [{ t: "Three behaviours from one simple rule", b: R`<p>Take the rule $x(t+1) = r\,x(t)\,(1 - x(t))$, start at $x = 0.2$, and change only the number $r$.</p>
<table class="tbl"><tr><th>Step</th><th>r = 2.8</th><th>r = 3.2</th><th>r = 3.9</th></tr>
<tr><td>1</td><td>0.448</td><td>0.512</td><td>0.624</td></tr>
<tr><td>2</td><td>0.692</td><td>0.800</td><td>0.915</td></tr>
<tr><td>3</td><td>0.596</td><td>0.513</td><td>0.303</td></tr>
<tr><td>4</td><td>0.674</td><td>0.799</td><td>0.824</td></tr>
<tr><td>5</td><td>0.615</td><td>0.513</td><td>0.566</td></tr>
<tr><td>12</td><td>0.648</td><td>0.799</td><td>0.881</td></tr>
<tr><td>Behaviour</td><td><b>Settles</b> near 0.643</td><td><b>Cycles</b>: 0.513, 0.799, 0.513, …</td><td><b>Chaos</b>: never repeats</td></tr></table>
<p>Each number is the previous one put through the rule; for example, with $r = 2.8$: $2.8 \times 0.2 \times 0.8 = 0.448$. Same rule, three completely different futures. Learning players can behave in exactly these three ways.</p>` }],
  disc: [
    { q: "Give an example of people “learning” step by step instead of jumping straight to an equilibrium.", a: "Stores adjusting prices week by week based on sales, drivers changing routes after experiencing traffic, students adjusting study time after each quiz result. Each reacts to the last result rather than solving the whole game." },
    { q: "Why does it matter for a business or a regulator whether learning settles or cycles?", a: "Cycles and chaos mean volatility: prices, stocks or traffic that swing without any outside shock. Knowing the cause tells you whether to change the rules or the speed of adjustment instead of blaming outside events." }
  ]
};

EXTRAS.m1l2 = {
  plain: "Every problem here has three parts: the game, the learning rule, and the moving system that results from combining them.",
  ex: [{ t: "Writing down the three parts for two coffee shops", b: R`<table class="tbl"><tr><th>Part</th><th>In this example</th></tr>
<tr><td>1. The game</td><td>Two coffee shops choose prices; each one's profit depends on both prices</td></tr>
<tr><td>2. The learning rule</td><td>Each week, raise the price a little if last week's profit rose after a price increase, lower it otherwise</td></tr>
<tr><td>3. The dynamical system</td><td>Prices this week = rule applied to prices last week: $x(t+1) = F(x(t); \theta)$, where $x$ = both prices and $\theta$ includes how big each price step is</td></tr></table>
<p>Once written this way, we can ask: where are the fixed points (prices that stay the same)? Are they stable? What happens if the price step is doubled? These are the questions of the rest of the course.</p>` }],
  disc: [
    { q: "What is the difference between a Nash equilibrium and a fixed point of a learning rule?", a: "A Nash equilibrium is defined by the game alone: nobody wants to change. A fixed point depends on the learning rule: the rule produces no change. Nash equilibria are usually fixed points, but a rule can also have fixed points that are not Nash, and it may never reach any of them." },
    { q: "Why is θ (the parameters) so important?", a: "Because the same game and rule can settle for one value of θ and become chaotic for another, like the logistic map's r. Studying how behaviour changes with θ is how we find safe and unsafe settings." }
  ]
};

EXTRAS.m1l3 = {
  plain: "No special background is needed: each tool is built up slowly, with plain-word explanations and simulators.",
  ex: [{ t: "A suggested study plan", b: R`<table class="tbl"><tr><th>Weeks</th><th>Modules</th><th>Goal</th></tr>
<tr><td>1–2</td><td>1–2</td><td>The big idea and a game-theory refresher</td></tr>
<tr><td>3–5</td><td>3–4</td><td>Stability, bifurcations, chaos and how to measure it</td></tr>
<tr><td>6–9</td><td>5–7</td><td>Learning rules, famous failures, the Cournot worked example</td></tr>
<tr><td>10–12</td><td>8–9</td><td>Controlling learning and real applications</td></tr>
<tr><td>13+</td><td>10</td><td>Your own project with the research toolkit</td></tr></table>
<p>At one lesson a day, five days a week, the whole course takes about ten weeks. Going slower is fine.</p>` }],
  disc: [
    { q: "Which of your existing skills do you expect to help you most here?", a: "Any answer that links a skill to a part of the course is good: algebra for the equations, programming for the simulations, economics or business for interpreting results, engineering for stability and control." },
    { q: "How will you know you have understood a lesson, beyond passing the quiz?", a: "If you can explain the plain-words summary to a friend, predict what the simulator will do before you move a slider, and answer the discussion questions in your own words." }
  ]
};

EXTRAS.m2l1 = {
  plain: "A Nash equilibrium is a point where everyone is already giving their best reply; that makes it a resting point for learning.",
  ex: [{ t: "Why a Nash equilibrium is a fixed point", b: R`<p>In the Cournot market with $a - c = 90$ and $b = 1$, firm 1's best reply to an output $q_2$ is $(90 - q_2)/2$.</p>
<table class="tbl"><tr><th>Current outputs (q₁, q₂)</th><th>Best replies</th><th>Fixed point?</th></tr>
<tr><td>(20, 40)</td><td>(25, 35)</td><td>No: both want to change</td></tr>
<tr><td>(25, 35)</td><td>(27.5, 32.5)</td><td>No, but closer</td></tr>
<tr><td>(30, 30)</td><td>(30, 30)</td><td>Yes: the Nash equilibrium</td></tr></table>
<p>How a row is computed: if firm 2 makes 40, firm 1's best reply is (90 − 40)/2 = 25, and if firm 1 makes 20, firm 2's is (90 − 20)/2 = 35. Here replying again and again moves toward (30, 30). In other games it does not, which is the whole point of this course.</p>` }],
  disc: [
    { q: "If a Nash equilibrium is a fixed point of best responses, why might learning players never reach it?", a: "Because a fixed point can be unstable: small deviations may grow instead of shrinking, as in Matching Pennies, where best replies chase each other in circles." },
    { q: "Can you think of a market that seems to stay away from any equilibrium?", a: "Seasonal or fashion markets, crypto prices, commodity prices with long production delays (the classic hog or onion cycles). Many have outside shocks too, but learning dynamics can add or create the swings." }
  ]
};

EXTRAS.m2l2 = {
  plain: "A mixed strategy is a list of probabilities; for three actions, all such lists form a triangle where learning paths can be drawn.",
  ex: [{ t: "Reading a point in the triangle", b: R`<p>A player of Rock–Paper–Scissors who plays (Rock 0.5, Paper 0.3, Scissors 0.2) is one point inside the triangle. Against an opponent with the same mix, the payoff of each pure action is:</p>
<table class="tbl"><tr><th>Action</th><th>Wins against</th><th>Loses against</th><th>Average payoff</th></tr>
<tr><td>Rock</td><td>Scissors (0.2)</td><td>Paper (0.3)</td><td>0.2 − 0.3 = −0.1</td></tr>
<tr><td>Paper</td><td>Rock (0.5)</td><td>Scissors (0.2)</td><td>0.5 − 0.2 = +0.3</td></tr>
<tr><td>Scissors</td><td>Paper (0.3)</td><td>Rock (0.5)</td><td>0.3 − 0.5 = −0.2</td></tr></table>
<p>Paper is doing best, so a learner will move toward the Paper corner. As Paper grows, Scissors starts to do best, and so on: that is why RPS learning goes round and round.</p>` }],
  disc: [
    { q: "Where are the pure strategies in the triangle, and where is the equilibrium?", a: "The pure strategies are the three corners (100% Rock, 100% Paper, 100% Scissors). The equilibrium (1/3, 1/3, 1/3) is the centre." },
    { q: "Why does RPS make a good laboratory for learning?", a: "It is tiny, everyone knows it, and its only equilibrium is mixed, so learners keep chasing each other around it. Small changes such as the tie payoff decide whether they spiral in, circle forever or spiral out." }
  ]
};

EXTRAS.m2l3 = {
  plain: "Some games pull learners toward equilibrium (like climbing a hill); others push them round it (like a whirlpool).",
  ex: [{ t: "Two games, two pictures", b: R`<table class="tbl"><tr><th></th><th>Choosing a route to work (potential game)</th><th>Rock–Paper–Scissors (zero-sum)</th></tr>
<tr><td>What each player wants</td><td>The fastest route</td><td>To beat the other</td></tr>
<tr><td>Shared “score”</td><td>Total congestion potential: every switch to a faster route lowers it</td><td>None: my gain is your loss</td></tr>
<tr><td>Learning picture</td><td>Climbing: each improvement moves everyone downhill on one landscape</td><td>Rotating: each adaptation invites a counter-adaptation</td></tr>
<tr><td>Typical result</td><td>Settles</td><td>Cycles, or spirals out</td></tr></table>` }],
  disc: [
    { q: "Is a group project more like a potential game or a zero-sum game?", a: "Mostly a potential (common-interest) game: everyone gains from a better project, though free-riding adds conflict. Learning in such settings usually settles, unless the grading creates zero-sum competition." },
    { q: "Why would a designer want to turn a game into more of a potential game?", a: "Because learning then tends to settle down. Shared rewards, cooperative contracts or common goals add a “climbing” part that calms the “rotating” part." }
  ]
};

EXTRAS.m2l4 = {
  plain: "In Cournot competition firms choose quantities; a firm that does not know the market can still move its output in the direction that raises profit.",
  ex: [{ t: "Following the marginal profit", b: R`<p>Market: $a - c = 90$, $b = 1$. The marginal profit of firm 1 is $90 - 2q_1 - q_2$.</p>
<table class="tbl"><tr><th>Outputs (q₁, q₂)</th><th>Marginal profit of firm 1</th><th>Direction</th></tr>
<tr><td>(20, 30)</td><td>90 − 40 − 30 = 20</td><td>Produce more</td></tr>
<tr><td>(40, 30)</td><td>90 − 80 − 30 = −20</td><td>Produce less</td></tr>
<tr><td>(30, 30)</td><td>90 − 60 − 30 = 0</td><td>Stay: Nash output</td></tr></table>
<p>A firm only needs to estimate this slope (for example by trying a slightly bigger batch and seeing what happens to profit). How big a step it takes in that direction is the learning speed, studied in Module 7.</p>` }],
  disc: [
    { q: "Why might a real firm not know its exact demand curve?", a: "Demand changes with seasons, competitors and fashions, and the firm sees only the prices and sales it actually tried. Estimating the slope locally is often all it can do." },
    { q: "What could go wrong if a firm reacts very strongly to its marginal profit?", a: "It may overshoot: jump past the best output, then react strongly the other way, creating swings. Module 7 shows this leads to cycles and chaos." }
  ]
};

EXTRAS.m3l1 = {
  plain: "A map changes the state in steps, a flow changes it smoothly; taking big steps can turn gentle circling into an outward spiral.",
  ex: [{ t: "Steps that make a circle grow", b: R`<p>The flow $\dot x = -y$, $\dot y = x$ moves a point round a circle forever, at a constant distance from the centre. Approximate it with steps of size $h$: $x' = x - h y$, $y' = y + h x$.</p>
<table class="tbl"><tr><th>Step size h</th><th>Distance multiplied each step by $\sqrt{1 + h^2}$</th><th>After 100 steps</th></tr>
<tr><td>0.01</td><td>1.00005</td><td>× 1.005</td></tr>
<tr><td>0.1</td><td>1.005</td><td>× 1.64</td></tr>
<tr><td>0.5</td><td>1.118</td><td>× about 70,000</td></tr></table>
<p>The bigger the step, the faster the point flies away. Learners that update in big rounds can be less stable than their smooth idealization.</p>` }],
  disc: [
    { q: "Is a weekly price update better described as a map or a flow?", a: "A map: the state changes once per week, in a jump. A flow would describe something adjusting continuously, like a large population shifting gradually." },
    { q: "What does this lesson suggest about choosing learning rates in machine learning?", a: "That too large a step can create instability even when the idealized continuous process is fine. Smaller steps, or methods designed to cancel rotation, are safer." }
  ]
};

EXTRAS.m3l2 = {
  plain: "Near a resting point, small changes grow or shrink by fixed factors (eigenvalues); if every factor is smaller than 1 in size, things settle.",
  ex: [{ t: "Checking a 2×2 system by hand", b: R`<p>Suppose deviations update by $J = \begin{pmatrix} 0.5 & 0.2 \\ 0.1 & 0.4 \end{pmatrix}$.</p>
<table class="tbl"><tr><th>Quantity</th><th>Working</th><th>Value</th></tr>
<tr><td>Trace</td><td>0.5 + 0.4</td><td>0.9</td></tr>
<tr><td>Determinant</td><td>0.5 × 0.4 − 0.2 × 0.1</td><td>0.18</td></tr>
<tr><td>Eigenvalues</td><td>$0.45 \pm \sqrt{0.45^2 - 0.18}$</td><td>0.6 and 0.3</td></tr>
<tr><td>Jury test</td><td>|0.9| &lt; 1.18 and 0.18 &lt; 1</td><td>Stable ✓</td></tr></table>
<p>The deviation shrinks roughly like $0.6^t$: to 60% after one step, 36% after two, about 1% after nine.</p>` }],
  disc: [
    { q: "What does an eigenvalue of −0.9 mean in words?", a: "The deviation flips sign every step (overshoots) and shrinks only slowly, by 10% each time. It settles, but with long, alternating swings." },
    { q: "Why do engineers already know this test?", a: "It is the same as checking that the poles of a discrete-time control system lie inside the unit circle. Learning dynamics can be analysed with the same tools as feedback loops." }
  ]
};

EXTRAS.m3l3 = {
  plain: "A bifurcation is a tipping point where a small change in a setting completely changes the long-run behaviour.",
  ex: [{ t: "The 2-cycle born at r = 3", b: R`<p>For the logistic map, the fixed point is stable while its slope $2 - r$ is between −1 and 1. At $r = 3$ the slope reaches −1 (a flip). Just past it, at $r = 3.2$, the state alternates between two values:</p>
$$x_{\pm} = \frac{(r+1) \pm \sqrt{(r-3)(r+1)}}{2r} = \frac{4.2 \pm 0.917}{6.4}$$
<table class="tbl"><tr><th>Value</th><th>Number</th><th>Check: $3.2\,x(1-x)$</th></tr>
<tr><td>High</td><td>0.7995</td><td>0.5130 (the low value)</td></tr>
<tr><td>Low</td><td>0.5130</td><td>0.7995 (the high value)</td></tr></table>
<p>Each value maps to the other, so the pair repeats forever: a period-2 cycle, exactly as the simulator shows.</p>` }],
  disc: [
    { q: "Why is a flip bifurcation a warning sign of over-reaction?", a: "An eigenvalue near −1 means each correction overshoots by almost as much as the original error. Past −1, the overshoots no longer die out and settle into a permanent swing." },
    { q: "Name a real system where a small change in a setting could cause a sudden change in behaviour.", a: "A thermostat with too high a gain starting to oscillate, a pricing algorithm reacting too fast, a microphone too close to a speaker (feedback squeal). Each has a threshold beyond which calm turns into oscillation." }
  ]
};

EXTRAS.m3l4 = {
  plain: "The logistic map shows the whole story in one formula: as r grows, the system settles, then cycles, then doubles its cycles, then becomes chaotic.",
  ex: [{ t: "Two runs that start 0.000001 apart", b: R`<p>With $r = 3.9$, start one run at 0.2 and another at 0.200001.</p>
<table class="tbl"><tr><th>Step</th><th>Run A</th><th>Run B</th><th>Gap</th></tr>
<tr><td>5</td><td>0.5657</td><td>0.5656</td><td>0.00003</td></tr>
<tr><td>10</td><td>0.0980</td><td>0.0979</td><td>0.00006</td></tr>
<tr><td>20</td><td>0.2926</td><td>0.3316</td><td>0.04</td></tr>
<tr><td>30</td><td>0.8876</td><td>0.2533</td><td>0.63</td></tr></table>
<p>By step 30 the two runs have nothing to do with each other. A difference smaller than any measurement error has taken over: that is sensitive dependence, the signature of chaos.</p>` }],
  disc: [
    { q: "If the rule is perfectly known, why can't we predict the chaotic run far ahead?", a: "Because we never know the starting value exactly. Any tiny error grows exponentially, so after a few dozen steps the prediction is no better than a guess." },
    { q: "Why do periodic windows inside the chaotic region matter?", a: "They show that a small change in r can switch chaos back to regular cycles. In applications, this means a small tweak in a parameter can calm a chaotic system." }
  ]
};

EXTRAS.m3l5 = {
  plain: "Chaos is not randomness: it is order that is so sensitive to small differences that long-term prediction becomes impossible.",
  ex: [{ t: "How much does better measurement help?", b: R`<p>A chaotic system has Lyapunov exponent λ = 0.5 per step. We accept a prediction error of 0.1.</p>
<table class="tbl"><tr><th>Starting error δ₀</th><th>Horizon $T = \frac{1}{0.5}\ln\frac{0.1}{\delta_0}$</th></tr>
<tr><td>0.01</td><td>2 ln 10 ≈ 4.6 steps</td></tr>
<tr><td>0.001</td><td>2 ln 100 ≈ 9.2 steps</td></tr>
<tr><td>0.0001</td><td>2 ln 1000 ≈ 13.8 steps</td></tr></table>
<p>Each 10-times improvement in measurement adds only about 4.6 steps. This is why weather forecasts improve slowly even with much better instruments.</p>` }],
  disc: [
    { q: "How would you explain the difference between chaos and noise to a friend?", a: "Noise comes from outside random disturbances. Chaos comes from the system's own rules: run it twice from exactly the same start and you get exactly the same result, but the tiniest difference in the start grows huge." },
    { q: "Why must researchers be careful before claiming chaos in real data?", a: "Real data contain noise, outside shocks and too few points. Irregular data are not proof of chaos; you need tests for determinism and a positive Lyapunov exponent." }
  ]
};

EXTRAS.m4l1 = {
  plain: "The Lyapunov exponent measures how fast tiny differences grow on average; positive means chaos, negative means things settle.",
  ex: [{ t: "Lyapunov exponents of the logistic map", b: R`<p>Average of $\ln|r(1 - 2x)|$ along long runs (100,000 steps after a warm-up):</p>
<table class="tbl"><tr><th>r</th><th>λ</th><th>Meaning</th></tr>
<tr><td>2.8</td><td>−0.22</td><td>Settles: errors shrink by about 20% per step ($e^{-0.22} \approx 0.80$)</td></tr>
<tr><td>3.2</td><td>−0.92</td><td>Stable 2-cycle</td></tr>
<tr><td>3.83</td><td>−0.37</td><td>Periodic window (period 3) inside the chaotic range</td></tr>
<tr><td>3.9</td><td>+0.50</td><td>Chaos: errors grow by about 65% per step</td></tr>
<tr><td>4.0</td><td>+0.69 = ln 2</td><td>Strongest chaos: errors double every step on average</td></tr></table>` }],
  disc: [
    { q: "Why do we average over a long run instead of using one step?", a: "Because the stretching changes from place to place: some steps stretch, others squeeze. Only the long-run average tells whether differences grow overall." },
    { q: "What does λ = 0 mean?", a: "Differences neither grow nor shrink on average: typical at a bifurcation point or for quasi-periodic motion such as two incommensurate rhythms." }
  ]
};

EXTRAS.m4l2 = {
  plain: "A bifurcation diagram shows, for every value of a setting, where the system ends up: one line means settling, many points mean chaos.",
  ex: [{ t: "Reading a bifurcation diagram, column by column", b: R`<table class="tbl"><tr><th>What you see above a parameter value</th><th>Meaning</th><th>Logistic example</th></tr>
<tr><td>One dot</td><td>Fixed point</td><td>r = 2.8: one dot at 0.643</td></tr>
<tr><td>Two dots</td><td>2-cycle</td><td>r = 3.2: dots at 0.513 and 0.799</td></tr>
<tr><td>Four dots</td><td>4-cycle</td><td>r = 3.5</td></tr>
<tr><td>A vertical smear</td><td>Chaos (check λ &gt; 0)</td><td>r = 3.9</td></tr>
<tr><td>A clear gap with a few dots</td><td>Periodic window</td><td>r ≈ 3.83: three dots</td></tr></table>` }],
  disc: [
    { q: "Why do reviewers expect a bifurcation diagram in papers on learning dynamics?", a: "It summarizes, in one figure, how behaviour changes across all parameter values: where it is safe, where it cycles and where it is chaotic." },
    { q: "Why plot the Lyapunov exponent under the bifurcation diagram?", a: "Because a smear of dots might be a very long cycle or numerical noise. A positive λ at the same parameter confirms chaos." }
  ]
};

EXTRAS.m4l3 = {
  plain: "With only data and no equations, use several tests together (return maps, spectra, embedding, 0–1 test) before claiming chaos.",
  ex: [{ t: "Return maps: chaos versus noise", b: R`<p>Plot each value against the next one.</p>
<table class="tbl"><tr><th>Series</th><th>Return map looks like</th><th>Why</th></tr>
<tr><td>Logistic map, r = 3.9</td><td>A thin upside-down parabola</td><td>Each value is a fixed function of the previous one</td></tr>
<tr><td>Random numbers</td><td>A shapeless cloud filling the square</td><td>The next value does not depend on the previous one</td></tr>
<tr><td>A 2-cycle</td><td>Two points</td><td>Only two values ever occur</td></tr></table>
<p>The chart below shows both on the same axes.</p>` }],
  disc: [
    { q: "Why is a single test never enough to prove chaos in real data?", a: "Each test can be fooled: noise can mimic broad spectra, short data can give misleading Lyapunov estimates. Agreement across several tests, plus surrogate-data checks, makes the claim credible." },
    { q: "What kind of data would you like to test for chaos?", a: "Examples: daily tourist arrivals, store sales, electricity demand, traffic counts. Good answers mention collecting a long enough series and checking for outside shocks." }
  ]
};

EXTRAS.m4l4 = {
  plain: "Before claiming chaos (or convergence), check transients, several starts, numerical accuracy, the stability of your estimates, and an exact result by hand.",
  ex: [{ t: "Applying the checklist to the logistic map at r = 3.9", b: R`<table class="tbl"><tr><th>Check</th><th>What we did</th><th>Result</th></tr>
<tr><td>Transient removed</td><td>Discarded 1,000 steps</td><td>✓</td></tr>
<tr><td>Several starts</td><td>x₀ = 0.2, 0.3, 0.7</td><td>All give λ ≈ 0.49–0.50 ✓</td></tr>
<tr><td>Running estimate settled</td><td>λ after 10,000 vs 100,000 steps</td><td>Same to 2 decimals ✓</td></tr>
<tr><td>Analytical anchor</td><td>First flip at r = 3 predicted by slope 2 − r = −1</td><td>Matches the diagram ✓</td></tr>
<tr><td>Code shared</td><td>Script published with the paper</td><td>✓</td></tr></table>` }],
  disc: [
    { q: "Which item on the checklist do you think is most often skipped, and why is it dangerous?", a: "Often the analytical anchor or several initial conditions. Without them, a coding mistake or a special starting point can produce “chaos” that is not really there." },
    { q: "Why share code and parameters?", a: "Others can reproduce and extend the work, which builds trust and earns citations. It also catches mistakes early." }
  ]
};

EXTRAS.m5l1 = {
  plain: "Best-response learning copies the best reply to last round; fictitious play replies to the average of everything seen so far, which is smoother.",
  ex: [{ t: "One step of fictitious play in Rock–Paper–Scissors", b: R`<p>Your opponent's last five moves were Rock, Rock, Paper, Scissors, Rock. Their empirical frequencies are Rock 0.6, Paper 0.2, Scissors 0.2. Your average payoff from each action (win +1, lose −1, tie 0):</p>
<table class="tbl"><tr><th>You play</th><th>Working</th><th>Average</th></tr>
<tr><td>Rock</td><td>0.6(0) + 0.2(−1) + 0.2(+1)</td><td>0</td></tr>
<tr><td>Paper</td><td>0.6(+1) + 0.2(0) + 0.2(−1)</td><td><b>+0.4</b></td></tr>
<tr><td>Scissors</td><td>0.6(−1) + 0.2(+1) + 0.2(0)</td><td>−0.4</td></tr></table>
<p>Fictitious play picks Paper. Plain best-response play would only look at the last move (Rock) and also pick Paper here, but it would switch every time the opponent's last move changes.</p>` }],
  disc: [
    { q: "Why is fictitious play smoother than plain best response?", a: "Each new round changes the average by only about 1/t, so beliefs, and therefore choices, change slowly. Plain best response reacts fully to every single round." },
    { q: "How do people use something like fictitious play in daily life?", a: "Choosing a route from the average traffic of past weeks, a store stocking according to average past sales, a goalkeeper diving according to a kicker's history." }
  ]
};

EXTRAS.m5l2 = {
  plain: "In replicator dynamics, strategies that earn more than average grow and the others shrink; many learning algorithms behave this way.",
  ex: [{ t: "One moment of replicator dynamics in RPS", b: R`<p>Population mix: Rock 0.5, Paper 0.3, Scissors 0.2 (standard RPS). Payoffs against this mix were computed in Module 2: Rock −0.1, Paper +0.3, Scissors −0.2. The average payoff is $0.5(-0.1) + 0.3(0.3) + 0.2(-0.2) = 0$.</p>
<table class="tbl"><tr><th>Strategy</th><th>Share × (payoff − average)</th><th>Rate of change</th></tr>
<tr><td>Rock</td><td>0.5 × (−0.1 − 0)</td><td>−0.05</td></tr>
<tr><td>Paper</td><td>0.3 × (0.3 − 0)</td><td>+0.09</td></tr>
<tr><td>Scissors</td><td>0.2 × (−0.2 − 0)</td><td>−0.04</td></tr></table>
<p>The rates add to zero, so the shares still add to 1. Paper grows, Rock and Scissors shrink, and the cycle continues.</p>` }],
  disc: [
    { q: "Why do the rates of change always add up to zero?", a: "Because the shares must always add up to 1. Growth of one strategy must be balanced by shrinking of others." },
    { q: "Why is it useful that the replicator equation describes many different learning algorithms?", a: "One analysis then covers many cases: results about the replicator (for example cycling in zero-sum games) tell us how a whole family of algorithms will behave." }
  ]
};

EXTRAS.m5l3 = {
  plain: "Multiplicative weights increases each action's probability according to its payoff; with small steps it behaves like the replicator, but finite steps can spiral away.",
  ex: [{ t: "One step of multiplicative weights", b: R`<p>Current mix (Rock 0.5, Paper 0.3, Scissors 0.2), payoffs (−0.1, +0.3, −0.2), step size η = 0.1.</p>
<table class="tbl"><tr><th>Action</th><th>Weight × $e^{\eta u}$</th><th>New weight</th><th>After rescaling</th></tr>
<tr><td>Rock</td><td>0.5 × $e^{-0.01}$</td><td>0.4950</td><td>0.495</td></tr>
<tr><td>Paper</td><td>0.3 × $e^{0.03}$</td><td>0.3091</td><td>0.309</td></tr>
<tr><td>Scissors</td><td>0.2 × $e^{-0.02}$</td><td>0.1960</td><td>0.196</td></tr></table>
<p>The weights add to about 1.0001, so rescaling barely changes them. Paper grew from 0.300 to 0.309: the same direction as the replicator, in one discrete jump.</p>` }],
  disc: [
    { q: "Why does MWU spiral outward in RPS while the replicator only circles?", a: "Each discrete step slightly overshoots the circle, like the Euler steps of Module 3. The overshoots add up, pushing the mix out toward the edges." },
    { q: "What role does exploration play in Q-learning dynamics?", a: "It keeps every action in use and pulls play toward the centre. With enough exploration, learning settles near equilibrium; with little, the payoff-seeking part can create cycles or chaos." }
  ]
};

EXTRAS.m5l4 = {
  plain: "With continuous choices, each player follows their own payoff slope; the game's “rotation” can make this spiral out unless steps are small enough.",
  ex: [{ t: "When step size decides stability", b: R`<p>Suppose the game Jacobian is $H = \begin{pmatrix} -2 & 1 \\ -1 & -2 \end{pmatrix}$. Its climbing part is $S = -2I$ and its rotating part is $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$. The eigenvalues are $\mu = -2 \pm i$.</p>
<table class="tbl"><tr><th>Step size η</th><th>$1 + \eta\mu$</th><th>Size $|1 + \eta\mu|$</th><th>Result</th></tr>
<tr><td>0.2</td><td>0.6 ± 0.2i</td><td>$\sqrt{0.36 + 0.04} \approx 0.63$</td><td>Settles</td></tr>
<tr><td>0.9</td><td>−0.8 ± 0.9i</td><td>$\sqrt{0.64 + 0.81} \approx 1.20$</td><td>Spirals out</td></tr></table>
<p>The same game is tamed by small steps and destabilized by large ones. In a purely rotating game (S = 0), no step is small enough.</p>` }],
  disc: [
    { q: "Why is GAN training notoriously unstable?", a: "The generator–discriminator game has a strong rotating part. Simultaneous gradient steps then spiral out or cycle instead of converging." },
    { q: "In everyday terms, what is the “rotating part” of a game?", a: "The chase: each time one side improves, the other side's best move changes against it. Competitors, predators and prey, and security attackers and defenders all have a rotating part." }
  ]
};
