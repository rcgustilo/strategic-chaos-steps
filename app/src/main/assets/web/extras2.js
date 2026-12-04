/* Strategic Chaos Steps — plain-language summaries, worked examples and discussion questions (modules 6–10). */

EXTRAS.m6l1 = {
  plain: "In Shapley's simple game, fictitious play goes round six outcomes forever, staying longer each time, and never settles at the equilibrium.",
  ex: [{ t: "How long each run lasts", b: R`<p>Run the app's simulator and record how many rounds play stays in the same cell before moving on (strategies numbered 1 to 3 for each player):</p>
<table class="tbl"><tr><th>Run</th><th>Cell (player 1, player 2)</th><th>Rounds</th><th>Growth vs previous run</th></tr>
<tr><td>1</td><td>(2, 2)</td><td>2</td><td></td></tr>
<tr><td>2</td><td>(2, 3)</td><td>4</td><td>× 2.0</td></tr>
<tr><td>3</td><td>(3, 3)</td><td>6</td><td>× 1.5</td></tr>
<tr><td>4</td><td>(3, 1)</td><td>10</td><td>× 1.7</td></tr>
<tr><td>…</td><td>…</td><td>…</td><td>…</td></tr>
<tr><td>12</td><td>(1, 2)</td><td>256</td><td>× 1.47</td></tr>
<tr><td>13</td><td>(2, 2)</td><td>376</td><td>× 1.47</td></tr></table>
<p>The runs grow by about 1.47 each time, so the running frequencies keep swinging widely instead of settling at (1/3, 1/3, 1/3).</p>` }],
  disc: [
    { q: "Why does longer and longer runs mean the frequencies never settle?", a: "Each new run is long enough, compared with everything before it, to pull the averages far toward one corner. The swings shrink only if runs become short relative to history, which never happens here." },
    { q: "What does the Hart and Mas-Colell result mean for designers of learning algorithms?", a: "No simple rule that uses only its own payoffs can be guaranteed to reach Nash equilibrium in every game. Designers must aim for weaker goals (correlated equilibria, no regret) or use more information." }
  ]
};

EXTRAS.m6l2 = {
  plain: "In zero-sum games, learners chase each other around the equilibrium; their long-run averages may be fine even though day-to-day play keeps swinging.",
  ex: [{ t: "Average versus day-to-day", b: R`<p>Two online sellers fight for a fixed set of buyers by adjusting discounts each week. One seller's discount follows a cycle:</p>
<table class="tbl"><tr><th>Week</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Discount (%)</td><td>5</td><td>15</td><td>25</td><td>15</td><td>5</td><td>15</td></tr>
<tr><td>Running average</td><td>5</td><td>10</td><td>15</td><td>15</td><td>13</td><td>13.3</td></tr></table>
<p>The average settles near 15%, the equilibrium discount in this story, but buyers and the warehouse experience the swings between 5% and 25% every week. No-regret learning guarantees the first, not the second.</p>` }],
  disc: [
    { q: "When does it matter that day-to-day play does not converge, even if the average does?", a: "Whenever people live with the actual daily values: prices, inventory, power levels, traffic. An average that looks fine hides costly swings." },
    { q: "Why does multiplicative weights move outward while the replicator only cycles?", a: "MWU takes finite steps, and each step slightly overshoots the circular path, as in the Euler example of Module 3. The overshoots accumulate." }
  ]
};

EXTRAS.m6l3 = {
  plain: "Even a two-player Rock–Paper–Scissors game can make learning chaotic, once ties are rewarded differently for the two players.",
  ex: [{ t: "Reading the Sato–Akiyama–Farmer result", b: R`<table class="tbl"><tr><th>Tie payoffs (εx, εy)</th><th>Zero-sum?</th><th>What learning does</th><th>Lyapunov exponent</th></tr>
<tr><td>(0, 0)</td><td>Yes</td><td>Regular cycling around the equilibrium</td><td>About 0</td></tr>
<tr><td>(0.5, −0.5)</td><td>Yes (they add to 0)</td><td>Chaotic wandering from many starts</td><td>Positive</td></tr>
<tr><td>Other values</td><td>No</td><td>Can settle, cycle or be chaotic</td><td>Depends</td></tr></table>
<p>Two people, three actions, one simple rule: that is enough for unpredictable behaviour. The simulator lets you check the exponent yourself.</p>` }],
  disc: [
    { q: "Why was this result surprising when it appeared in 2002?", a: "Many expected chaos to need large, complicated systems. Showing it in a tiny, familiar game suggested that unpredictable learning may be common wherever agents adapt to each other." },
    { q: "What would chaotic learning look like in a real market?", a: "Prices or market shares that move irregularly forever, without outside news, and that cannot be forecast far ahead even if the rules are known." }
  ]
};

