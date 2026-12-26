import './style.css';
import {createClient} from '@supabase/supabase-js';

const $=s=>document.querySelector(s),ic=n=>`<svg class="i"><use href="#${n}"/></svg>`;
const K={monthly:{n:'اشتراك شهري',c:'sub',i:'calm'},weekly:{n:'اشتراك أسبوعي',c:'sub',i:'calw'},daily:{n:'اشتراك يومي',c:'sub',i:'sun'},student:{n:'بطاقة خصم طالب',c:'disc',i:'grad'},senior:{n:'بطاقة خصم كبار السن',c:'disc',i:'elder'},special:{n:'بطاقة خصم احتياجات خاصة',c:'disc',i:'access'}},KS=Object.keys(K),PS=10;
/* theme */
function theme(t,save){document.documentElement.dataset.theme=t;$('#thm').innerHTML=ic(t=='dark'?'sun':'moon');$('#thm').setAttribute('aria-label',t=='dark'?'التبديل إلى الوضع الفاتح':'التبديل إلى الوضع الداكن');if(save)try{localStorage.setItem('th',t)}catch(e){}}
theme(document.documentElement.dataset.theme);$('#thm').onclick=()=>theme(document.documentElement.dataset.theme=='dark'?'light':'dark',1);
/* ===== Supabase ===== */
const sb=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_ANON_KEY);
const DOMAIN='@qassimbus.app';   // اسم المستخدم يتحول داخليًا إلى بريد (لا يُرسل أي بريد فعلي)
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
const toUI=r=>({id:r.id,ph:r.phone,cd:r.card,kd:r.kind,ty:K[r.kind]?K[r.kind].c:'sub',bal:Number(r.balance||0),last:r.last_used||'',st:r.status,rel:r.released_at||'',pf:r.proof_url||''});
const errMsg=e=>e&&e.code=='23505'?'رقم البطاقة مسجّل مسبقًا.':e&&e.code=='42501'?'ليس لديك صلاحية لهذه العملية.':'تعذّر تنفيذ العملية، حاول مرة أخرى.';
async function loadAll(){const rows=[];for(let from=0;;from+=1000){const{data,error}=await sb.from('customers').select('*').order('id').range(from,from+999);if(error)throw error;rows.push(...data);if(data.length<1000)break}D=rows.map(toUI)}
let D=[];
let S={t:'blocked',y:'all',k:'all',q:'',sk:'id',sd:1,pg:1,dr:null},tt,del=null,ed=null,adm=false;
const fd=(d,o={day:'numeric',month:'long'})=>new Date(d+'T00:00').toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',o);
const fp=p=>p,fc=c=>c,fdn=d=>d?d.split('-').reverse().join('.'):'—';
const ar=(n,a,b,c,d)=>n==1?a:n==2?b:n<=10?n+' '+c:n+' '+d;
const rel=d=>{const n=Math.round((new Date(new Date().toISOString().slice(0,10)+'T00:00')-new Date(d+'T00:00'))/864e5);if(n<1)return 'اليوم';if(n<30)return 'منذ '+ar(n,'يوم','يومين','أيام','يومًا');if(n<365)return 'منذ '+ar(Math.floor(n/30),'شهر','شهرين','أشهر','شهرًا');return 'منذ '+ar(Math.floor(n/365),'سنة','سنتين','سنوات','سنة')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),PF=(d,c,l)=>/^https?:\/\//i.test(d.pf||'')?`<a class="${c}" href="${esc(d.pf)}" target="_blank" rel="noopener noreferrer">${ic('link')}${l}</a>`:`<button class="${c}" type="button" disabled>${ic('link')}${l}</button>`;
const CP=ph=>`<button class="cp" type="button" data-cp="${ph}" aria-label="نسخ رقم الهاتف" title="نسخ الرقم">${ic('copy')}</button>`;
const mh=n=>`<b class="bl">${n.toLocaleString('en',{minimumFractionDigits:2,maximumFractionDigits:2})}</b> ر.س`,bar=()=>'';
function toast(m,u){$('#tm').textContent=m;$('#undo').hidden=!u;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('on'),u?6000:2600)}
function count(el,to){if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=to.toLocaleString('en');return}const s=performance.now();(function f(n){const p=Math.min(1,(n-s)/700);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en');if(p<1)requestAnimationFrame(f)})(s)}
function stats(anim){const b=D.filter(d=>d.st=='blocked'),v=[b.length,b.filter(d=>d.ty=='sub').length,b.filter(d=>d.ty=='disc').length];['s0','s1','s2'].forEach((id,i)=>anim?count($('#'+id),v[i]):$('#'+id).textContent=v[i].toLocaleString('en'));$('#s3').textContent=b.length?fdn(b.map(d=>d.last).sort().pop()):'—';$('#c1').textContent=b.length;$('#c2').textContent=D.length-b.length}
/* table head */
const COLS=[['ph','phone','رقم الهاتف'],['cd','card','رقم البطاقة'],['kd','ticket','نوع البطاقة'],['bal','wallet','الرصيد'],['last','cal','آخر استعمال'],['st','shield','الحالة'],['rel','cal','تاريخ فك الحظر']];
let tc='';function thead(){const rl=S.t=='released',cs=COLS.filter(c=>rl?['ph','cd','kd','st','rel'].includes(c[0]):c[0]!='rel');$('#th').innerHTML='<th class="n" style="width:56px">#</th>'+cs.map(c=>`<th data-k="${c[0]}"><button class="sb" type="button" data-s="${c[0]}">${ic(c[1])}${c[2]}<span class="sa"></span></button></th>`).join('')+(rl?'':'<th class="n">الدليل</th>')+'<th class="n" data-a>إجراءات</th>'}
const val={id:d=>d.id,rel:d=>d.rel,ph:d=>d.ph,cd:d=>d.cd,kd:d=>KS.indexOf(d.kd),bal:d=>d.bal,last:d=>d.last,st:d=>d.st};
function sync(){[...$('#tabs').children].forEach(b=>b.classList.toggle('on',b.dataset.t==S.t));[...$('#types').children].forEach(b=>b.classList.toggle('on',b.dataset.y==S.y));$('#ks').value=S.k;
 const m={'id1':'list','last-1':'new','last1':'old','bal-1':'bal','bal1':'balasc'};$('#so').value=m[S.sk+S.sd]||'custom';
 document.querySelectorAll('#th th[data-k]').forEach(th=>{const on=th.dataset.k==S.sk;th.classList.toggle('on',on);th.setAttribute('aria-sort',on?(S.sd>0?'ascending':'descending'):'none');th.querySelector('.sa').innerHTML=ic(on?(S.sd>0?'su':'sdn'):'sn')});
 document.querySelectorAll('#listStats .stat').forEach(b=>{const f=b.dataset.f;b.classList.toggle('on',S.t=='blocked'&&((f=='all'&&S.y=='all'&&S.k=='all'&&S.sk=='last'&&S.sd<0&&false)||(f=='sub'&&S.y=='sub')||(f=='disc'&&S.y=='disc')||(f=='new'&&S.sk=='last'&&S.sd<0&&S.y=='all'&&S.k=='all'&&S.q==''&&false)))});
 $('#clr').hidden=!(S.y!='all'||S.k!='all'||S.q||S.dr);const dc=$('#drc');dc.hidden=!(S.dr&&S.t=='blocked');if(S.dr)dc.querySelector('span').textContent='آخر استعمال: '+S.dr.label;document.querySelectorAll('#so option').forEach(o=>o.disabled=S.t=='released'&&['new','old','bal','balasc'].includes(o.value))}
function render(){
 const base=D.filter(d=>d.st==S.t&&(!S.q||d.ph.includes(S.q)||d.cd.includes(S.q))&&(S.t!='blocked'||!S.dr||(d.last>=(S.dr.from||'')&&d.last<=(S.dr.to||'9999-12-31'))));
 $('#n0').textContent=base.length;$('#n1').textContent=base.filter(d=>d.ty=='sub').length;$('#n2').textContent=base.filter(d=>d.ty=='disc').length;
 document.querySelectorAll('#ks option').forEach(o=>{if(o.value=='all')return;o.dataset.l=o.dataset.l||o.textContent;o.textContent=o.dataset.l+' ('+base.filter(d=>d.kd==o.value).length+')'});
 let r=base.filter(d=>(S.y=='all'||d.ty==S.y)&&(S.k=='all'||d.kd==S.k));
 r.sort((a,b)=>{const x=val[S.sk](a),y=val[S.sk](b);return(x>y?1:x<y?-1:0)*S.sd||b.id-a.id});
 const pages=1;S.pg=1;const p=r,rl=S.t=='released';if(tc!=S.t){thead();tc=S.t}$('.tw table').style.minWidth=rl?'620px':'';
 const A=d=>`<button class="ibn" type="button" data-ed="${d.id}" title="تعديل" aria-label="تعديل">${ic('pen')}</button>${d.st=='blocked'?`<button class="ibn" type="button" data-un="${d.id}" title="فك الحظر" aria-label="فك الحظر">${ic('unlock')}</button>`:''}<button class="ibn dg" type="button" data-dl="${d.id}" title="حذف" aria-label="حذف">${ic('trash')}</button>`;
 const st=d=>`<span class="chip ${d.st=='blocked'?'c1':'c3'}">${d.st=='blocked'?'محظور':'تم فك الحظر'}</span>`;
 const AM=d=>A(d).replace(/class="ibn( dg)?"/g,'class="ibn$1" style="width:44px;height:44px"');
 $('#tb').innerHTML=p.map((d,i)=>`<tr data-id="${d.id}" tabindex="0"><td class="no2">${i+1}</td><td class="ph2"><span class="cpw"><span class="ltr">${fp(d.ph)}</span>${CP(d.ph)}</span></td><td class="mu"><span class="ltr">${fc(d.cd)}</span></td><td><div class="ct"><span class="ic ${d.ty}">${ic(K[d.kd].i)}</span>${K[d.kd].n}</div></td>${rl?`<td>${st(d)}</td><td>${d.rel?`${fdn(d.rel)}<div class="sm">${rel(d.rel)}</div>`:'—'}</td>`:`<td>${mh(d.bal)}</td><td>${fdn(d.last)}<div class="sm">${rel(d.last)}</div></td><td>${st(d)}</td><td>${PF(d,'pb','عرض الدليل')}</td>`}<td class="act" data-a>${A(d)}</td></tr>`).join('')||`<tr><td colspan="10" class="emp"><div class="ic">${ic('sx')}</div><b>لا توجد نتائج</b><div>جرّب رقمًا آخر أو غيّر التصفية.</div></td></tr>`;
 $('#cards').innerHTML=p.map((d,i)=>`<article class="cd" data-id="${d.id}"><header><span class="chip kch ${d.ty}">${K[d.kd].n}</span><span style="display:flex;gap:10px;align-items:center">${st(d)}<span class="no">#${i+1}</span></span></header><div class="tg"><div class="tl"><div class="lb">${ic('phone')}رقم الهاتف</div><div class="v cpw" style="justify-content:center"><span>${d.ph}</span>${CP(d.ph)}</div></div><div class="tl"><div class="lb">${ic('card')}رقم البطاقة</div><div class="v mu">${d.cd}</div></div>${rl?`<div class="tl f"><div class="lb">${ic('cal')}تاريخ فك الحظر</div><div class="v">${d.rel?fdn(d.rel):'—'}</div>${d.rel?`<div class="sm">${rel(d.rel)}</div>`:''}</div><div class="tl f" data-a><div class="ac">${AM(d)}</div></div>`:`<div class="tl"><div class="lb">${ic('wallet')}الرصيد</div><div>${mh(d.bal)}</div></div><div class="tl"><div class="lb">${ic('cal')}آخر استعمال</div><div class="v">${fdn(d.last)}</div><div class="sm">${rel(d.last)}</div></div><div class="tl f"><div class="lb">${ic('folder')}الدليل</div><div class="ac">${PF(d,'btn','فتح الدليل')}<span data-a style="display:contents">${AM(d)}</span></div></div>`}</div></article>`).join('')||`<div class="emp"><div class="ic">${ic('sx')}</div><b>لا توجد نتائج</b><div>جرّب رقمًا آخر أو غيّر التصفية.</div></div>`;
 $('#rc').textContent=r.length+' نتيجة';
 $('#info').textContent=r.length?`إجمالي ${r.length} بطاقة`:'';
 let h='';if(pages>1){h=`<button class="pg" data-pg="${S.pg-1}" ${S.pg<2?'disabled':''}>السابق</button>`;for(let i=1;i<=pages;i++){if(i==1||i==pages||Math.abs(i-S.pg)<=1)h+=`<button class="pg ${i==S.pg?'on':''}" data-pg="${i}">${i}</button>`;else if(Math.abs(i-S.pg)==2)h+='<span>…</span>'}h+=`<button class="pg" data-pg="${S.pg+1}" ${S.pg>=pages?'disabled':''}>التالي</button>`}
 $('#pgs').innerHTML=h;sync();if(!$('#dash').hidden)dash();fabUpd()}
function showNew(id){Object.assign(S,{t:'blocked',y:'all',k:'all',q:'',dr:null,sk:'id',sd:1,pg:1});$('#q').value='';render();requestAnimationFrame(()=>{const r=document.querySelector((innerWidth>860?'#tb tr':'#cards .cd')+'[data-id="'+id+'"]');if(r){r.scrollIntoView({block:'center',behavior:smooth()});r.classList.add('flash');setTimeout(()=>r.classList.remove('flash'),2400)}})}
function go(o){Object.assign(S,o,{pg:1});if(S.t=='released'&&!['id','ph','cd','kd','st','rel'].includes(S.sk)){S.sk='id';S.sd=1}render()}
/* events: sorting, filters */
$('#th').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;go(S.sk==k?{sd:-S.sd}:{sk:k,sd:(k=='last'||k=='bal'||k=='rel')?-1:1})};
$('#so').onchange=e=>go({list:{sk:'id',sd:1},new:{sk:'last',sd:-1},old:{sk:'last',sd:1},bal:{sk:'bal',sd:-1},balasc:{sk:'bal',sd:1}}[e.target.value]);
$('#ks').onchange=e=>go({k:e.target.value,y:'all'});
$('#tabs').onclick=e=>{const b=e.target.closest('button');b&&go({t:b.dataset.t})};
$('#types').onclick=e=>{const b=e.target.closest('button');b&&go({y:b.dataset.y,k:'all'})};
$('#q').oninput=e=>go({q:e.target.value.replace(/\D/g,'').replace(/^05/,'9665')});
$('#clr').onclick=()=>{$('#q').value='';go({y:'all',k:'all',q:'',dr:null})};$('#drc').onclick=()=>go({dr:null});
$('#pgs').onclick=e=>{const b=e.target.closest('[data-pg]');if(b&&!b.disabled){S.pg=+b.dataset.pg;render();$('#th').scrollIntoView({block:'center',behavior:'smooth'})}};
document.querySelector('#listStats').onclick=e=>{const b=e.target.closest('.stat');if(!b)return;const f=b.dataset.f;go(f=='new'?{t:'blocked',y:'all',k:'all',sk:'last',sd:-1}:{t:'blocked',y:f=='all'?'all':f,k:'all'});document.querySelector('.pn').scrollIntoView({behavior:'smooth',block:'start'})};
/* drawer */
function open(id){const d=D.find(x=>x.id==id),b=d.st=='blocked';
 if(!b){$('#dr').innerHTML=`<div class="dh"><div><h3 class="cpw"><span class="ltr">${fp(d.ph)}</span>${CP(d.ph)}</h3><div style="margin-top:6px"><span class="chip kch ${d.ty}">${K[d.kd].n}</span></div></div><button class="x" data-close type="button" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="db"><dl><dt>${ic(K[d.kd].i)}نوع البطاقة</dt><dd>${K[d.kd].n}</dd><dt>${ic('phone')}رقم الهاتف</dt><dd><span class="ltr">${fp(d.ph)}</span></dd><dt>${ic('card')}رقم البطاقة</dt><dd><span class="ltr">${fc(d.cd)}</span></dd><dt>${ic('shield')}الحالة</dt><dd><span class="chip c3">تم فك الحظر</span></dd><dt>${ic('cal')}تاريخ فك الحظر</dt><dd>${d.rel?fdn(d.rel):'—'}</dd></dl></div>
 <div class="df"><button class="btn o" data-ed="${d.id}" data-a type="button">${ic('pen')}تعديل</button><button class="btn o" data-dl="${d.id}" data-a type="button" style="color:var(--red)">${ic('trash')}حذف</button><button class="btn o" data-close type="button">إغلاق</button></div>`;
 $('#dr').classList.add('on');$('#ov').classList.add('on');return}
 $('#dr').innerHTML=`<div class="dh"><div><h3 class="cpw"><span class="ltr">${fp(d.ph)}</span>${CP(d.ph)}</h3><div style="margin-top:6px"><span class="chip ${b?'c1':'c3'}">${b?'محظور':'تم فك الحظر'}</span></div></div><button class="x" data-close type="button" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="db"><div class="bal"><div><small>الرصيد الحالي</small><b>${d.bal.toFixed(2)} ر.س</b></div><div style="text-align:end"><small>${d.ty=='sub'?'اشتراك':'بطاقة خصم'}</small><b style="font-size:16px;display:flex;gap:8px;align-items:center;justify-content:flex-end">${K[d.kd].n}${ic(K[d.kd].i)}</b></div></div>
 <dl><dt>${ic('card')}رقم البطاقة</dt><dd><span class="ltr">${fc(d.cd)}</span></dd><dt>${ic('cal')}آخر استعمال</dt><dd>${fdn(d.last)}</dd></dl>
 <div style="margin-top:16px">${PF(d,'btn o w100','عرض الدليل')}</div></div>
 <div class="df">${b?`<button class="btn" data-un="${d.id}" data-a type="button">${ic('unlock')}فك الحظر</button>`:''}<button class="btn o" data-ed="${d.id}" data-a type="button">${ic('pen')}تعديل</button><button class="btn o" data-dl="${d.id}" data-a type="button" style="color:var(--red)">${ic('trash')}حذف</button><button class="btn o" data-close type="button">إغلاق</button></div>`;
 $('#dr').classList.add('on');$('#ov').classList.add('on')}
function close(){['dr','md','cf','ov'].forEach(i=>$('#'+i).classList.remove('on'))}
$('#tb').onclick=e=>{if(e.target.closest('button,a'))return;const t=e.target.closest('tr[data-id]');t&&open(t.dataset.id)};
$('#tb').onkeydown=e=>{if(e.key=='Enter'&&!e.target.closest('button,a')){const t=e.target.closest('tr[data-id]');t&&open(t.dataset.id)}};
$('#cards').onclick=e=>{if(e.target.closest('button,a'))return;const c=e.target.closest('.cd');c&&open(c.dataset.id)};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-close]')||e.target.id=='ov'){close();return}
 const g=a=>{const b=e.target.closest(a);return b&&!b.disabled?+b.dataset[a.slice(6,-1)]||b:null};
 let b;
 if(!adm)return;
 if(b=e.target.closest('[data-ed]')){close();openM(D.find(x=>x.id==b.dataset.ed));return}
 if(b=e.target.closest('[data-un]')){const d=D.find(x=>x.id==b.dataset.un),r=day(0);close();sb.from('customers').update({status:'released',released_at:r}).eq('id',d.id).then(({error})=>{if(error)return toast(errMsg(error));d.st='released';d.rel=r;stats();render();toast('تم فك الحظر عن '+d.ph)});return}
 if(b=e.target.closest('[data-dl]')){const d=D.find(x=>x.id==b.dataset.dl);del=d;$('#cft').textContent='سيتم حذف بيانات '+fp(d.ph)+' نهائيًا من القائمة.';close();$('#cf').classList.add('on');$('#ov').classList.add('on')}
});
async function copyText(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}
document.addEventListener('click',async e=>{const c=e.target.closest('[data-cp]');if(!c)return;e.stopPropagation();const ok=await copyText(c.dataset.cp);toast(ok?'تم نسخ الرقم '+c.dataset.cp:'تعذّر النسخ، انسخي الرقم يدويًا');if(ok){c.classList.add('ok');setTimeout(()=>c.classList.remove('ok'),1200)}},true);
$('#cfn').onclick=close;
$('#cfy').onclick=async()=>{const d=del,btn=$('#cfy');btn.disabled=true;const{error}=await sb.from('customers').delete().eq('id',d.id);btn.disabled=false;close();if(error)return toast(errMsg(error));D.splice(D.indexOf(d),1);stats();render();toast('تم حذف العميل',1);
 $('#undo').onclick=async()=>{const{data,error:e2}=await sb.from('customers').insert({phone:d.ph,card:d.cd,kind:d.kd,status:d.st,balance:d.st=='blocked'?d.bal:null,last_used:d.last||null,proof_url:d.pf||null,released_at:d.rel||null}).select().single();if(e2)return toast(errMsg(e2));D.push(toUI(data));stats();render();toast('تم التراجع عن الحذف')}};
