const C=require('../calc.js');let bad=0;const eq=(n,a,b,t=1e-4)=>{const ok=JSON.stringify(a)===JSON.stringify(b)||(typeof a==='number'&&Math.abs(a-b)<t);if(!ok){bad++;console.log('FAIL',n,JSON.stringify(a),JSON.stringify(b))}else console.log('ok  ',n)};
eq('metrics',C.metrics(60,40,10,190),{accuracy:.8333,precision:.8571,recall:.6,specificity:.95,f1:.7059});
eq('IG Y',C.ig([4,2],[[2,0],[2,2]]).gain,.2516);eq('IG X',C.ig([4,2],[[3,1],[1,1]]).gain,.0441);eq('gini',C.ig([4,2],[[2,0],[2,2]]).weightedGini,.3333);
const k=C.knn([{x:[1,3],c:'A',t:10},{x:[5,4],c:'B',t:20},{x:[8,6],c:'A',t:15},{x:[4,7],c:'B',t:22},{x:[9,1],c:'A',t:8},{x:[7,2],c:'B',t:18}],[5,5],3,'manhattan');eq('knn cls',k.cls,'B');eq('knn reg',k.reg,19);
const p=C.perceptron([{x:[2,3],y:1},{x:[1,1],y:1},{x:[-1,2],y:-1},{x:[-2,1],y:-1}],1,[0,0],0);eq('perc',[p.w,p.b,p.epochs],[[3,1],0,2]);
const h=C.hmm([.6,.4],[[.7,.3],[.4,.6]],[[.8,.2],[.3,.7]],[0,1,0]);eq('viterbi',[h.path,h.delta[2][0]],[[0,0,0],.037632],1e-6);eq('fwd=bwd',h.forwardP,h.backwardP,1e-12);
const f=C.hmm([.6,.4],[[.7,.3],[.4,.6]],[[.1,.4],[.6,.3]],[0,1]);eq('forward 0.1038',f.forwardP,.1038,1e-9);
const km=C.kmeans([[1,1],[5,5],[2,1],[6,4]],[[1,1],[5,5]],5);eq('kmeans',km.centroids,[[1.5,1],[5.5,4.5]]);
const nb=C.nb([['Kn','S','No'],['Un','L','Yes'],['Un','S','Yes'],['Kn','L','No'],['Un','L','Yes'],['Kn','S','No'],['Un','S','No'],['Un','L','Yes']],['Un','L'],false);eq('nb',nb.Yes.posterior,.9231);
eq('eig',C.eig2(4,2,2,4),{l1:6,l2:2,v1:[.7071,.7071],v2:[.7071,-.7071],varFrac1:.75});
eq('conv',C.conv(32,5,0,1,3,10),{out:'28×28×10',params:760});
process.exit(bad?1:0)