EXTRAS.m6l4 = {
  plain: "In big, competitive games with many actions or players, non-convergence (cycles and chaos) is typical rather than rare.",
  ex: [{ t: "What the large-game studies found", b: R`<table class="tbl"><tr><th>Study</th><th>Setting</th><th>Finding in plain words</th></tr>
<tr><td>Galla &amp; Farmer 2013</td><td>Two players, many actions</td><td>Competitive games plus long memory → cycles or chaos</td></tr>
<tr><td>Sanders, Farmer &amp; Galla 2018</td><td>Many players</td><td>More players → chaos more common</td></tr>
<tr><td>Pangallo, Heinrich &amp; Farmer 2019</td><td>Many learning rules</td><td>If best replies form cycles, learning usually fails to converge</td></tr>
<tr><td>Palaiopanos et al. 2017</td><td>Congestion games</td><td>Big steps → cycles and chaos even in “nice” games</td></tr></table>` }],
  disc: [
    { q: "Why might more players make chaos more likely?", a: "More players add more interacting feedback loops. Each player's adaptation changes many others' situations, which makes the overall system harder to settle." },
    { q: "If equilibrium is the exception in complicated games, what should a modeller do?", a: "Simulate the learning dynamics, not only compute equilibria; report whether and how fast play settles; and look for rules or designs that make good outcomes stable." }
  ]
};

EXTRAS.m6l5 = {
  plain: "Two questions decide whether learning settles: is the game's structure friendly (climbing rather than rotating), and are the learning steps small enough?",
  ex: [{ t: "Judging four systems quickly", b: R`<table class="tbl"><tr><th>System</th><th>Structure</th><th>Step size</th><th>Prediction</th></tr>
<tr><td>Commuters choosing routes, adjusting slowly</td><td>Potential game</td><td>Small</td><td>Settles</td></tr>
<tr><td>Same commuters reacting fully to yesterday's traffic</td><td>Potential game</td><td>Large</td><td>May swing between routes</td></tr>
<tr><td>Two trading bots in a zero-sum market</td><td>Rotating</td><td>Any</td><td>Cycles or spirals</td></tr>
<tr><td>Firms with gradient pricing, cautious</td><td>Strictly concave</td><td>Small</td><td>Settles</td></tr></table>` }],
  disc: [
    { q: "Can good structure save a system with very aggressive learners?", a: "Not always. Even potential games can cycle or become chaotic with large steps (Palaiopanos et al. 2017). Structure and speed both matter." },
    { q: "Which of the two questions is easier to change in practice?", a: "Often the speed: platforms can limit how often prices change, and engineers can tune step sizes. Changing the structure requires changing payoffs, contracts or rules." }
  ]
};

EXTRAS.m7l1 = {
  plain: "Firms that do not know demand adjust output in the direction profit seems to rise, by an amount set by their learning speed α.",
  ex: [{ t: "One round of gradient learning", b: R`<p>Market: $a - c = 90$, $b = 1$, learning speed $\alpha = 0.01$. This round: $q_1 = 20$, $q_2 = 30$.</p>
<table class="tbl"><tr><th>Firm</th><th>Marginal profit</th><th>Change $= \alpha \times q \times$ marginal profit</th><th>Next output</th></tr>
<tr><td>1</td><td>90 − 40 − 30 = 20</td><td>0.01 × 20 × 20 = 4</td><td>24</td></tr>
<tr><td>2</td><td>90 − 60 − 20 = 10</td><td>0.01 × 30 × 10 = 3</td><td>33</td></tr></table>
<p>Both move toward the Nash output 30. Here $\alpha(a - c) = 0.9$, below the stability limit of 2 derived in the next lesson, so they will settle.</p>` }],
  disc: [
    { q: "Why is the change proportional to the firm's current output q?", a: "It makes changes relative: a big firm adjusts more units than a small one for the same signal, like changing output by a percentage. It also keeps output from going negative near zero." },
    { q: "What could α represent in a real company?", a: "How aggressively management reacts to profit signals: the size of production changes per review, or the setting of an automatic pricing tool." }
  ]
};