document.addEventListener('keydown',e=>{if(e.key=='Escape')close();if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!$('#app').hidden&&!$('#listv').hidden){e.preventDefault();$('#q').focus()}});
/* add / edit */
function kinds(y){$('#kg').innerHTML=Object.entries(K).filter(([k,v])=>v.c==y).map(([k,v],i)=>`<button type="button" data-k="${k}" class="${i?'':'on'}">${ic(v.i)}${v.n}</button>`).join('')}
$('#ft').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('#ft').children].forEach(x=>x.classList.toggle('on',x==b));kinds(b.dataset.y)};
$('#kg').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('#kg').children].forEach(x=>x.classList.toggle('on',x==b))};
function openM(d){ed=d?d.id:null;$('#mt').textContent=d?'تعديل بيانات العميل':'إضافة عميل';$('#mi').innerHTML=`<use href="#${d?'pen':'plus'}"/>`;$('#fst').textContent=d?'حفظ التعديلات':'حفظ العميل';$('#dzw').hidden=!!d;document.querySelectorAll('.rf').forEach(x=>x.hidden=!(d&&d.st=='released'));$('#f7').value=d?(d.rel||''):'';document.querySelectorAll('.bf').forEach(x=>x.hidden=!!(d&&d.st=='released'));
 $('#f1').value=d?d.ph:'';$('#f2').value=d?d.cd:'';$('#f3').value=d?d.bal:'';$('#f4').value=d?d.last:day(0);$('#f6').value=d?d.pf:'';['e1','e2'].forEach(i=>$('#'+i).textContent='');['h1','h2'].forEach(i=>$('#'+i).classList.remove('bad'));
 const y=d?d.ty:'sub';[...$('#ft').children].forEach(x=>x.classList.toggle('on',x.dataset.y==y));kinds(y);if(d)[...$('#kg').children].forEach(x=>x.classList.toggle('on',x.dataset.k==d.kd));
 $('#md').classList.add('on');$('#ov').classList.add('on');$('#f1').focus()}
