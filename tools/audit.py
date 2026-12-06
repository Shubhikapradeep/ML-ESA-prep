"""Recompute the vault's numericals from the question data and compare. Prints OK / MISMATCH."""
import math, itertools
import numpy as np
res=[]
def chk(name,got,want,tol=6e-4):
    g=np.array(got,float);w=np.array(want,float)
    ok=np.allclose(g,w,atol=tol,rtol=0)
    res.append((ok,name,np.round(g,4).tolist(),np.round(w,4).tolist()))
H=lambda *p:-sum(x*math.log2(x) for x in p if x>0)
def ig(parent,groups):
    n=sum(sum(g) for g in groups);return H(*[x/sum(parent) for x in parent])-sum(sum(g)/n*H(*[x/sum(g) for x in g]) for g in groups)
sig=lambda z:1/(1+math.exp(-z))
# U1 kNN
pts=[((1,3),'A',10),((5,4),'B',20),((8,6),'A',15),((4,7),'B',22),((9,1),'A',8),((7,2),'B',18)]
nn=sorted(pts,key=lambda p:abs(p[0][0]-5)+abs(p[0][1]-5))[:3]
chk('kNN reg',[sum(p[2] for p in nn)/3],[19]); res.append((sorted(p[1] for p in nn).count('B')==2,'kNN class B',0,0))
def knn(tr,q,k,d):
    return sorted(tr,key=lambda p:d(p[0],q))[:k]
e=lambda a,b:math.dist(a,b)
r=[p[1] for p in knn([((1,1),1),((2,2),1),((4,4),2),((4,3),2),((3,0),2)],(3,2),3,e)];res.append((r.count(2)==2,'kNN var B -> class2',r,0))
r=[p[1] for p in knn([((1,2),'R'),((2,3),'R'),((3,3),'B'),((6,5),'B')],(3,2),3,e)];res.append((r.count('R')==2,'kNN var C -> Red',r,0))
r=[p[1] for p in knn([((2,3),1),((4,5),1),((5,1),0),((6,4),0)],(3,4),3,e)];res.append((r.count(1)==2,'kNN var D -> 1',r,0))
tr=[((1,1),'A'),((2,2),'A'),((3,3),'A'),((6,6),'B'),((7,7),'B'),((8,8),'B')]
ds=sorted((e(p,(4,4)),c,p) for p,c in tr);print('kNN var E sorted distances:',[(round(d,3),c,p) for d,c,p in ds])
res.append((ds[2][0]!=ds[3][0],'kNN var E: NO tie at 3rd neighbour (vault claims tie)',[round(x[0],3) for x in ds[:4]],0))
res.append(([c for _,c,_ in ds[:3]].count('A')==2,'kNN var E class A (2-1)',[c for _,c,_ in ds[:3]],0))
# entropy
chk('IG X',[ig([4,2],[[3,1],[1,1]])],[0.0441]);chk('IG Y',[ig([4,2],[[2,0],[2,2]])],[0.2516])
chk('H(4,2)',[H(4/6,2/6)],[0.9183])
chk('IG HW',[ig([5,5],[[3,0],[2,1],[0,4]])],[0.7245]);chk('IG Proj',[ig([5,5],[[5,2],[0,3]])],[0.3958])
chk('IG A(0/1)',[ig([2,2],[[2,0],[0,2]]),ig([2,2],[[1,1],[1,1]])],[1,0])
chk('Outlook 8row',[ig([5,3],[[0,3],[2,0],[2,1]])],[0.6100]);chk('Outlook 4/4',[ig([4,4],[[0,3],[2,0],[2,1]])],[0.6556],1e-3)
chk('contIG',[ig([3,2],[[2,1],[1,1]])],[0.0200],1e-3)
# metrics
def met(tp,fn,fp,tn):
    t=tp+fn+fp+tn;return [(tp+tn)/t,tp/(tp+fp),tp/(tp+fn),tn/(tn+fp),2*tp/(2*tp+fp+fn)]
chk('metrics A',met(60,40,10,190),[.8333,.8571,.6,.95,.7059])
chk('metrics B',met(70,10,20,100)[:4],[.85,.7778,.875,.8333])
chk('metrics C',met(40,5,10,50),[.8571,.8,.8889,.8333,.8421])
chk('metrics D',met(50,10,20,70),[.8,.7143,.8333,.7778,.7692])
chk('logloss',[-np.mean([math.log(.8),math.log(.6),math.log(.6),math.log(.8)])],[0.3670],1e-3)
# GD
th=np.zeros(2);X=np.array([1,2,3.]);Y=np.array([2,3,4.])
for _ in range(2):
    err=th[0]+th[1]*X-Y;g=np.array([err.mean(),(err*X).mean()]);th=th-0.1*g
