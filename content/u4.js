(function(){
window.TOPICS=window.TOPICS||[];
const P=(o)=>TOPICS.push(Object.assign({unit:4,tags:''},o));
P({id:'u4-cluster',title:'Clustering: hierarchical (single/complete/average) & numericals',marks:'4–7 marks',tags:'hierarchical agglomerative single linkage dendrogram divisive',body:`
<p><b>Hard vs soft:</b> hard = each point in exactly one cluster (k-means); soft = probabilities per cluster (GMM). <b>Hierarchical</b> builds a tree: <i>agglomerative</i> (AGNES) starts with every point alone and merges the closest pair; <i>divisive</i> (DIANA) starts with one cluster and splits. <b>Partitional</b> (k-means) directly makes K clusters.</p>
<div class="m"><span class="mx">d_{\\text{single}}(A,B)=\\min_{a\\in A,\\,b\\in B}d(a,b)</span><span class="mn">can chain, elongated clusters</span>
<span class="mx">d_{\\text{complete}}(A,B)=\\max_{a\\in A,\\,b\\in B}d(a,b)</span><span class="mn">compact clusters</span>
<span class="mx">d_{\\text{average}}(A,B)=\\frac{1}{|A||B|}\\sum_{a,b}d(a,b)</span>
<span class="mx">d_{\\text{centroid}}(A,B)=\\|\\mu_A-\\mu_B\\|</span><span class="mn">distance between centroids</span></div>
<h3>Dec 2025 Q4.a: A(1,1), B(2,2), C(4,5), single linkage <span class="vt">Agglomerative · Euclidean · single link</span></h3>
<div class="step">d(A,B)=√(1+1)=<b>1.414</b> &nbsp; d(A,C)=√(9+16)=<b>5.000</b> &nbsp; d(B,C)=√(4+9)=√13=<b>3.606</b></div>
<div class="step">Smallest = d(A,B) ⇒ merge {A,B} at height 1.414.</div>
<div class="step">d({A,B},C) = min(5.000, 3.606) = 3.606 ⇒ merge C at height 3.606.</div>
<div class="ans">Dendrogram: A and B join at 1.414, then C joins at 3.606. (Complete link would have used 5.000 for the last merge.)</div>
<div class="why">Hierarchical needs a full distance matrix each step: O(n²) memory and about O(n³) time, so it is for small data. You cut the dendrogram at a height to get any number of clusters, no need to fix K in advance.</div>
<h3>Dec 2023 EX Set 3 Q4.a: six points (tie) <span class="vt">Agglomerative · Euclidean · single link</span></h3>
<p>P1(0.40,0.53) P2(0.22,0.38) P3(0.35,0.32) P4(0.26,0.19) P5(0.08,0.41) P6(0.45,0.30). Smallest distance d(P3,P6)=√0.0104=<b>0.102</b> ⇒ merge {P3,P6} first. Next smallest: d(P2,P5)=0.1432 and d(P2,P3)=0.1432 (so d(P2,{P3,P6})=0.1432) are a <b>genuine tie</b> (to 3 d.p., recomputed by code); say so and state your tie-break, e.g. merge P2 with P5 first.</p>`});

P({id:'u4-kmeans',title:'k-means, bisecting k-means, stopping, limits (numericals)',marks:'6–8 marks',tags:'kmeans bisecting elbow sse centroid',body:`
<div class="m"><span class="mx">\\text{SSE}=\\sum_{k}\\sum_{x\\in C_k}\\|x-\\mu_k\\|^2</span><span class="mn">objective; never increases between iterations</span>
<span class="mt">Repeat: ASSIGN each point to its nearest centroid, then UPDATE each centroid = mean of its points.</span></div>
<h3>Dec 2025 GSet-1 Q4.a <span class="vt">k-means (Lloyd) · Euclidean · initial centroids given</span></h3>
<div class="q"><b class="h">Q</b>P1(1,1), P2(5,5), P3(2,1), P4(6,4); K=2; initial centroids P1, P2. Show assignments for 2 iterations.</div>
<table><tr><th>Point</th><th>d to C1(1,1)</th><th>d to C2(5,5)</th><th>Cluster</th></tr><tr><td>P1</td><td>0</td><td>√32=5.657</td><td>1</td></tr><tr><td>P2</td><td>5.657</td><td>0</td><td>2</td></tr><tr><td>P3 (2,1)</td><td>1</td><td>√(9+16)=5</td><td>1</td></tr><tr><td>P4 (6,4)</td><td>√34=5.831</td><td>√2=1.414</td><td>2</td></tr></table>
<div class="step">Update: C1 = ((1+2)/2,(1+1)/2) = <b>(1.5, 1)</b> &nbsp; C2 = ((5+6)/2,(5+4)/2) = <b>(5.5, 4.5)</b></div>
<div class="step">Iteration 2: P1 → C1 (0.5 vs 5.7), P3 → C1 (0.5 vs 5.0), P2 → C2 (0.71), P4 → C2 (0.71). Assignments unchanged ⇒ converged.</div>
<div class="ans">Final clusters {P1,P3} and {P2,P4}.</div>
<p><b>May 2025 variant:</b> A(1,2), B(1,4), C(5,8), D(6,8), centroids A, C. B→A, D→C. New centroids (1,3) and (5.5,8).</p>
<h3>Jan–May 2024 Q4.b: 10 points, 3 centroids <span class="vt">k-means (Lloyd) · Euclidean · initial centroids given</span></h3>
<p>Points P1(1,2) P2(1.5,1.8) P3(5,8) P4(6,8) P5(1,0.6) P6(9,11) P7(8,2) P8(10,2) P9(9,3) P10(7,2); C1=(1,2), C2=(5,8), C3=(9,3). After assignment (recomputed): C1 = {P1,P2,P5} → (1.167, 1.467); C2 = {P3,P4,P6} → (6.667, 9.000); C3 = {P7,P8,P9,P10} → (8.5, 2.25). Re-assigning with these gives the same clusters ⇒ converged.</p>
<h3>Bisecting k-means (May 2026 Q4.a) <span class="vt">Divisive · repeated 2-means</span></h3>
<ol><li>Start with all points as ONE cluster.</li><li>Pick a cluster to split (largest SSE, or biggest).</li><li>Run 2-means on it (try several times, keep the split with lowest SSE).</li><li>Repeat 2–3 until K clusters.</li></ol>
<pre class="f">         [all points]
         /          \\
     [A]             [B]
    /    \\          /    \\
 [C1]   [C2]     [C3]   [C4]      ← 4 final clusters (3 splits)</pre>
<div class="why">It is less sensitive to bad initial centroids than plain k-means and gives a hierarchy of clusters (top-down), with smaller, more uniform clusters.</div>
<h3>Stopping criteria, limits, choosing K</h3>
<ul><li>Stop when: assignments do not change; centroid movement &lt; ε; SSE drop &lt; threshold; max iterations.</li>
<li>Limits: must choose K; depends on initialisation (local optimum, use k-means++ / many restarts); sensitive to outliers (mean) and scale; assumes round, similar-sized clusters.</li>
<li><b>Elbow method:</b> plot SSE vs K and pick the bend. SSE always falls as K grows (K=n gives 0), so don’t pick the minimum. Silhouette score is the alternative.</li></ul>`});

P({id:'u4-pca',title:'PCA: derivation, eigen-numerical, variance, SVD link, steps',marks:'5–7 marks',tags:'pca eigenvalue eigenvector covariance svd variance',body:`
<h3>Steps</h3>
<ol><li>Standardise/centre: subtract the mean (scale if units differ).</li><li>Covariance matrix Σ = XᵀX/(n−1).</li><li>Eigen-decomposition Σv = λv.</li><li>Sort eigenvalues descending; keep top k eigenvectors.</li><li>Project: Z = X·V<sub>k</sub>.</li></ol>
<h3>Why eigenvectors? (derivation)</h3>
<div class="step">Project centred data onto a unit vector u. Variance of the projection = uᵀΣu.</div>
<div class="step">Maximise uᵀΣu subject to uᵀu = 1. Lagrangian: L = uᵀΣu − λ(uᵀu − 1).</div>
<div class="step">∂L/∂u = 2Σu − 2λu = 0 ⇒ <b>Σu = λu</b>. So u is an eigenvector, and the variance there is uᵀΣu = λuᵀu = <b>λ</b>.</div>
<div class="step">To maximise variance pick the eigenvector with the LARGEST λ (PC1); the next one orthogonal to it gives PC2, since Σ is symmetric so eigenvectors are orthogonal.</div>
<h3>May 2026 Q4.b numerical: Σ = [[4,2],[2,4]] <span class="vt">PCA via covariance eigen-decomposition (not SVD)</span></h3>
<div class="step">det(Σ−λI) = (4−λ)² − 4 = 0 ⇒ 4−λ = ±2 ⇒ <b>λ₁=6, λ₂=2</b> (check: trace 8 = 6+2, det 12 = 6·2 ✓).</div>
<div class="step">λ=6: (Σ−6I)v=0 ⇒ [[−2,2],[2,−2]]v=0 ⇒ v₁=v₂ ⇒ unit vector <b>(1/√2, 1/√2)</b> ≈ (0.707, 0.707).</div>
<div class="step">λ=2: [[2,2],[2,2]]v=0 ⇒ v₁=−v₂ ⇒ <b>(1/√2, −1/√2)</b>.</div>
<div class="ans">PC1 = (0.707, 0.707) (the diagonal direction). Fraction of variance = 6/(6+2) = <b>0.75 = 75%</b>.</div>
<h3>SVD link and choosing k</h3>
<p>Centred X = UΣVᵀ. Columns of V are the principal directions; covariance eigenvalues λᵢ = σᵢ²/(n−1). SVD is more numerically stable and avoids forming XᵀX. Choose k so cumulative explained variance ≥ 90–95% (or the scree-plot elbow). PCA is unsupervised and linear; it can discard a low-variance direction that is actually the discriminative one.</p>`});

P({id:'u4-rl',title:'Reinforcement learning: MDP, return, value functions, Bellman, Q-learning',marks:'3–7 marks',tags:'reinforcement learning mdp q-learning bellman policy reward epsilon greedy',body:`
<p>An <b>agent</b> in an <b>environment</b> observes a <b>state</b> s, takes an <b>action</b> a following a <b>policy</b> π, gets a <b>reward</b> r and a new state, and learns to maximise cumulative reward. Example (cart-pole): state = angle, angular velocity, position; action = push left/right; reward = +1 per step the pole stays up.</p>
<div class="m"><span class="mx">\\text{MDP}=(S,A,R,P,\\gamma),\\qquad G=r_0+\\gamma r_1+\\gamma^2 r_2+\\cdots,\\quad 0\\le\\gamma\\le1</span>
<span class="mx">V^{\\pi}(s)=\\mathbb E[G\\mid s,\\pi],\\qquad Q^{\\pi}(s,a)=\\mathbb E[G\\mid s,a,\\text{then }\\pi]</span>
<span class="mx">V(s)=\\sum_a\\pi(a\\mid s)\\sum_{s'}P(s'\\mid s,a)\\big[R+\\gamma V(s')\\big]</span><span class="mn">Bellman</span>
<span class="mx">Q^{*}(s,a)=R+\\gamma\\sum_{s'}P(s'\\mid s,a)\\max_{a'}Q^{*}(s',a')</span><span class="mn">optimal</span></div>
<div class="why">Bellman turns “sum over all future rewards” into a one-step recursion: value now = reward now + discounted value of where you land. γ near 0 makes the agent short-sighted; near 1 far-sighted. γ&lt;1 also keeps infinite sums finite.</div>
<h3>Q-learning (value-based, off-policy)</h3>
<div class="m"><span class="mx">Q(s,a)\\leftarrow Q(s,a)+\\alpha\\big[\\,r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\,\\big]</span></div>
<p>Example: Q(s,a)=0, α=0.5, γ=0.9, r=−1, and max Q(s′,·)=2. Target = −1+0.9(2)=0.8. New Q = 0 + 0.5(0.8−0)=<b>0.4</b>.</p>
<p><b>Exploration vs exploitation:</b> ε-greedy takes a random action with probability ε, otherwise the best known action. Deep Q-learning replaces the Q-table with a neural network (state in, one Q per action out) for huge state spaces such as Atari pixels.</p>
<table><tr><th class="l">RL vs supervised</th><th class="l">Supervised</th><th class="l">RL</th></tr><tr><td class="l">Feedback</td><td class="l">correct label for each input</td><td class="l">only a reward signal, often delayed</td></tr><tr><td class="l">Data</td><td class="l">fixed, i.i.d. dataset</td><td class="l">agent’s actions change future data</td></tr><tr><td class="l">Goal</td><td class="l">minimise prediction error</td><td class="l">maximise cumulative reward (needs exploration)</td></tr></table>`});

P({id:'u4-cnn',title:'CNN: convolution, output size, parameters, pooling, parameter sharing',marks:'4–8 marks',tags:'cnn convolution pooling padding stride parameters',body:`
<div class="m"><span class="mx">N_{\\text{out}}=\\Big\\lfloor\\frac{N+2P-F}{S}\\Big\\rfloor+1</span><span class="mn">per spatial dimension</span>
<span class="mx">\\text{params}=(F\\cdot F\\cdot C_{\\text{in}}+1)\\times C_{\\text{out}}</span><span class="mn">+1 = bias per filter</span>
<span class="mt">valid: P = 0 (shrinks) · same: P = (F−1)/2 with S = 1 (keeps size).</span></div>
<h3>Numericals <span class="vt">standard convolution, no dilation, cross-correlation</span></h3>
<div class="step"><b>Input 32×32×3, 10 filters 5×5, S=1, P=0:</b> size = (32−5)/1+1 = 28 ⇒ output <b>28×28×10</b>. Params = (5·5·3+1)×10 = 76×10 = <b>760</b>.</div>
<div class="step"><b>Input 64×64×3 → Conv1 (32 filters 5×5) → Conv2 (64 filters 3×3) → 2×2 max-pool s=2:</b> Conv1 out 60×60×32, params (75+1)×32=<b>2,432</b>. Conv2 out 58×58×64, params (3·3·32+1)×64=<b>18,496</b>. Pool → <b>29×29×64</b>.</div>
<div class="step"><b>Padding:</b> 32×32, 3×3, S=1: valid → 30×30; same (P=1) → 32×32.</div>
<h3>May 2026 Q4.c pooling</h3>
<table><tr><td>1</td><td>3</td><td>2</td><td>4</td></tr><tr><td>5</td><td>6</td><td>1</td><td>2</td></tr><tr><td>7</td><td>8</td><td>4</td><td>3</td></tr><tr><td>2</td><td>1</td><td>9</td><td>5</td></tr></table>
<div class="step">Blocks (2×2, stride 2): top-left {1,3,5,6}, top-right {2,4,1,2}, bottom-left {7,8,2,1}, bottom-right {4,3,9,5}.</div>
<div class="step"><b>Max pool:</b> [[6, 4], [8, 9]] &nbsp;&nbsp; <b>Average pool:</b> [[15/4, 9/4],[18/4, 21/4]] = [[3.75, 2.25], [4.5, 5.25]]</div>
<div class="why">Max pool keeps the strongest detection (“was the feature anywhere here?”) and adds small translation tolerance; average pool keeps the overall level. Neither has trainable parameters.</div>
<h3>(iii) Parameter sharing</h3>
<p>One filter (same weights) slides over every location, because a useful pattern (an edge) can appear anywhere. A 3×3 filter on a 3-channel image with 10 filters has (27+1)×10 = <b>280</b> parameters whatever the image size. A fully-connected layer from a 32×32×3 image (3072 inputs) to 10 outputs needs 3072×10+10 = <b>30,730</b>, about 110 times more, and grows with the image. Sharing also gives translation equivariance and fewer overfitting chances.</p>
<div class="mem">Typical stack: Conv → ReLU → Pool → … → Flatten → Fully connected → Softmax.</div>`});
})();