$('#addb').onclick=()=>openM(null);$('#mx').onclick=$('#fc').onclick=close;
$('#fs').onclick=async()=>{const ph=$('#f1').value.replace(/\s/g,'').replace(/^05/,'9665'),cd=$('#f2').value.replace(/\s/g,'');let ok=true;const bad=(h,e,m)=>{$('#'+h).classList.add('bad');$('#'+e).textContent=m;ok=false};['h1','h2'].forEach(h=>$('#'+h).classList.remove('bad'));['e1','e2'].forEach(h=>$('#'+h).textContent='');
 if(!/^9665\d{8}$/.test(ph))bad('h1','e1','أدخل الرقم بصيغة 9665xxxxxxxx (12 رقمًا)');if(!/^\d{8,16}$/.test(cd))bad('h2','e2','أدخل رقم البطاقة (أرقام فقط)');if(!ok)return;
 const kd=$('#kg .on').dataset.k,bal=parseFloat($('#f3').value)||0,last=$('#f4').value||day(0),pf=$('#f6').value.trim()||null,it=ed&&D.find(x=>x.id==ed),btn=$('#fs');btn.disabled=true;
 const res=it?await sb.from('customers').update(it.st=='released'?{phone:ph,card:cd,kind:kd,released_at:$('#f7').value||null}:{phone:ph,card:cd,kind:kd,balance:bal,last_used:last,proof_url:pf}).eq('id',it.id).select().single()
  :await sb.from('customers').insert({phone:ph,card:cd,kind:kd,status:'blocked',balance:bal,last_used:last,proof_url:pf}).select().single();
 btn.disabled=false;if(res.error)return toast(errMsg(res.error));
 const n=toUI(res.data);if(it)Object.assign(it,n);else D.push(n);
 close();stats();if(it)render();else showNew(n.id);toast(it?'تم حفظ التعديلات':'تمت إضافة العميل')};

