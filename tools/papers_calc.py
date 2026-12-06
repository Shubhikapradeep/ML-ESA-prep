"""Numericals for every past paper, recomputed from data read off the PDF pages."""
import math,itertools
import numpy as np
r=lambda x,d=4:round(x,d)
H=lambda *c:-sum(x/sum(c)*math.log2(x/sum(c)) for x in c if x)
def ig(rows,col,target=-1):
    from collections import Counter
    cl=Counter(x[target] for x in rows);par=H(*cl.values());tot=0
    for v in set(x[col] for x in rows):
        s=[x for x in rows if x[col]==v];c=Counter(y[target] for y in s);tot+=len(s)/len(rows)*H(*c.values())
    return par,par-tot
sig=lambda z:1/(1+math.exp(-z))
def viterbi(pi,A,B,O,names):
    N=len(pi);d=[[pi[i]*B[i][O[0]] for i in range(N)]];bp=[]
    for o in O[1:]:
        row=[];b=[]
        for j in range(N):
            c=[d[-1][i]*A[i][j] for i in range(N)];k=int(np.argmax(c));row.append(c[k]*B[j][o]);b.append(k)
        d.append(row);bp.append(b)
    last=int(np.argmax(d[-1]));path=[last]
    for b in reversed(bp):last=b[last];path.insert(0,last)
    return d,[names[i] for i in path]
print('--- P02');print('metrics',[r(x) for x in [(70+100)/200,70/90,70/80,100/120]]);rows=[('Sunny','No'),('Sunny','No'),('Overcast','Yes'),('Rain','Yes'),('Rain','Yes'),('Rain','No'),('Overcast','Yes'),('Sunny','No')]
print('ID3 outlook H,IG',[r(x) for x in ig(rows,0)]);print('bayes',r(.95*.01/(.95*.01+.05*.99)))
print('--- P03');print('2b fwd',r(sig(1)),'L',r(.5*(sig(1)-1)**2),'dv',r((sig(1)-1)*sig(1)),'dw1',r((sig(1)-1)*1*sig(1)*(1-sig(1))))
w=np.zeros(2)
for x,y in [((1,1),1),((2,0),1),((0,1),-1)]:
    x=np.array(x)
    if y*(w@x)<=0:w=w+y*x
    print('perc',w)
