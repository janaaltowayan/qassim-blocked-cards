// Payment files stay in memory. Only route settings are written to Supabase.
export function setupDaily(sb,isAdmin){
const $=id=>document.getElementById(id)
const template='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'
const names=['طالب','كبار السن','احتياجات خاصة','شهري','يومي','أسبوعي'],types=['Standard Student Card','Standard Senior Citizens','Standard People of','3 Monthly Subscription','1 Daily Subscription','1 Weekly Subscription'].map(x=>'SA Qassim '+x),headers='الكراج|التاريخ والوقت|تاريخ الرحلة|حالة السداد|رقم البطاقة|رقم هاتف المسافر|اسم الطريق|رقم المركبة|السعر|نوع المعاملة|معرف المعاملة|المصدر|رقم الجهاز|الرصيد القديم|مبلغ المعاملة|توازن جديد'.split('|'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),norm=x=>String(x??'').trim().replace(/\s+/g,' '),phone=x=>x.replace(/[^0-9]/g,'').replace(/^00966/,'966').replace(/^0?(5\d{8})$/,'966$1'),fmt=t=>new Date(t).toISOString().slice(0,10),clock=t=>new Date(t).toISOString().slice(11,19)
function time(v){let a=String(v).match(/^(\d+)[.\/-](\d+)[.\/-](\d+)\s+(\d+):(\d+)(?::(\d+))?/);if(!a)return NaN;let [,d,m,y,h,i,s=0]=a;if(d.length==4)[y,d]=[d,y];return Date.UTC(+y,m-1,+d,+h,+i,+s)}
let groups=[],matches=[],view='repeat',p=0,list=[],rev=0
names.concat('أخرى').forEach(x=>$('kind').add(new Option(x,x)))
let report=null, lines={}, directory=new Map()
async function refreshRoutes(){
 const {data,error}=await sb.from('routes').select('*').order('id')
 if(error)throw error
 if(!isAdmin())return
 lines=Object.fromEntries(data.map(r=>[r.id,{out:r.outbound,back:r.inbound,manual:r.manual,on:r.active}]))
}
const BOTH='تحقق بالهاتف والبطاقة', PHONE='تحقق بالهاتف فقط'
async function refreshDirectory(token){
 const index=new Map()
 for(let start=0;;start+=1000){
  const {data,error}=await sb.from('customers').select('id,card,phone,last_used').eq('status','blocked').order('id').range(start,start+999)
  if(error)throw error
  if(token!==rev||!isAdmin())return
  for(const c of data){
   const mobile=phone(String(c.phone||'')),last=c.last_used||'NULL'
   if(!mobile)continue
   const entry=index.get(mobile)||{cards:new Map(),last:'NULL'}
   const card=String(c.card??'').trim()
   if(card&&card!=='-')entry.cards.set(card,last)
   if(entry.last==='NULL'||(last!=='NULL'&&last>entry.last))entry.last=last
   index.set(mobile,entry)


  }
  if(data.length<1000)break
 }
 directory=index
}
async function persist(id,value,insert=false){
 if(!isAdmin())return false
 const table=sb.from('routes')
 const row=value&&{id:+id,outbound:value.out,inbound:value.back,manual:value.manual||null,active:value.on}
 const query=!row?table.delete().eq('id',+id):insert?table.insert(row):table.update(row).eq('id',+id)
 const {error}=await query.select('id').single()
 return !error&&isAdmin()
}
const routeOf=x=>String(Number(x.a[6])||x.a[6].trim()), duration=v=>v.manual||Math.max(v.out,v.back),limitFor=x=>duration(lines[routeOf(x)])
function draw(){
$('schedule').innerHTML='<div class="lineItem cap"><span>المسار</span><span>الذهاب</span><span>العودة</span><span>الحد</span><span>الإجراءات</span></div>'+ (Object.entries(lines).map(([k,v])=>'<div class="lineItem"><b>'+k+'</b><span>'+v.out+'</span><span>'+v.back+'</span><strong>'+(v.on?duration(v):'متوقف')+'</strong><div><button data-route="'+k+'">تعديل</button> <button class="del" data-del="'+k+'">حذف</button></div></div>').join('')||'<p>لا توجد مسارات</p>')
$('editor').hidden=true;$('catalog').hidden=false
}
$('routeSettings').onclick=async()=>{if(!isAdmin())return;try{await refreshRoutes()}catch{alert('تعذّر تحميل المسارات. يرجى التحقق من إعداد جدول المسارات.');return}if(!isAdmin())return;draw();$('routeBox').showModal()}
function edit(k){
let v=lines[k]||{on:true}
$('catalog').hidden=true;$('editor').hidden=false
$('numR').value=k;$('numR').readOnly=!!lines[k]
for(let a of ['out','back','manual'])$(a+'R').value=v[a]||''
$('onR').checked=v.on;$('errR').textContent=''
$('numR').focus()
}
$('schedule').onclick=async e=>{
let {route,del}=e.target.dataset
if(route)edit(route)
if(del&&confirm('حذف المسار '+del+'؟ سيُعاد فحص التقرير دون هذا المسار وستُستعاد الحالات المستبعدة.')){
let next={...lines};delete next[del]
if(!await persist(del,null)){alert('تعذّر حذف المسار');return}
lines=next;draw();if(report)run(...report)
}}
$('newR').onclick=()=>edit('')
$('cancelR').onclick=draw
$('editor').onsubmit=async e=>{
e.preventDefault()
let k=String(+$('numR').value)
if(lines[k]&&!$('numR').readOnly){$('errR').textContent='رقم المسار مستخدم بالفعل.';return}
let next={...lines,[k]:{out:+$('outR').value,back:+$('backR').value,manual:+$('manualR').value,on:$('onR').checked}}
$('commitR').disabled=true
const saved=await persist(k,next[k],!lines[k])
$('commitR').disabled=false
if(!saved){$('errR').textContent='تعذّر الحفظ. يرجى التحقق من رقم المسار والصلاحيات.';return}
lines=next;draw();$('routeBox').close();if(report)run(...report)
}
// تحليل محلي للركوب المسدد وتجميع العمليات حسب العميل والحافلة والمسار
function run(rows,name){
$('contents').replaceChildren();let ticket=++rev,all=[],map=new Map(),b=[],seen=new Set(),bad=0,dup=0
for(let a of rows){if(a[3]!='PAID'||a[9]!='Validation')continue
let [_,dt,,,card,mob,,bus,tariff,,id]=a,t=time(dt),ph=phone(mob),k=types.findIndex((v,i)=>i==2?tariff.toLowerCase().startsWith(v.toLowerCase()):v.toLowerCase()==tariff.toLowerCase())
if(!isFinite(t)||(!ph&&!card)){bad++;continue}if(id&&id!='-'&&seen.has(id)){dup++;continue}seen.add(id)
all.push({a,t,ph,card,bus,k,type:names[k]||'أخرى'})}
all.sort((x,y)=>x.t-y.t)
const blocked=directory
if(ticket!=rev)return
report=rows.length?[rows,name]:null;let g=[],missing=new Set()
for(let x of all){let ref=blocked.get(x.ph),hit=ref?.cards.has(x.card)
if(ref)b.push({r:[x],last:hit?ref.cards.get(x.card):ref.last,match:hit?BOTH:PHONE})
if(x.k<0||!x.bus||x.bus=='-')continue
if(!Object.hasOwn(lines,routeOf(x))){missing.add(routeOf(x)||'غير محدد');continue}
if(!lines[routeOf(x)].on)continue
let key=(x.ph?'p'+x.ph:'c'+x.card)+'|'+x.bus+'|'+routeOf(x),z=map.get(key)
if(!z||x.t-z.r.at(-1).t>limitFor(x)*60000){z={r:[]};map.set(key,z)}
z.r.push(x);if(z.r.length==2)g.push(z)}
let byCustomer=new Map()
for(const z of b){let x=z.r[0],key=x.ph?'p'+x.ph:'c'+x.card
if(!byCustomer.has(key))byCustomer.set(key,{r:[]})
x.match=z.match;x.last=z.last;byCustomer.get(key).r.push(x)}
matches=[...byCustomer.values()]
for(const z of matches){z.last=blocked.get(z.r[0].ph).last;z.match=z.r.every(x=>x.match===BOTH)?BOTH:PHONE}
groups=g; $('filename').textContent=name;$('total').textContent=rows.length;$('paid').textContent=all.length;$('blocked').textContent=matches.length
$('notice').textContent=(rows.length?'تمت المقارنة مع قائمة المحظورين الحالية. ':'')+(bad?'سجلات ناقصة مستبعدة: '+bad:'')+(dup?' • معرّفات معاملات مكررة تم تجاهلها: '+dup:'')
$('notice').hidden=!$('notice').textContent.trim()
$('unknownR').textContent=missing.size?'مسارات خارج فحص التكرار • غير مدرجة في إدارة المسارات  '+[...missing].join('، '):''
switchTo('repeat')}
function elapsed(z){let days=(Date.parse(fmt(z.r.at(-1).t))-Date.parse(z.last))/86400000;return !Number.isFinite(days)?'غير متوفر':days===0?'نفس اليوم':days<0?'أسبق بـ '+(-days)+' يوم':days+' يوم'}
const labels=['الهاتف / البطاقة','الفئة','مرات الاستخدام','آخر استخدام قبل الحظر','أحدث استخدام بالتقرير','الفترة بينهما','المطابقة','المراجعة']
const unique=a=>[...new Set(a)].join('، ')

const icon=id=>'<svg aria-hidden="true" class="i"><use href="#'+id+'"/></svg>'
const heading=(titles,icons)=>'<tr>'+titles.map((t,i)=>'<th scope="col"><span class="dailyTitle">'+(icons[i]?icon(icons[i]):'')+t+'</span></th>').join('')+'</tr>'
const category=rows=>{
 const k=rows[0].k, id=['grad','elder','access','calm','sun','calw'][k]||'ticket'
 return '<span class="ct"><span class="ic '+(k>=0&&k<3?'disc':'sub')+'">'+icon(id)+'</span>'+esc(unique(rows.map(y=>y.type)))+'</span>'
}
const contact=(x,rows,i)=>'<span class="dailyIndex">'+(i+1)+'</span><span class="cpw"><b class="ph2" dir="ltr">'+esc(x.a[5]||'—')+'</b>'+(x.ph?'<button class="cp" type="button" data-cp="'+esc(x.ph)+'" aria-label="نسخ رقم الهاتف">'+icon('copy')+'</button>':'')+'</span>'+[...new Set(rows.map(y=>y.card))].map(card=>'<small class="sm" dir="ltr">'+esc(card)+'</small>').join('')
const dayLabel=d=>d.split('-').reverse().join('.')
const actions=(i,match)=>'<button class="pb" onclick="showCase('+i+')">'+icon('eye')+'التفاصيل</button>'+(match?'<button class="pb" onclick="proofFor('+i+')">'+icon('file')+'تحميل Excel</button>':'<button class="pb exclude" onclick="toggleCase('+i+')">'+icon('x')+'استبعاد</button>')
const repeatLabels=['الهاتف / البطاقة','الفئة','الحافلة','تاريخ الدفع','أوقات الدفع','الفاصل','العمليات','المراجعة']
function customer(z,i){let r=z.r,x=r.at(-1),exact=z.match===BOTH
return '<tr class="customer">'+[contact(x,r,i),category(r),'<strong class="ph2">'+r.length+'</strong>',z.last=='NULL'?'غير متوفر':esc(dayLabel(z.last)),dayLabel(fmt(x.t))+'<small>'+clock(x.t)+'</small>',elapsed(z),'<span class="'+(exact?'chip c3':'chip kch sub')+'">'+esc(z.match)+'</span>',actions(i,true)].map((v,j)=>'<td data-label="'+labels[j]+'">'+v+'</td>').join('')+'</tr>'}
function switchTo(v){view=v;$('search').value=$('kind').value='';p=0;render()}
function render(){
let m=view=='match',a=false,q=$('search').value.trim().toLowerCase(),f=$('kind').value
for(const [id,symbol,total] of [['match','ban',matches.length],['repeat','clock',groups.filter(x=>!x.out).length]]){
 const tab=$(id)
 if(!tab.querySelector('em'))tab.innerHTML=icon(symbol)+tab.textContent+'<em></em>'
 tab.querySelector('em').textContent=total
}
for(let id of ['match','repeat' ])$(id).classList.toggle('on',view==id)
$('count').textContent=groups.filter(x=>!x.out).length
list=(m?matches:groups.filter(x=>!!x.out==a)).filter(z=>z.r.some(x=>(!f||x.type==f)&&[x.card,x.ph,x.bus,x.a[5]].join(' ').toLowerCase().includes(q)))
let n=list.length,N=Math.max(1,Math.ceil(n/10));p=Math.min(p,N-1);$('prev').disabled=!p;$('next').disabled=p+1>=N;$('page').textContent=(p+1)+' / '+N;$('save').disabled=!n||a
$('save').textContent='تحميل Excel';$('payInfo').textContent=m?'التحقق من استخدام العملاء المحظورين':'تكرار الدفع على الحافلة والمسار نفسيهما خلال مدة الرحلة. (يتطلب تقييم الحالة مراجعة وقت الرحلة الفعلي.)'
$('status').textContent=n+(m?' عميل · '+list.reduce((s,z)=>s+z.r.length,0)+' استخدامات':' حالة · '+list.reduce((s,z)=>s+z.r.length,0)+' عملية')
$('head').closest('table').classList.toggle('people',m)
if(m){$('head').innerHTML=heading(labels,['phone','ticket','chart','cal','cal','clock','shield']);$('bodyRows').innerHTML=list.slice(p*10,p*10+10).map((z,i)=>customer(z,p*10+i)).join('')}
else{
$('head').innerHTML=heading(repeatLabels,['phone','ticket','card','cal','clock','clock','chart'])
$('bodyRows').innerHTML=list.slice(p*10,p*10+10).map((z,i)=>{let r=z.r,x=r[0],idx=p*10+i,delta=r.slice(1).map((y,j)=>y.t-r[j].t),min=Math.min(...delta)/1000
return '<tr>'+[contact(x,r,idx),category(r),esc(x.bus)+'<small class="sm">مسار '+esc(routeOf(x))+' · الحد '+limitFor(x)+' د</small>',dayLabel(fmt(x.t)),'<span dir=ltr>'+r.slice(0,3).map(y=>clock(y.t)).join(' · ')+(r.length>3?' …':'')+'</span>','<span class="chip kch disc">'+(r.length>2?'الأقصر ':'')+Math.floor(min/60)+' د '+min%60+' ث</span>',r.length,actions(idx,false)].map((v,j)=>'<td data-label="'+repeatLabels[j]+'">'+v+'</td>').join('')+'</tr>'}).join('')
}
$('empty').hidden=!!n;$('empty').textContent=!+$('total').textContent?'لا يوجد تقرير مرفوع':q||f?'لا توجد نتائج للبحث':m?'لا توجد مطابقات مع القائمة المتاحة':a?'لا توجد حالات مستبعدة':'لا توجد عمليات متكررة تستوفي الشروط'}
window.toggleCase=function toggleCase(i){list[i].out=!list[i].out;render()}
window.showCase=i=>{
const r=list[i].r,m=view==='match'
$('titleCase').textContent=m?'تفاصيل الاستخدام':'تفاصيل الدفع'
const val=f=>[...new Set(r.map(f))].map(v=>'<bdi>'+esc(v||'—')+'</bdi>').join('، ')
const gap=t=>{let a=Math.round(t/1000);return (a>=60?Math.floor(a/60)+' د ':'')+(a%60||a===0?a%60+' ث':'')}
$('contents').innerHTML='<div class="facts">'+[['رقم الهاتف',x=>x.a[5]],['رقم البطاقة',x=>x.card],['الفئة',x=>x.type],['عدد العمليات',()=>String(r.length)]].map(([h,f])=>'<div><small>'+h+'</small><strong>'+val(f)+'</strong></div>').join('')+'</div><div class="ops"><div class="op top"><span>العملية</span><span>تاريخ الدفع</span><span>وقت الدفع</span><span>الحافلة</span><span>المسار</span><span>الفاصل</span><span></span></div>'+r.map((x,n)=>'<details><summary class="op"><b>'+(n+1)+'</b><bdi>'+fmt(x.t)+'</bdi><strong dir=ltr>'+clock(x.t)+'</strong><span>'+esc(x.bus)+'</span><span>'+esc(routeOf(x))+'</span><em>'+(n?gap(x.t-r[n-1].t):'—')+'</em><span class="more">البيانات</span></summary><div class="raw">'+(m?'<div><small>المطابقة</small>'+esc(x.match)+'</div>':'')+headers.map((h,k)=>'<div><small>'+esc(h)+'</small><bdi>'+esc(x.a[k]||'—')+'</bdi></div>').join('')+'</div></details>').join('')+'</div>'
$('detail').showModal();$('detail').scrollTop=0
}
for(let v of ['repeat','match' ])$(v).onclick=()=>switchTo(v)
$('search').oninput=$('kind').onchange=()=>{p=0;render()};$('next').onclick=()=>{p++;render()};$('prev').onclick=()=>{p--;render()}
function clear(){
 directory.clear(); lines={}; $('schedule').replaceChildren()
 $('detail').close()
 $('routeBox').close()
 $('titleCase').textContent=''
 $('payFile').value=''
 run([],'لم يتم اختيار تقرير')
}
$('clearAll').onclick=clear
// Normalize punctuation in column labels only, preserving original payment values.
const headerName = value => norm(value).replace(/[.۔]+$/, '').trim()
$('payFile').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value='';let token=++rev;$('status').textContent='جارٍ تحليل التقرير…'
try{let buf=await f.arrayBuffer();if(token!=rev)return;let w=XLSX.read(buf,{type:'array',cellFormula:false,dateNF:'dd.mm.yyyy hh:mm:ss'}),s=w.Sheets.Card_report||w.Sheets[w.SheetNames[0]],a=XLSX.utils.sheet_to_json(s,{header:1,defval:'',raw:false}),h=a.findIndex(r=>r.map(headerName).includes('رقم البطاقة'));if(h<0)throw Error();let ix=headers.map(v=>a[h].map(headerName).indexOf(v));if(ix.some(x=>x<0)){if(token===rev)$('status').textContent='تعذّر التحليل. الأعمدة الناقصة • '+headers.filter((_,i)=>ix[i]<0).join('، ')+'. النتائج السابقة لم تتغير.';return}// Read Excel dates at full precision. Keep formatted text for card and transaction IDs.
const raw = XLSX.utils.sheet_to_json(s,{header:1,defval:'',raw:true})
const epoch = w.Workbook?.WBProps?.date1904 ? Date.UTC(1904,0,1) : Date.UTC(1899,11,30)
function dateText(value, fallback) {
  const n = Number(value)
  if (!(n >= 20000 && n < 100000)) return fallback
  const iso = new Date(epoch + Math.round(n * 86400000)).toISOString()
  return iso.slice(0,10).split('-').reverse().join('.')+' '+iso.slice(11,19)
}
const rows = a.slice(h+1).map((r,i)=>ix.map((j,col)=>{
  const text = String(r[j]??'').trim()
  return col===1 || col===2 ? dateText(raw[h+1+i]?.[j],text) : text
})).filter(r=>r[3]&&r[9])
if(!rows.length)throw Error()
if(!isAdmin())return
try{await Promise.all([refreshRoutes(),refreshDirectory(token)])}
catch{if(token===rev)$('status').textContent='تعذّر تحديث المسارات أو المحظورين. لم يتم تحليل الملف الجديد.';return}
if(token===rev&&isAdmin())await run(rows,f.name)}catch(err){if(token!==rev)return;$('status').textContent='تعذرت قراءة الملف. النتائج السابقة لم تتغير. الصيغة المطلوبة لتقرير البطاقة هي xlsx.'}}
$('save').onclick=()=>exportPayment(list,view=='match')
window.proofFor=i=>{
const z=list[i],x=z.r[0],exact=z.match===BOTH
const selected=[z]
exportPayment(selected,false,(exact?BOTH:PHONE)+' '+x.ph.slice(-4)+'.xlsx')}
// إنشاء ملف Excel من القالب في ذاكرة المتصفح
function exportPayment(records,m,filename){
let rows=records.flatMap(z=>z.r.map(x=>x.a)),data
if(m||filename)rows=records.flatMap(z=>(m?[z.r.at(-1)]:z.r).map(x=>[...x.a,m?unique(z.r.map(t=>t.type)):x.type,(m?z.last:x.last)=='NULL'?'غير متوفر':(m?z.last:x.last),m?z.match:x.match,z.r.length,elapsed(z)]))
{let files=fflate.unzipSync(Uint8Array.from(atob(template),c=>c.charCodeAt(0))),k='xl/worksheets/sheet1.xml',xml=fflate.strFromU8(files[k]),merge=[],cols='ADFHJMOQ RSTUVWXY'.replace(' ','')
for(let i=2;i<=rows.length+2;i++)for(let [a,b] of ['AC','DE','FG','HI','JL','MN','OP'])merge.push('<mergeCell ref="'+a+i+':'+b+i+'"/>')
const more=(values,i,st)=>['Z','AA','AB','AC','AD'].map((col,n)=>'<c r="'+col+i+'" s="'+st+'" t="inlineStr"><is><t>'+esc(values[n])+'</t></is></c>').join('')
if(m||filename)xml=xml.replace('</cols>','</cols>').replace(/<col min="26"[^>]*\/>/,'').replace('</cols>','<col min="26" max="30" width="26" customWidth="1"/></cols>').replace('</row></sheetData>', '</row></sheetData>').replace(/(<row r="2"[^]*?)<\/row>/,(_,h)=>h+more(['الفئة','آخر استخدام مسجّل','المطابقة','عدد الاستخدامات','الفترة حتى أحدث استخدام'],2,7)+'</row>').replaceAll('1:25','1:30').replaceAll('Y4','AD'+(rows.length+2))
let lines=rows.map((r,j)=>'<row r="'+(j+3)+'" spans="1:25" ht="18.75" customHeight="1">'+Array.from('ABCDEFGHIJKLMNOPQRSTUVWXY',(c,i)=>{let n=cols.indexOf(c),t='<c r="'+c+(j+3)+'" s="'+(i<16?6:i<22?4:5)+'"';return n<0?t+'/>':t+' t="inlineStr"><is><t>'+esc(r[n])+'</t></is></c>'}).join('')+(m||filename?more(r.slice(16),j+3,4):'')+'</row>').join('')
if(m||filename)files['xl/workbook.xml']=fflate.strToU8(fflate.strFromU8(files['xl/workbook.xml']).replaceAll('عمليات الدفع المكررة',m?'ملخص المطابقات':'عمليات الدفع'));files[k]=fflate.strToU8(xml.replaceAll('Y4','Y'+(rows.length+2)).replace('ROWS',()=>lines).replace('MERGES','<mergeCells count="'+merge.length+'">'+merge.join('')+'</mergeCells>'));if(m||filename)files[k]=fflate.strToU8(fflate.strFromU8(files[k]).replaceAll('spans="1:25"','spans="1:30"'));data=fflate.zipSync(files)}
let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));link.download=filename||(m?'مطابقات الحظر.xlsx':'عمليات الدفع.xlsx');link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500)}
return {clear}
}