/* roles */
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
function fabUpd(){const f=$('#fab');f.hidden=$('#app').hidden||$('#listv').hidden;const y=scrollY,mx=document.documentElement.scrollHeight-innerHeight;$('#goTop').disabled=y<200;$('#goBot').disabled=mx-y<200}
addEventListener('scroll',fabUpd,{passive:true});addEventListener('resize',fabUpd);
$('#goTop').onclick=()=>scrollTo({top:0,behavior:smooth()});$('#goBot').onclick=()=>scrollTo({top:document.documentElement.scrollHeight,behavior:smooth()});
function mode(a){adm=a;if(!a)daily.clear();document.body.classList.toggle('adm',a);$('#role').className='role '+(a?'':'v');$('#rt').textContent=a?'مشرف':'مشاهدة';render()}
function show(login){$('#login').hidden=!login;$('#app').hidden=login;scrollTo(0,0);if(login){$('#pw').value='';$('#le').textContent='';['g1','g2'].forEach(i=>$('#'+i).classList.remove('bad'));$('#un').focus()}fabUpd()}
$('#pweye').onclick=()=>{const p=$('#pw');p.type=p.type=='password'?'text':'password'};
async function enter(session){const role=session.user.app_metadata&&session.user.app_metadata.role;if(role!='admin'&&role!='viewer'){await sb.auth.signOut();throw new Error('noaccess')}await loadAll();mode(role=='admin');show(false);stats(true);view(location.hash=='#payments'?'pay':location.hash=='#dashboard'?'dash':'list')}
async function login(){const u=$('#un').value.trim().toLowerCase(),pw=$('#pw').value;
 const fail=m=>{['g1','g2'].forEach(i=>$('#'+i).classList.add('bad'));$('#le').textContent=m;const l=$('.lc');l.classList.remove('shake');void l.offsetWidth;l.classList.add('shake')};
 if(!u||!pw)return fail('أدخل اسم المستخدم وكلمة المرور.');if(!/^[a-z0-9._-]+$/.test(u))return fail('اسم المستخدم غير صحيح.');
 ['g1','g2'].forEach(i=>$('#'+i).classList.remove('bad'));$('#le').textContent='';$('#lb').disabled=true;$('#lt').textContent='جارٍ الدخول…';
 try{const{data,error}=await sb.auth.signInWithPassword({email:u+DOMAIN,password:pw});if(error)throw error;$('#lt').textContent='جارٍ تحميل البيانات…';await enter(data.session)}
 catch(e){fail(e.message=='noaccess'?'هذا الحساب غير مصرّح له بالدخول.':(e.status==400||/invalid login/i.test(e.message||''))?'اسم المستخدم أو كلمة المرور غير صحيحة.':'تعذّر الاتصال، حاول مرة أخرى.')}
 finally{$('#lb').disabled=false;$('#lt').textContent='دخول'}}