EXTRAS.m7l2 = {
  plain: "Calculating the eigenvalues at the Nash point gives an exact rule: learning settles only if α(a − c) is below 2.",
  ex: [{ t: "The eigenvalues for different learning speeds", b: R`<table class="tbl"><tr><th>α(a − c)</th><th>λ₁ = 1 − α(a − c)</th><th>λ₂ = 1 − α(a − c)/3</th><th>Behaviour near Nash</th></tr>
<tr><td>1.0</td><td>0</td><td>0.67</td><td>Settles smoothly</td></tr>
<tr><td>1.5</td><td>−0.5</td><td>0.5</td><td>Settles fastest (both shrink by half)</td></tr>
<tr><td>2.0</td><td>−1</td><td>0.33</td><td>Flip bifurcation: on the edge</td></tr>
<tr><td>2.5</td><td>−1.5</td><td>0.17</td><td>Unstable: firms overshoot together</td></tr></table>
<p>λ₁ belongs to both firms moving in the same direction, so instability shows up as both raising output together, then both cutting together.</p>` }],
  disc: [
    { q: "Why does a bigger market (larger a − c) require more cautious learning?", a: "The same α produces bigger output changes when profit signals are bigger. Only the product α(a − c) matters, so a larger market must be matched by a smaller α." },
    { q: "Why is this exact threshold so useful in a paper?", a: "It anchors the simulations: the computer must show the first split exactly at α(a − c) = 2. If it does not, there is a bug." }
  ]
};

EXTRAS.m7l3 = {
  plain: "Past the threshold, the cycles double again and again until outputs become chaotic, and finally learning breaks down.",
  ex: [{ t: "What the simulator finds (a − c = 1, start (0.30, 0.36))", b: R`<table class="tbl"><tr><th>α</th><th>Long-run behaviour</th><th>Lyapunov exponent</th></tr>
<tr><td>0.48</td><td>Settles at 1/3</td><td>−0.17</td></tr>
<tr><td>2.2</td><td>2-cycle</td><td>−0.77</td></tr>
<tr><td>2.5</td><td>4-cycle</td><td>−0.22</td></tr>
<tr><td>2.58</td><td>Chaos begins</td><td>+0.10</td></tr>
<tr><td>2.7</td><td>Chaos</td><td>+0.35</td></tr>
<tr><td>2.86</td><td>Output leaves the feasible range: collapse</td><td>–</td></tr></table>` }],
  disc: [
    { q: "Why does the Cournot cascade look so much like the logistic map's?", a: "Along the direction where both firms move together, the Cournot map behaves like a one-hump map, the same shape as the logistic map. One-hump maps share the same universal route to chaos." },
    { q: "What does “collapse” mean for real firms?", a: "Swings so large that one firm's output would go to zero or below: in practice, exiting the market or a crisis, caused only by over-reaction." }
  ]
};

EXTRAS.m7l4 = {
  plain: "Markets can become volatile with no outside shock at all, just because firms react too strongly to profit signals.",
  ex: [{ t: "Pricing software with a sensitivity setting", b: R`<p>An online seller's pricing tool has a “sensitivity” knob that sets how strongly it reacts to profit changes, like α. Suppose the market has α(a − c) equal to 0.9 × sensitivity:</p>
<table class="tbl"><tr><th>Sensitivity</th><th>α(a − c)</th><th>Expected behaviour</th></tr>
<tr><td>1</td><td>0.9</td><td>Prices settle</td></tr>
<tr><td>2.5</td><td>2.25</td><td>Prices alternate high/low each period</td></tr>
<tr><td>3</td><td>2.7</td><td>Prices jump irregularly (chaos)</td></tr></table>
<p>A manager seeing irregular prices might blame competitors or the news. The model says: check your own knob first.</p>` }],
  disc: [
    { q: "How could you tell, from data, whether volatility is caused by over-reaction rather than outside shocks?", a: "Look for a structured return map, a positive Lyapunov exponent, and a link between volatility and reaction speed (for example, volatility falls when the tool is slowed down)." },
    { q: "Summarize the seven-step research template in your own words.", a: "Write the game, choose a learning rule, find the equilibrium, check its stability by hand, map behaviour across parameters, design a fix, and explain what it means for real decision makers." }
  ]
};

