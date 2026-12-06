import re
R={}
R['extra.js',0]=r'''\mathrm{PSI}=\sum_i (P_i-Q_i)\,\ln\frac{P_i}{Q_i} ;; Q = training share, P = live share per bin
% Rule of thumb: below 0.1 stable · 0.1 to 0.2 moderate · above 0.2 significant, so investigate / retrain.'''
R['u1.js',0]=r'''|X| = \prod_{\text{attributes}} (\text{values per attribute}) ;; Instance space X = every possible input
|C| = 2^{|X|} ;; Concept space C = every possible subset of X
H ;; Hypothesis space = concepts our language can express (e.g. conjunctions with "?")
VS=\{h\in H : h(x)=y\ \ \forall (x,y)\in D\} ;; Version space = all h that agree with EVERY example'''
R['u1.js',2]=r'''H(S) = -\sum_i p_i \log_2 p_i ;; entropy: 0 = pure, 1 = 50/50 (2 classes)
IG(S,A) = H(S) - \sum_{v}\frac{|S_v|}{|S|}\,H(S_v) ;; information gain
G(S) = 1-\sum_i p_i^{2} ;; Gini (CART): 0 = pure, 0.5 = 50/50'''
R['u1.js',3]=r'''\text{Accuracy}=\frac{TP+TN}{TP+TN+FP+FN}
\text{Precision}=\frac{TP}{TP+FP} ;; of what I called +, how much was right
\text{Recall}=\text{TPR}=\frac{TP}{TP+FN} ;; of all real +, how many I found
\text{Specificity}=\frac{TN}{TN+FP}=1-\text{FPR}
F_1=\frac{2PR}{P+R}=\frac{2TP}{2TP+FP+FN}'''
R['u1.js',4]=r'''E\big[(y-\hat f(x))^2\big]=\text{Bias}\big[\hat f(x)\big]^2+\text{Var}\big[\hat f(x)\big]+\sigma^2
% bias² = error from wrong assumptions (model too simple) · variance = how much f̂ changes with a different training sample (model too flexible) · σ² = irreducible noise.'''
R['u1.js',5]=r'''z=w^{T}x+b,\qquad p=\sigma(z)=\frac{1}{1+e^{-z}}=P(y=1\mid x) ;; predict 1 if p ≥ 0.5 (⇔ z ≥ 0)
L=-\big[\,y\ln p+(1-y)\ln(1-p)\,\big] ;; loss for one example
J=\frac1m\sum_{i=1}^{m}L_i ;; cost'''
R['u1.js',6]=r'''d_{\text{Euclid}}=\sqrt{\sum_i (x_i-z_i)^2}\qquad d_{\text{Manhattan}}=\sum_i |x_i-z_i|
% Classification = majority vote of the k nearest · Regression = mean of their targets.
w=\frac{1}{d^{2}} ;; weighted k-NN'''
R['u2.js',0]=r'''z=w\cdot x+b,\qquad a=f(z)'''
R['u2.js',1]=r'''\hat y=\operatorname{sign}(w\cdot x+b)
\text{if } y\,(w\cdot x+b)\le 0:\quad w\leftarrow w+\eta\,y\,x,\quad b\leftarrow b+\eta\,y ;; otherwise leave unchanged'''
R['u2.js',2]=r'''z_j=\sum_i w_{ij}x_i+b_j,\qquad a_j=f(z_j) ;; hidden layer
s=\sum_j v_j a_j+c,\qquad \hat y=g(s) ;; output layer
E=\tfrac12(\hat y-t)^2 ;; squared-error loss'''
R['u2.js',3]=r'''v\leftarrow\beta v+g,\qquad \theta\leftarrow\theta-\eta v ;; Momentum: smooths oscillation, speeds up consistent directions
G\leftarrow G+g^2,\qquad \theta\leftarrow\theta-\frac{\eta\,g}{\sqrt{G}+\varepsilon} ;; Adagrad: G only grows, so the rate dies
G\leftarrow\rho G+(1-\rho)g^2,\qquad \theta\leftarrow\theta-\frac{\eta\,g}{\sqrt{G}+\varepsilon} ;; RMSProp: moving average forgets old gradients
m\leftarrow\beta_1 m+(1-\beta_1)g,\qquad v\leftarrow\beta_2 v+(1-\beta_2)g^2 ;; Adam moments
\hat m=\frac{m}{1-\beta_1^{t}},\quad \hat v=\frac{v}{1-\beta_2^{t}},\quad \theta\leftarrow\theta-\frac{\eta\,\hat m}{\sqrt{\hat v}+\varepsilon} ;; β₁=0.9, β₂=0.999'''
R['u2.js',4]=r'''\min_{w,b}\ \tfrac12\|w\|^2\quad\text{s.t.}\quad y_i(w^{T}x_i+b)\ge 1\ \ \forall i ;; primal'''
R['u2.js',5]=r'''\max_{\alpha}\ \sum_i\alpha_i-\tfrac12\sum_i\sum_j\alpha_i\alpha_j\,y_iy_j\,(x_i^{T}x_j)\quad\text{s.t.}\quad \alpha_i\ge0,\ \sum_i\alpha_iy_i=0 ;; dual'''
R['u2.js',6]=r'''\min_{w,b,\xi}\ \tfrac12\|w\|^2+C\sum_i\xi_i\quad\text{s.t.}\quad y_i(w^{T}x_i+b)\ge 1-\xi_i,\ \ \xi_i\ge0 ;; soft-margin primal
L=\max\big(0,\,1-y(w^{T}x+b)\big) ;; hinge loss
0\le\alpha_i\le C ;; dual: same as hard margin but with this box constraint'''
R['u3.js',0]=r'''\varepsilon=\sum_i w_i\,[\text{misclassified}_i],\qquad \alpha=\tfrac12\ln\frac{1-\varepsilon}{\varepsilon}
w_i\leftarrow w_i\,e^{-\alpha}\ (\text{correct}),\qquad w_i\leftarrow w_i\,e^{+\alpha}\ (\text{wrong}) ;; then normalise so weights sum to 1
H(x)=\operatorname{sign}\Big(\sum_t\alpha_t h_t(x)\Big) ;; final classifier'''
R['u3.js',1]=r'''P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)},\qquad P(B)=\sum_i P(B\mid A_i)P(A_i) ;; Bayes + total probability
P(A\cap B)=P(A)P(B\mid A);\quad A\perp B\iff P(A\cap B)=P(A)P(B)'''
R['u3.js',2]=r'''\hat c=\arg\max_c\ P(c)\prod_i P(x_i\mid c) ;; features independent GIVEN the class
P(c\mid x)=\frac{\text{score}(c)}{\sum_{c'}\text{score}(c')} ;; normalise
P(w\mid c)=\frac{\text{count}(w,c)+1}{\text{tokens}(c)+|V|} ;; Laplace (add-one) smoothing'''
R['u3.js',3]=r'''p(x)=\sum_k\pi_k\,\mathcal N(x\mid\mu_k,\sigma_k^2),\qquad \sum_k\pi_k=1
\gamma_{ik}=\frac{\pi_k\,\mathcal N(x_i\mid\mu_k,\sigma_k^2)}{\sum_j\pi_j\,\mathcal N(x_i\mid\mu_j,\sigma_j^2)} ;; E-step: soft membership, each row sums to 1
N_k=\sum_i\gamma_{ik},\quad \mu_k=\frac{\sum_i\gamma_{ik}x_i}{N_k},\quad \sigma_k^2=\frac{\sum_i\gamma_{ik}(x_i-\mu_k)^2}{N_k},\quad \pi_k=\frac{N_k}{N} ;; M-step
% Repeat until the log-likelihood stops increasing.'''
R['u3.js',4]=r'''\lambda=(\pi,A,B) ;; π: initial state probs · A: state→state · B: state→observation
% Assumptions: (1) next state depends only on the current state; (2) an observation depends only on the current state.'''
R['u3.js',5]=r'''\delta_1(j)=\pi_j\,b_j(o_1)
\delta_t(j)=b_j(o_t)\,\max_i\big[\delta_{t-1}(i)\,a_{ij}\big],\qquad \psi_t(j)=\arg\max_i\big[\delta_{t-1}(i)\,a_{ij}\big] ;; ψ = back-pointer'''
R['u3.js',6]=r'''\alpha_1(j)=\pi_j\,b_j(o_1),\qquad \alpha_t(j)=b_j(o_t)\sum_i\alpha_{t-1}(i)\,a_{ij},\qquad P(O)=\sum_j\alpha_T(j)'''
R['u3.js',7]=r'''\beta_T(i)=1,\qquad \beta_t(i)=\sum_j a_{ij}\,b_j(o_{t+1})\,\beta_{t+1}(j),\qquad P(O)=\sum_i\pi_i\,b_i(o_1)\,\beta_1(i)'''
R['u3.js',8]=r'''\gamma_t(i)=\frac{\alpha_t(i)\,\beta_t(i)}{P(O)} ;; P(state i at t | O)
\xi_t(i,j)=\frac{\alpha_t(i)\,a_{ij}\,b_j(o_{t+1})\,\beta_{t+1}(j)}{P(O)} ;; P(i at t, j at t+1 | O)
\hat\pi_i=\gamma_1(i),\qquad \hat a_{ij}=\frac{\sum_t\xi_t(i,j)}{\sum_t\gamma_t(i)},\qquad \hat b_j(k)=\frac{\sum_{t:\,o_t=k}\gamma_t(j)}{\sum_t\gamma_t(j)}'''
R['u4.js',0]=r'''d_{\text{single}}(A,B)=\min_{a\in A,\,b\in B}d(a,b) ;; can chain, elongated clusters
d_{\text{complete}}(A,B)=\max_{a\in A,\,b\in B}d(a,b) ;; compact clusters
d_{\text{average}}(A,B)=\frac{1}{|A||B|}\sum_{a,b}d(a,b)
d_{\text{centroid}}(A,B)=\|\mu_A-\mu_B\| ;; distance between centroids'''
R['u4.js',1]=r'''\text{SSE}=\sum_{k}\sum_{x\in C_k}\|x-\mu_k\|^2 ;; objective; never increases between iterations
% Repeat: ASSIGN each point to its nearest centroid, then UPDATE each centroid = mean of its points.'''
R['u4.js',3]=r'''\text{MDP}=(S,A,R,P,\gamma),\qquad G=r_0+\gamma r_1+\gamma^2 r_2+\cdots,\quad 0\le\gamma\le1
V^{\pi}(s)=\mathbb E[G\mid s,\pi],\qquad Q^{\pi}(s,a)=\mathbb E[G\mid s,a,\text{then }\pi]
V(s)=\sum_a\pi(a\mid s)\sum_{s'}P(s'\mid s,a)\big[R+\gamma V(s')\big] ;; Bellman
Q^{*}(s,a)=R+\gamma\sum_{s'}P(s'\mid s,a)\max_{a'}Q^{*}(s',a') ;; optimal'''
R['u4.js',4]=r'''Q(s,a)\leftarrow Q(s,a)+\alpha\big[\,r+\gamma\max_{a'}Q(s',a')-Q(s,a)\,\big]'''
R['u4.js',5]=r'''N_{\text{out}}=\Big\lfloor\frac{N+2P-F}{S}\Big\rfloor+1 ;; per spatial dimension
\text{params}=(F\cdot F\cdot C_{\text{in}}+1)\times C_{\text{out}} ;; +1 = bias per filter
% valid: P = 0 (shrinks) · same: P = (F−1)/2 with S = 1 (keeps size).'''
import glob
for f in sorted(glob.glob('content/*.js')):
    name=f.split('/')[-1];s=open(f).read();i=[0]
    def sub(m):
        k=(name,i[0]);i[0]+=1
        if k not in R:return m.group(0)
        lines=[l for l in R[k].split('\n') if l.strip()]
        out=[]
        for l in lines:
            if l.startswith('% '):out.append('<span class="mt">'+l[2:]+'</span>')
            elif ' ;; ' in l:a,b=l.split(' ;; ',1);out.append('<span class="mx">'+a+'</span><span class="mn">'+b+'</span>')
            else:out.append('<span class="mx">'+l+'</span>')
        return '<div class="m">'+'\n'.join(out).replace('\\','\\\\')+'</div>'
    s=re.sub(r'<(div|pre) class="f">(.*?)</\1>',sub,s,flags=re.S);open(f,'w').write(s)