$('#lb').onclick=login;$('#un').onkeydown=$('#pw').onkeydown=e=>{if(e.key=='Enter')login()};
$('#lgo').onclick=async()=>{await sb.auth.signOut();D=[];mode(false);view('list');show(true);$('#un').value=''};
sb.auth.onAuthStateChange(ev=>{if(ev=='SIGNED_OUT'){D=[];mode(false);show(true)}});
/* ===== DASHBOARD: لوحة المؤشرات (بدون أرصدة) ===== */
const KC={monthly:'#0A5F68',weekly:'#2BB3BF',daily:'#8BD3D9',student:'#C9962B',senior:'#E3B54E',special:'#D9622B'};
const DS={per:'all',ty:'all'},DF={k:null,m:null,a:null};let DMS=[],DKN={},DTOT=0,DL={};
const isoL=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const PERL={all:'كل البيانات','6m':'آخر 6 أشهر','1m':'آخر شهر',c:'فترة مخصصة'};
const perLab=()=>{const r=perRange();return DS.per=='c'?`${r.from?fdn(r.from):'البداية'} – ${r.to?fdn(r.to):'اليوم'}`:PERL[DS.per]};
function perRange(){if(DS.per=='all')return{from:'',to:''};if(DS.per=='c'){let f=DS.from||'',e=DS.to||'';if(f&&e&&f>e)[f,e]=[e,f];return{from:f,to:e}}const e=new Date(day(0)+'T00:00'),s=new Date(e);s.setMonth(s.getMonth()-(DS.per=='6m'?6:1));return{from:isoL(s),to:isoL(e)}}
function dash(anim){
 const ft=d=>DS.ty=='all'||d.ty==DS.ty,P=perRange(),inP=d=>(!P.from||d.last>=P.from)&&(!P.to||d.last<=P.to);
 const blockedAll=D.filter(d=>d.st=='blocked'),pb=blockedAll.filter(d=>ft(d)&&inP(d)),r=D.filter(d=>d.st=='released'&&ft(d)&&(DS.per=='all'||(d.rel&&(!P.from||d.rel>=P.from)&&(!P.to||d.rel<=P.to))));
 const age=d=>Math.round((new Date(day(0)+'T00:00')-new Date(d.last+'T00:00'))/864e5),z0=()=>Object.fromEntries(KS.map(k=>[k,0]));
 const L=(d,o)=>d.toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',o),pad=n=>String(n).padStart(2,'0'),iso=(y,m,d)=>`${y}-${pad(m+1)}-${pad(d)}`,span=P.from&&P.to?Math.round((new Date(P.to)-new Date(P.from))/864e5):9999,gran=(DS.per=='1m'||(DS.per=='c'&&span<=45))?'day':'month';
 // buckets
 const ms=[],today=new Date(day(0)+'T00:00');
 if(gran=='month'){const first=pb.length?pb.map(d=>d.last).sort()[0]:day(0),a0=new Date(((DS.per=='6m'||(DS.per=='c'&&P.from))?P.from:first)+'T00:00'),en=(DS.per=='c'&&P.to)?new Date(P.to+'T00:00'):today;let y=a0.getFullYear(),m=a0.getMonth();while(y<en.getFullYear()||(y==en.getFullYear()&&m<=en.getMonth())){const d=new Date(y,m,1);ms.push({key:`${y}-${pad(m+1)}`,y,l:L(d,{month:'short'}),f:L(d,{month:'long',year:'numeric'}),from:iso(y,m,1),to:iso(y,m,new Date(y,m+1,0).getDate())});m++;if(m>11){m=0;y++}}}
 else{const pf=P.from||(pb.length?pb.map(d=>d.last).sort()[0]:day(0)),pt=P.to||day(0);for(let d=new Date(pf+'T00:00');isoL(d)<=pt;d.setDate(d.getDate()+1)){const s=isoL(d);ms.push({key:s,y:L(d,{month:'short'}),l:String(d.getDate()),f:fdn(s),from:s,to:s})}}
 const AB=[['اليوم',0,0,'#0E7C86'],['1–7 أيام',1,7,'#3AA5AE'],['8–30 يومًا',8,30,'#8BD3D9'],['31–90 يومًا',31,90,'#E3B54E'],['أكثر من 90 يومًا',91,null,'#D9622B']];
 const selM=DF.m?ms.find(z=>z.key==DF.m):null,selA=DF.a!=null?AB[DF.a]:null;if(DF.m&&!selM)DF.m=null;
 const fk=d=>!DF.k||d.kd==DF.k,fm=d=>!selM||(d.last>=selM.from&&d.last<=selM.to),fa=d=>{if(!selA)return true;const g=age(d);return g>=selA[1]&&(selA[2]==null||g<=selA[2])};
 const kpiSet=pb.filter(d=>fk(d)&&fm(d)&&fa(d)),chartSet=pb.filter(d=>fk(d)&&fa(d)),donutSet=pb.filter(d=>fm(d)&&fa(d)),ageSet=pb.filter(d=>fk(d)&&fm(d)),matSet=pb.filter(fa);
 const bin=set=>{const o=ms.map(()=>({n:0,k:z0()}));set.forEach(d=>{const i=ms.findIndex(z=>d.last>=z.from&&d.last<=z.to);if(i>=0){o[i].n++;o[i].k[d.kd]++}});return o},cb=bin(chartSet),mb=bin(matSet);
 DMS=ms.map((z,i)=>({...z,n:cb[i].n,k:cb[i].k}));
 const mx=Math.max(1,...cb.map(z=>z.n)),cm=Math.max(1,...mb.flatMap(z=>Object.values(z.k)));
 const kn=KS.map(k=>[k,donutSet.filter(d=>d.kd==k).length]),dtot=donutSet.length||1;DKN=Object.fromEntries(kn);DTOT=donutSet.length;
 const abn=AB.map(x=>ageSet.filter(d=>{const g=age(d);return g>=x[1]&&(x[2]==null||g<=x[2])}).length),atot=ageSet.length||1;
 const rn=KS.map(k=>[k,r.filter(d=>d.kd==k).length]).filter(x=>x[1]),rt=r.length||1;
 const rmm={};r.forEach(d=>{if(d.rel){const k=d.rel.slice(0,7);rmm[k]=(rmm[k]||0)+1}});const rm=Object.keys(rmm).sort().reverse().map(k=>[L(new Date(+k.slice(0,4),+k.slice(5,7)-1,1),{month:'long',year:'numeric'}),rmm[k]]),rmx=Math.max(1,...rm.map(x=>x[1]));
 const latest=kpiSet.length?kpiSet.map(d=>d.last).sort().pop():'',n7=kpiSet.filter(d=>age(d)<=7).length;
 const scoped=DS.per!='all'||DF.m||DF.a,filtered=scoped||DF.k||DS.ty!='all';
 const kp=[['ban','إجمالي المحظورين',kpiSet.length,filtered?`من إجمالي ${blockedAll.length} محظور`:'بطاقة محظورة حاليًا','','hero'],['ok','تم فك الحظر',r.length,(DF.m||DF.a)?'لا يتأثر بتحديد الشهر أو الفترة':Math.round(r.length/(blockedAll.length+r.length||1)*100)+'% من إجمالي البطاقات','var(--ok)',''],['clock','استُعملت آخر 7 أيام',n7,'ضمن التحديد الحالي','var(--acc)',''],['cal','أحدث استعمال مسجّل',latest?fdn(latest):'—',latest?rel(latest):'','var(--gold)','dt']];
 // range for "show in list"
 const rg=[P.from||P.to?{f:P.from,t:P.to,l:perLab()}:null,selM?{f:selM.from,t:selM.to,l:selM.f}:null,selA?{f:selA[2]==null?'':day(selA[2]),t:day(selA[1]),l:selA[0]}:null].filter(Boolean);
 DL={from:rg.map(x=>x.f).filter(Boolean).sort().pop()||'',to:rg.map(x=>x.t).filter(Boolean).sort()[0]||'',label:rg.map(x=>x.l).join(' · '),n:kpiSet.length};
 const CH=(i,h,s)=>`<div class="ch"><span class="chi">${ic(i)}</span><div><h3>${h}</h3><p class="s">${s}</p></div></div>`,tl=n=>n;
 const C=2*Math.PI*62;let off=0;
 const arcs=kn.filter(x=>x[1]).map(([k,n])=>{const len=n/dtot*C,s=`<circle class="${DF.k==k?'sel':''}" r="62" cx="88" cy="88" fill="none" stroke="${KC[k]}" stroke-width="22" stroke-dasharray="${Math.max(len-2,.5)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 88 88)" data-hk="${k}" data-ff="k:${k}"/>`;off+=len;return s}).join('');
 const nsub=kn.filter(x=>K[x[0]].c=='sub').reduce((s,x)=>s+x[1],0),ndis=donutSet.length-nsub;
 const seg=(id,attr,cur,items)=>`<div class="seg" id="${id}">${items.map(([v,l])=>`<button type="button" data-${attr}="${v}" class="${cur==v?'on':''}">${l}</button>`).join('')}</div>`;
 const ctl=`<div class="dctlw"><div class="dctl">${seg('dsp','dsp',DS.per,[['all','الكل'],['6m','6 أشهر'],['1m','شهر'],['c','مخصص']])}${seg('dst','dst',DS.ty,[['all','كل الأنواع'],['sub','اشتراكات'],['disc','بطاقات الخصم']])}</div>${DS.per=='c'?`<div class="dr2"><label class="inp" style="height:40px"><span class="mu">من</span><input type="date" id="dfrom" value="${DS.from||''}" max="${day(0)}"></label><label class="inp" style="height:40px"><span class="mu">إلى</span><input type="date" id="dto" value="${DS.to||''}" max="${day(0)}"></label></div>`:''}</div>`;
 const chips=[DF.k?['k:'+DF.k,K[DF.k].n]:null,selM?['m:'+selM.key,selM.f]:null,selA?['a:'+DF.a,'آخر استعمال: '+selA[0]]:null].filter(Boolean);
 const sel=chips.length?`<div class="dsel"><span class="mu" style="font-size:13px">التحديد:</span>${chips.map(([v,l])=>`<button class="fchip" type="button" data-ff="${v}">${l}<svg class="i"><use href="#x"/></svg></button>`).join('')}<button class="clr2" type="button" data-clr="1">مسح التحديد</button><button class="btn" type="button" data-tolist="1">${ic('card')}عرض ${kpiSet.length} بطاقة في القائمة</button></div>`:`<div class="dsel"><button class="btn o" type="button" data-tolist="1">${ic('card')}عرض ${kpiSet.length} بطاقة في القائمة</button></div>`;
 const rows=[...ms].map((z,i)=>({z,m:mb[i]})).reverse().filter(x=>gran=='month'||x.m.n),mcell=(n,z,k)=>n?`<td class="cl ${DF.m==z.key&&DF.k==k?'sel':''}" data-ff="mk:${z.key}|${k}" style="background:rgba(14,124,134,${(.06+n/cm*.3).toFixed(2)})">${n}</td>`:'<td class="z">—</td>';
 const mtot=KS.map(k=>matSet.filter(d=>d.kd==k).length);
 $('#dash').innerHTML=`<div class="dgrid"><div class="dtop"><div><h2>لوحة المؤشرات</h2><p>${DS.per=='all'?'كل البيانات':DS.per=='c'?'فترة مخصصة: '+perLab():PERL[DS.per]+' (من '+fdn(P.from)+' إلى '+fdn(P.to)+')'} · اضغط على أي عنصر لتصفية باقي اللوحة</p></div>${ctl}</div>${sel}
 <div class="kp">${kp.map(k=>`<div class="kc ${k[5]}" style="--k:${k[4]||'var(--acc)'}"><div class="ic">${ic(k[0])}</div><div><small>${k[1]}</small><b class="${k[5]=='dt'?'dt':''}" ${typeof k[2]=='number'?`data-n="${k[2]}"`:''}>${typeof k[2]=='number'?k[2].toLocaleString('en'):k[2]}</b><em>${k[3]}</em></div></div>`).join('')}</div>
 <div class="g2"><div class="dcard fl">${CH('chart',gran=='day'?'آخر استعمال المحظورين حسب اليوم':'آخر استعمال المحظورين حسب الشهر',`كل عمود ${gran=='day'?'يوم':'شهر'} آخر استعمال، ملوّن بنوع البطاقة. اضغط على عمود لتحديد ${gran=='day'?'اليوم':'الشهر'}`)}<div class="leg">${KS.map(k=>`<span><s style="background:${KC[k]}"></s>${K[k].n}</span>`).join('')}</div><div class="cols ${ms.length>14?'dense':''}">${ms.map((z,i)=>`<div class="col ${selM?(selM.key==z.key?'sel':'dim'):''}" data-i="${i}" tabindex="0" role="button" aria-label="${z.f}: ${cb[i].n}" data-ff="m:${z.key}"><b>${cb[i].n}</b><div class="stkc" style="height:${cb[i].n/mx*68}%">${KS.map(k=>cb[i].k[k]?`<i style="flex:${cb[i].k[k]};background:${KC[k]}"></i>`:'').join('')}</div><span>${z.l}<br>${z.y}</span></div>`).join('')}</div></div>
 <div class="dcard">${CH('ticket','توزيع المحظورين حسب النوع','اضغط على نوع لتحديده وتصفية باقي اللوحة')}<div class="dn ${DF.k?'sel':''}"><svg viewBox="0 0 176 176" role="img" aria-label="توزيع المحظورين حسب نوع البطاقة"><circle r="62" cx="88" cy="88" fill="none" style="stroke:var(--line)" stroke-width="22"/>${arcs}</svg><div class="c" id="dnc"><b>${(DF.k?DKN[DF.k]:donutSet.length).toLocaleString('en')}</b><small>${DF.k?K[DF.k].n:'بطاقة محظورة'}</small></div></div><div class="sub2"><span class="chip kch sub">اشتراكات ${nsub}</span><span class="chip kch disc">بطاقات الخصم ${ndis}</span></div><div class="lgd">${kn.map(([k,n])=>`<button class="lr ${DF.k==k?'sel':''}" type="button" data-hk="${k}" data-ff="k:${k}"><s style="background:${KC[k]}"></s><span>${K[k].n}</span><b>${n}</b><em>${Math.round(n/dtot*100)}%</em></button>`).join('')}</div></div></div>
 <div class="dcard">${CH('calm','تفصيل المحظورين حسب '+(gran=='day'?'اليوم':'الشهر')+' ونوع البطاقة','اضغط على أي خلية لتحديد الشهر والنوع معًا؛ الخلايا الأغمق أعلى عددًا')}<div class="mw"><table class="mt"><thead><tr><th>${gran=='day'?'اليوم':'الشهر'}</th>${KS.map(k=>`<th><span class="th2">${ic(K[k].i)}${K[k].n}</span></th>`).join('')}<th>الإجمالي</th></tr></thead><tbody>${rows.map(({z,m})=>`<tr><td class="${DF.m==z.key?'rsel':''}" data-ff="m:${z.key}" style="cursor:pointer">${gran=='day'?z.f:z.f}</td>${KS.map(k=>mcell(m.k[k],z,k)).join('')}<td><b>${m.n}</b></td></tr>`).join('')||`<tr><td colspan="8" class="mu" style="text-align:center;padding:24px">لا توجد بيانات في هذه الفترة</td></tr>`}</tbody><tfoot><tr><td>الإجمالي</td>${mtot.map(n=>`<td>${n}</td>`).join('')}<td>${matSet.length}</td></tr></tfoot></table></div></div>
 <div class="g2" style="grid-template-columns:1fr 1fr"><div class="dcard">${CH('clock','منذ متى آخر استعمال؟','اضغط على فترة لتحديدها وتصفية باقي اللوحة')}<div class="ab">${AB.map((x,i)=>`<button class="ar rb ${DF.a===i?'sel':''}" type="button" data-ff="a:${i}"><span>${x[0]}</span><div class="tr"><i style="width:${abn[i]/atot*100}%;background:${x[3]}"></i></div><b>${abn[i]}</b><em>${Math.round(abn[i]/atot*100)}%</em></button>`).join('')}</div></div>
 <div class="dcard">${CH('ok','تم فك الحظر حسب الشهر',`إجمالي ${r.length} بطاقة${DS.per=='all'?'':' ضمن الفترة'} · حسب تاريخ فك الحظر`)}<div class="ab">${rm.map(([f,n])=>`<div class="ar"><span>${f}</span><div class="tr"><i style="width:${n/rmx*100}%;background:var(--ok)"></i></div><b>${n}</b><em>${Math.round(n/rt*100)}%</em></div>`).join('')||'<div class="mu">لا توجد بطاقات تم فك الحظر عنها.</div>'}</div><div class="sub2" style="margin-top:16px;justify-content:flex-start">${rn.map(([k,n])=>`<span class="chip kch ${K[k].c}">${K[k].n} ${n}</span>`).join('')}</div></div></div></div></div>`;
 if(anim)document.querySelectorAll('#dash [data-n]').forEach(el=>count(el,+el.dataset.n))}