EXTRAS.m7l5 = {
  plain: "Every model number can be estimated from data: two price observations give the demand line, accounts give the cost, and output changes give the learning speed.",
  ex: [{ t: "The three examples of the Model builder, side by side", b: R`<table class="tbl"><tr><th>Example</th><th>a − c (₱)</th><th>α (per ₱)</th><th>α(a − c)</th><th>Prediction</th></tr>
<tr><td>Boracay resorts</td><td>6,000</td><td>0.00008</td><td>0.48</td><td>Settle</td></tr>
<tr><td>Rice mills</td><td>1,000</td><td>0.0022</td><td>2.2</td><td>2-cycle</td></tr>
<tr><td>Pricing software</td><td>900</td><td>0.003</td><td>2.7</td><td>Chaos</td></tr></table>
<p>The markets differ in units and size, but only the last number decides their behaviour.</p>` }],
  disc: [
    { q: "Why should you report a range for α rather than a single number?", a: "Estimates from data are uncertain. If the low end of the range predicts settling and the high end predicts chaos, that uncertainty is itself an important finding." },
    { q: "What data would you need to estimate α for a business you know?", a: "Several periods of output (or price) together with estimates of marginal profit at each period: sales records, costs, and a demand estimate." }
  ]
};

EXTRAS.m8l1 = {
  plain: "Treat learning like a machine you can adjust: slow it down, add memory, add feedback, add look-ahead, or change the game's rules.",
  ex: [{ t: "Matching problems to knobs", b: R`<table class="tbl"><tr><th>Problem seen</th><th>Likely cause</th><th>Knob to try</th></tr>
<tr><td>Prices alternate high/low</td><td>Over-reaction (flip)</td><td>Smaller step or inertia</td></tr>
<tr><td>Strategies circle and drift outward</td><td>Rotation (zero-sum structure)</td><td>Look-ahead (extragradient, optimism)</td></tr>
<tr><td>Irregular swings</td><td>Chaos</td><td>Delayed feedback, or inertia</td></tr>
<tr><td>Settles at a bad outcome</td><td>Game structure</td><td>Change payoffs or rules</td></tr></table>` }],
  disc: [
    { q: "Why are non-invasive controls attractive to regulators?", a: "They do not change the market's equilibrium (prices or outputs agents would choose anyway), only its stability, so they are easier to justify and cheaper once the system settles." },
    { q: "Name a real rule that acts like inertia or a speed limit on learning.", a: "Limits on how often prices can change, minimum holding periods for stocks, circuit breakers in stock markets, monthly rather than daily budget reviews." }
  ]
};

EXTRAS.m8l2 = {
  plain: "Asking firms to move only part of the way each round (inertia) calms the overshooting; a simple formula gives how much inertia is needed.",
  ex: [{ t: "Taming chaotic firms with α(a − c) = 2.7", b: R`<table class="tbl"><tr><th>Inertia κ</th><th>Effective speed (1 − κ) × 2.7</th><th>λ₁</th><th>Behaviour</th></tr>
<tr><td>0</td><td>2.70</td><td>−1.70</td><td>Chaos</td></tr>
<tr><td>0.2</td><td>2.16</td><td>−1.16</td><td>Cycle</td></tr>
<tr><td>0.3</td><td>1.89</td><td>−0.89</td><td>Settles, slowly</td></tr>
<tr><td>0.44</td><td>1.51</td><td>−0.51</td><td>Settles fastest</td></tr>
<tr><td>0.8</td><td>0.54</td><td>0.46</td><td>Settles, but sluggishly (λ₂ = 0.82)</td></tr></table>
<p>Too little inertia does not stabilize; too much makes adjustment slow. The best value, κ* ≈ 0.44, balances the two eigenvalues.</p>` }],
  disc: [
    { q: "Why does too much inertia slow convergence?", a: "Firms barely move each round, so the eigenvalue λ₂ approaches 1 and deviations shrink very slowly. Stability is not the same as speed." },
    { q: "How could a firm implement inertia in practice?", a: "Change production plans by only part of what the latest data suggest, average recent signals, or require approval for large changes." }
  ]
};

EXTRAS.m8l3 = {
  plain: "Delayed feedback adds a small correction based on the last change; it needs no model and switches itself off once the system is steady.",
  ex: [{ t: "Finding the gain window", b: R`<p>For the logistic map the window is $(r - 3)/2 &lt; K &lt; 1$.</p>
<table class="tbl"><tr><th>r</th><th>Slope at the fixed point (2 − r)</th><th>Lowest K</th><th>Window</th></tr>
<tr><td>3.6</td><td>−1.6</td><td>0.3</td><td>0.3 &lt; K &lt; 1</td></tr>
<tr><td>3.8</td><td>−1.8</td><td>0.4</td><td>0.4 &lt; K &lt; 1</td></tr>
<tr><td>3.9</td><td>−1.9</td><td>0.45</td><td>0.45 &lt; K &lt; 1</td></tr></table>
<p>The more chaotic the map, the narrower the window. Inside it, the correction $K(x(t) - x(t-1))$ shrinks to zero as the state settles.</p>` }],
  disc: [
    { q: "Why is “model-free” control valuable?", a: "Real systems are rarely known exactly. A method that only needs measurements of the last two states can be used even when the equations are unknown." },
    { q: "What is the main practical limitation of delayed feedback?", a: "It works only from starting points close enough to the target (the basin of attraction), and the gain must be in the right window." }
  ]
};