print('final',w,'check',[(y*(w@np.array(x))) for x,y in [((1,1),1),((2,0),1),((0,1),-1)]])
pos={'good':4,'movie':2,'bad':0};neg={'good':0,'movie':2,'bad':3}
pp=.6;pn=.4;sp=pp;sn=pn
for wd in ['good','bad','movie']:sp*=(pos[wd]+1)/(6+3);sn*=(neg[wd]+1)/(5+3)
print('NB pos,neg',r(sp,6),r(sn,6),'post',r(sp/(sp+sn)),r(sn/(sp+sn)))
d,p=viterbi([.5,.5],[[.6,.4],[.5,.5]],[[.7,.3],[.4,.6]],[0,1,0],['H','C']);print('viterbi HC',[[r(x,5) for x in row] for row in d],p)
print('conv params',(3*3*3+1)*8)
print('--- P04 IG');hw=[('Good','Pass'),('Average','Pass'),('Good','Pass'),('Poor','Fail'),('Poor','Fail'),('Average','Fail'),('Poor','Fail'),('Average','Pass'),('Good','Pass'),('Good','Fail')]
pj=['Completed','Completed','Completed','NotCompleted','NotCompleted','Completed','Completed','Completed','Completed','NotCompleted']
print('HW',[r(x) for x in ig(hw,0)]);print('Proj',[r(x) for x in ig([(p,h[1]) for p,h in zip(pj,hw)],0)])
print('--- P05');print('F1',r(30/40),r(30/50),r(2*30/(60+10+20)))
x1,x2=.888,-.49;z1=x1*1.76+x2*.4;z2=x1*.97+x2*2.24;a1,a2=sig(z1),sig(z2);y=sig(1.86*a1-.97*a2);do=(y-1)*y*(1-y)
print('ANN y',r(y,5),'w5',r(1.86-.1*do*a1),'w1',r(1.76-.1*do*1.86*a1*(1-a1)*x1))
print('IG A,B',[r(x) for x in ig([(0,1,0),(0,0,0),(1,1,1),(1,0,1)],0)],[r(x) for x in ig([(0,1,0),(0,0,0),(1,1,1),(1,0,1)],1)])
s=(2/3)*(3/11)*(2/11);p=(1/3)*(1/9)*(2/9);print('NB team wins',r(s/(s+p),4))
print('--- P06');print('z',.5-3+3,'tanh',r(math.tanh(.5)),'margin',r(2/math.sqrt(13)),r(1/math.sqrt(13)))
d,p=viterbi([.6,.4],[[.7,.3],[.4,.6]],[[.5,.4,.1],[.1,.3,.6]],[0,1,2],['Healthy','Fever']);print('viterbi HF',[[r(x,5) for x in row] for row in d],p)
print('--- P07');print('1.b',[r(x) for x in ig([('Sunny','No'),('Sunny','Yes'),('Overcast','Yes'),('Rain','Yes')],0)])
print('--- P08');ds=[('Sunny','Hot','High','Weak','No'),('Sunny','Hot','High','Strong','No'),('Overcast','Hot','High','Weak','Yes'),('Rain','Mild','High','Weak','Yes'),('Rain','Cool','Normal','Weak','Yes'),('Rain','Cool','Normal','Strong','No'),('Overcast','Cool','Normal','Strong','Yes'),('Sunny','Mild','High','Weak','No'),('Sunny','Cool','Normal','Weak','Yes'),('Rain','Mild','Normal','Weak','Yes')]
print('H',r(ig(ds,0)[0]),[ (n,r(ig(ds,i)[1])) for i,n in enumerate(['Outlook','Temp','Humidity','Wind'])])
sun=[x for x in ds if x[0]=='Sunny'];rain=[x for x in ds if x[0]=='Rain']
print('sunny',[(n,r(ig(sun,i)[1])) for i,n in [(1,'Temp'),(2,'Hum'),(3,'Wind')]],'rain',[(n,r(ig(rain,i)[1])) for i,n in [(1,'Temp'),(2,'Hum'),(3,'Wind')]])
print('smoker|cough',r(.24/.38))
print('--- P09');d9=[('Sunny','Hot','High','Weak','No'),('Sunny','Hot','High','Strong','No'),('Overcast','Hot','High','Weak','Yes'),('Rain','Mild','High','Weak','Yes'),('Rain','Cool','Normal','Weak','Yes'),('Rain','Cool','Normal','Strong','No'),('Overcast','Cool','Normal','Strong','Yes'),('Sunny','Mild','High','Weak','No')]
print('H',r(ig(d9,0)[0]),[(n,r(ig(d9,i)[1])) for i,n in enumerate(['Outlook','Temp','Humidity','Wind'])])
r_=[x for x in d9 if x[0]=='Rain'];print('rain level2',[(n,r(ig(r_,i)[1])) for i,n in [(1,'Temp'),(2,'Hum'),(3,'Wind')]])
xx=np.array([1,2.]);w=np.array([.5,-.5]);p=sig(w@xx);g=(p-1)*xx;print('LR p',r(p),'w',[r(v) for v in w-.1*g],'b',r(-.1*(p-1)))
print('relu net: yhat',.6*.8,'L',r(.5*(4-.48)**2),'dw2',r(-3.52*.8),'dw1',r(-3.52*.6*2),'w2',r(.6+.1*3.52*.8),'w1',r(.4+.1*3.52*.6*2))
print('SVM dual max 2a-a^2 at a=1')
print('NB 3.c');no=.5*((1+1)/(3+3))*((3+1)/(3+2));ye=.5*((1+1)/(2+3))*((1+1)/(2+2));print(r(no,4),r(ye,4),'post No',r(no/(no+ye)))
print('--- P10');print('mle',np.mean([2,4,6,8,10]),'kmeans 1D','C1',np.mean([1,3]),'C2',np.mean([5,7,9]));print('rnn',.5**9,2**9);print('gan',r(-math.log(.9)-math.log(1-.3)),r(-math.log(.3)),r(math.log(1-.3)))
print('cnn',(3*3*3+1)*16)
print('--- P11');d11=[('low','low',2,'no','yes'),('low','medium',4,'yes','no'),('low','low',4,'no','yes'),('low','high',4,'no','no'),('medium','medium',4,'no','no'),('medium','medium',4,'yes','yes'),('medium','high',2,'yes','no'),('medium','high',5,'no','yes'),('high','medium',4,'yes','yes'),('high','high',2,'yes','no'),('high','high',5,'yes','yes')]
print('H',r(ig(d11,0)[0]),[(i+1,r(ig(d11,i)[1])) for i in range(4)])
print('bayes cancer',r(.98*.008/(.98*.008+.03*.992)))
I=np.array([[1,2,0,1],[3,1,2,0],[1,1,0,2],[2,3,1,1]]);F=np.array([[1,0],[0,-1]]);O=np.array([[ (I[i:i+2,j:j+2]*F).sum() for j in range(3)] for i in range(3)]);print('conv O',O.tolist(),'maxpool 2x2 s2 on 3x3 ->',O[:2,:2].max())
print('--- P12');d12=[('High','Yes',1,23,'Yes'),('Low','No',2,45,'No'),('Medium','Yes',3,30,'Yes'),('Medium','No',1,35,'No'),('High','Yes',2,40,'Yes'),('Low','Yes',3,50,'No'),('High','No',2,20,'Yes'),('Medium','No',1,25,'No')]
print('H',r(ig(d12,0)[0]),[(n,r(ig(d12,i)[1])) for i,n in enumerate('ABC')])
for t in [(23+25)/2,(25+30)/2,(35+40)/2,(40+45)/2,(45+50)/2,(30+35)/2]:
    lo=[x for x in d12 if x[3]<=t];hi=[x for x in d12 if x[3]>t]
    from collections import Counter
    g=H(4,4)-sum(len(s)/8*H(*Counter(y[4] for y in s).values()) for s in (lo,hi) if s);print('D<=',t,r(g))