chk('GD 2 iters',th,[0.4367,0.9622],1e-3)
# U2 neurons
chk('neuron A',[sig(.4),math.tanh(.4)],[.5987,.3799]);chk('neuron B z,sig',[.8*.6-.5*.4+.2,sig(.48)],[.48,.6177])
# perceptron
P=[((2,3),1),((1,1),1),((-1,2),-1),((-2,1),-1)];w=[0,0];b=0;ep=0
while True:
    ch=0
    for (x,y) in P:
        if y*(w[0]*x[0]+w[1]*x[1]+b)<=0:w=[w[0]+y*x[0],w[1]+y*x[1]];b+=y;ch+=1
    ep+=1
    if not ch:break
chk('perceptron',w+[b],[3,1,0]);print('perceptron epochs',ep)
# check vault's p2/p3 trace
chk('perc p2 net',[2*1+3*1+1],[6]);chk('perc p3 net',[2*-1+3*2+1],[5])
# ANN
x1,x2=.888,-.490;t=1;lr=.1
z1=x1*1.76+x2*.40;z2=x1*.97+x2*2.24;a1,a2=sig(z1),sig(z2);zo=1.86*a1-.77*a2;yh=sig(zo)
do=(yh-t)*yh*(1-yh);w5=1.86-lr*do*a1;dh=do*1.86*a1*(1-a1);w1=1.76-lr*dh*x1
chk('ANN a1,a2,yhat',[a1,a2,yh],[.79688,.44121,.75813],1e-4);chk('ANN w5,w1',[w5,w1],[1.8635,1.7612],1e-4)
# SVM
chk('SVM 2pt',[0.25,2/math.sqrt(.5)],[.25,2*math.sqrt(2)])
A=np.array([[-1,1,1],[-2,5,5],[-1,2,0.]]);chk('SVM alphas',np.linalg.solve(A,[0,2/3,0]),[2/9,1/9,1/9])
w1=2/3;chk('SVM3 w,b',[w1,1-5*w1],[2/3,-7/3])
for p,y in [((2,1),-1),((5,2),1),((5,0),1)]:chk('SVM3 margin pt %s'%(p,),[y*(w1*p[0]-7/3)],[1])
chk('SVM parallel margin',[1/math.sqrt(.5),2/math.sqrt(.5)],[1.4142,2.8284])
chk('geom margin',[2/math.sqrt(13)],[.555])
# U3
p=[.6,.62,.58,.61,.59];tot=0
for k in range(3,6):
    for S in itertools.combinations(range(5),k):
        tot+=np.prod([p[i] if i in S else 1-p[i] for i in range(5)])
chk('majority vote',[tot],[0.682632],1e-5)
y=np.array([230,210,180,250,220,190.]);F0=y.mean();chk('GB F0',[F0],[213.3333])
chk('GB leaves',[np.mean([16.667,36.667]),(-33.333-23.333)/2],[26.667,-28.333],1e-2);chk('GB preds',[F0+.1*26.667,F0+.1*-3.333,F0+.1*-28.333,F0+.1*6.667],[216.0,213.0,210.5,214.0],1e-2)
chk('RF impute',[(.25*5+.35*7+.5*6)/1.1],[6.09],1e-2)
chk('NB A',[.5*1*.75,.5*.25*.25,.375/(.375+.03125)],[.375,.03125,.9231])
chk('NB D',[.168/(.168+.036)],[.8235]);chk('NB E',[.024/.096],[.25]);chk('NB E scores',[.5*.6*.2*.4,.5*.4*.6*.6],[.024,.072])
chk('NB C',[12/363/(12/363+2/243)],[.8],1e-2)
chk('NB B scores equal',[.5*1*2*2/16**3-.5*2*1*2/16**3],[0])
# Bayes opt weighted
chk('weighted vote',[.85*.7+.7*.4+.75*.3,.85*.3+.7*.6+.75*.7],[1.10,1.20])
# GMM
n1=math.exp(-2)/math.sqrt(2*math.pi);n2=math.exp(-9/8)/math.sqrt(8*math.pi);px=.6*n1+.4*n2
chk('GMM',[n1,n2,px,.6*n1/px],[.053991,.064759,.058298,.5557],1e-4)
# HMM viterbi
pi=[.6,.4];A=[[.7,.3],[.4,.6]];B=[[.8,.2],[.3,.7]];O=[0,1,0]
d=[[pi[i]*B[i][O[0]] for i in range(2)]];bp=[]
for t_ in O[1:]:
    d.append([max(d[-1][i]*A[i][j] for i in range(2))*B[j][t_] for j in range(2)]);bp.append([int(np.argmax([d[-2][i]*A[i][j] for i in range(2)])) for j in range(2)])
