window.PH={
 Q:(l,m,t)=>`<div class="q"><b class="h">${l}</b>${t}${m?` <span class="small">(${m})</span>`:''}</div>`,
 S:x=>`<div class="step">${x}</div>`,A:x=>`<div class="ans">${x}</div>`,W:x=>`<div class="why">${x}</div>`,T:x=>`<div class="trap">${x}</div>`,
 M:x=>`<div class="mem">${x}</div>`,P:x=>`<p>${x}</p>`,L:a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,
 K:(id,t)=>`<a href="#${id}">${t}</a>`,
 OUT:'<span class="vt">outside your 4-unit notes: short answer</span>',
 note:x=>`<p class="small">${x}</p>`
};