EXTRAS.m8l4 = {
  plain: "In rotating games, smaller steps do not help; anticipating the opponent's next move (look-ahead or optimism) is what stops the spiral.",
  ex: [{ t: "Four methods on f(x, y) = xy with η = 0.1, starting at (1, 1)", b: R`<table class="tbl"><tr><th>Method</th><th>Distance factor per step</th><th>Distance after 300 steps</th></tr>
<tr><td>Simultaneous GDA</td><td>$\sqrt{1 + 0.01} \approx 1.005$</td><td>about 6.3 (spirals out)</td></tr>
<tr><td>Alternating GDA</td><td>About 1 (bounded loop)</td><td>About the same as the start</td></tr>
<tr><td>Extragradient</td><td>$\sqrt{1 - 0.01 + 0.0001} \approx 0.995$</td><td>about 0.32 (converges)</td></tr>
<tr><td>Optimistic GDA</td><td>Below 1</td><td>Converges</td></tr></table>
<p>The extragradient factor comes from writing the update as multiplication by $1 - \eta^2 + i\eta$, whose size is $\sqrt{(1 - \eta^2)^2 + \eta^2}$.</p>` }],
  disc: [
    { q: "How is optimism like a good negotiator's thinking?", a: "Instead of reacting only to the other side's last move, it predicts where they are heading and adjusts for it, which stops the endless back-and-forth." },
    { q: "Where are these methods used today?", a: "Training GANs, adversarial robustness in machine learning, multi-agent reinforcement learning, and solving large zero-sum games such as poker." }
  ]
};

EXTRAS.m8l5 = {
  plain: "If you cannot change the players' algorithms, change the game: slow down information, share rewards, add penalties, or shrink step sizes over time.",
  ex: [{ t: "A penalty that stabilizes", b: R`<p>A regulator adds $-\tfrac{\gamma}{2}(q_i - \bar q)^2$ to each firm's payoff, a penalty for straying far from a target output $\bar q$. This changes every eigenvalue of the game Jacobian from $\mu$ to $\mu - \gamma$.</p>
<table class="tbl"><tr><th>Eigenvalue before</th><th>γ</th><th>After</th><th>Effect</th></tr>
<tr><td>0 ± 1i (pure rotation)</td><td>0.5</td><td>−0.5 ± 1i</td><td>Now has a damping part: small-step learning settles</td></tr>
<tr><td>−0.2 ± 2i</td><td>1</td><td>−1.2 ± 2i</td><td>Stronger damping</td></tr></table>` }],
  disc: [
    { q: "Why do shared rewards help learning settle?", a: "They add a common-interest (potential) part to the game, strengthening the “climbing” part relative to the “rotating” part." },
    { q: "What is the trade-off of decreasing step sizes?", a: "They guarantee settling under conditions, but learning slows down and reacts poorly if the environment changes." }
  ]
};

EXTRAS.m9l1 = {
  plain: "Radios adjusting their power to reach a target signal quality form a learning game; too aggressive an adjustment makes power levels oscillate.",
  ex: [{ t: "Checking the simulator's default case", b: R`<p>Target SINR γ = 3, cross-gain g = 0.08, noise 0.1.</p>
<table class="tbl"><tr><th>Quantity</th><th>Working</th><th>Value</th></tr>
<tr><td>Feasible?</td><td>γg = 0.24 &lt; 1</td><td>Yes</td></tr>
<tr><td>Target power</td><td>0.3 / 0.76</td><td>0.395</td></tr>
<tr><td>Largest stable gain</td><td>2 / 1.24</td><td>1.61</td></tr>
<tr><td>With β = 1.8</td><td>Eigenvalue 1 − 1.8 − 1.8 × 0.24</td><td>−1.23: oscillates</td></tr></table>` }],
  disc: [
    { q: "Why might a network operator choose β above 1 anyway?", a: "To converge faster when far from the target. The analysis shows how far it can be pushed before power levels start to oscillate." },
    { q: "What happens if the target SINR is infeasible (γg ≥ 1)?", a: "No power levels can satisfy everyone; powers climb to the maximum and links interfere heavily. The fix is to lower targets or schedule users." }
  ]
};

