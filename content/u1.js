(function(){
window.TOPICS=window.TOPICS||[];
const P=(o)=>TOPICS.push(Object.assign({unit:1,tags:''},o));
P({id:'u1-spaces',title:'Instance, concept & hypothesis space; version space; Find-S',marks:'7–9 marks',tags:'concept learning find-s version space inductive bias',body:`
<h3>Definitions (say these first, they are free marks)</h3>
<div class="m"><span class="mx">|X| = \\prod_{\\text{attributes}} (\\text{values per attribute})</span><span class="mn">Instance space X = every possible input</span>
<span class="mx">|C| = 2^{|X|}</span><span class="mn">Concept space C = every possible subset of X</span>
<span class="mx">H</span><span class="mn">Hypothesis space = concepts our language can express (e.g. conjunctions with "?")</span>
<span class="mx">VS=\\{h\\in H : h(x)=y\\ \\ \\forall (x,y)\\in D\\}</span><span class="mn">Version space = all h that agree with EVERY example</span></div>
<div class="q"><b class="h">Q</b>6 attributes: a₁ has 3 values, a₂…a₆ are binary. Find |X|, |C|, |H| (conjunctive, with ?).</div>
<div class="step"><b>|X|</b> = 3 × 2×2×2×2×2 = 3 × 32 = <b>96</b></div>
<div class="step"><b>|C|</b> = 2<sup>96</sup> (each of the 96 instances is either in the concept or not)</div>
<div class="step"><b>|H|</b> = (3+1) × (2+1)<sup>5</sup> = 4 × 243 = <b>972</b>. The “+1” on every attribute is the wildcard “?”.</div>
<div class="why">|C| counts every possible yes/no labelling of all instances. |H| only counts what “AND of attribute constraints” can say, which is far smaller. That gap is exactly why learning needs an <b>inductive bias</b>.</div>
<div class="trap">If the question says “9 hypotheses in total” (May 2026 Q1.d: Shape∈{Round,Square}, Colour∈{Red,Blue}) it is (2+1)×(2+1)=9. Do not add the empty hypothesis unless the question says so.</div>

<h3>May 2026 Q1.d: list the version space</h3>
<div class="q"><b class="h">Q</b>Examples: (Round, Red) +, (Square, Red) +. H = 9 conjunctions. Find the version space.</div>
<div class="step">A hypothesis must label BOTH examples positive.</div>
<div class="step">Shape: it must cover Round <i>and</i> Square, so the only choice is “?”. (Round alone fails on Square; Square alone fails on Round.)</div>
<div class="step">Colour: it must cover Red, so Red or “?”. Blue fails.</div>
<div class="ans">Version space = { ⟨?, Red⟩ , ⟨?, ?⟩ } &nbsp;(2 hypotheses). Specific boundary S = {⟨?,Red⟩}; general boundary G = {⟨?,?⟩} because there are no negative examples to force it more specific.</div>

<h3>Find-S (positive examples only)</h3>
<div class="f">h ← most specific  ⟨∅,∅,…,∅⟩
for each POSITIVE example x:
    for each attribute: if h's value ≠ x's value → replace by "?"   (minimal generalisation)
negative examples are ignored</div>
<table><tr><th>Sky</th><th>Temp</th><th>Humid</th><th>Wind</th><th>Water</th><th>Fcst</th><th>h after it</th></tr>
<tr><td>Sunny</td><td>Warm</td><td>Normal</td><td>Strong</td><td>Warm</td><td>Same</td><td class="l">⟨Sunny,Warm,Normal,Strong,Warm,Same⟩</td></tr>
<tr><td>Sunny</td><td>Warm</td><td>High</td><td>Strong</td><td>Warm</td><td>Same</td><td class="l">⟨Sunny,Warm,?,Strong,Warm,Same⟩</td></tr>
<tr><td>Sunny</td><td>Warm</td><td>High</td><td>Strong</td><td>Cool</td><td>Change</td><td class="l">⟨Sunny,Warm,?,Strong,?,?⟩</td></tr></table>
<div class="why">Humidity changed Normal→High so it becomes “?”. Water and Forecast changed in row 3 so both become “?”. Find-S only ever moves from specific to general, never back.</div>
<div class="mem">Limits of Find-S: ignores negatives, gives one hypothesis (not the whole version space), breaks on noisy data. Candidate-Elimination keeps both boundaries S and G to fix this.</div>
<h3>Inductive bias</h3><p>The assumptions a learner makes so it can label unseen instances. For Find-S: “the target concept is a conjunction of attribute values”. Without bias an unbiased learner can only memorise (it would predict by voting among all 2<sup>|X|</sup> concepts, which is a tie on every unseen instance).</p>`});

P({id:'u1-trees',title:'Entropy, Information Gain, ID3, Gini/CART — all variants solved',marks:'4–10 marks',tags:'decision tree entropy information gain id3 gini cart',body:`
<div class="m"><span class="mx">H(S) = -\\sum_i p_i \\log_2 p_i</span><span class="mn">entropy: 0 = pure, 1 = 50/50 (2 classes)</span>
<span class="mx">IG(S,A) = H(S) - \\sum_{v}\\frac{|S_v|}{|S|}\\,H(S_v)</span><span class="mn">information gain</span>
<span class="mx">G(S) = 1-\\sum_i p_i^{2}</span><span class="mn">Gini (CART): 0 = pure, 0.5 = 50/50</span></div>
<div class="why">Entropy measures “how surprised am I by a random label”. A split is good if, after it, the pieces are purer, i.e. the weighted entropy drops. That drop is information gain.</div>
<div class="mem">Handy values: H(1/2,1/2)=1 · H(1/3,2/3)=0.9183 · H(1/4,3/4)=0.8113 · H(2/5,3/5)=0.9710 · H(0)=H(1)=0</div>

<h3>Variant A (Dec 2025 UE22): X and Y <span class="vt">ID3 · entropy, log₂, binary split</span></h3>
<table><tr><th>ID</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>X</td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td></tr><tr><td>Y</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td></tr><tr><td>Label</td><td>+</td><td>+</td><td>+</td><td>−</td><td>−</td><td>+</td></tr></table>
<div class="step"><b>Parent:</b> 4+, 2− → H = −(4/6)log₂(4/6) − (2/6)log₂(2/6) = 0.3900 + 0.5283 = <b>0.9183</b></div>
<div class="step"><b>Split X:</b> X=T → 3+,1− (H=0.8113); X=F → 1+,1− (H=1). Weighted = (4/6)(0.8113)+(2/6)(1) = 0.5409+0.3333 = 0.8742 → <b>IG(X)=0.0441</b></div>
<div class="step"><b>Split Y:</b> Y=T → 2+,0− (H=0); Y=F → 2+,2− (H=1). Weighted = (2/6)(0)+(4/6)(1) = 0.6667 → <b>IG(Y)=0.2516</b></div>
<div class="ans">Choose Y (larger gain).</div>

<h3>Variant B (Dec 2025 UE23): Homework vs Project <span class="vt">ID3 · entropy, multiway split on Homework</span></h3>
<div class="step">Parent 5 Pass / 5 Fail → H=1. Homework (from the paper’s table: S1 Good-Pass, S2 Avg-Pass, S3 Good-Pass, S4 Poor-Fail, S5 Poor-Fail, S6 Avg-Fail, S7 Poor-Fail, S8 Avg-Pass, S9 Good-Pass, S10 Good-Fail): Good 3P/1F (H=0.8113, weight 0.4), Average 2P/1F (H=0.9183, weight 0.3), Poor 0P/3F (H=0, weight 0.3). Weighted = 0.3245+0.2755 = 0.6000 → <b>IG=0.400</b></div>
<div class="step">Project: Completed 5P/2F (H=0.8631) weight 0.7; Not completed 0P/3F (H=0) weight 0.3. Weighted = 0.6042 → <b>IG=0.3958</b></div>
<div class="ans">Root = Homework (0.400 vs 0.396, close, so show both calculations). Check S10 carefully: it is Good/Fail. An earlier study sheet had 0.7245 because it counted S10 as Poor.</div>

<h3>Variant C: binary A, B (GSet-1) <span class="vt">ID3 · entropy, binary split</span></h3>
<p>Rows (A,B,Class): (0,1,0) (0,0,0) (1,1,1) (1,0,1). Parent 2/2 → 1. Split A gives two pure halves → IG(A)=1. Split B gives two mixed halves (1/1 each) → IG(B)=0. <b>Root = A</b> (A perfectly predicts the class).</p>

<h3>Variant D: Play-Tennis 10 rows (May 2025) <span class="vt">ID3 · entropy, full tree, multiway splits</span></h3>
<p>6 Yes / 4 No → H = 0.9710. Gains: Weather 0.3219, Humidity 0.1245, Temperature 0.0955, Wind 0.0913 → <b>root Weather</b>. Overcast is pure Yes. Sunny splits perfectly on Temperature (Hot/Mild→No, Cool→Yes) or equally on Humidity (High→No, Normal→Yes): a tie at IG 0.8113, so say which you pick; Rain splits perfectly on Wind.</p>
<h3>Variant E: 8-row Play-Tennis (4 Yes/4 No) <span class="vt">ID3 · entropy, multiway split on Outlook</span></h3>
<div class="step">Both 8-row papers (UE21 May 2025 and May 2026) have 4 Yes / 4 No, so H=1. Outlook: Sunny 0Y/3N (0), Overcast 2Y/0N (0), Rain 2Y/1N (0.9183). Weighted = (3/8)(0.9183)=0.3444 → <b>IG(Outlook)=0.6556</b>. Other gains (May 2025 paper): Temperature 0.0613, Humidity 0.0488, Wind 0.0488. Level 2: Sunny pure No, Overcast pure Yes, Rain (2Y/1N) splits on Wind (IG 0.9183): Weak→Yes, Strong→No.</div>
<h3>Variant F: continuous attribute, threshold X ≤ 5 <span class="vt">C4.5-style threshold split · entropy</span></h3>
<div class="step">X=[2,3,5,7,9], labels [1,0,1,0,1]. Parent 3+/2− → 0.9710.</div>
<div class="step">Left (X≤5) = [1,0,1] → H=0.9183, weight 3/5. Right = [0,1] → H=1, weight 2/5. Weighted = 0.5510+0.4 = 0.9510 → <b>IG ≈ 0.0200</b>.</div>
<div class="trap">State the threshold rule (≤ vs <). Candidate thresholds are midpoints between sorted values where the label changes.</div>
<h3>Gini example <span class="vt">CART · Gini impurity, binary splits</span></h3>
<p>Variant A parent: G = 1 − (4/6)² − (2/6)² = 1 − 0.4444 − 0.1111 = <b>0.4444</b>. Split on Y: Y=T pure (G=0), Y=F 2/2 (G=0.5) → weighted = (4/6)(0.5)=0.3333 → gain 0.1111. Split on X: X=T (3/1) G=0.375, X=F (1/1) G=0.5 → 0.4167 → gain 0.0278. Same winner: Y.</p>
<h3>ID3 procedure (write this in the theory part)</h3>
<ol><li>Compute entropy of the node.</li><li>Compute IG of every unused attribute.</li><li>Split on the max-IG attribute.</li><li>Recurse on impure children; stop on pure node / no attributes / min samples.</li></ol>
<div class="mem">ID3 prefers attributes with many values (e.g. an ID column gets IG = H(S) but is useless). C4.5 fixes this with <b>gain ratio</b> = IG / SplitInfo.</div>`});

P({id:'u1-overfit',title:'Overfitting, pruning, continuous attributes',marks:'6–10 marks',tags:'overfitting pruning decision tree',body:`
<p><b>Overfitting</b>: tree fits noise in the training set (train acc ↑, test acc ↓). A depth-30 tree on 50 points getting 100% train and 55% test is the classic picture.</p>
<table><tr><th class="l">Technique</th><th class="l">When</th><th class="l">How</th></tr>
<tr><td class="l">Pre-pruning (early stop)</td><td class="l">while growing</td><td class="l">stop if IG < threshold, node has < n samples, or depth limit</td></tr>
<tr><td class="l">Post-pruning</td><td class="l">after full tree</td><td class="l">replace a subtree by a leaf if validation accuracy does not drop (reduced-error / cost-complexity)</td></tr></table>
<div class="why">Every extra split fits a smaller and smaller group of points, so it learns noise. Pruning gives up a little training fit for simplicity (Occam’s razor) and better generalisation.</div>
<p><b>Continuous attributes</b>: sort values, test thresholds t between adjacent values where the label changes, split into x ≤ t / x > t, pick the t with highest IG. One branch per value would overfit and be useless on new numbers.</p>`});

P({id:'u1-metrics',title:'Confusion matrix, Accuracy/Precision/Recall/Specificity/F1, ROC & AUC',marks:'4–8 marks',tags:'confusion matrix precision recall roc auc f1 specificity',body:`
<table><tr><th></th><th>Pred +</th><th>Pred −</th></tr><tr><th>Actual +</th><td>TP</td><td>FN</td></tr><tr><th>Actual −</th><td>FP</td><td>TN</td></tr></table>
<div class="m"><span class="mx">\\text{Accuracy}=\\frac{TP+TN}{TP+TN+FP+FN}</span>
<span class="mx">\\text{Precision}=\\frac{TP}{TP+FP}</span><span class="mn">of what I called +, how much was right</span>
<span class="mx">\\text{Recall}=\\text{TPR}=\\frac{TP}{TP+FN}</span><span class="mn">of all real +, how many I found</span>
<span class="mx">\\text{Specificity}=\\frac{TN}{TN+FP}=1-\\text{FPR}</span>
<span class="mx">F_1=\\frac{2PR}{P+R}=\\frac{2TP}{2TP+FP+FN}</span></div>
<div class="q"><b class="h">Q</b>May 2026: spam filter. Actual Spam: 60 predicted spam, 40 predicted not. Actual Not Spam: 10 predicted spam, 190 predicted not.</div>
<div class="step">TP=60, FN=40, FP=10, TN=190, total 300.</div>
<div class="step">Accuracy = 250/300 = <b>83.33%</b> · Precision = 60/70 = <b>85.71%</b> · Recall = 60/100 = <b>60%</b> · Specificity = 190/200 = <b>95%</b> · F1 = 120/170 = 70.59%</div>
<div class="ans">(ii) For a spam filter prioritise <b>Precision</b>: a false positive sends a real email (job offer, exam notice) to spam, which is costlier than letting one spam through. Say the reason and add “if missing spam were the bigger cost, recall”.</div>
<h3>More variants (all recomputed by code) <span class="vt">same confusion-matrix formulas, threshold fixed</span></h3>
<table><tr><th>TP</th><th>FN</th><th>FP</th><th>TN</th><th>Acc</th><th>Prec</th><th>Recall</th><th>Spec</th><th>F1</th></tr>
<tr><td>70</td><td>10</td><td>20</td><td>100</td><td>85%</td><td>77.78%</td><td>87.5%</td><td>83.33%</td><td>82.35%</td></tr>
<tr><td>40</td><td>5</td><td>10</td><td>50</td><td>85.71%</td><td>80%</td><td>88.89%</td><td>83.33%</td><td>84.21%</td></tr>
<tr><td>50</td><td>10</td><td>20</td><td>70</td><td>80%</td><td>71.43%</td><td>83.33%</td><td>77.78%</td><td>76.92%</td></tr></table>
<h3>ROC and AUC</h3>
<p>Plot TPR (y) against FPR (x) as the decision threshold sweeps from 1 to 0. Lowering the threshold finds more positives (TPR ↑) but raises false alarms (FPR ↑). <b>AUC</b> = area under it = probability a random positive is scored above a random negative.</p>
<div class="mem">AUC 0.5 = random guessing (diagonal) · 0.9 = strong ranking · 1.0 = perfect · < 0.5 = worse than random (flip the labels). AUC does not choose the threshold for you.</div>
<div class="trap">Accuracy misleads on imbalanced data: 99% non-fraud means “always say non-fraud” scores 99% accuracy with recall 0.</div>`});

P({id:'u1-biasvar',title:'Bias–variance decomposition',marks:'3–6 marks',tags:'bias variance underfitting overfitting',body:`
<div class="m"><span class="mx">E\\big[(y-\\hat f(x))^2\\big]=\\text{Bias}\\big[\\hat f(x)\\big]^2+\\text{Var}\\big[\\hat f(x)\\big]+\\sigma^2</span>
<span class="mt">bias² = error from wrong assumptions (model too simple) · variance = how much f̂ changes with a different training sample (model too flexible) · σ² = irreducible noise.</span></div>
<div class="step"><b>Linear regression on cubic data</b> → HIGH BIAS (underfits; it can never bend).</div>
<div class="step"><b>Depth-30 tree, 100% train / 55% test</b> → HIGH VARIANCE (overfits; memorised the sample).</div>
<table><tr><th class="l">Symptom</th><th>Train err</th><th>Test err</th><th class="l">Fix</th></tr><tr><td class="l">High bias</td><td>high</td><td>high</td><td class="l">richer model, more features</td></tr><tr><td class="l">High variance</td><td>low</td><td>much higher</td><td class="l">more data, regularise, prune, bagging</td></tr></table>
<div class="why">More flexibility lowers bias but raises variance, so test error is U-shaped and you pick the bottom (use validation).</div>`});

P({id:'u1-logreg',title:'Logistic regression: sigmoid, log-loss, gradient derivation, boundary',marks:'6–10 marks',tags:'logistic regression cross entropy gradient sigmoid',body:`
<div class="m"><span class="mx">z=w^{T}x+b,\\qquad p=\\sigma(z)=\\frac{1}{1+e^{-z}}=P(y=1\\mid x)</span><span class="mn">predict 1 if p ≥ 0.5 (⇔ z ≥ 0)</span>
<span class="mx">L=-\\big[\\,y\\ln p+(1-y)\\ln(1-p)\\,\\big]</span><span class="mn">loss for one example</span>
<span class="mx">J=\\frac1m\\sum_{i=1}^{m}L_i</span><span class="mn">cost</span></div>
<h3>Derivation of the gradient (write every line)</h3>
<div class="step">Step 1. σ′(z) = σ(z)(1−σ(z)). Proof: σ = (1+e<sup>−z</sup>)<sup>−1</sup>, so σ′ = e<sup>−z</sup>/(1+e<sup>−z</sup>)² = σ · e<sup>−z</sup>/(1+e<sup>−z</sup>) = σ(1−σ).</div>
<div class="step">Step 2. ∂L/∂p = −y/p + (1−y)/(1−p) = (p−y) / [p(1−p)].</div>
<div class="step">Step 3. ∂p/∂z = p(1−p).</div>
<div class="step">Step 4. Chain rule: ∂L/∂z = [(p−y)/(p(1−p))] · p(1−p) = <b>p − y</b>. The ugly denominators cancel perfectly.</div>
<div class="step">Step 5. ∂z/∂w = x and ∂z/∂b = 1, so <b>∂J/∂w = (1/m) Σ (pᵢ−yᵢ)xᵢ</b> and <b>∂J/∂b = (1/m) Σ (pᵢ−yᵢ)</b>. Update w ← w − η ∂J/∂w.</div>
<div class="why">Cross-entropy is chosen because it makes the gradient just “prediction minus truth”. With squared error the extra σ′ factor would vanish when the sigmoid saturates.</div>
<h3>Tiny worked step</h3>
<p>Data x=[1,2], y=[0,1], w=b=0, η=1. p=σ(0)=0.5 for both. Errors p−y=[0.5, −0.5]. ∂J/∂w=(0.5·1 + (−0.5)·2)/2=−0.25; ∂J/∂b=0. New w=0.25, b=0.</p>
<h3>Log-loss numerical (Dec 2024)</h3>
<div class="step">y=[0,0,1,1], p=[0.2,0.4,0.6,0.8]. Per-example: −ln(0.8)=0.2231, −ln(0.6)=0.5108, −ln(0.6)=0.5108, −ln(0.8)=0.2231. Mean = 1.4678/4 = <b>0.3670</b> (natural log).</div>
<h3>Decision boundary</h3>
<p>p=0.5 ⇔ z=0. For z=θ₀+θ₁x₁+θ₂x₂ the boundary is a straight line. Adding polynomial features (x₁², x₂², x₁x₂) bends it: e.g. z = x₁²+x₂²−1 gives a circle of radius 1 (inside → class 0).</p>
<div class="trap">Logistic regression is a classifier despite the name. Output is a probability, not a class; the threshold 0.5 can be moved to trade precision vs recall.</div>`});

P({id:'u1-linreg',title:'Linear regression & gradient descent (2 iterations)',marks:'7 marks',tags:'linear regression gradient descent batch',body:`
<div class="q"><b class="h">Q</b>Data (1,2),(2,3),(3,4). h(x)=θ₀+θ₁x. θ=(0,0), α=0.1. Do two batch GD iterations with θⱼ ← θⱼ − α(1/m)Σ(h−y)xⱼ.</div>
<div class="step"><b>Iter 1.</b> predictions [0,0,0]; errors h−y = [−2,−3,−4].<br>g₀ = (−2−3−4)/3 = −3 &nbsp; g₁ = (−2·1 −3·2 −4·3)/3 = −20/3 = −6.6667<br>θ₀ = 0 − 0.1(−3) = <b>0.3</b> &nbsp; θ₁ = 0 − 0.1(−6.6667) = <b>0.6667</b></div>
<div class="step"><b>Iter 2.</b> predictions = 0.3+0.6667x = [0.9667, 1.6333, 2.3]; errors = [−1.0333, −1.3667, −1.7].<br>g₀ = −4.1/3 = −1.3667 &nbsp; g₁ = (−1.0333 −2.7333 −5.1)/3 = −2.9556<br>θ₀ = 0.3+0.13667 = <b>0.4367</b> &nbsp; θ₁ = 0.6667+0.29556 = <b>0.9622</b></div>
<div class="ans">After 2 iterations θ₀≈0.4367, θ₁≈0.9622 (heading to the exact fit θ₀=1, θ₁=1).</div>
<div class="why">Each error times its x says how much that point wants the slope to change; the bias θ₀ just averages the errors. Too big α overshoots, too small crawls.</div>
<div class="mem">Why squared error: under Gaussian noise y = h(x)+ε, maximising likelihood ⇔ minimising Σ(y−h)². Derived in Unit 3.</div>`});

P({id:'u1-knn',title:'k-NN: all numerical variants, lazy learning, K, scaling, curse of dimensionality',marks:'4–8 marks',tags:'knn k nearest neighbour manhattan euclidean',body:`
<div class="m"><span class="mx">d_{\\text{Euclid}}=\\sqrt{\\sum_i (x_i-z_i)^2}\\qquad d_{\\text{Manhattan}}=\\sum_i |x_i-z_i|</span>
<span class="mt">Classification = majority vote of the k nearest · Regression = mean of their targets.</span>
<span class="mx">w=\\frac{1}{d^{2}}</span><span class="mn">weighted k-NN</span></div>
<div class="q"><b class="h">Q</b><span class="vt">Manhattan · majority vote (class) + mean (regression) · unweighted</span> May 2026: query (5,5), Manhattan, k=3. Points (1,3)A,10 · (5,4)B,20 · (8,6)A,15 · (4,7)B,22 · (9,1)A,8 · (7,2)B,18.</div>
<table><tr><th>Point</th><th>|dx|+|dy|</th><th>Class</th><th>Target</th></tr><tr><td>(1,3)</td><td>4+2=6</td><td>A</td><td>10</td></tr><tr><td><b>(5,4)</b></td><td>0+1=<b>1</b></td><td>B</td><td>20</td></tr><tr><td><b>(8,6)</b></td><td>3+1=<b>4</b></td><td>A</td><td>15</td></tr><tr><td><b>(4,7)</b></td><td>1+2=<b>3</b></td><td>B</td><td>22</td></tr><tr><td>(9,1)</td><td>4+4=8</td><td>A</td><td>8</td></tr><tr><td>(7,2)</td><td>2+3=5</td><td>B</td><td>18</td></tr></table>
<div class="ans">3 nearest: (5,4)B, (4,7)B, (8,6)A → (i) class <b>B</b> (2 votes to 1). (ii) regression = (20+22+15)/3 = <b>19</b>.</div>
<h3>Other variants (recomputed) — each tagged with the distance and voting rule used</h3>
<ul><li><span class="vt">Euclidean · majority vote</span> Query (3,2), k=3, points A(1,1)c1, B(2,2)c1, C(4,4)c2, D(4,3)c2, E(3,0)c2: distances √5, 1, √5, √2, 2 → nearest B,D,E → class 2 votes 2 vs 1 → <b>class 2</b>.</li>
<li><span class="vt">Euclidean · majority vote</span> Query P(3,2), k=3: A(1,2)Red d=2, B(2,3)Red d=√2, C(3,3)Blue d=1, D(6,5)Blue d=√18 → nearest C,B,A → Red 2, Blue 1 → <b>Red</b>.</li>
<li><span class="vt">Euclidean · majority vote</span> Query (3,4), k=3: (2,3)c1 √2, (4,5)c1 √2, (5,1)c0 √13, (6,4)c0 3 → nearest two c1 + (6,4) → <b>class 1</b>.</li>
<li><span class="vt">Euclidean · majority vote</span> Query (4,4), k=3: A(1,1),(2,2),(3,3); B(6,6),(7,7),(8,8). Distances A: 4.243, 2.828, 1.414; B: 2.828, 4.243, 5.657. Top 3 = (3,3), (2,2), (6,6) [the 2.828 pair is tied but BOTH are inside the top 3] → A 2, B 1 → <b>class A</b>. No tie at the 3rd neighbour.</li></ul>
<h3>Theory points</h3>
<ul><li><b>Lazy / instance-based:</b> no training, just stores data; all work at prediction time.</li><li><b>Small k:</b> jagged boundary, low bias, high variance. <b>Large k:</b> smooth, high bias, low variance. k=n predicts the majority class everywhere. Choose k by cross-validation; use odd k to avoid ties.</li>
<li><b>Scaling:</b> a feature measured in thousands (salary) swamps one in single digits (age) → normalise (min-max or z-score).</li>
<li><b>Curse of dimensionality:</b> in high dimensions all points are almost equally far, so “nearest” loses meaning; data needed grows exponentially. Fix: feature selection/PCA.</li>
<li>k-NN vs logistic regression: k-NN boundary is local and irregular; logistic regression’s is a global straight line (hyperplane).</li></ul>`});
})();