function dnHover(k){const dn=document.querySelector('#dash .dn');if(!dn)return;dn.classList.toggle('hl',!!k);dn.querySelectorAll('circle[data-hk]').forEach(c=>c.classList.toggle('on',c.dataset.hk==k));document.querySelectorAll('#dash .lr').forEach(c=>c.classList.toggle('on',c.dataset.hk==k));const c=$('#dnc'),kk=k||DF.k;if(c)c.innerHTML=kk?`<b>${DKN[kk]}</b><small>${K[kk].n}</small>`:`<b>${DTOT.toLocaleString('en')}</b><small>بطاقة محظورة</small>`}
function tipShow(col,e){const z=DMS[+col.dataset.i],tp=$('#tip');if(!z)return;tp.innerHTML=`<b>${z.f}</b><div><span>الإجمالي</span><b style="display:inline;margin:0">${z.n}</b></div>`+KS.filter(k=>z.k[k]).map(k=>`<div><span><s style="background:${KC[k]}"></s>${K[k].n}</span><span>${z.k[k]}</span></div>`).join('');tp.hidden=false;const w=tp.offsetWidth,h=tp.offsetHeight;tp.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX-w/2))+'px';tp.style.top=Math.max(8,e.clientY-h-16)+'px'}
$('#dash').addEventListener('mouseover',e=>{const h=e.target.closest('[data-hk]');dnHover(h?h.dataset.hk:null);const c=e.target.closest('.col');if(c)tipShow(c,e);else $('#tip').hidden=true});
$('#dash').addEventListener('mouseleave',()=>{dnHover(null);$('#tip').hidden=true});
$('#dash').addEventListener('mousemove',e=>{const c=e.target.closest('.col');if(c&&!$('#tip').hidden)tipShow(c,e)});
$('#dash').onkeydown=e=>{if(e.key=='Enter'){const g=e.target.closest('.col[data-ff]');if(g)g.click()}};
$('#dash').addEventListener('change',e=>{if(e.target.id=='dfrom'||e.target.id=='dto'){DS.from=$('#dfrom').value;DS.to=$('#dto').value;DF.m=null;dash()}});
function toList(){go({t:'blocked',y:DS.ty,k:DF.k||'all',q:'',sk:'last',sd:-1,dr:(DL.from||DL.to)?{from:DL.from,to:DL.to,label:DL.label}:null});$('#q').value='';$('#tip').hidden=true;view('list')}
$('#dash').onclick=e=>{
 const s=e.target.closest('[data-dsp],[data-dst],[data-clr],[data-tolist]');
 if(s){if(s.dataset.tolist){toList();return}if(s.dataset.dsp){DS.per=s.dataset.dsp;DF.m=null;if(DS.per=='c'&&!DS.from&&!DS.to){DS.from=day(30);DS.to=day(0)}}if(s.dataset.dst){DS.ty=s.dataset.dst;DF.k=null}if(s.dataset.clr){DF.k=DF.m=DF.a=null}$('#tip').hidden=true;dash();return}
 const f=e.target.closest('[data-ff]');if(!f)return;const i=f.dataset.ff.indexOf(':'),t=f.dataset.ff.slice(0,i),v=f.dataset.ff.slice(i+1);
 if(t=='k'){DF.k=DF.k==v?null:v;if(DF.k)DS.ty='all'}
 else if(t=='m')DF.m=DF.m==v?null:v;
 else if(t=='a'){const n=+v;DF.a=DF.a===n?null:n}
 else if(t=='mk'){const[m,k]=v.split('|'),same=DF.m==m&&DF.k==k;DF.m=same?null:m;DF.k=same?null:k;if(DF.k)DS.ty='all'}
 $('#tip').hidden=true;dash()};
function view(v){if(v=='pay'&&!adm)v='list';const dm=v=='dash',pay=v=='pay';document.body.classList.toggle('paying',pay);$('#payments').hidden=!pay;document.body.classList.toggle('dm',dm);$('#listv').hidden=dm||pay;$('#dash').hidden=!dm;[...$('#pgsw').children].forEach(x=>x.classList.toggle('on',x.dataset.v==v));if(dm)dash(true);try{const h=pay?'#payments':dm?'#dashboard':'';if((location.hash||'')!=h)location.hash=h}catch(e){}scrollTo(0,0);fabUpd()}
$('#pgsw').onclick=e=>{const x=e.target.closest('button');x&&view(x.dataset.v)};
addEventListener('hashchange',()=>{if($('#app').hidden)return;let dest=location.hash=='#payments'&&adm?'pay':location.hash=='#dashboard'?'dash':'list';if($('#pgsw .on')?.dataset.v!=dest)view(dest)});
import {setupDaily} from './daily.js'
import './daily.css'
const daily=setupDaily(sb,()=>adm)

mode(false);stats();view('list');$('#login').hidden=true;
(async()=>{const{data:{session}}=await sb.auth.getSession();if(session){try{await enter(session);return}catch(e){}}show(true)})();