EXTRAS.m9l2 = {
  plain: "Pricing algorithms that learn can end up charging high prices without any agreement, or cycling; their settings act like bifurcation parameters.",
  ex: [{ t: "An Edgeworth price cycle", b: R`<p>Two gas stations with price-matching algorithms:</p>
<table class="tbl"><tr><th>Day</th><th>Station A</th><th>Station B</th><th>What happens</th></tr>
<tr><td>1</td><td>₱70</td><td>₱70</td><td>Both high</td></tr>
<tr><td>2</td><td>₱69</td><td>₱70</td><td>A undercuts</td></tr>
<tr><td>3</td><td>₱69</td><td>₱68</td><td>B undercuts more</td></tr>
<tr><td>…</td><td>…</td><td>…</td><td>Prices slide down</td></tr>
<tr><td>9</td><td>₱60</td><td>₱60</td><td>Near cost: someone resets high</td></tr>
<tr><td>10</td><td>₱70</td><td>₱60</td><td>The other follows up soon</td></tr></table>
<p>Such sawtooth cycles are observed in real fuel markets. Algorithms can create them, or replace them with high, stable prices.</p>` }],
  disc: [
    { q: "Why is algorithmic collusion hard for regulators to prosecute?", a: "There is no agreement or communication between firms; the algorithms simply learn that undercutting is punished. Laws usually require evidence of an agreement." },
    { q: "Which algorithm settings would you vary to map the outcomes?", a: "Learning rate, exploration rate, memory (how many past prices it sees) and how often it can change prices. Each can move the market between competitive, collusive and cycling regimes." }
  ]
};

EXTRAS.m9l3 = {
  plain: "Modern AI is full of games (GANs, multi-agent learning); the instabilities studied here explain why training them is hard.",
  ex: [{ t: "Why GAN training oscillates", b: R`<table class="tbl"><tr><th>Step</th><th>Generator</th><th>Discriminator</th></tr>
<tr><td>1</td><td>Makes slightly better fakes</td><td>Gets fooled more often</td></tr>
<tr><td>2</td><td>Keeps pushing that style</td><td>Learns to catch that style</td></tr>
<tr><td>3</td><td>Switches to another style</td><td>Caught off guard again</td></tr>
<tr><td>…</td><td colspan="2">The chase repeats: the rotating part of the game</td></tr></table>
<p>Optimistic updates and extragradient (Module 8) damp this chase by anticipating the other network's next move.</p>` }],
  disc: [
    { q: "Why is multi-agent reinforcement learning harder than single-agent learning?", a: "Each agent's environment includes the other learning agents, so it keeps changing. What was a good action yesterday may be bad today." },
    { q: "Where might interacting AI agents appear in your daily life soon?", a: "Shopping assistants negotiating prices, recommendation systems competing for attention, automated trading, AI agents booking travel. Each may adapt to the others." }
  ]
};

EXTRAS.m9l4 = {
  plain: "Neighbouring tourist destinations compete and cooperate while adjusting marketing and capacity each season, which can cause boom-and-bust cycles.",
  ex: [{ t: "From Cournot to destinations", b: R`<table class="tbl"><tr><th>Cournot model</th><th>Destination model</th></tr>
<tr><td>Firms</td><td>Destinations (islands, provinces, resorts)</td></tr>
<tr><td>Output q</td><td>Marketing effort or capacity e</td></tr>
<tr><td>Price falls with total output</td><td>Visitor satisfaction falls with crowding (carrying capacity)</td></tr>
<tr><td>Learning speed α</td><td>How strongly destinations react each season</td></tr>
<tr><td>Threshold α(a − c) &lt; 2</td><td>A similar threshold on reaction strength</td></tr></table>
<p>So the same analysis predicts calm seasons for cautious destinations and boom-and-bust seasons for over-reacting ones.</p>` }],
  disc: [
    { q: "How might a joint marketing agreement calm destination dynamics?", a: "Shared promotion adds a common-interest part, which strengthens the climbing part of the dynamics and reduces destructive competition." },
    { q: "What would you need to check before claiming tourist arrivals are chaotic?", a: "A long, clean time series, removal of seasonality and outside shocks (holidays, disasters), several chaos tests, and surrogate-data comparisons." }
  ]
};

