(function(){
window.TOPICS=window.TOPICS||[];
const P=(o)=>TOPICS.push(Object.assign({unit:3,tags:''},o));
P({id:'u3-ensemble',title:'Ensembles: bagging, OOB, random forest, boosting, gradient boosting (+numericals)',marks:'5–8 marks',tags:'ensemble bagging boosting random forest gradient boosting adaboost oob proximity',body:`
<table><tr><th class="l"></th><th class="l">Bagging</th><th class="l">Random Forest</th><th class="l">Boosting</th></tr>
<tr><td class="l">Training</td><td class="l">parallel, bootstrap samples</td><td class="l">bagging + random feature subset at each split</td><td class="l">sequential, each model fixes previous errors</td></tr>
<tr><td class="l">Reduces</td><td class="l">variance</td><td class="l">variance (trees decorrelated)</td><td class="l">bias (and some variance)</td></tr>
<tr><td class="l">Combine</td><td class="l">vote / average</td><td class="l">vote / average</td><td class="l">weighted sum</td></tr>
<tr><td class="l">Weakness</td><td class="l">doesn't fix bias</td><td class="l">less interpretable</td><td class="l">sensitive to noise/outliers, hard to parallelise</td></tr></table>
<div class="why"><b>Why random feature subset (Q2.d ii):</b> if every tree sees all features, one dominant feature is picked at the top of every tree. The trees become near copies, their errors are correlated, and averaging correlated models barely cuts variance. Restricting each split to a random subset forces diversity.</div>
<h3>Bootstrap & OOB</h3>
<p>Draw N examples with replacement. P(a given example is never drawn) = (1−1/N)<sup>N</sup> → e<sup>−1</sup> ≈ <b>0.368</b>, so ≈63.2% of distinct examples are in a bootstrap, ≈36.8% are <b>out-of-bag</b>. Predict each example using only trees that did not see it: the OOB score is a free validation estimate.</p>
<h3>Majority vote of 5 independent classifiers (Dec 2025 Q2.a) <span class="vt">Bagging-style hard vote · independence assumed</span></h3>
<div class="step">Accuracies 0.60, 0.62, 0.58, 0.61, 0.59. Majority correct if ≥3 correct. P = Σ over all subsets S with |S|≥3 of Π<sub>i∈S</sub>pᵢ Π<sub>j∉S</sub>(1−pⱼ) = (10 three-correct + 5 four-correct + 1 five-correct terms).</div>
<div class="ans">P ≈ <b>0.682632 (68.26%)</b>, better than any single model (≤0.62). Needs independent errors; correlated errors give less.</div>
<p>Quick fact: if each of N independent models errs with prob e, P(all wrong)=e<sup>N</sup>, P(at least one right)=1−e<sup>N</sup> (e=0.2, N=3: 0.008 and 0.992).</p>
<h3>AdaBoost (notes: “weights on training instances”)</h3>
<div class="m"><span class="mx">\\varepsilon=\\sum_i w_i\\,[\\text{misclassified}_i],\\qquad \\alpha=\\tfrac12\\ln\\frac{1-\\varepsilon}{\\varepsilon}</span>
<span class="mx">w_i\\leftarrow w_i\\,e^{-\\alpha}\\ (\\text{correct}),\\qquad w_i\\leftarrow w_i\\,e^{+\\alpha}\\ (\\text{wrong})</span><span class="mn">then normalise so weights sum to 1</span>
<span class="mx">H(x)=\\operatorname{sign}\\Big(\\sum_t\\alpha_t h_t(x)\\Big)</span><span class="mn">final classifier</span></div>
<p>Example: 10 points, weights 0.1 each, one mistake. ε=0.1, α=½ln 9=1.0986. Correct points ×1/3, wrong ×3 → unnormalised 9×0.0333=0.3 and 0.3; total 0.6. After normalising the wrong point carries <b>0.5</b> of the total weight and each correct one 0.0556, so the next stump must focus on it.</p>
<h3>Gradient Boosting (Dec 2025 Q2.d, cholesterol) <span class="vt">Gradient boosting · squared error · shrinkage η=0.1</span></h3>
<div class="step">F₀ = mean(y) = (230+210+180+250+220+190)/6 = 1280/6 = <b>213.33</b>.</div>
<div class="step">Residuals rᵢ = yᵢ − F₀ = 16.67, −3.33, −33.33, 36.67, 6.67, −23.33. (Residual = negative gradient of ½(y−F)².)</div>
<div class="step">Fit a tree to the residuals; each leaf predicts the mean residual: Smoker-Yes & Low exercise {230,250}: (16.67+36.67)/2 = 26.67 · Smoker-Yes & not low {220}: 6.67 · Smoker-No & age<45 {180,190}: (−33.33−23.33)/2 = −28.33 · Smoker-No & age≥45 {210}: −3.33.</div>
<div class="step">F₁ = F₀ + η·leaf with η=0.1: 213.33+2.667 = <b>216.00</b> (rows 1 and 4), 213.33−0.333 = <b>213.00</b>, 213.33−2.833 = <b>210.50</b> (rows 3, 6), 213.33+0.667 = <b>214.00</b>.</div>
<div class="why">The learning rate η shrinks each tree’s contribution so many small steps are taken (like gradient descent in function space), which generalises better than one big step.</div>
<p>Simple variant: predictions [0,0,0], targets [3,4,5] → residuals [3,4,5] → with η=0.1 new predictions [0.3, 0.4, 0.5].</p>
<h3>RF missing-value imputation with proximity (Dec 2025 GSet-1 Q2.d)</h3>
<div class="step">Proximity(i,j) = fraction of trees in which i and j land in the same leaf. Imputed value = proximity-weighted mean of known values: (0.25·5 + 0.35·7 + 0.50·6)/(0.25+0.35+0.50) = (1.25+2.45+3.00)/1.10 = 6.70/1.10 = <b>6.09</b>. (For a categorical feature use the proximity-weighted vote.)</div>
<h3>RF vs Gradient Boosting</h3>
<p>RF: independent deep trees, averaged → low variance, parallel, robust to noise, few hyperparameters. GB: sequential shallow trees fitting residuals → lower bias, usually higher accuracy but needs tuning (trees, η, depth) and overfits noisy labels.</p>`});

P({id:'u3-bayes',title:'Probability refresher, Bayes theorem, MAP vs MLE vs Bayes optimal, Gaussian-noise ⇒ least squares',marks:'5–8 marks',tags:'bayes theorem map mle bayes optimal likelihood gaussian',body:`
<div class="m"><span class="mx">P(A\\mid B)=\\frac{P(B\\mid A)\\,P(A)}{P(B)},\\qquad P(B)=\\sum_i P(B\\mid A_i)P(A_i)</span><span class="mn">Bayes + total probability</span>
<span class="mx">P(A\\cap B)=P(A)P(B\\mid A);\\quad A\\perp B\\iff P(A\\cap B)=P(A)P(B)</span></div>
<div class="q"><b class="h">Q</b>Disease prevalence 1%. Test: 95% positive if sick, 5% false positive if healthy. P(sick | positive)?</div>
<div class="step">P(+) = 0.95(0.01) + 0.05(0.99) = 0.0095 + 0.0495 = 0.0590. P(sick|+) = 0.0095/0.0590 = <b>0.161</b> (only 16%: the prior is tiny, so most positives are false alarms).</div>
<h3>MLE vs MAP vs Bayes optimal</h3>
<table><tr><th>Method</th><th class="l">Rule</th><th class="l">Uses prior?</th></tr><tr><td>MLE</td><td class="l">h = argmax P(D|h)</td><td>no</td></tr><tr><td>MAP</td><td class="l">h = argmax P(D|h)P(h)   (P(D) is constant, dropped)</td><td>yes</td></tr><tr><td>Bayes optimal</td><td class="l">v = argmax<sub>v</sub> Σ<sub>h</sub> P(v|h)P(h|D)</td><td>yes, over ALL h</td></tr></table>
<p>MLE = MAP when the prior is uniform. MAP picks the single most probable hypothesis; Bayes optimal votes with every hypothesis weighted by its posterior.</p>
<div class="q"><b class="h">Q</b>May 2026 Q3.c: P(h₁|D)=0.40 predicts +, P(h₂|D)=0.35 predicts −, P(h₃|D)=0.25 predicts −.</div>
<div class="step">(i) MAP hypothesis = h₁ (largest posterior) ⇒ MAP prediction <b>+</b>.</div>
<div class="step">(ii) Bayes optimal: P(+)=0.40; P(−)=0.35+0.25=0.60 ⇒ prediction <b>−</b>.</div>
<div class="ans">(iii) Bayes optimal minimises expected misclassification error: under 0-1 loss the best prediction is the class with the highest total posterior probability (0.60 vs 0.40). No other classifier using the same hypotheses and prior can do better on average. MAP ignores the other 60% of the probability mass.</div>
<h3>Why least squares = maximum likelihood (Gaussian noise)</h3>
<div class="step">Assume yᵢ = h(xᵢ)+εᵢ, εᵢ ~ N(0,σ²) independent. Then p(yᵢ|h) = (1/√(2πσ²)) exp(−(yᵢ−h(xᵢ))²/(2σ²)).</div>
<div class="step">Likelihood = product over i. Take ln: ln L = const − (1/2σ²) Σ(yᵢ−h(xᵢ))².</div>
<div class="step">Maximising ln L ⇔ minimising Σ(yᵢ−h(xᵢ))². <b>h<sub>ML</sub> = argmin Σ(yᵢ−h(xᵢ))²</b>.</div>
<div class="why">Squared error is not arbitrary: it is exactly what you get if you believe noise is Gaussian. (Laplace noise would give absolute error.)</div>
<p>Brute-force MAP learner: compute P(h|D) for every h in H; output the largest. Correct but only feasible for small H. For concept learning with noise-free data and uniform prior, every consistent h (the version space) has equal posterior 1/|VS|.</p>`});

P({id:'u3-nb',title:'Naive Bayes: all PYQ variants solved (incl. smoothing & text)',marks:'5–8 marks',tags:'naive bayes laplace smoothing spam text classification',body:`
<div class="m"><span class="mx">\\hat c=\\arg\\max_c\\ P(c)\\prod_i P(x_i\\mid c)</span><span class="mn">features independent GIVEN the class</span>
<span class="mx">P(c\\mid x)=\\frac{\\text{score}(c)}{\\sum_{c'}\\text{score}(c')}</span><span class="mn">normalise</span>
<span class="mx">P(w\\mid c)=\\frac{\\text{count}(w,c)+1}{\\text{tokens}(c)+|V|}</span><span class="mn">Laplace (add-one) smoothing</span></div>
<div class="why">Why “naive”: the full joint P(x₁…xₙ|c) needs exponentially many numbers; assuming independence cuts it to n numbers per class. It is wrong in detail but ranks classes well, and needs little data.</div>
<h3>May 2026 Q3.a: spam filter <span class="vt">Categorical NB · MAP · no smoothing</span></h3>
<table><tr><th>Email</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>Sender</td><td>Kn</td><td>Un</td><td>Un</td><td>Kn</td><td>Un</td><td>Kn</td><td>Un</td><td>Un</td></tr><tr><td>Length</td><td>S</td><td>L</td><td>S</td><td>L</td><td>L</td><td>S</td><td>S</td><td>L</td></tr><tr><td>Spam?</td><td>No</td><td>Yes</td><td>Yes</td><td>No</td><td>Yes</td><td>No</td><td>No</td><td>Yes</td></tr></table>
<div class="step"><b>(i) MAP rule:</b> predict the class maximising P(c|x) ∝ P(x|c)P(c). <b>MLE</b> would maximise P(x|c) only (ignores priors). They coincide when priors are equal.</div>
<div class="step"><b>Counts:</b> Spam = emails 2,3,5,8 (4 of 8); Not-spam = 1,4,6,7 (4 of 8). P(Spam)=P(Not)=0.5.<br>Spam: Unknown in 4/4 emails → P(Unk|S)=1; Long in 2,5,8 → 3/4.<br>Not-spam: Unknown only in email 7 → 1/4; Long only in email 4 → 1/4.</div>
<div class="step">Score(Spam) = 0.5 × 1 × 0.75 = <b>0.375</b> &nbsp; Score(Not) = 0.5 × 0.25 × 0.25 = <b>0.03125</b></div>
<div class="ans">P(Spam|X) = 0.375/(0.375+0.03125) = <b>0.9231</b> ⇒ classify as <b>Spam</b>.</div>
<div class="trap">Zero counts (e.g. P(Unknown|Not-spam)=0) would zero the whole product, which is why Laplace smoothing exists.</div>
<h3>Other variants</h3>
<ul>
<li><span class="vt">Bernoulli-style, given likelihoods, no smoothing</span> <b>Free money (May 2025):</b> priors 0.4/0.6. Spam: 0.4×0.7×0.6 = 0.168. Not: 0.6×0.2×0.3 = 0.036. P(Spam)=0.168/0.204 = <b>0.8235</b>.</li>
<li><span class="vt">Categorical NB, no smoothing</span> <b>Car theft (Dec 2023):</b> Red, SUV, Domestic. Yes: 0.5×(3/5)(1/5)(2/5)=0.024. No: 0.5×(2/5)(3/5)(3/5)=0.072. P(stolen)=0.024/0.096=<b>0.25</b> ⇒ predict <b>No</b> (not stolen).</li>
<li><span class="vt">Multinomial NB · add-one (Laplace)</span> <b>Text “team wins” (GSet-1):</b> Sports docs “team wins match”, “team scores” (5 tokens); Politics doc “government wins election” (3 tokens); |V|=6. P(Sports)=2/3. P(team|S)=(2+1)/(5+6)=3/11, P(wins|S)=(1+1)/11=2/11. P(team|P)=(0+1)/(3+6)=1/9, P(wins|P)=2/9. Sports: (2/3)(3/11)(2/11)=0.03306; Politics: (1/3)(1/9)(2/9)=0.00823. P(Sports) = 0.03306/(0.03306+0.00823) = <b>0.8007 ≈ 0.801</b> ⇒ Sports.</li>
<li><span class="vt">Multinomial NB · add-one (Laplace)</span> <b>“Hostile Calm remark” (Dec 2025):</b> with add-one smoothing and the given 10-word vocabulary both classes score 0.5·(1/16)(2/16)(2/16)-type products that are <b>equal</b>, so posterior 0.5/0.5. Say “tie; no unique class without a tie-break”, and show the two equal scores. (Do not invent an answer.)</li></ul>
<div class="mem">Always: list priors → list each likelihood → multiply → compare (and normalise if asked for probability).</div>`});

P({id:'u3-em',title:'EM and Gaussian Mixture Models (derivation, E-step, M-step, numericals)',marks:'5–10 marks',tags:'em gmm gaussian mixture responsibility',body:`
<p>Problem: data come from K Gaussians but we don’t know which point came from which (a <b>latent variable</b> z). If we knew z we could fit each Gaussian by simple averages; if we knew the Gaussians we could compute z. EM alternates the two.</p>
<div class="m"><span class="mx">p(x)=\\sum_k\\pi_k\\,\\mathcal N(x\\mid\\mu_k,\\sigma_k^2),\\qquad \\sum_k\\pi_k=1</span>
<span class="mx">\\gamma_{ik}=\\frac{\\pi_k\\,\\mathcal N(x_i\\mid\\mu_k,\\sigma_k^2)}{\\sum_j\\pi_j\\,\\mathcal N(x_i\\mid\\mu_j,\\sigma_j^2)}</span><span class="mn">E-step: soft membership, each row sums to 1</span>
<span class="mx">N_k=\\sum_i\\gamma_{ik},\\quad \\mu_k=\\frac{\\sum_i\\gamma_{ik}x_i}{N_k},\\quad \\sigma_k^2=\\frac{\\sum_i\\gamma_{ik}(x_i-\\mu_k)^2}{N_k},\\quad \\pi_k=\\frac{N_k}{N}</span><span class="mn">M-step</span>
<span class="mt">Repeat until the log-likelihood stops increasing.</span></div>
<div class="why">M-step formulas are the ordinary mean/variance, but every point counts fractionally (γ). Each full E+M never decreases the log-likelihood, but may stop at a local maximum, so initialisation matters.</div>
<h3>Mixture likelihood and responsibilities (May 2025) <span class="vt">GMM E-step · 1-D Gaussians, soft assignment</span></h3>
<div class="q"><b class="h">Q</b>Comp 1: μ=0, σ²=1, π=0.6. Comp 2: μ=5, σ²=4, π=0.4. Point x=2.</div>
<div class="step">N(2|0,1) = (1/√(2π)) e<sup>−2²/2</sup> = 0.39894 × e<sup>−2</sup> = <b>0.05399</b></div>
<div class="step">N(2|5,4) = (1/√(8π)) e<sup>−(3)²/(2·4)</sup> = 0.19947 × e<sup>−1.125</sup> = <b>0.06476</b></div>
<div class="step">p(2) = 0.6(0.05399) + 0.4(0.06476) = 0.03239 + 0.02590 = <b>0.05830</b></div>
<div class="step">γ₁ = 0.03239/0.05830 = <b>0.5557</b> &nbsp; γ₂ = 0.4443</div>
<h3>May 2026 Q3.d (equal-variance case)</h3>
<p>μ₁=2, μ₂=8, σ²=1, π₁=π₂=0.5. Priors and variances are equal, so they cancel and the nearer mean wins: γᵢ₁ = 1/(1+e<sup>((xᵢ−2)²−(xᵢ−8)²)/2</sup>)… in words, compute N(x|2,1) and N(x|8,1), multiply each by 0.5, divide by the sum. For x=5 both densities are equal ⇒ γ=(0.5, 0.5). For x=3: N(3|2,1)=0.2420, N(3|8,1)=1.5×10⁻⁶ ⇒ γ₁≈0.99999. <b>(i)</b> γᵢⱼ = πⱼN(xᵢ|μⱼ,σⱼ²) / Σₖ πₖN(xᵢ|μₖ,σₖ²). <b>(iii) M-step:</b> re-estimates π, μ and σ² for each component as responsibility-weighted averages, which increases the data likelihood.</p>
<div class="small">The extracted PDF text for part (ii) of this question is missing; the method above applies to whatever x values it gives.</div>
<h3>GMM vs k-means</h3>
<p>k-means: hard assignment, spherical equal clusters, centroid only. GMM: soft assignment (γ), each cluster has its own mean, variance/covariance and weight, so it fits elliptical clusters and gives probabilities. k-means is the limit of GMM with σ²→0 and equal weights.</p>`});

P({id:'u3-hmm',title:'Markov chain & HMM: Forward, Backward, Viterbi, Baum–Welch (all numericals)',marks:'5–10 marks',tags:'hmm viterbi forward backward baum welch markov chain',body:`
<h3>Markov chain</h3>
<p>Markov property: P(qₜ₊₁ | q₁…qₜ) = P(qₜ₊₁ | qₜ). Transition matrix A (rows sum to 1). Path probability = π(q₁)·Π a<sub>qₜqₜ₊₁</sub>. Example: start Sunny, P(S→S)=0.8, P(S→R)=0.2 ⇒ P(S,S,R)=0.8×0.2=<b>0.16</b>. Stationary distribution solves πA=π: for A=[[.9,.1],[.5,.5]], 0.1π₁=0.5π₂ ⇒ π=(5/6, 1/6).</p>
<h3>HMM = Markov chain you cannot see</h3>
<div class="m"><span class="mx">\\lambda=(\\pi,A,B)</span><span class="mn">π: initial state probs · A: state→state · B: state→observation</span>
<span class="mt">Assumptions: (1) next state depends only on the current state; (2) an observation depends only on the current state.</span></div>
<table><tr><th class="l">Problem</th><th class="l">Question</th><th class="l">Algorithm</th></tr><tr><td class="l">Evaluation</td><td class="l">P(O|λ)?</td><td class="l">Forward (or Backward)</td></tr><tr><td class="l">Decoding</td><td class="l">best hidden state sequence?</td><td class="l">Viterbi</td></tr><tr><td class="l">Learning</td><td class="l">estimate A, B, π</td><td class="l">Baum–Welch (EM)</td></tr></table>
<h3>Viterbi (May 2026 Q3.b) — full table <span class="vt">Viterbi · decoding · max, not sum</span></h3>
<div class="q"><b class="h">Q</b>π=(S 0.6, R 0.4). A: S→S 0.7, S→R 0.3; R→S 0.4, R→R 0.6. B: S: W 0.8, T 0.2; R: W 0.3, T 0.7. O = (W, T, W).</div>
<div class="m"><span class="mx">\\delta_1(j)=\\pi_j\\,b_j(o_1)</span>
<span class="mx">\\delta_t(j)=b_j(o_t)\\,\\max_i\\big[\\delta_{t-1}(i)\\,a_{ij}\\big],\\qquad \\psi_t(j)=\\arg\\max_i\\big[\\delta_{t-1}(i)\\,a_{ij}\\big]</span><span class="mn">ψ = back-pointer</span></div>
<div class="step"><b>t=1 (W):</b> δ₁(S)=0.6×0.8=<b>0.48</b> &nbsp; δ₁(R)=0.4×0.3=<b>0.12</b></div>
<div class="step"><b>t=2 (T):</b><br>δ₂(S)=0.2×max(0.48×0.7=0.336, 0.12×0.4=0.048)=0.2×0.336=<b>0.0672</b> (from S)<br>δ₂(R)=0.7×max(0.48×0.3=0.144, 0.12×0.6=0.072)=0.7×0.144=<b>0.1008</b> (from S)</div>
<div class="step"><b>t=3 (W):</b><br>δ₃(S)=0.8×max(0.0672×0.7=0.04704, 0.1008×0.4=0.04032)=0.8×0.04704=<b>0.037632</b> (from S)<br>δ₃(R)=0.3×max(0.0672×0.3=0.02016, 0.1008×0.6=0.06048)=0.3×0.06048=<b>0.018144</b> (from R)</div>
<div class="step"><b>Backtrack:</b> best final = S (0.037632) → ψ₃(S)=S → ψ₂(S)=S.</div>
<div class="ans">Most likely sequence: <b>Sunny, Sunny, Sunny</b>, probability 0.037632.</div>
<div class="why">Viterbi keeps, for each state, only the single best path into it (max instead of the Forward algorithm’s sum). That is dynamic programming: O(T·N²) instead of N<sup>T</sup> paths.</div>
<h3>Forward (July 2025) and Backward — same answer <span class="vt">Forward algorithm · evaluation · sum over paths</span></h3>
<div class="q"><b class="h">Q</b>π: R 0.6, S 0.4. A: R→R 0.7, R→S 0.3; S→R 0.4, S→S 0.6. B: R(walk 0.1, shop 0.4); S(walk 0.6, shop 0.3). O=(walk, shop). Find P(O).</div>
<div class="m"><span class="mx">\\alpha_1(j)=\\pi_j\\,b_j(o_1),\\qquad \\alpha_t(j)=b_j(o_t)\\sum_i\\alpha_{t-1}(i)\\,a_{ij},\\qquad P(O)=\\sum_j\\alpha_T(j)</span></div>
<div class="step">α₁(R)=0.6×0.1=0.06, α₁(S)=0.4×0.6=0.24.</div>
<div class="step">α₂(R)=0.4×(0.06×0.7+0.24×0.4)=0.4×0.138=<b>0.0552</b> &nbsp; α₂(S)=0.3×(0.06×0.3+0.24×0.6)=0.3×0.162=<b>0.0486</b></div>
<div class="ans">P(O)=0.0552+0.0486=<b>0.1038</b>.</div>
<div class="step"><b>Backward check:</b> β₂=(1,1). β₁(R)=a<sub>RR</sub>b<sub>R</sub>(shop)·1 + a<sub>RS</sub>b<sub>S</sub>(shop)·1 = 0.7×0.4+0.3×0.3=0.37; β₁(S)=0.4×0.4+0.6×0.3=0.34. P(O)=Σπⱼbⱼ(o₁)β₁(j)=0.6×0.1×0.37+0.4×0.6×0.34=0.0222+0.0816=<b>0.1038</b> ✓.</div>
<div class="m"><span class="mx">\\beta_T(i)=1,\\qquad \\beta_t(i)=\\sum_j a_{ij}\\,b_j(o_{t+1})\\,\\beta_{t+1}(j),\\qquad P(O)=\\sum_i\\pi_i\\,b_i(o_1)\\,\\beta_1(i)</span></div>
<h3>Baum–Welch (learning) — equations to write</h3>
<div class="m"><span class="mx">\\gamma_t(i)=\\frac{\\alpha_t(i)\\,\\beta_t(i)}{P(O)}</span><span class="mn">P(state i at t | O)</span>
<span class="mx">\\xi_t(i,j)=\\frac{\\alpha_t(i)\\,a_{ij}\\,b_j(o_{t+1})\\,\\beta_{t+1}(j)}{P(O)}</span><span class="mn">P(i at t, j at t+1 | O)</span>
<span class="mx">\\hat\\pi_i=\\gamma_1(i),\\qquad \\hat a_{ij}=\\frac{\\sum_t\\xi_t(i,j)}{\\sum_t\\gamma_t(i)},\\qquad \\hat b_j(k)=\\frac{\\sum_{t:\\,o_t=k}\\gamma_t(j)}{\\sum_t\\gamma_t(j)}</span></div>
<p>It is EM: E-step computes γ, ξ using forward–backward with current λ; M-step re-estimates π, A, B as expected counts ratios; repeat until P(O|λ) stops improving (local optimum).</p>`});
})();
