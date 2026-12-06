(function(){
const T=window.TOPICS=(window.TOPICS||[]);const UN={1:'Unit 1 · Foundations, trees, metrics, logistic, KNN',2:'Unit 2 · Neural nets, optimisers, SVM',3:'Unit 3 · Ensembles, Bayes, EM, HMM',4:'Unit 4 · Clustering, PCA, RL, CNN, tuning, MLOps',5:'Quick tools',6:'Solved ESA papers (all 15)'};
const key='mlesa.v1';let rev=JSON.parse(localStorage.getItem(key)||'{}');const save=()=>localStorage.setItem(key,JSON.stringify(rev));
const nav=document.getElementById('nav'),main=document.getElementById('main'),qi=document.getElementById('q'),prog=document.getElementById('prog');
function fix(h){return h}
function draw(){
 const q=qi.value.trim().toLowerCase();
 nav.innerHTML='';main.innerHTML='';let done=0;
 for(const u of [1,2,3,4,5,6]){
  const items=T.filter(t=>t.unit===u);if(!items.length)continue;
  const h=document.createElement('h4');h.textContent=UN[u];nav.appendChild(h);
  for(const t of items){
   if(rev[t.id])done++;
   const a=document.createElement('a');a.href='#'+t.id;a.textContent=t.title;if(rev[t.id])a.className='done';a.onclick=()=>nav.classList.remove('open');nav.appendChild(a);
   const text=(t.title+' '+t.tags+' '+t.body.replace(/<[^>]+>/g,' ')).toLowerCase();
   if(q&&!text.includes(q))continue;
   const s=document.createElement('section');s.className='t';s.id=t.id;
   s.innerHTML=`<header><h2>${t.title}</h2><span class="tag u${t.unit<5?t.unit:'x'}">${t.marks||''}</span><label class="rev" onclick="event.stopPropagation()"><input type="checkbox" ${rev[t.id]?'checked':''}> revised</label></header><div class="body ${q||location.hash==='#'+t.id?'':''}">${t.body}</div>`;
   const body=s.querySelector('.body'),hd=s.querySelector('header');
   hd.onclick=()=>body.classList.toggle('hide');
   s.querySelector('input').onchange=e=>{rev[t.id]=e.target.checked;if(!e.target.checked)delete rev[t.id];save();draw();location.hash=t.id};
   main.appendChild(s);
   s.querySelectorAll('.m .mx').forEach(e=>{try{katex.render(e.textContent,e,{displayMode:false,throwOnError:true})}catch(err){e.style.color='red';e.title=err.message}});
   if(t.init)t.init(s);
  }
 }
 prog.textContent=done+' / '+T.length+' revised';
 if(location.hash){const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()}
}
qi.oninput=draw;document.getElementById('menu').onclick=()=>nav.classList.toggle('open');draw();
})();
