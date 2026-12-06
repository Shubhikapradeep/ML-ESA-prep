(function(){
window.TOPICS=window.TOPICS||[];
const P=(o)=>TOPICS.push(Object.assign({tags:''},o));
P({unit:4,id:'u4-tuning',title:'Hyperparameter tuning & cross-validation: grid, random, Bayesian',marks:'5–8 marks',tags:'hyperparameter tuning cross validation grid search random search bayesian optimisation',body:`
<p><b>Parameters</b> are learned in training (weights). <b>Hyperparameters</b> are set before training (depth, k, C, learning rate). Tuning = searching for the hyperparameters that generalise best.</p>
<h3>k-fold cross-validation</h3>
<p>Split the training data into k folds. Each round trains on k−1 folds and validates on the held-out one; average the k scores (report mean ± std). Example 5-fold scores 0.967, 0.956, 0.934, 0.967, 0.989 → mean <b>0.9626 ≈ 0.963</b>. Tune with CV on the <b>training</b> data only; touch the test set once at the end, otherwise your test score is optimistic.</p>
<div class="why">One train/validation split depends on luck of the split; CV uses every example for both training and validation and gives a more stable estimate. Cost: k times more fits.</div>
<table><tr><th class="l"></th><th class="l">Grid search</th><th class="l">Random search</th><th class="l">Bayesian optimisation</th></tr>
<tr><td class="l">How</td><td class="l">try every combination</td><td class="l">sample n random combinations</td><td class="l">surrogate model (GP/TPE) + acquisition function picks the next point</td></tr>
<tr><td class="l">Memory of past trials</td><td class="l">none</td><td class="l">none</td><td class="l">yes</td></tr>
<tr><td class="l">Cost</td><td class="l">multiplies with each hyperparameter</td><td class="l">fixed by you (n_iter)</td><td class="l">few evaluations, good for expensive models</td></tr>
<tr><td class="l">Weakness</td><td class="l">curse of dimensionality; misses between grid points</td><td class="l">no guarantee</td><td class="l">more complex; sequential</td></tr></table>
<div class="step"><b>Counting fits:</b> grid = criterion {gini, entropy} × max_depth {3,5,7,10} × min_samples_split {2,5,10} = 2×4×3 = <b>24</b> combinations × 5 folds = <b>120 fits</b>. Random forest space 3×3×3×2×2 = 108 combinations: grid does 108×5=540 fits; random search with n_iter=20 does 20×5=<b>100</b> fits.</div>
<div class="why">Random search wins in high dimensions because usually only one or two hyperparameters matter: with 9 trials a 3×3 grid tests only 3 distinct values of the important one, random tests 9.</div>
<p>Bayesian optimisation: the surrogate gives a mean μ and uncertainty σ for every setting; the acquisition function (Expected Improvement, or UCB = μ + κσ) balances <b>exploit</b> (high μ) and <b>explore</b> (high σ). Tools: Optuna (TPE), scikit-optimize.</p>
<div class="mem">Tune on validation/CV → report on test once. Decision tree example from notes: unlimited depth train 100% / CV 91.6%; limiting depth to 2 raised CV to 93.2%.</div>`});

P({unit:4,id:'u4-mlops',title:'MLOps & deployment: lifecycle, drift, PSI numerical, CI/CD/CT, rollout',marks:'4–8 marks',tags:'mlops deployment drift psi training serving skew data leakage canary shadow feature store registry monitoring',body:`
<h3>Why MLOps (not just a notebook)</h3>
<ul><li>ML code is &lt;5% of a production system; the rest is data collection/verification, features, serving and monitoring (Sculley et al.). <b>CACE:</b> changing anything changes everything.</li>
<li>Software versions <b>code</b>; ML must version <b>code + data + model/hyperparameters</b>.</li>
<li>Software fails loudly (exceptions); ML fails <b>silently</b> when the world changes. Models must be retrained even when no code changes.</li></ul>
<h3>Lifecycle</h3>
<p>Data collection → validation & versioning → feature engineering (feature store) → training with experiment tracking → evaluation → model registry (champion/challenger) → packaging & serving → monitoring → retraining (loop).</p>
<h3>CI / CD / CT / CM</h3>
<table><tr><th>CI</th><td class="l">test code, data schemas and training scripts on every pull request</td></tr><tr><th>CD</th><td class="l">auto-deploy tested pipelines dev → staging → prod</td></tr><tr><th>CT</th><td class="l">auto-retrain and evaluate on a schedule or on a drift trigger</td></tr><tr><th>CM</th><td class="l">continuously monitor service health, data quality, drift, accuracy</td></tr></table>
<h3>Drift</h3>
<ul><li><b>Data (covariate) drift:</b> input distribution P(x) changes (younger customers arrive).</li><li><b>Concept drift:</b> relation P(y|x) changes (what “fraud” looks like changes).</li><li><b>Label/prior drift:</b> class proportions change.</li></ul>
<div class="m"><span class="mx">\\mathrm{PSI}=\\sum_i (P_i-Q_i)\\,\\ln\\frac{P_i}{Q_i}</span><span class="mn">Q = training share, P = live share per bin</span>
<span class="mt">Rule of thumb: below 0.1 stable · 0.1 to 0.2 moderate · above 0.2 significant, so investigate / retrain.</span></div>
<div class="q"><b class="h">Q</b>Tenure bins, training Q = (0.20, 0.25, 0.30, 0.25), live P = (0.40, 0.25, 0.20, 0.15). Compute PSI.</div>
<div class="step">Bin1: (0.40−0.20)·ln(2) = 0.20×0.6931 = <b>0.1386</b> · Bin2: 0 · Bin3: (−0.10)·ln(0.667) = (−0.10)(−0.4055) = <b>0.0405</b> · Bin4: (−0.10)·ln(0.6) = (−0.10)(−0.5108) = <b>0.0511</b></div>
<div class="ans">PSI = 0.1386+0+0.0405+0.0511 = <b>0.2303 &gt; 0.20</b> ⇒ significant drift ⇒ trigger investigation and Continuous Training. Triage first: most “drift” alerts are broken upstream pipelines, so check data quality before retraining.</div>
<h3>Pitfalls</h3>
<ul><li><b>Training-serving skew:</b> features computed differently offline vs online (null handling, integer division, time zones). Nothing errors; accuracy silently drops. Fix: one shared feature store / one code path.</li>
<li><b>Data (target) leakage:</b> a feature contains information from the future relative to prediction time. Fix: point-in-time (AS-OF) joins.</li></ul>
<h3>Safe rollout</h3>
<table><tr><th class="l">Strategy</th><th class="l">What</th></tr><tr><td class="l">Shadow (dark launch)</td><td class="l">new model gets a copy of live requests; predictions logged, not shown. Zero user risk.</td></tr><tr><td class="l">Canary</td><td class="l">send ~5% of traffic, ramp to 25 → 50 → 100% while latency/errors hold.</td></tr><tr><td class="l">A/B test</td><td class="l">random split champion vs challenger to measure KPI lift.</td></tr><tr><td class="l">Blue/green + rollback</td><td class="l">keep old model warm; revert in seconds.</td></tr></table>
<p>Serving modes: <b>batch</b> (nightly scores), <b>streaming/near-real-time</b>, <b>online real-time</b> (ms latency, needs online feature store). Tools named in notes: MLflow (tracking, registry), DVC, Great Expectations, Feast, Evidently (drift), Airflow (DAG orchestration), FastAPI/BentoML/Triton (serving).</p>`});

P({unit:5,id:'x-formula',title:'One-page formula sheet (night-before)',marks:'cheat sheet',tags:'formulas summary',body:`
<table><tr><th class="l">Topic</th><th class="l">Formula</th></tr>
<tr><td class="l">Entropy / IG / Gini</td><td class="l">−Σp log₂p · H(S) − Σ(|Sᵥ|/|S|)H(Sᵥ) · 1−Σp²</td></tr>
<tr><td class="l">Metrics</td><td class="l">Acc=(TP+TN)/N · P=TP/(TP+FP) · R=TP/(TP+FN) · Spec=TN/(TN+FP) · F1=2TP/(2TP+FP+FN)</td></tr>
<tr><td class="l">Bias-variance</td><td class="l">Err = Bias² + Var + σ²</td></tr>
<tr><td class="l">Logistic</td><td class="l">p=σ(z) · L=−[y ln p+(1−y)ln(1−p)] · ∂J/∂w=(1/m)Σ(p−y)x</td></tr>
<tr><td class="l">Linear GD</td><td class="l">θⱼ ← θⱼ − α(1/m)Σ(h−y)xⱼ</td></tr>
<tr><td class="l">k-NN</td><td class="l">Euclid √Σ(Δ²) · Manhattan Σ|Δ| · vote or mean of k nearest</td></tr>
<tr><td class="l">Neuron</td><td class="l">z=w·x+b · σ′=σ(1−σ) · tanh′=1−tanh² · ReLU′∈{0,1}</td></tr>
<tr><td class="l">Perceptron</td><td class="l">if y(w·x+b)≤0: w←w+ηyx, b←b+ηy</td></tr>
<tr><td class="l">Backprop</td><td class="l">δₒ=(ŷ−t)g′ · δⱼ=f′(zⱼ)vⱼδₒ · Δw=−ηδ·input</td></tr>
<tr><td class="l">SVM</td><td class="l">margin 2/‖w‖ · w=Σαyx · Σαy=0 · α[y(wx+b)−1]=0 · 0≤α≤C</td></tr>
<tr><td class="l">Momentum / Adam</td><td class="l">v=βv+g · m̂=m/(1−β₁ᵗ), v̂=v/(1−β₂ᵗ), θ−=ηm̂/(√v̂+ε)</td></tr>
<tr><td class="l">Ensembles</td><td class="l">OOB≈36.8% · AdaBoost α=½ln((1−ε)/ε) · GB: F₁=F₀+η·leaf mean(residual)</td></tr>
<tr><td class="l">Bayes</td><td class="l">P(h|D)=P(D|h)P(h)/P(D) · MAP · MLE · NB ∝ P(c)ΠP(xᵢ|c) · Laplace (c+1)/(n+|V|)</td></tr>
<tr><td class="l">GMM-EM</td><td class="l">γ=πN/ΣπN · μ=Σγx/Σγ · σ²=Σγ(x−μ)²/Σγ · π=Σγ/N</td></tr>
<tr><td class="l">HMM</td><td class="l">α₁=πb(o₁); αₜ=b(oₜ)Σα a · δ: max instead of Σ · β_T=1 · γ=αβ/P(O)</td></tr>
<tr><td class="l">k-means / PCA</td><td class="l">SSE=ΣΣ‖x−μ‖² · det(Σ−λI)=0 · var share=λ₁/Σλ</td></tr>
<tr><td class="l">RL</td><td class="l">G=Σγᵗr · Q←Q+α[r+γmaxQ′−Q] · ε-greedy</td></tr>
<tr><td class="l">CNN</td><td class="l">out=⌊(N+2P−F)/S⌋+1 · params=(F²C_in+1)C_out</td></tr>
<tr><td class="l">PSI</td><td class="l">Σ(P−Q)ln(P/Q), &gt;0.2 ⇒ retrain</td></tr></table>`});

P({unit:5,id:'x-plan',title:'Exam-day checklist & how to write answers',marks:'read first',tags:'strategy tips exam',body:`
<ul><li><b>Numericals:</b> write the formula, then substitute numbers, then the answer with 3–4 decimals. Marks are for the method; a wrong last digit still gets most marks.</li>
<li><b>State assumptions out loud</b> when the paper is silent: loss function (squared error), threshold rule (x≤t), tie-break, smoothing. Ambiguous questions in this set: ANN loss (Dec 2025 GSet-1), “Hostile Calm remark” tie, k-NN tie, six-point agglomerative tie.</li>
<li><b>Typical paper:</b> 4 questions (one per unit), each ~25 marks, a–d parts of 4–8 marks. Unit 1: entropy/IG, metrics, k-NN. Unit 2: perceptron, SVM, neuron. Unit 3: Naive Bayes, Viterbi/Forward, MAP vs Bayes optimal, EM. Unit 4: k-means/hierarchical, PCA, CNN pooling/params, RL, tuning/MLOps.</li>
<li><b>Theory answers:</b> definition → formula → one line of intuition → one limitation. Draw the small diagram when asked (bisecting k-means tree, ROC).</li>
<li>Check cheap sanity: probabilities sum to 1, entropy ≤ 1 (2 classes), eigenvalue sum = trace, α’s non-negative.</li></ul>
<p class="small">All numerical answers on this site were recomputed from the question data with code (tools/audit.py, 66 checks) and the calculators are tested against them (tools/test_calc.js).</p>`});

// ---------- calculators ----------
const num=s=>s.split(/[\s,;]+/).filter(Boolean).map(Number);
function box(el,title,fields,run,defaults){
 el.insertAdjacentHTML('beforeend',`<div class="calc"><b>${title}</b>${fields.map((f,i)=>`<label>${f}</label><textarea rows="${f.includes('table')||f.includes('rows')||f.includes('points')?4:1}">${defaults[i]}</textarea>`).join('')}<button>Compute</button><pre>press Compute</pre></div>`);
 const c=el.lastElementChild,ta=c.querySelectorAll('textarea'),out=c.querySelector('pre');
 c.querySelector('button').onclick=()=>{try{out.textContent=run([...ta].map(t=>t.value))}catch(e){out.textContent='Input problem: '+e.message}};
}
P({unit:5,id:'x-calc',title:'Calculators: try new numbers (the examiner changes them)',marks:'tools',tags:'calculator metrics entropy knn perceptron viterbi kmeans naive bayes pca cnn',body:'<p class="small">Each tool is checked against the worked answers above. Use them to practise variants and to check your own arithmetic.</p><div id="calcs"></div>',init(s){
 const el=s.querySelector('#calcs');if(el.children.length)return;const C=window.CALC,J=x=>JSON.stringify(x);
 box(el,'Confusion matrix metrics',['TP FN FP TN'],([a])=>{const [tp,fn,fp,tn]=num(a);return J(C.metrics(tp,fn,fp,tn)).replace(/,/g,'\n').replace(/[{}"]/g,'')},['60 40 10 190']);
 box(el,'Entropy, information gain, Gini',['parent class counts, e.g. 4 2','child groups (rows: counts separated by space, groups by ;)'],([p,g])=>{const r=C.ig(num(p),g.split(';').map(num));return Object.entries(r).map(([k,v])=>k+' = '+v).join('\n')},['4 2','3 1; 1 1']);
 box(el,'k-NN (rows: x y class [target])',['points (one per line)','query x y','k','metric: manhattan or euclid'],([p,q,k,m])=>{const pts=p.trim().split('\n').map(l=>{const t=l.trim().split(/[\s,]+/);return{x:[+t[0],+t[1]],c:t[2],t:t[3]!==undefined?+t[3]:undefined}});const r=C.knn(pts,num(q),+k,m.trim());return r.table.map(x=>`(${x.x}) ${x.c} ${x.t??''}  d=${x.d}`).join('\n')+`\n\nnearest ${k}: ${r.nearest.map(x=>'('+x+')').join(' ')}\nvotes ${J(r.votes)} → class ${r.cls}\nregression mean = ${r.reg}${r.tieAtK?'\nWARNING: tie at the k-th neighbour distance':''}`},['1 3 A 10\n5 4 B 20\n8 6 A 15\n4 7 B 22\n9 1 A 8\n7 2 B 18','5 5','3','manhattan']);
 box(el,'Perceptron (rows: x1 x2 y)',['points in processing order','eta','initial w1 w2 b'],([p,e,w])=>{const pts=p.trim().split('\n').map(l=>{const t=num(l);return{x:[t[0],t[1]],y:t[2]}});const ww=num(w);const r=C.perceptron(pts,+e,[ww[0],ww[1]],ww[2]);return r.log.join('\n')+`\n\nFINAL w=(${r.w}) b=${r.b}  (${r.converged?'converged':'did not converge'} after ${r.epochs} epochs)`},['2 3 1\n1 1 1\n-1 2 -1\n-2 1 -1','1','0 0 0']);
 box(el,'HMM: Viterbi + Forward + Backward',['pi (e.g. 0.6 0.4)','A rows separated by ;','B rows separated by ; (columns = observation symbols 0,1,..)','observation indices (0-based), e.g. 0 1 0'],([pi,A,B,O])=>{const r=C.hmm(num(pi),A.split(';').map(num),B.split(';').map(num),num(O));const f=m=>m.map((row,t)=>`t=${t+1}: `+row.map(x=>+x.toFixed(6)).join('  ')).join('\n');return 'alpha (forward)\n'+f(r.alpha)+'\n\ndelta (viterbi)\n'+f(r.delta)+`\n\nbest path (state index): ${r.path}\nP(O) forward = ${+r.forwardP.toFixed(6)}   backward = ${+r.backwardP.toFixed(6)}`},['0.6 0.4','0.7 0.3; 0.4 0.6','0.8 0.2; 0.3 0.7','0 1 0']);
 box(el,'k-means (2-D)',['points: x y per line','initial centroids: x y per line','max iterations'],([p,c,it])=>{const pts=p.trim().split('\n').map(num),ce=c.trim().split('\n').map(num);const r=C.kmeans(pts,ce,+it);return r.log.map(l=>`iteration ${l.it}: clusters ${l.labels.join(' ')}  centroids ${l.centroids.map(x=>'('+x+')').join(' ')}`).join('\n')},['1 1\n5 5\n2 1\n6 4','1 1\n5 5','5']);
 box(el,'Naive Bayes (categorical)',['rows: feature values then class, space separated','query values (same order as features)','smoothing: yes or no'],([t,q,s])=>{const rows=t.trim().split('\n').map(l=>l.trim().split(/\s+/));const r=C.nb(rows,q.trim().split(/\s+/),/^y/i.test(s.trim()));return Object.entries(r).map(([c,v])=>`${c}: ${v.work}\n   score = ${+v.score.toPrecision(6)}   posterior = ${v.posterior}`).join('\n')},['Kn S No\nUn L Yes\nUn S Yes\nKn L No\nUn L Yes\nKn S No\nUn S No\nUn L Yes','Un L','no']);
 box(el,'2×2 eigen / PCA',['matrix a b c d'],([m])=>{const [a,b,c,d]=num(m);const r=C.eig2(a,b,c,d);return r.complex?'complex eigenvalues':`λ1=${r.l1}  v1=(${r.v1})\nλ2=${r.l2}  v2=(${r.v2})\nPC1 explains ${(r.varFrac1*100).toFixed(1)}% of variance`},['4 2 2 4']);
 box(el,'CNN output size & parameters',['N F P S Cin Cout'],([v])=>{const [N,F,P,S,ci,co]=num(v);const r=C.conv(N,F,P,S,ci,co);return `output ${r.out}\nparameters ${r.params}`},['32 5 0 1 3 10']);
}});
})();
