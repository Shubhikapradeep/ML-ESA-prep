(function(){
window.TOPICS=window.TOPICS||[];
const P=(o)=>TOPICS.push(Object.assign({unit:2,tags:''},o));
P({id:'u2-neuron',title:'Neuron, activation functions, numericals',marks:'4–8 marks',tags:'neuron activation sigmoid tanh relu softmax',body:`
<div class="m"><span class="mx">z=w\\cdot x+b,\\qquad a=f(z)</span></div>
<div class="q"><b class="h">Q</b>May 2026 Q2.c: x=(1.0, 2.0), w=(0.6, −0.2), b=0.2.</div>
<div class="step">(i) z = 0.6(1.0) + (−0.2)(2.0) + 0.2 = 0.6 − 0.4 + 0.2 = <b>0.4</b></div>
<div class="step">(ii) Sigmoid = 1/(1+e<sup>−0.4</sup>) = 1/(1+0.6703) = <b>0.5987</b> &nbsp; Tanh(0.4) = (e<sup>0.4</sup>−e<sup>−0.4</sup>)/(e<sup>0.4</sup>+e<sup>−0.4</sup>) = <b>0.3799</b> &nbsp; ReLU = max(0, 0.4) = <b>0.4</b></div>
<table><tr><th class="l">Function</th><th>Range</th><th class="l">Derivative</th><th class="l">(iii) Limitation</th></tr>
<tr><td class="l">Sigmoid 1/(1+e⁻ᶻ)</td><td>(0,1)</td><td class="l">σ(1−σ), max 0.25</td><td class="l">saturates → vanishing gradient; not zero-centred</td></tr>
<tr><td class="l">Tanh</td><td>(−1,1)</td><td class="l">1−tanh², max 1</td><td class="l">still saturates for large |z|</td></tr>
<tr><td class="l">ReLU max(0,z)</td><td>[0,∞)</td><td class="l">1 if z>0 else 0</td><td class="l">“dead ReLU”: neurons stuck at 0 never recover; unbounded output</td></tr>
<tr><td class="l">Leaky ReLU</td><td>(−∞,∞)</td><td class="l">1 or 0.01</td><td class="l">small slope for z<0 fixes dead units</td></tr>
<tr><td class="l">Step</td><td>{0,1}</td><td class="l">0 (undefined at 0)</td><td class="l">no gradient, cannot be trained by backprop</td></tr></table>
<p>Second variant: x=(0.6,0.4), w=(0.8,−0.5), b=0.2 → z=0.48−0.2+0.2=0.48; step → 1; sigmoid(0.48)=0.6177.</p>
<div class="why">Without a non-linear f, stacking layers collapses to one linear map (W₂(W₁x) = (W₂W₁)x), so the network could never solve XOR. Activations are what make depth useful.</div>
<div class="mem">Softmax (multi-class output): sᵢ = e<sup>zᵢ</sup>/Σe<sup>zⱼ</sup>, outputs sum to 1. Sigmoid for binary output, ReLU for hidden layers.</div>`});

P({id:'u2-perceptron',title:'Perceptron learning rule, convergence, XOR',marks:'8 marks',tags:'perceptron xor linear separable',body:`
<div class="m"><span class="mx">\\hat y=\\operatorname{sign}(w\\cdot x+b)</span>
<span class="mx">\\text{if } y\\,(w\\cdot x+b)\\le 0:\\quad w\\leftarrow w+\\eta\\,y\\,x,\\quad b\\leftarrow b+\\eta\\,y</span><span class="mn">otherwise leave unchanged</span></div>
<div class="q"><b class="h">Q</b>May 2026 Q2.a: p₁(2,3)+1, p₂(1,1)+1, p₃(−1,2)−1, p₄(−2,1)−1. w=(0,0), b=0, η=1. Process in order every epoch until all correct.</div>
<h3>Epoch 1</h3>
<table><tr><th>Point</th><th>y(w·x+b) before</th><th>Mistake?</th><th>w after</th><th>b after</th></tr>
<tr><td>start</td><td>–</td><td>–</td><td>(0,0)</td><td>0</td></tr>
<tr><td>p₁ (2,3), +1</td><td>+1·(0+0+0)=0 ≤ 0</td><td>YES</td><td>(0,0)+1·(2,3) = (2,3)</td><td>0+1 = 1</td></tr>
<tr><td>p₂ (1,1), +1</td><td>1·(2+3+1)=6 > 0</td><td>no</td><td>(2,3)</td><td>1</td></tr>
<tr><td>p₃ (−1,2), −1</td><td>−1·(−2+6+1)=−5 ≤ 0</td><td>YES</td><td>(2,3)−(−1,2) = (3,1)</td><td>1−1 = 0</td></tr>
<tr><td>p₄ (−2,1), −1</td><td>−1·(−6+1+0)=+5 > 0</td><td>no</td><td>(3,1)</td><td>0</td></tr></table>
<h3>Epoch 2 (check)</h3>
<p>p₁: 6+3=9>0 ✓ · p₂: 3+1=4>0 ✓ · p₃: −3+2=−1 → class −1 ✓ · p₄: −6+1=−5 → class −1 ✓. No updates, so converged.</p>
<div class="ans">Final <b>w = (3, 1), b = 0</b> (decision boundary 3x₁ + x₂ = 0). Two updates in total, both in epoch 1.</div>
<div class="why">Each update rotates the boundary toward the misclassified point: adding y·x to w makes w·x move in the correct direction for that point. The first point updates because a score of exactly 0 counts as a mistake (≤ 0).</div>
<div class="trap">The “≤ 0” matters: with “< 0” the very first point would not update at w=0. State the rule you use.</div>
<h3>Convergence and XOR</h3>
<p><b>Perceptron convergence theorem:</b> if the data are linearly separable the rule reaches zero mistakes in a finite number of updates. If not, it never settles.</p>
<p><b>XOR</b> (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0: positives sit on opposite corners of the square, so no single straight line separates them. A hidden layer with two units (OR and NAND) followed by an AND unit solves it. Hence you need a multilayer network with non-linear activation.</p>`});

P({id:'u2-backprop',title:'MLP & backpropagation: derivation and the numeric weight update',marks:'5–8 marks',tags:'backpropagation mlp chain rule ann weight update',body:`
<h3>Set-up</h3>
<div class="m"><span class="mx">z_j=\\sum_i w_{ij}x_i+b_j,\\qquad a_j=f(z_j)</span><span class="mn">hidden layer</span>
<span class="mx">s=\\sum_j v_j a_j+c,\\qquad \\hat y=g(s)</span><span class="mn">output layer</span>
<span class="mx">E=\\tfrac12(\\hat y-t)^2</span><span class="mn">squared-error loss</span></div>
<h3>Derivation (chain rule, one line at a time)</h3>
<div class="step">Output weight vⱼ: ∂E/∂vⱼ = (∂E/∂ŷ)(∂ŷ/∂s)(∂s/∂vⱼ) = (ŷ−t) · g′(s) · aⱼ. Define <b>δₒ = (ŷ−t) g′(s)</b>, so ∂E/∂vⱼ = δₒ aⱼ.</div>
<div class="step">Hidden weight wᵢⱼ: the weight affects E only through aⱼ, which feeds the output through vⱼ: ∂E/∂wᵢⱼ = δₒ · vⱼ · f′(zⱼ) · xᵢ. Define <b>δⱼ = f′(zⱼ) vⱼ δₒ</b>, so ∂E/∂wᵢⱼ = δⱼ xᵢ.</div>
<div class="step">Update: <b>w ← w − η ∂E/∂w</b> (biases same with input 1).</div>
<div class="why">“Back-propagation” is just the chain rule reusing δₒ: the error is passed back through each weight and scaled by the local slope f′. Computing all gradients costs about as much as one forward pass.</div>
<div class="mem">If output is sigmoid and loss is cross-entropy, δₒ simplifies to (ŷ − t) (the sigmoid derivative cancels).</div>
<h3>Numeric (Dec 2025 GSet-1): update w₁ and w₅ <span class="vt">Backprop · sigmoid · squared error · plain SGD step</span></h3>
<div class="q"><b class="h">Q</b>x₁=0.888, x₂=−0.490, t=1, η=0.1. Hidden h1: w₁=1.76 (x₁), w₂=0.40 (x₂); hidden h2: w₃=0.97 (x₁), w₄=2.24 (x₂); output: w₅=1.86 (from h1), w₆=−0.97 (from h2). All sigmoid, zero bias. State your loss assumption: <b>squared error</b>.</div>
<div class="step"><b>Forward.</b> z<sub>h1</sub> = 0.888(1.76) + (−0.490)(0.40) = 1.56288 − 0.196 = 1.36688 → a<sub>h1</sub> = σ = 0.79688<br>z<sub>h2</sub> = 0.888(0.97) + (−0.490)(2.24) = 0.86136 − 1.0976 = −0.23624 → a<sub>h2</sub> = 0.44121<br>z<sub>o</sub> = 1.86(0.79688) − 0.97(0.44121) = 1.48220 − 0.42797 = 1.05421 → ŷ = 0.74158</div>
<div class="step"><b>Output delta.</b> δₒ = (ŷ − t) ŷ (1−ŷ) = (0.74158 − 1)(0.74158)(0.25842) = <b>−0.049522</b></div>
<div class="step"><b>w₅.</b> ∂E/∂w₅ = δₒ a<sub>h1</sub> = −0.049522 × 0.79688 = −0.039463 → w₅′ = 1.86 − 0.1(−0.039463) = <b>1.8639</b></div>
<div class="step"><b>w₁.</b> δ<sub>h1</sub> = δₒ · w₅ · a<sub>h1</sub>(1−a<sub>h1</sub>) = −0.049522 × 1.86 × 0.79688 × 0.20312 = −0.014910; ∂E/∂w₁ = δ<sub>h1</sub> x₁ = −0.013240 → w₁′ = 1.76 − 0.1(−0.013240) = <b>1.7613</b></div>
<div class="trap">The paper does not name the loss. Say “assuming squared error”. With cross-entropy δₒ = ŷ−t = −0.25842 and the updates would be bigger. Also use the OLD w₅ (1.86) when computing δ<sub>h1</sub>, not the updated one.</div>`});

P({id:'u2-optim',title:'Optimisers: GD/SGD/mini-batch, Momentum, Adagrad, RMSProp, Adam, LR decay',marks:'6–10 marks',tags:'optimizer sgd momentum adam adagrad rmsprop learning rate',body:`
<table><tr><th class="l">Method</th><th class="l">Gradient from</th><th class="l">Behaviour</th></tr><tr><td class="l">Batch GD</td><td class="l">all m examples</td><td class="l">exact, smooth, slow per step, needs all data in memory</td></tr><tr><td class="l">SGD</td><td class="l">1 example</td><td class="l">fast noisy steps, can escape shallow minima, oscillates</td></tr><tr><td class="l">Mini-batch</td><td class="l">B examples (32–256)</td><td class="l">best trade-off, vectorised on GPU: the default</td></tr></table>
<div class="m"><span class="mx">v\\leftarrow\\beta v+g,\\qquad \\theta\\leftarrow\\theta-\\eta v</span><span class="mn">Momentum: smooths oscillation, speeds up consistent directions</span>
<span class="mx">G\\leftarrow G+g^2,\\qquad \\theta\\leftarrow\\theta-\\frac{\\eta\\,g}{\\sqrt{G}+\\varepsilon}</span><span class="mn">Adagrad: G only grows, so the rate dies</span>
<span class="mx">G\\leftarrow\\rho G+(1-\\rho)g^2,\\qquad \\theta\\leftarrow\\theta-\\frac{\\eta\\,g}{\\sqrt{G}+\\varepsilon}</span><span class="mn">RMSProp: moving average forgets old gradients</span>
<span class="mx">m\\leftarrow\\beta_1 m+(1-\\beta_1)g,\\qquad v\\leftarrow\\beta_2 v+(1-\\beta_2)g^2</span><span class="mn">Adam moments</span>
<span class="mx">\\hat m=\\frac{m}{1-\\beta_1^{t}},\\quad \\hat v=\\frac{v}{1-\\beta_2^{t}},\\quad \\theta\\leftarrow\\theta-\\frac{\\eta\\,\\hat m}{\\sqrt{\\hat v}+\\varepsilon}</span><span class="mn">β₁=0.9, β₂=0.999</span></div>
<div class="why">Adam = momentum (m) + RMSProp (v) + bias correction (m, v start at 0 so early estimates are too small; dividing by 1−βᵗ fixes that).</div>
<h3>Mini example (so you can show working)</h3>
<p>Minimise f(w)=w², gradient 2w. Start w=1, η=0.1.</p>
<div class="step">Plain GD: w₁ = 1 − 0.1(2) = 0.8, w₂ = 0.8 − 0.1(1.6) = 0.64.</div>
<div class="step">Momentum β=0.9 (v=βv+g): v₁=2 → w₁=0.8; g=1.6, v₂=0.9(2)+1.6=3.4 → w₂ = 0.8 − 0.34 = 0.46 (moves faster than GD).</div>
<div class="step">Adam step 1: m̂=g, v̂=g² so the step is η·g/(|g|+ε) ≈ η → w₁ = 1 − 0.1 = 0.9 (step size ≈ η regardless of gradient scale).</div>
<h3>Learning-rate schedules</h3><p>Step decay (drop by a factor every k epochs), epoch/time decay η=η₀/(1+kt), exponential decay η₀e<sup>−kt</sup>. Large η early to move fast, small η later to settle.</p>
<h3>Vanishing gradient</h3>
<p>σ′ ≤ 0.25. Backprop multiplies one σ′ per layer, so after 10 layers the factor is at most 0.25¹⁰ ≈ 10<sup>−6</sup>. Early layers barely learn. Fixes: ReLU/Leaky ReLU, careful initialisation (He/Xavier), batch norm, residual connections. Tanh (max derivative 1) helps a little but also saturates.</p>`});

P({id:'u2-svm',title:'SVM: margin, primal, Lagrangian, dual, KKT',marks:'6–10 marks',tags:'svm margin lagrange dual kkt support vector',body:`
<h3>Margin geometry</h3>
<p>Boundary wᵀx+b=0. Scale w,b so the closest points satisfy y(wᵀx+b)=1. Distance from boundary to one side = 1/‖w‖, <b>full margin width = 2/‖w‖</b>. Maximise the margin ⇔ minimise ‖w‖²/2.</p>
<div class="m"><span class="mx">\\min_{w,b}\\ \\tfrac12\\|w\\|^2\\quad\\text{s.t.}\\quad y_i(w^{T}x_i+b)\\ge 1\\ \\ \\forall i</span><span class="mn">primal</span></div>
<h3>Derivation of the dual</h3>
<div class="step">1. Lagrangian: L = ½‖w‖² − Σ αᵢ [yᵢ(wᵀxᵢ+b) − 1],  αᵢ ≥ 0.</div>
<div class="step">2. ∂L/∂w = 0 ⇒ <b>w = Σ αᵢ yᵢ xᵢ</b> &nbsp; ∂L/∂b = 0 ⇒ <b>Σ αᵢ yᵢ = 0</b></div>
<div class="step">3. Substitute back: ½‖w‖² = ½ΣΣ αᵢαⱼyᵢyⱼ xᵢᵀxⱼ; the constraint terms give −ΣΣ αᵢαⱼyᵢyⱼ xᵢᵀxⱼ + Σαᵢ (the b term vanishes by Σαᵢyᵢ=0).</div>
<div class="m"><span class="mx">\\max_{\\alpha}\\ \\sum_i\\alpha_i-\\tfrac12\\sum_i\\sum_j\\alpha_i\\alpha_j\\,y_iy_j\\,(x_i^{T}x_j)\\quad\\text{s.t.}\\quad \\alpha_i\\ge0,\\ \\sum_i\\alpha_iy_i=0</span><span class="mn">dual</span></div>
<div class="step">4. <b>KKT complementary slackness:</b> αᵢ[yᵢ(wᵀxᵢ+b) − 1] = 0. So either αᵢ=0 (point is irrelevant) or the point sits exactly on the margin (a <b>support vector</b>). Recover b from any support vector: b = yₛ − wᵀxₛ.</div>
<div class="why">The dual only uses dot products xᵢᵀxⱼ, which is what lets us swap in a kernel (next topic).</div>

<h3>May 2026 Q2.b: two points <span class="vt">Hard-margin SVM · dual · linear kernel</span></h3>
<div class="q"><b class="h">Q</b>x₁=(1,1), y=+1; x₂=(−1,−1), y=−1. (i) set up dual (ii) α (iii) w, b, boundary.</div>
<div class="step"><b>(i)</b> Constraint Σαᵢyᵢ=0 ⇒ α₁−α₂=0 ⇒ α₁=α₂=α. Dot products: x₁ᵀx₁=2, x₂ᵀx₂=2, x₁ᵀx₂=−2, and y₁y₂=−1 so y₁y₂x₁ᵀx₂ = +2.<br>Quadratic term ΣΣ = α²(2) + α²(2) + 2·α²(2) = 8α². Objective W = 2α − ½(8α²) = <b>2α − 4α²</b>.</div>
<div class="step"><b>(ii)</b> dW/dα = 2 − 8α = 0 ⇒ <b>α₁ = α₂ = 0.25</b> (positive, so both are support vectors).</div>
<div class="step"><b>(iii)</b> w = 0.25(+1)(1,1) + 0.25(−1)(−1,−1) = (0.25,0.25)+(0.25,0.25) = <b>(0.5, 0.5)</b>. b = y₁ − wᵀx₁ = 1 − (0.5+0.5) = <b>0</b>.</div>
<div class="ans">Boundary 0.5x₁ + 0.5x₂ = 0, i.e. x₁ + x₂ = 0. Margin width = 2/‖w‖ = 2/√0.5 = 2√2 ≈ 2.83. Check: y₁(w·x₁+b) = 1 ✓.</div>

<h3>Dec 2025 Q2.c: three support vectors <span class="vt">Hard-margin SVM · support-vector equations · linear kernel</span></h3>
<div class="q"><b class="h">Q</b>S₁=(2,1) y=−1, S₂=(5,2) y=+1, S₃=(5,0) y=+1. Find α, w, b.</div>
<div class="step">All three are support vectors, so each satisfies y(w·x+b)=1: &nbsp; 2w₁+w₂+b = −1 &nbsp;(1) &nbsp; 5w₁+2w₂+b = 1 &nbsp;(2) &nbsp; 5w₁+b = 1 &nbsp;(3)</div>
<div class="step">(2)−(3): 2w₂=0 ⇒ w₂=0. (3)−(1): 3w₁ − w₂ = 2 ⇒ w₁ = 2/3. Then b = 1 − 5(2/3) = −7/3.</div>
<div class="step">For α: w=Σαᵢyᵢxᵢ ⇒ x₁: −2α₁+5α₂+5α₃ = 2/3; x₂: −α₁+2α₂+0·α₃ = 0; and Σαᵢyᵢ=0 ⇒ −α₁+α₂+α₃=0. Solving: α₂ = α₁/2; α₃ = α₁−α₂ = α₁/2; first equation: −2α₁+2.5α₁+2.5α₁ = 3α₁ = 2/3 ⇒ <b>α₁=2/9, α₂=α₃=1/9</b>.</div>
<div class="ans">w=(2/3, 0), b=−7/3. Boundary 2x₁/3 = 7/3 ⇒ <b>x₁ = 3.5</b>. Margin width 2/‖w‖ = 3 (distance between the planes x₁=2 and x₁=5 ✓).</div>

<h3>May 2025 Q2.a: two parallel classes <span class="vt">Hard-margin SVM · geometric</span></h3>
<p>Class A (2,2),(4,4) lie on x₂=x₁; class B (4,0),(6,2) lie on x₂=x₁−4. Midway line x₂=x₁−2 ⇒ −0.5x₁+0.5x₂+1=0. Take w=(−0.5,0.5), b=1: class A gives +1, class B gives −1, so all four are support vectors. ‖w‖=√0.5=0.7071, half-margin 1/‖w‖=1.4142, <b>full margin 2.8284</b>.</p>
<h3>July 2025 Q2.b: functional vs geometric margin</h3>
<p>f(x)=sign(2x₁+3x₂−6), point (1,2): score g=2+6−6=2 &gt;0 → predicted +. Geometric distance = |g|/‖w‖ = 2/√13 = 0.555. “Correctly classified” depends on the true label: yes if it is +1 (signed margin y·g/‖w‖ = +0.555), no if −1. Changing b to −3 shifts the line parallel to itself.</p>`});

P({id:'u2-softkernel',title:'Soft margin, slack, hinge loss, C, kernels',marks:'4–8 marks',tags:'soft margin slack hinge kernel rbf polynomial c',body:`
<div class="m"><span class="mx">\\min_{w,b,\\xi}\\ \\tfrac12\\|w\\|^2+C\\sum_i\\xi_i\\quad\\text{s.t.}\\quad y_i(w^{T}x_i+b)\\ge 1-\\xi_i,\\ \\ \\xi_i\\ge0</span><span class="mn">soft-margin primal</span>
<span class="mx">L=\\max\\big(0,\\,1-y(w^{T}x+b)\\big)</span><span class="mn">hinge loss</span>
<span class="mx">0\\le\\alpha_i\\le C</span><span class="mn">dual: same as hard margin but with this box constraint</span></div>
<table><tr><th>ξ</th><th class="l">Meaning</th></tr><tr><td>0</td><td class="l">correct side, outside or on the margin</td></tr><tr><td>0 &lt; ξ ≤ 1</td><td class="l">inside the margin but correctly classified</td></tr><tr><td>ξ &gt; 1</td><td class="l">misclassified</td></tr></table>
<div class="mem"><b>Large C</b> ⇒ violations are expensive ⇒ narrow margin, fits training data hard, risk of overfitting. <b>Small C</b> ⇒ wide margin, tolerates errors, more regularisation, risk of underfitting.</div>
<h3>Kernel trick</h3>
<p>Replace xᵢᵀxⱼ in the dual by K(xᵢ,xⱼ)=φ(xᵢ)ᵀφ(xⱼ). We get the power of a high-dimensional feature map without ever computing φ.</p>
<table><tr><th class="l">Kernel</th><th class="l">Formula</th><th class="l">Use</th></tr><tr><td class="l">Linear</td><td class="l">xᵀz</td><td class="l">linearly separable / many features</td></tr><tr><td class="l">Polynomial</td><td class="l">(γxᵀz + r)<sup>d</sup></td><td class="l">interactions up to degree d</td></tr><tr><td class="l">RBF / Gaussian</td><td class="l">exp(−γ‖x−z‖²)</td><td class="l">smooth non-linear boundary; large γ = wiggly, overfits</td></tr></table>
<div class="why">Example: K(x,z)=(xᵀz)² on 2-D equals the dot product of φ(x)=(x₁²,√2x₁x₂,x₂²), so a circle in 2-D becomes a plane in 3-D.</div>
<p>XOR becomes separable with RBF/polynomial kernel. Decision function with kernel: f(x)=sign(Σ αᵢ yᵢ K(xᵢ,x) + b) (only support vectors contribute).</p>`});
})();