EXTRAS.m9l5 = {
  plain: "Classrooms and workplaces are full of people learning each other's habits; good rules make good behaviour not just an equilibrium but a stable one.",
  ex: [{ t: "Peer grading norms that drift", b: R`<table class="tbl"><tr><th>Semester</th><th>What students observe</th><th>How they adapt</th></tr>
<tr><td>1</td><td>Most give honest grades</td><td>Grade honestly</td></tr>
<tr><td>2</td><td>Some inflate grades for friends</td><td>A few more start inflating</td></tr>
<tr><td>3</td><td>Inflation common; honest graders feel cheated</td><td>Inflation spreads</td></tr>
<tr><td>4</td><td>Teacher adds a rule: grades far from the group median are reviewed</td><td>Honest grading returns</td></tr></table>
<p>The rule in semester 4 acts like the penalty of Module 8: it makes honest grading the stable outcome of everyone's adaptation.</p>` }],
  disc: [
    { q: "Why is it not enough for honest grading to be an equilibrium?", a: "If small deviations grow (unstable), the group drifts away and may never return. Good rules make honesty an attractor that pulls the group back." },
    { q: "Describe a rule at work or school that stabilizes good behaviour.", a: "Examples: peer reviews that are checked against others, rotating responsibilities, transparent workload tracking, deadlines with automatic small penalties." }
  ]
};

EXTRAS.m10l1 = {
  plain: "Research in this area follows seven steps, from writing the game to interpreting the results for real decision makers.",
  ex: [{ t: "The seven steps applied to wireless power control", b: R`<table class="tbl"><tr><th>Step</th><th>Example</th></tr>
<tr><td>1. Game</td><td>Radios choose power; payoff depends on SINR</td></tr>
<tr><td>2. Learning rule</td><td>Gain-relaxed target-SINR update</td></tr>
<tr><td>3. Fixed points</td><td>p* = γN/(1 − γg)</td></tr>
<tr><td>4. Stability</td><td>β &lt; 2/(1 + γg)</td></tr>
<tr><td>5. Numerics</td><td>Bifurcation diagram in β; Lyapunov exponent</td></tr>
<tr><td>6. Control</td><td>Adaptive β or inertia</td></tr>
<tr><td>7. Interpretation</td><td>A safe setting rule for network operators</td></tr></table>` }],
  disc: [
    { q: "Which step do you find most difficult, and how could the app help?", a: "Many find step 4 (stability by hand) hardest; Modules 3 and 7 show complete worked derivations to copy. Others find step 2 hard (justifying the rule); Module 5 gives standard choices." },
    { q: "Why must the interpretation step speak to non-specialists?", a: "Because decision makers act on results. A paper that ends with eigenvalues but no practical advice is rarely used." }
  ]
};

EXTRAS.m10l2 = {
  plain: "The ready-to-run script reproduces the whole worked example so you can check every number and figure yourself.",
  ex: [{ t: "What the script should print", b: R`<p>For the inertia part (α = 2.7):</p>
<table class="tbl"><tr><th>κ</th><th>What λ₁ (largest Lyapunov exponent) shows</th></tr>
<tr><td>0.00</td><td>Positive: chaos</td></tr>
<tr><td>0.20</td><td>Negative, but outputs still cycle (stable 2-cycle)</td></tr>
<tr><td>0.30</td><td>Negative: converges to Nash</td></tr>
<tr><td>0.44</td><td>Most negative: fastest convergence</td></tr></table>
<p>If your numbers disagree in sign, check the Jacobian function first: a missing factor of (1 − κ) is the most common mistake.</p>` }],
  disc: [
    { q: "Why can a negative Lyapunov exponent still mean the system does not settle at Nash?", a: "A negative exponent means the motion is stable, but it may be a stable cycle rather than the fixed point. You must also check the long-run values." },
    { q: "What would you change in the script to study a different market?", a: "Replace F and J with the new learning rule and its Jacobian, change the parameter range, and keep the same Lyapunov and plotting code." }
  ]
};

EXTRAS.m10l3 = {
  plain: "A review or tutorial paper in this field can follow the structure of the course, with worked examples, clear figures and shared code.",
  ex: [{ t: "A one-page plan for a review paper", b: R`<table class="tbl"><tr><th>Section</th><th>Length</th><th>Key figure or table</th></tr>
<tr><td>Introduction</td><td>1 page</td><td>Converge / cycle / chaos illustration</td></tr>
<tr><td>Background</td><td>2 pages</td><td>Stability conditions table</td></tr>
<tr><td>Learning rules</td><td>2 pages</td><td>Comparison table of rules</td></tr>
<tr><td>Failures of learning</td><td>2 pages</td><td>RPS orbits, Shapley runs</td></tr>
<tr><td>Worked example</td><td>2 pages</td><td>Bifurcation + Lyapunov figure</td></tr>
<tr><td>Control</td><td>2 pages</td><td>Controlled vs uncontrolled time series</td></tr>
<tr><td>Applications and open problems</td><td>2 pages</td><td>Research agenda table</td></tr></table>` }],
  disc: [
    { q: "What makes a review paper more than a list of summaries?", a: "A single notation, a clear organizing idea (for example climbing versus rotating), worked examples that readers can reproduce, and a critical view of what is still unknown." },
    { q: "How would you choose a journal for a review paper?", a: "Check that it publishes reviews or tutorials, that its readers match your audience, its indexing and impact, and its publication costs and timelines." }
  ]
};