print('conf',r(70/90),r(70/100),r(2*70/(140+20+30)),r(80/100))
pts={'A':(2,3,0),'B':(3,3,0),'C':(6,6,1),'D':(8,8,1),'E':(3,4,0)};print({k:r(math.dist(v[:2],(4,4))) for k,v in pts.items()})
vocab=set('free offer click now limited time for discount meeting schedule update project deadline extended important'.split());V=len(vocab)
sp=['free offer click now','limited time offer','click now for discount'];ns=['meeting schedule update','project deadline extended','important project meeting']
def nb(docs,w):
    toks=' '.join(docs).split();return [(toks.count(x)+1)/(len(toks)+V) for x in w]
q='free project meeting'.split();s=.5*np.prod(nb(sp,q));n=.5*np.prod(nb(ns,q));print('NB spam V',V,r(s,8),r(n,8),'post spam',r(s/(s+n)))
d,p=viterbi([2/3,1/3],[[.8,.2],[.4,.6]],[[.8,.2],[.4,.6]],[0,0,1,1,1,0],['Sunny','Rainy']);print('viterbi 12',[[r(x,6) for x in row] for row in d],p)
print('--- P13');d13=[('Low',True,False),('Low',True,True),('High',True,True),('Medium',False,False),('Medium',True,True),('High',False,True),('Low',False,False),('Medium',False,True)]
print('H',r(ig(d13,0)[0]),'grade',r(ig(d13,0)[1]),'studied',r(ig(d13,1)[1]))
q=(2,3);g=[((4,2),'No'),((5,5),'Yes'),((6,9),'Yes'),((1,2),'No'),((7,7),'Yes'),((6,1),'No'),((2,8),'Yes')];print('kNN',sorted([(r(math.dist(p,q),2),c) for p,c in g])[:4])
x1,x2=.2,.6;h3=sig(x1*.4+x2*.6);h4=sig(x1*.2+x2*.8);o=sig(h3*.1+h4*.4);do=(o-.5)*o*(1-o);print('ANN13 h3,h4,o',r(h3),r(h4),r(o),'do',r(do,6),'w35',r(.1-.1*do*h3,4),'w45',r(.4-.1*do*h4,4))
d,p=viterbi([.6,.4],[[.1,.9],[.4,.6]],[[.2,.8],[.3,.7]],[1,0,0],['A','B']);print('viterbi 13',[[r(x,5) for x in row] for row in d],p)
P={'A':(1,1),'B':(1.5,1.5),'C':(5,5),'D':(3,4),'E':(4,4)};print('agglo13',sorted((r(math.dist(P[a],P[b]),2),a,b) for a,b in itertools.combinations(P,2))[:4])
print('--- P14');print('conf',r(1210/1300),r(350/390),r(860/900),r(700/790))
d14=[('T','T',1.0,'P'),('T','T',6.0,'P'),('T','F',5.0,'N'),('F','F',4.0,'P'),('F','T',7.0,'N'),('F','T',3.0,'N'),('F','F',8.0,'N'),('T','F',7.0,'P'),('F','T',5.0,'N')]
print('H',r(ig(d14,0,3)[0]),'f1',r(ig(d14,0,3)[1]),'f2',r(ig(d14,1,3)[1]))
tr=[('the movie has no plot','-'),('honestly pretty boring','-'),('pretty interesting movie','+')];Vs=set(' '.join(a for a,_ in tr).split()+['enjoyable']);V=len(Vs)
print('V',V);sc={}
for c in '+-':
    toks=' '.join(a for a,b in tr if b==c).split();pr=sum(1 for _,b in tr if b==c)/3
    sc[c]=pr*np.prod([(toks.count(w)+1)/(len(toks)+V) for w in 'pretty enjoyable plot'.split()])
print('NB14',{k:r(v,6) for k,v in sc.items()})
f=lambda x:(x[0]+x[1])-(x[2]+x[3])+(x[4]+x[5])-(x[6]+x[7])
pop=[[6,5,4,1,3,5,3,2],[8,7,1,2,6,6,0,1],[2,3,9,2,1,2,8,5],[4,1,8,5,2,0,9,4]];print('GA fit',[f(x) for x in pop])
print('Leena (i)',r(.6*.1*.2*.2,5))
print('lagrange rect: x=y=5 area 25')
print('--- P15');print('svm w=(1,0) b=-2')