path=[int(np.argmax(d[-1]))]
for b_ in reversed(bp):path.insert(0,b_[path[0]])
chk('viterbi deltas',np.array(d).flatten(),[.48,.12,.0672,.1008,.037632,.018144],1e-6);res.append((path==[0,0,0],'viterbi path SSS',path,0))
# forward
a=[.06,.24];a2=[(.06*.7+.24*.4)*.4,(.06*.3+.24*.6)*.3];chk('forward',[sum(a2)]+a2,[.1038,.0552,.0486],1e-4)
# U4
chk('agglo',[math.sqrt(2),5,math.sqrt(13)],[1.414,5,3.606],1e-3)
Pm=np.array([[1,1],[5,5],[2,1],[6,4.]]);C=Pm[[0,1]].copy()
for _ in range(2):
    lab=np.argmin(((Pm[:,None]-C[None])**2).sum(2),1);C=np.array([Pm[lab==k].mean(0) for k in range(2)])
res.append((lab.tolist()==[0,1,0,1],'kmeans4 labels',lab.tolist(),0));chk('kmeans4 centroids',C.flatten(),[1.5,1,5.5,4.5])
Q=np.array([(1,2),(1.5,1.8),(5,8),(6,8),(1,.6),(9,11),(8,2),(10,2),(9,3),(7,2)]);C=np.array([(1,2),(5,8),(9,3.)])
for it in range(3):
    lab=np.argmin(((Q[:,None]-C[None])**2).sum(2),1);C=np.array([Q[lab==k].mean(0) for k in range(3)])
chk('kmeans10',C.flatten(),[1.167,1.467,6.667,9,8.5,2.25],1e-3);print('kmeans10 labels',lab.tolist())
ev=np.linalg.eigh(np.array([[4,2],[2,4.]]))[0];chk('PCA eig',ev[::-1],[6,2]);chk('PCA var',[6/8],[.75])
M=np.array([[1,3,2,4],[5,6,1,2],[7,8,4,3],[2,1,9,5.]]);bl=M.reshape(2,2,2,2).transpose(0,2,1,3).reshape(2,2,4)
chk('maxpool',bl.max(2).flatten(),[6,4,8,9]);chk('avgpool',bl.mean(2).flatten(),[3.75,2.25,4.5,5.25])
chk('conv params',[(5*5*3+1)*10,(5*5*3+1)*32,(3*3*32+1)*64,(3*3*3+1)*10,32*32*3*10+10],[760,2432,18496,280,30730],0)
chk('conv sizes',[32-5+1,64-5+1,60-3+1,(58)//2],[28,60,58,29],0)
P6={'P1':(.40,.53),'P2':(.22,.38),'P3':(.35,.32),'P4':(.26,.19),'P5':(.08,.41),'P6':(.45,.30)}
dd=sorted((math.dist(P6[a],P6[b]),a,b) for a,b in itertools.combinations(P6,2));print('agglo6 smallest',[(round(x,4),a,b) for x,a,b in dd[:4]])
res.append((abs(math.dist(P6['P2'],P6['P5'])-min(math.dist(P6['P2'],P6['P3']),math.dist(P6['P2'],P6['P6'])))<1e-3,'agglo6 tie ~0.143',[round(math.dist(P6['P2'],P6['P5']),4),round(math.dist(P6['P2'],P6['P3']),4),round(math.dist(P6['P2'],P6['P6']),4)],0))
chk('OOB',[(1-1/1e6)**1e6,math.exp(-1)],[.368,.368],1e-3);chk('all fail',[.2**3,1-.2**3],[.008,.992])
bad=[r for r in res if not r[0]]
for ok,n,g,w in res:print(('OK       ' if ok else 'MISMATCH ')+n,'' if ok else f'got={g} vault={w}')
print(f'\n{len(res)-len(bad)}/{len(res)} checks agree');