EXTRAS.m10l4 = {
  plain: "Expertise in a niche comes from steady, useful output under one clear label: papers, code, teaching and public explanations.",
  ex: [{ t: "A monthly routine", b: R`<table class="tbl"><tr><th>Week</th><th>Activity</th><th>Time</th></tr>
<tr><td>1</td><td>Read one key paper and write a half-page summary</td><td>3 hours</td></tr>
<tr><td>2</td><td>Run one new simulation idea</td><td>3 hours</td></tr>
<tr><td>3</td><td>Write one short public explainer</td><td>2 hours</td></tr>
<tr><td>4</td><td>Work on the current paper</td><td>4 hours</td></tr></table>
<p>About 12 hours a month, kept up for a year, produces 12 summaries, 12 experiments, 12 explainers and real paper progress.</p>` }],
  disc: [
    { q: "Why does one clear label matter for building expertise?", a: "People remember and search for a single phrase. Consistent work under one label makes it easy for others to find you and connect your outputs." },
    { q: "Which of the four monthly activities would be hardest for you to keep up?", a: "Any honest answer is good; the point is to plan for it, for example by scheduling it or pairing with a colleague." }
  ]
};

EXTRAS.m10l5 = {
  plain: "Many important questions are still open: stability guarantees, robust control of learning, chaos in networks and markets, and populations of AI agents.",
  ex: [{ t: "Turning an open problem into a first project", b: R`<table class="tbl"><tr><th>Open problem</th><th>Small first project</th></tr>
<tr><td>Chaos in wireless learning</td><td>Simulate 3 users with rate-based utilities; sweep the step size; draw the bifurcation diagram</td></tr>
<tr><td>Detecting learning-induced chaos in data</td><td>Apply the 0–1 test to a public price series and to surrogates</td></tr>
<tr><td>Algorithmic collusion dynamics</td><td>Two Q-learning pricing agents; map outcomes over learning and exploration rates</td></tr>
<tr><td>AI agent populations</td><td>Let several simple agents play repeated RPS; measure cycling</td></tr></table>` }],
  disc: [
    { q: "Which open problem interests you most, and why?", a: "Any reasoned choice is good. Strong answers connect the problem to data or skills you already have." },
    { q: "How do you know a research question is small enough for a first project?", a: "It can be answered with one model, one simulation sweep and a few figures in a few months, and its result is useful whether it comes out positive or negative." }
  ]
};

EXTRAS.m10l6 = {
  plain: "The key references and a glossary of terms used throughout the course.",
  ex: [{ t: "A reading order for beginners", b: R`<table class="tbl"><tr><th>Order</th><th>Reference</th><th>Why</th></tr>
<tr><td>1</td><td>Strogatz, <i>Nonlinear Dynamics and Chaos</i></td><td>The friendliest introduction to stability, bifurcations and chaos</td></tr>
<tr><td>2</td><td>Fudenberg &amp; Levine, <i>The Theory of Learning in Games</i></td><td>The standard book on learning rules</td></tr>
<tr><td>3</td><td>Sato, Akiyama &amp; Farmer (2002)</td><td>Short and famous: chaos in a two-person game</td></tr>
<tr><td>4</td><td>Galla &amp; Farmer (2013)</td><td>What happens in large games</td></tr>
<tr><td>5</td><td>Bischi et al., <i>Nonlinear Oligopolies</i></td><td>Many worked Cournot-type examples</td></tr></table>` }],
  disc: [
    { q: "Why should you check every reference against the original before citing it?", a: "Details such as volume, pages and exact claims are easy to get wrong when copied. Reading the original also often reveals useful details." },
    { q: "Which glossary term was hardest for you, and how would you explain it now?", a: "Any term with a clear explanation in your own words is a good answer, for example “Lyapunov exponent: how fast tiny differences grow on average”." }
  ]
};
