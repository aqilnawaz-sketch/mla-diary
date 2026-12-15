{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
let TODAY=iso(new Date());const APPV='v30';const num=v=>{const s=String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d.]/g,'');return +s||0};const IT=600000;
const addDays=(s,n)=>{const d=new Date(s+'T00:00');d.setDate(d.getDate()+n);return iso(d)};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fd=s=>{if(!s)return '—';const d=new Date(s+'T00:00');return isNaN(d)?String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])):d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()};
let MASK=false;const rs=n=>MASK?'Rs •••••':'Rs '+Math.round(+n||0).toLocaleString('en-PK');
const WHO=['Advocate','Munshi'];const whoL=w=>w==='Munshi'?t('munshi'):t('advocate');
const TYPES=['Civil','Criminal','Bail','Family','Khula / Divorce','Guardianship','Rent','Writ (LHC)','Appeal / Revision','Service','FIA','NAB','ATC','Banking','Revenue','Consumer','Other'];
const ST=['Active','Decided','Withdrawn','Closed'];
const COURT_TYPES=['Civil Judge','Senior Civil Judge','Family Judge','Guardian Judge','Rent Controller','Judicial Magistrate','Additional Sessions Judge','Sessions Judge','Special Judge (Central)','Anti-Terrorism Court','Banking Court','Accountability Court','Consumer Court','Labour Court','Service Tribunal','Revenue Court','Lahore High Court','Federal Shariat Court'];
const CITIES=['Bahawalpur','Bahawalnagar','Rahim Yar Khan','Lodhran','Multan','Lahore','Islamabad','Karachi'];
const STAGES=['Notice','Written statement','Reply','Issues','Plaintiff evidence','Defendant evidence','Arguments','Order / Judgment','Bail','Charge','Prosecution evidence','342 statement','Final arguments','Execution','Reconciliation'];
const OUTCOMES=['Adjourned','Witness absent','Notice issued','Reply filed','Evidence recorded','Arguments heard','Order reserved','Bail granted','Bail dismissed','Decided','Compromise','Withdrawn'];
const TASKS=['Written statement','Reply to notice','Reply / Para-wise comments','Rejoinder','Evidence affidavit','Documents to file','Written arguments','Appeal limitation','Revision limitation','Fee deposit','Other'];
const ROLES=['Plaintiff','Defendant','Petitioner','Respondent','Appellant','Complainant','Accused','Applicant','Decree-holder','Judgment-debtor','Other'];
const LINKS=['Appeal','Revision','Execution','12(2) CPC','Writ / constitutional petition','Connected FIR','Bail matter','Review','Other'];
const CLOSES=['Decided in favour','Decided against','Partly decided','Dismissed','Withdrawn','Compromised','Transferred','Pending execution','Other'];
const CSTAT=['Active','Former','Prospective','Conflict-restricted'];
const SRC=['Google','Facebook','Instagram','YouTube','TikTok','LinkedIn','Website','WhatsApp','Referral','Walk-in','Old client','Other'];let ENQ=false;
const RELS=['Husband','Wife','Son','Daughter','Father','Mother','Brother','Sister','Relative','Business partner','Co-accused','Other'];
const dg=s=>String(s||'').replace(/\D/g,'');
const fuOpen=c=>{const l=(c.log||[]).filter(x=>x.fu&&!x.fuDone);return l.length?l[l.length-1]:null};
const OFF={appts:[],tasks:[],courts:[]},KMAP={appts:'appt',tasks:'task',courts:'court'};
const appts=()=>CLOUD?OFF.appts:(settings.appts||[]);
const apptsOn=d=>appts().filter(x=>x.d===d&&!x.done).sort((x,y)=>(x.time||'').localeCompare(y.time||''));
const apptRow=x=>`<div class="${x.kind==='Personal'?'':'p'}"><b>${esc(x.time||'')}</b> ${esc(x.title||'')} <span class="meta">${esc(t(x.kind==='Personal'?'personal':'appointment'))}${x.cid&&cli(x.cid).name?' · '+esc(cli(x.cid).name):''}${x.note?' · '+esc(x.note):''}</span><span class="sp"></span><button class="sm ghost" type="button" data-a="apptEdit" data-id="${esc(x.id)}">${esc(t('edit'))}</button><button class="sm" type="button" data-a="apptDone" data-id="${esc(x.id)}">${esc(t('done'))}</button></div>`;
const OTYPES=['Certified copy','Affidavit','Process fee','Contact client','Collect documents','Check court order','Submit application','Other'];
const otasks=()=>CLOUD?OFF.tasks:(settings.tasks||[]);
const courtsDir=()=>CLOUD?OFF.courts:(settings.courts||[]);
const who_=()=>CLOUD?(C.email||'staff'):'Advocate';
let AUD=[],EDITV=null;const editStart=(coll,o)=>{EDITV=o?{coll,id:o.id,u:o.updated||''}:null};
const AUDF={title:'Title',nextDate:'Next date',status:'Status',court:'Court',judge:'Judge',stage:'Stage',caseNo:'Case no.',opp:'Opposite party',name:'Name',phone:'Phone',cnic:'CNIC',cstatus:'Client status',closeReason:'Closure',linkTo:'Linked case'};
function audDiff(coll,old,nw){if(!old)return coll==='fees'?'Fee record created':'Created';const out=[];
  if(!old.archived&&nw.archived)return 'Moved to archive';if(old.archived&&!nw.archived)return 'Restored from archive';
  for(const [k,l] of Object.entries(AUDF)){const x=old[k]??'',y=nw[k]??'';if(String(x)!==String(y))out.push(k==='linkTo'?l+' changed':l+': '+(x||'—')+' → '+(y||'—'))}
  if(coll==='fees'&&(+old.fee||0)!==(+nw.fee||0))out.push('Agreed fee changed');
  const n=(o,k)=>(o[k]||[]).length,nv=(o,k)=>(o[k]||[]).filter(x=>x.void).length;
  for(const [k,l] of [['hearings','Hearing result'],['docs','Document'],['payments','Payment'],['expenses','Expense'],['adjust','Discount/write-off'],['plan','Fee due date'],['log','Contact log'],['deadlines','Filing/notice'],['parties','Party']]){const d=n(nw,k)-n(old,k);if(d>0)out.push(l+' added'+(k==='docs'?': '+((nw.docs||[]).slice(-1)[0]||{}).name:''));else if(d<0)out.push(l+' removed');if(nv(nw,k)>nv(old,k))out.push(l+' cancelled')}
  if((old.deadlines||[]).filter(x=>x.done).length<(nw.deadlines||[]).filter(x=>x.done).length)out.push('Filing/notice marked done');
  if(JSON.stringify(old.nextAct||null)!==JSON.stringify(nw.nextAct||null))out.push(nw.nextAct&&nw.nextAct.done?'Next action done':'Next action updated');
  return out.join('; ')}
function audit(coll,id,what){if(!what)return;const e={at:new Date().toISOString(),by:who_(),coll,id,what};AUD.push(e);if(AUD.length>3000)AUD=AUD.slice(-3000);if(CLOUD&&C.ok){const fk=coll==='fees';if(fk&&!C.fk)return;encS(fk?C.fk:C.ok,e).then(p=>C.fs.collection('audit').doc().set({p,f:fk?1:0,by:C.email,u:Date.now()})).catch(()=>{})}}
const naOpen=c=>c&&c.nextAct&&c.nextAct.text&&!c.nextAct.done?c.nextAct:null;
const FIRM={name:'Mian Law Associates',adv:'Mian Aqil Nawaz, Advocate High Court',addr:'Chamber No. 39, District Courts, Kachahery Chowk, Bahawalpur',contact:'0333-3621111 · mianlawassociates1@gmail.com · mlabwp.com.pk'};
const LIB={pdf:'vendor/jspdf.umd.min.js',at:'vendor/jspdf.plugin.autotable.min.js',xlsx:'vendor/xlsx.full.min.js'};

let LANG='en';try{LANG=localStorage.getItem('mla_lang')||'en'}catch(e){}
const t=k=>(I18N[LANG]&&I18N[LANG][k])||I18N.en[k]||k;
const stL=s=>t('st_'+s);


new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
/* ---------- encrypted on-device storage ---------- */
const IDB={db:null};
function idbOpen(){return IDB.db?Promise.resolve(IDB.db):new Promise((ok,no)=>{const r=indexedDB.open('mla-diary',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('files'))d.createObjectStore('files')};r.onsuccess=()=>{IDB.db=r.result;ok(r.result)};r.onerror=()=>no(r.error)})}
async function idb(store,mode,fn){const d=await idbOpen();return new Promise((ok,no)=>{const tx=d.transaction(store,mode);const st=tx.objectStore(store);const r=fn(st);tx.oncomplete=()=>ok(r&&'result' in r?r.result:undefined);tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error)})}
const idbGet=(st,k)=>idb(st,'readonly',s=>s.get(k)),idbPut=(st,k,v)=>idb(st,'readwrite',s=>s.put(v,k)),idbDel=(st,k)=>idb(st,'readwrite',s=>s.delete(k)),idbKeys=st=>idb(st,'readonly',s=>s.getAllKeys()),idbClear=st=>idb(st,'readwrite',s=>s.clear());
const te=new TextEncoder(),tdec=new TextDecoder();
const S={key:null,meta:null,pw:''};let LASTP='';
async function deriveKey(pass,salt,it){const base=await crypto.subtle.importKey('raw',te.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:it||310000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function enc(key,bytes){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes);return{iv,ct:new Uint8Array(ct)}}
async function dec(key,o){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:o.iv},key,o.ct))}
const encJ=(k,obj)=>enc(k,te.encode(JSON.stringify(obj))),decJ=async(k,o)=>JSON.parse(tdec.decode(await dec(k,o)));
const b64=u=>{let s='';const c=0x8000;for(let i=0;i<u.length;i+=c)s+=String.fromCharCode.apply(null,u.subarray(i,i+c));return btoa(s)};
const unb64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
let saving=Promise.resolve();
const snapOf=()=>({schema:1,clients:[...clients,...arc.clients],cases:[...cases,...arc.cases],fees,settings,audit:AUD});
function persist(){const snap=snapOf();saving=saving.then(async()=>{if(!S.key)return;if(CLOUD)await idbPut('kv','settings_'+C.email,await encJ(S.key,settings));else await idbPut('kv','state',await encJ(S.key,snap))}).catch(()=>toast('Could not save on this device — storage may be full'));return saving}
const A={db:true};
const ADVS=()=>[].concat((window.MLA_CLOUD||{}).advocate||[]).map(x=>String(x).toLowerCase());
const CFG=(window.MLA_CLOUD&&window.MLA_CLOUD.firebase)?window.MLA_CLOUD:null,CLOUD=!!CFG;
const C={fs:null,auth:null,email:'',adv:false,ok:null,pk:null,fk:null,oraw:'',fraw:'',ring:null,unsub:[],cache:new Map(),aud:new Map(),q:Promise.resolve()};
const pk=o=>{const u=new Uint8Array(o.iv.length+o.ct.length);u.set(o.iv);u.set(o.ct,o.iv.length);return b64(u)};
const unpk=s=>{const u=unb64(s);return{iv:u.slice(0,12),ct:u.slice(12)}};
const encS=async(k,obj)=>pk(await encJ(k,obj)),decS=(k,s)=>decJ(k,unpk(s));
const rawKey=b=>crypto.subtle.importKey('raw',unb64(b),'AES-GCM',false,['encrypt','decrypt']);
const rnd=n=>b64(crypto.getRandomValues(new Uint8Array(n)));
function cErr(e){const c=e&&e.code||'';return c.includes('permission')?t('noPerm'):c.includes('unavailable')?t('needOnline'):(e&&e.message)||'Error'}

let clients=[],cases=[],fees={},settings={},isAdmin=true,canWrite=true,arc={cases:[],clients:[]};
function moveArc(){const ca=[...cases,...arc.cases],cl=[...clients,...arc.clients];cases=ca.filter(x=>!x.archived);arc.cases=ca.filter(x=>x.archived);clients=cl.filter(x=>!x.archived);arc.clients=cl.filter(x=>x.archived)}
let view='diary',curId=null,curClient=null,calM=TODAY.slice(0,7),calDay=TODAY,moneyKind='pay';
const ui={q:'',f:'Active',cq:'',cf:'All',gq:'',cause:addDays(TODAY,1)};

const F=id=>fees[id]||{};
const live=a=>(a||[]).filter(x=>!x.void);
const sumA=a=>live(a).reduce((s,x)=>s+(+x.amt||0),0);
const fzOwed=z=>(+z.fee||0)+sumA((z.expenses||[]).filter(e=>e.bill!==false))-sumA(z.adjust);
const fzPaid=z=>sumA(z.payments);
const paid=id=>fzPaid(F(id));
const expB=id=>sumA((F(id).expenses||[]).filter(e=>e.bill!==false));
const adjT=id=>sumA(F(id).adjust);
const owed=id=>fzOwed(F(id));
const bal=id=>Math.max(0,owed(id)-paid(id));
const credit=id=>Math.max(0,paid(id)-owed(id));
const cli=id=>clients.find(c=>c.id===id)||arc.clients.find(c=>c.id===id)||{};
const cname=c=>cli(c.clientId).name||'';
const cphone=c=>cli(c.clientId).phone||'';
const ctitle=c=>c.title||(cname(c)?cname(c)+' — '+t('untitled'):t('untitled'));
const byId=id=>cases.find(c=>c.id===id);
const E=fm=>new Proxy(fm,{get:(o,k)=>{const el=typeof k==='string'&&o.elements.namedItem(k);if(el)return el;const v=o[k];return typeof v==='function'?v.bind(o):v}});
const clone=o=>JSON.parse(JSON.stringify(o||{}));
const strip=o=>{const x=clone(o);delete x.id;return x};

function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2600)}
function status(m){const s=$('#status');s.textContent=m||'';s.style.display=m?'':'none'}

/* ---------- writes ---------- */
function applyLocal(coll,id,d){if(coll==='fees')fees[id]=d;else{const arr=coll==='cases'?cases:clients;const i=arr.findIndex(x=>x.id===id);const o={id,...d};if(i<0)arr.push(o);else arr[i]=o}}
function applyDel(coll,id){if(coll==='fees')delete fees[id];else if(coll==='cases'){cases=cases.filter(x=>x.id!==id);arc.cases=arc.cases.filter(x=>x.id!==id)}else{clients=clients.filter(x=>x.id!==id);arc.clients=arc.clients.filter(x=>x.id!==id)}}
async function put(coll,id,data){
  if(!S.key){toast(t('locked'));return false}
  const d={...clone(data),updated:new Date().toISOString()};
  {const old=coll==='fees'?fees[id]:(coll==='cases'?[...cases,...arc.cases]:[...clients,...arc.clients]).find(x=>x.id===id);
   if(CLOUD&&EDITV&&EDITV.coll===coll&&EDITV.id===id&&old&&old.updated!==EDITV.u&&old.updatedBy&&old.updatedBy!==who_()){const ok=confirm(t('editConflict').replace('{who}',old.updatedBy).replace('{at}',String(old.updated||'').slice(11,16)));if(!ok){EDITV=null;return false}}
   EDITV=null;d.updatedBy=who_();audit(coll,id,audDiff(coll,old,d))}
  if(CLOUD){if(coll==='fees'&&!C.fk){toast(t('staffNote'));return false}
    try{const p=await encS(coll==='fees'?C.fk:C.ok,d);
      if(coll==='fees')C.fs.collection('fees').doc(id).set({p,u:Date.now()}).catch(e=>toast(cErr(e)));
      else{C.cache.set(id,{k:coll==='cases'?'case':'client',p,o:d});C.fs.collection('records').doc(id).set({k:coll==='cases'?'case':'client',p,u:Date.now(),by:C.email}).catch(e=>toast(cErr(e)))}
    }catch(e){toast('Could not save');return false}
    applyLocal(coll,id,d);render();gQueue();return true}
  applyLocal(coll,id,d);await persist();render();gQueue();return true}
async function del(coll,id){if(!S.key)return false;audit(coll,id,'Deleted forever');
  if(CLOUD){C.cache.delete(id);C.fs.collection(coll==='fees'?'fees':'records').doc(id).delete().catch(e=>toast(cErr(e)))}
  applyDel(coll,id);if(!CLOUD)await persist();render();gQueue();return true}
async function archiveRec(coll,id){const arr=coll==='cases'?cases:clients;const o=arr.find(x=>x.id===id);if(!o)return false;const at=new Date().toISOString();
  if(!await put(coll,id,{...strip(o),archived:at}))return false;
  if(coll==='clients')for(const c of cases.filter(c=>c.clientId===id))await put('cases',c.id,{...strip(c),archived:at});
  moveArc();render();return true}
async function unarchive(coll,id){const o=arc[coll].find(x=>x.id===id);if(!o)return;arc[coll]=arc[coll].filter(x=>x.id!==id);const d=strip(o);const at=d.archived;delete d.archived;await put(coll,id,d);
  if(coll==='clients')for(const c of arc.cases.filter(c=>c.clientId===id&&c.archived===at))await unarchive('cases',c.id);
  if(coll==='cases'&&o.clientId&&arc.clients.some(x=>x.id===o.clientId))await unarchive('clients',o.clientId);
  moveArc();render()}
async function purge(coll,id){
  if(coll==='clients'){if(cases.some(c=>c.clientId===id)){toast(t('purgeBlocked'));return}for(const c of arc.cases.filter(c=>c.clientId===id))await purge('cases',c.id)}
  else{const o=arc.cases.find(x=>x.id===id);for(const doc of (o&&o.docs)||[]){try{if(CLOUD&&!doc.local)C.fs.collection('files').doc(doc.id).delete().catch(()=>{});else await idbDel('files',doc.id)}catch(x){}}if(fees[id])await del('fees',id)}
  await del(coll,id);toast(t('deleted'))}
function vArchive(){if(!isAdmin)return '';const n=arc.cases.length+arc.clients.length;
  const row=(k,x,label)=>`<div><b>${esc(label)}</b> <span class="meta">${esc(t(k==='cases'?'caseWord':'client'))} · ${fd(String(x.archived||'').slice(0,10))}</span><span class="sp"></span><button class="sm" type="button" data-a="unarc" data-k="${k}" data-id="${esc(x.id)}">${esc(t('restoreItem'))}</button><button class="sm ghost danger" type="button" data-a="purge" data-k="${k}" data-id="${esc(x.id)}">${esc(t('delForever'))}</button></div>`;
  return `<div class="panel"><h3>${esc(t('archive'))} · ${n}</h3><p class="meta">${esc(t('archiveHelp'))}</p><div class="hist">${n?[...arc.clients.map(c=>row('clients',c,c.name||t('untitledClient'))),...arc.cases.map(c=>row('cases',c,ctitle(c)+(cname(c)?' · '+cname(c):'')))].join(''):`<div class="meta">${esc(t('archiveEmpty'))}</div>`}</div></div>`}
let UNDO=null;function undoable(msg,fn){UNDO=fn;const b=$('#undoBar');b.querySelector('span').textContent=msg;b.hidden=false;clearTimeout(undoable.h);undoable.h=setTimeout(()=>{b.hidden=true;UNDO=null},9000)}
async function setList(kind,arr){if(!CLOUD){settings[kind]=arr;return persist()}
  const k=KMAP[kind],cur=OFF[kind],old=new Map(cur.map(x=>[x.id,x]));
  for(const x of arr){const o=old.get(x.id);if(o&&JSON.stringify(o)===JSON.stringify(x))continue;try{const p=await encS(C.ok,x);C.cache.set(x.id,{k,p,o:x});C.fs.collection('records').doc(x.id).set({k,p,u:Date.now(),by:C.email}).catch(e=>toast(cErr(e)))}catch(e){toast('Could not save')}}
  for(const o of cur)if(!arr.some(x=>x.id===o.id)){C.cache.delete(o.id);C.fs.collection('records').doc(o.id).delete().catch(e=>toast(cErr(e)))}
  cRebuild();render()}
const newId=()=>Date.now().toString(36)+crypto.getRandomValues(new Uint32Array(1))[0].toString(36);

/* ---------- WhatsApp ---------- */
function waNum(p){p=String(p||'').replace(/\D/g,'');if(!p)return '';if(p.startsWith('0'))p='92'+p.slice(1);else if(p.length===10&&p.startsWith('3'))p='92'+p;return p}
/* keep numbers left-to-right inside Urdu lines: 0333-3621111, 22/12/2026, 123/2026 and Rs 30,000 were showing reversed in WhatsApp */
const ltrNums=m=>String(m||'').replace(/\u2066|\u2069/g,'').replace(/\+?\d[\d\-\/.,]*\d/g,x=>'\u2066'+x+'\u2069');
function waLink(phone,msg){const n=waNum(phone);return n?'https://wa.me/'+n+'?text='+encodeURIComponent(ltrNums(msg)):''}
const dmy=d=>d?d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4):'';
function waShow(items,title){$('#waAllDlg h3').textContent=title||t('waAllTitle');
  $('#waAllList').innerHTML=(items.some(o=>o.w)?`<div class="acts" style="margin:0 0 8px"><button class="pri" type="button" data-a="waNext">💬 ${esc(t('waNext'))} <span id="waLeft"></span></button></div>`:'')+items.map(o=>`<div><b>${esc(o.name||t('untitledClient'))}</b> · ${esc(o.sub||'')}<span class="sp"></span>${o.w?`<a class="btn sm" href="${esc(o.w)}" target="_blank" rel="noopener" data-a="waSent">${esc(t('whatsapp'))}</a>`:`<span class="meta">${esc(t('noPhone'))}</span>`}</div>`).join('');
  waLeft();$('#waAllDlg').showModal()}
function waLeft(){const n=document.querySelectorAll('#waAllList a[data-a="waSent"]:not(.ghost)').length,el=document.getElementById('waLeft');if(el)el.textContent='('+n+')';const b=document.querySelector('[data-a="waNext"]');if(b)b.disabled=!n}
const waHear=c=>waLink(cphone(c),`السلام علیکم ${cname(c)||''}،\nآپ کا مقدمہ "${ctitle(c)}" مورخہ ${dmy(c.nextDate)} کو${c.court?' '+c.court+' کی عدالت میں':''} پیشی کے لیے مقرر ہے${c.stage?' ('+c.stage+')':''}۔ کسی بھی معلومات کے لیے رابطہ کریں: 0333-3621111\nمیاں لاء ایسوسی ایٹس\n\nAssalam-o-Alaikum ${cname(c)||''}, your case "${ctitle(c)}" is fixed for hearing on ${fd(c.nextDate)}${c.court?' before '+c.court:''}${c.stage?' ('+c.stage+')':''}. Please contact us if needed. — ${FIRM.name}, 0333-3621111`);

/* ---------- libraries & files ---------- */
const loaded={};
function load(src){return loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete loaded[src];no(new Error('load'))};document.head.appendChild(s)}))}
const MIME={ics:'text/calendar',pdf:'application/pdf',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',json:'application/json',mladiary:'application/octet-stream'};
const mobile=()=>matchMedia('(pointer:coarse)').matches;
let EXTUNTIL=0;const ext=()=>{EXTUNTIL=Date.now()+10*60000};
function download(file){ext();const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000)}
let READY=null;
async function shareOrSave(name,data,opt={}){
  ext();const fx=name.split('.').pop();const file=new File([data],name,{type:MIME[fx]||'application/octet-stream'});
  if((opt.share||mobile())&&navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],...(opt.text?{text:ltrNums(opt.text)}:{})});return}catch(e){if(e&&e.name==='AbortError')return;if(e&&e.name==='NotAllowedError'){READY={file,opt};$('#readyName').textContent=name;$('#readyDlg').showModal();return}}}
  download(file);if(opt.wa)setTimeout(()=>window.open(opt.wa,'_blank'),400);if(opt.mail)setTimeout(()=>window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(settings.backupMail||BKMAIL)+'&su='+encodeURIComponent(opt.text||name)+'&body='+encodeURIComponent(t('mailAttach')+' '+name),'_blank'),600)}
const BKMAIL='mianlawassociates1@gmail.com';
const saveFile=(name,data)=>shareOrSave(name,data);
let LOGO=null;
async function logo(){if(LOGO)return LOGO;try{const b=await (await fetch('icons/logo.jpg')).blob();LOGO=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})}catch(x){LOGO=''}return LOGO}
async function jsPDF(){await load(LIB.pdf);await load(LIB.at);return window.jspdf.jsPDF}
async function XL(){await load(LIB.xlsx);return window.XLSX}
function words(n){n=Math.round(+n||0);if(!n)return 'Zero';const a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  const two=x=>x<20?a[x]:b[Math.floor(x/10)]+(x%10?' '+a[x%10]:''),three=x=>(x>=100?a[Math.floor(x/100)]+' Hundred'+(x%100?' ':''):'')+(x%100?two(x%100):'');
  const p=[];const cr=Math.floor(n/1e7);n%=1e7;const lk=Math.floor(n/1e5);n%=1e5;const th=Math.floor(n/1e3);n%=1e3;
  if(cr)p.push(three(cr)+' Crore');if(lk)p.push(two(lk)+' Lakh');if(th)p.push(two(th)+' Thousand');if(n)p.push(three(n));return p.join(' ')}

async function causeList(kind){
  const d=ui.cause||addDays(TODAY,1);
  const list=cases.filter(c=>c.status==='Active'&&c.nextDate===d).sort((a,b)=>(a.court||'').localeCompare(b.court||''));
  if(!list.length){toast(t('nothingDay'));return}
  const head=['#','Case','Case no. / FIR','Court','Client','Phone','For'];
  const rows=list.map((c,i)=>[i+1,ctitle(c)+(c.opp?' (vs '+c.opp+')':''),[c.caseNo,c.fir?'FIR '+c.fir+(c.ps?' PS '+c.ps:''):''].filter(Boolean).join(' / '),[c.court,c.judge].filter(Boolean).join(' — '),cname(c),cphone(c),c.stage||'']);
  try{
    if(kind==='round'){const J=await jsPDF();const doc=new J({orientation:'portrait',unit:'mm',format:'a4'});const lg=await logo();if(lg)doc.addImage(lg,'JPEG',184,6,16,16);
      doc.setTextColor(150,118,40);doc.setFont('times','bold');doc.setFontSize(15);doc.text(FIRM.name+' — Munshi round sheet',12,14);doc.setTextColor(20,20,20);doc.setFont('helvetica','normal');doc.setFontSize(10);doc.text(WD[new Date(d+'T00:00').getDay()]+', '+fd(d)+'  ·  '+list.length+' case(s)',12,20);
      const by={};list.forEach(c=>{(by[c.court||'—']=by[c.court||'—']||[]).push(c)});let y=26,n=0;
      for(const [court,cs] of Object.entries(by)){doc.autoTable({head:[[{content:court+'  ('+cs.length+')',colSpan:6,styles:{halign:'left',fillColor:[12,12,14],textColor:[228,196,110]}}],['#','Case','Case no.','Client / phone','For','Next date / remarks']],body:cs.map(c=>[++n,ctitle(c),[c.caseNo,c.fir?'FIR '+c.fir:''].filter(Boolean).join(' / '),[cname(c),cphone(c)].filter(Boolean).join('\n'),c.stage||'','\n\n']),startY:y,styles:{fontSize:8.5,cellPadding:1.8,minCellHeight:10},headStyles:{fillColor:[60,52,30],textColor:[255,255,255]},columnStyles:{0:{cellWidth:7},5:{cellWidth:42}},margin:{left:10,right:10}});y=doc.lastAutoTable.finalY+6}
      await saveFile('Round-sheet-'+d+'.pdf',doc.output('blob'));return}
    if(kind==='pdf'||kind==='print'){const J=await jsPDF();const doc=new J({orientation:'landscape',unit:'mm',format:'a4'});
      const lg=await logo();if(lg)doc.addImage(lg,'JPEG',265,6,22,22);doc.setTextColor(150,118,40);doc.setFont('times','bold');doc.setFontSize(17);doc.text(FIRM.name+' — Cause List',14,16);doc.setTextColor(20,20,20);
      doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text(WD[new Date(d+'T00:00').getDay()]+', '+fd(d)+'  ·  '+list.length+' case(s)',14,23);
      doc.autoTable({head:[head],body:rows,startY:28,styles:{fontSize:9,cellPadding:2},headStyles:{fillColor:[12,12,14],textColor:[228,196,110]},columnStyles:{0:{cellWidth:8}}});
      doc.setFontSize(8);doc.text(FIRM.addr+'  ·  '+FIRM.contact,14,200);
      if(kind==='print')openBlob(doc.output('blob'),'Cause-list-'+d+'.pdf');else await saveFile('Cause-list-'+d+'.pdf',doc.output('blob'))}
    else{const X=await XL();const ws=X.utils.aoa_to_sheet([[FIRM.name+' — Cause List '+fd(d)],[],head,...rows]);ws['!cols']=[{wch:4},{wch:36},{wch:22},{wch:28},{wch:20},{wch:14},{wch:18}];const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Cause list');
      await saveFile('Cause-list-'+d+'.xlsx',new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]))}
  }catch(e){toast('Could not load the file maker — check connection')}
}
async function backup(){
  try{const X=await XL();const wb=X.utils.book_new();const add=(n,rows)=>X.utils.book_append_sheet(wb,X.utils.json_to_sheet(rows.length?rows:[{'':'none'}]),n);
    add('Cases',cases.map(c=>({Client:cname(c),Phone:cphone(c),Case:ctitle(c),'Opposite party':c.opp||'','Case no':c.caseNo||'',FIR:c.fir||'','Police station':c.ps||'',Sections:c.sections||'',Court:c.court||'',Judge:c.judge||'',Type:c.type||'',Status:c.status||'',Filed:c.filed||'','Next date':c.nextDate||'',Stage:c.stage||'',Notes:c.notes||'','Next action':naOpen(c)?naOpen(c).text:'','Action by':naOpen(c)?naOpen(c).who:'','Action due':naOpen(c)?naOpen(c).d||'':'',Parties:(c.parties||[]).map(p=>p.role+': '+p.name).join('; '),'Opposing counsel':c.oppCounsel||'','Linked to':c.linkTo?(c.linkType||'Linked')+': '+ctitle(byId(c.linkTo)||{}):'',Closed:c.closeReason?c.closeReason+' '+(c.closeDate||''):'',...(isAdmin?{'Agreed fee':+F(c.id).fee||0,'Expenses (billable)':expB(c.id),Received:paid(c.id),Balance:bal(c.id)}:{})})));
    add('Clients',clients.map(c=>({Name:c.name||'',Phone:c.phone||'',CNIC:c.cnic||'',Address:c.address||'','Referred by':c.ref||'',Notes:c.notes||'',Cases:cases.filter(x=>x.clientId===c.id).length})));
    add('Hearings',cases.flatMap(c=>(c.hearings||[]).map(h=>({Case:ctitle(c),Client:cname(c),Date:h.d,Proceedings:h.note||'',Order:h.order||'','Next date':h.next||''}))));
    add('Deadlines',cases.flatMap(c=>(c.deadlines||[]).map(x=>({Case:ctitle(c),What:x.label||'',Due:x.d||'',Done:x.done?'Yes':''}))));
    if(isAdmin){add('Payments',cases.flatMap(c=>(F(c.id).payments||[]).map(p=>({Receipt:p.rno||'',Date:p.d,Client:cname(c),Case:ctitle(c),Amount:+p.amt||0,Mode:p.mode||'',Note:p.note||'',Status:p.void?'Cancelled '+p.void.d+': '+(p.void.why||''):''}))));
      add('Adjustments',cases.flatMap(c=>(F(c.id).adjust||[]).map(x=>({Date:x.d,Client:cname(c),Case:ctitle(c),Type:x.kind==='woff'?'Write-off':'Discount',Amount:+x.amt||0,Note:x.note||'',Status:x.void?'Cancelled '+x.void.d+': '+(x.void.why||''):''}))));
      add('Fee changes',cases.flatMap(c=>(F(c.id).feeLog||[]).map(x=>({Date:x.d,Case:ctitle(c),From:x.from,To:x.to}))));
      add('Expenses',cases.flatMap(c=>(F(c.id).expenses||[]).map(p=>({Date:p.d,Case:ctitle(c),Amount:+p.amt||0,'Charge to client':p.bill===false?'No':'Yes',Note:p.note||'',Status:p.void?'Cancelled '+p.void.d+': '+(p.void.why||''):''}))));
      add('Instalments',cases.flatMap(c=>(F(c.id).plan||[]).map(p=>({Case:ctitle(c),Client:cname(c),Due:p.d,Amount:+p.amt||0}))))}
    await saveFile('MLA-backup-'+TODAY+'.xlsx',new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]));
  }catch(e){toast('Could not load the file maker — check connection')}
}
async function makeReceipt(cid,i){
  const c=byId(cid);const p=(F(cid).payments||[])[i];if(!c||!p)return null;
  {const J=await jsPDF();const doc=new J({unit:'mm',format:'a5'});const W=148;
    const lg=await logo();doc.setFillColor(12,12,14);doc.rect(0,0,W,30,'F');doc.setDrawColor(201,164,68);doc.setLineWidth(0.6);doc.line(0,30,W,30);if(lg)doc.addImage(lg,'JPEG',6,3,24,24);
    doc.setTextColor(228,196,110);doc.setFont('times','bold');doc.setFontSize(15);doc.text(FIRM.name.toUpperCase(),W/2+12,12,{align:'center'});
    doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(232,223,200);doc.text(FIRM.adv,W/2+12,18,{align:'center'});doc.text(FIRM.addr,W/2+12,23,{align:'center'});
    doc.setTextColor(150,118,40);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('FEE RECEIPT',W/2,39,{align:'center'});
    doc.setTextColor(20,20,20);doc.setFontSize(10);doc.setFont('helvetica','normal');
    doc.text('Receipt no: '+(p.rno||'—'),12,48);doc.text('Date: '+fd(p.d),W-12,48,{align:'right'});
    const so=p.snap?p.snap.owed:owed(cid),sp=p.snap?p.snap.paid:paid(cid),sb=so-sp;
    const L=[['Received from',cname(c)||'—'],['Case',ctitle(c)],['Case no.',c.caseNo||'—'],['Court',c.court||'—'],['Amount',rs(p.amt)],['In words','Rupees '+words(p.amt)+' only'],['Mode',p.mode||'Cash'],['Remarks',p.note||'—'],['Total fee agreed',rs(so)],['Received to date',rs(sp)],sb<0?['Advance (credit)',rs(-sb)]:['Balance',rs(sb)]];
    if(p.void)L.unshift(['CANCELLED','On '+fd(p.void.d)+' — '+(p.void.why||'')]);
    if(F(cid).agreedOn)L.push(['Fee agreement','Dated '+fd(F(cid).agreedOn)]);
    doc.autoTable({body:L,startY:53,theme:'plain',styles:{fontSize:9.5,cellPadding:1.3},columnStyles:{0:{fontStyle:'bold',cellWidth:38}},margin:{left:12,right:12}});
    let ny=doc.lastAutoTable.finalY+3;doc.setFont('helvetica','bold');doc.setFontSize(8);doc.text('Note:',12,ny+3);doc.setFont('helvetica','normal');doc.setFontSize(7.4);RECEIPT_NOTE.forEach((x,i)=>{const T=doc.splitTextToSize((i+1)+'. '+x,W-30);doc.text(T,22,ny+3);ny+=T.length*3.3+0.6});
    const y=Math.max(ny+14,doc.lastAutoTable.finalY+20);doc.line(W-62,y,W-12,y);doc.setFontSize(9);doc.text('Signature',W-37,y+5,{align:'center'});
    doc.setFontSize(7.5);doc.setTextColor(90,90,90);doc.text(FIRM.contact,W/2,204,{align:'center'});
    if(p.void){doc.setTextColor(200,40,40);doc.setFont('helvetica','bold');doc.setFontSize(46);doc.text('CANCELLED',W/2,130,{align:'center',angle:30});doc.setTextColor(20,20,20)}
    return{name:'Receipt-'+(p.rno||p.d)+(p.void?'-CANCELLED':'')+'.pdf',blob:doc.output('blob'),c,p,bal:sb};
  }
}
const AGREE_CLAUSES=fee=>[
 ['Professional fee','The Client has engaged the Advocate for the case described above for an agreed professional fee of '+fee+'. The fee covers professional services in this case before the forum stated above.'],
 ['Whole fee payable on signing','Upon signing this agreement, the entire agreed professional fee for all stages of the case becomes payable as agreed. Where payment is allowed in instalments, the instalments are only a convenience as to timing; the whole fee remains owed in full.'],
 ['Fee not tied to stage or result','The fee becomes due upon commencement of the engagement and not upon the conclusion or outcome of the case. It is for professional services and does not depend on the result of the case.'],
 ['No refund or reduction','No part of the fee shall be refunded or reduced on account of early settlement, compromise, withdrawal, acquittal, consent decree, decision at any stage, or any other reason whatsoever. If the matter concludes at any stage, the entire agreed fee becomes immediately payable in full.'],
 ['Full fee on revocation or change of counsel','If the Client revokes the Wakalat Nama, engages another counsel, stops pursuing the case, or quits at any stage for any reason, the entire agreed fee for the whole case, including stages not yet commenced, becomes immediately due and payable. No apportionment by stage shall be made.'],
 ['Court fee and expenses separate','Court fee, process fee, copying charges, clerkage, stamp duty, travel and all other out-of-pocket expenses are not included in the professional fee. They shall be paid by the Client separately and in advance, or reimbursed immediately on demand.'],
 ['Lien','The Advocate shall retain a lien over all documents, files, correspondence, court orders and original papers relating to the case until the full agreed fee and expenses are paid (Section 221, Contract Act, 1872).'],
 ['Retainer from recoveries','The Advocate may retain, out of any amount received on behalf of the Client in execution, decree, settlement or otherwise, a sum equal to the outstanding fee and expenses before remitting the balance (Section 217, Contract Act, 1872).'],
 ['Attendance','The Client shall attend every hearing as informed by the Advocate or the chamber, and shall inform the Advocate in advance if unable to attend.'],
 ['Client’s absence','The Advocate shall bear no responsibility for any adverse order resulting from the Client’s absence, failure to attend, or failure to provide instructions, documents or expenses in time.'],
 ['Limit of liability','In any event, the Advocate’s liability, if any, shall not exceed the professional fee actually received.'],
 ['Wakalat Nama','This agreement is read together with the Wakalat Nama executed by the Client in this case.']];
const RECEIPT_NOTE=['Received under the fee agreement / Wakalat Nama for this case.','The whole agreed fee for all stages is payable, even where it is paid in instalments.','No refund in any case, including compromise, withdrawal, acquittal, decision or change of counsel.','Court fee, copies, stamps and travel are separate from the professional fee.'];
const UR_DECL='میں/ہم اقرار کرتے ہیں کہ یہ معاہدۂ فیس اور وکالت نامہ مجھے/ہمیں پڑھ کر سنایا گیا ہے، میں/ہم نے اسے سن کر اچھی طرح سمجھ لیا ہے اور اپنی آزاد مرضی سے، بغیر کسی دباؤ یا غلط بیانی کے، اس کی تمام شرائط قبول کی ہیں۔ میں/ہم تسلیم کرتے ہیں کہ دستخط/انگوٹھا لگانے کے بعد مقدمے کے تمام مراحل کی پوری طے شدہ فیس واجب الادا ہے، خواہ اقساط میں ادا کی جائے؛ اگر مقدمہ کسی بھی مرحلے پر صلح، واپسی، فیصلے، وکیل کی تبدیلی یا کسی بھی اور وجہ سے ختم ہو یا میں/ہم مقدمہ چھوڑ دیں تو بھی پوری فیس ادا کرنا ہوگی، اور ادا شدہ فیس کسی صورت واپس نہیں ہوگی۔ عدالتی فیس اور دیگر اخراجات اس کے علاوہ ہیں۔';
const EN_DECL='I/We confirm that this fee agreement and the Wakalat Nama have been read out to me/us, that I/we have heard and fully understood them, and that I/we accept all their terms of my/our own free will, without any compulsion or misrepresentation. I/We accept that after signing, the whole agreed fee for all stages is payable, even if paid in instalments; that it remains payable in full if the case ends at any stage by compromise, withdrawal, decision, change of counsel or any other reason, or if I/we quit; and that fee paid is not refundable in any case. Court fee and expenses are separate.';
async function urduImg(text,wPx){try{await document.fonts.load('30px "Noto Nastaliq Urdu"')}catch(x){}
  const fs=30,lh=Math.round(fs*2.2),cv=document.createElement('canvas'),ctx=cv.getContext('2d');const font=fs+'px "Noto Nastaliq Urdu","Noto Naskh Arabic","Geeza Pro",serif';ctx.font=font;
  const words=text.split(/\s+/),lines=[];let cur='';for(const w of words){const tt=cur?cur+' '+w:w;if(ctx.measureText(tt).width>wPx-20&&cur){lines.push(cur);cur=w}else cur=tt}if(cur)lines.push(cur);
  cv.width=wPx;cv.height=lines.length*lh+24;const c2=cv.getContext('2d');c2.fillStyle='#fff';c2.fillRect(0,0,cv.width,cv.height);c2.fillStyle='#141414';c2.font=font;c2.direction='rtl';c2.textAlign='right';c2.textBaseline='middle';
  lines.forEach((l,i)=>c2.fillText(l,wPx-10,14+lh*i+lh/2));return{data:cv.toDataURL('image/png'),w:cv.width,h:cv.height}}

function pdfHead(doc,W,title){return logo().then(lg=>{doc.setFillColor(12,12,14);doc.rect(0,0,W,30,'F');doc.setDrawColor(201,164,68);doc.setLineWidth(0.6);doc.line(0,30,W,30);if(lg)doc.addImage(lg,'JPEG',6,3,24,24);
  doc.setTextColor(228,196,110);doc.setFont('times','bold');doc.setFontSize(15);doc.text(FIRM.name.toUpperCase(),W/2+12,12,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(232,223,200);doc.text(FIRM.adv,W/2+12,18,{align:'center'});doc.text(FIRM.addr,W/2+12,23,{align:'center'});
  doc.setTextColor(150,118,40);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text(title,W/2,40,{align:'center'});doc.setTextColor(20,20,20);doc.setFont('helvetica','normal');doc.setFontSize(10)})}
async function feeDoc(cid,kind){const c=byId(cid);if(!c)return;const cl=cli(c.clientId),fz=F(cid);
  try{const J=await jsPDF();const doc=new J({unit:'mm',format:'a4'});const W=210;await pdfHead(doc,W,kind==='agree'?'FEE AGREEMENT':'FEE STATEMENT');
    doc.text('Date: '+fd(TODAY),W-14,48,{align:'right'});
    const info=[['Client',cl.name||'—'],...(cl.cnic?[['CNIC',cl.cnic]]:[]),...(cl.address?[['Address',cl.address]]:[]),...(cl.phone?[['Phone',cl.phone]]:[]),['Case',ctitle(c)],...(c.opp?[['Opposite party',c.opp]]:[]),...(c.caseNo?[['Case no.',c.caseNo]]:[]),...(c.court?[['Court',c.court]]:[])];
    doc.autoTable({body:info,startY:52,theme:'plain',styles:{fontSize:10,cellPadding:1.4},columnStyles:{0:{fontStyle:'bold',cellWidth:40}},margin:{left:14,right:14}});let y=doc.lastAutoTable.finalY+4;
    if(kind==='agree'){doc.autoTable({body:[['Professional fee agreed (whole case, all stages)',rs(fz.fee)]],startY:y,theme:'grid',styles:{fontSize:10.5,cellPadding:2.5},columnStyles:{0:{fontStyle:'bold'},1:{halign:'right',fontStyle:'bold'}},margin:{left:14,right:14}});y=doc.lastAutoTable.finalY+3;
      const plan=(fz.plan||[]).slice().sort((a,b)=>a.d<b.d?-1:1);if(plan.length){doc.autoTable({head:[['#','Instalment due','Amount']],body:plan.map((p,i)=>[i+1,fd(p.d),rs(p.amt)]),startY:y,styles:{fontSize:9},headStyles:{fillColor:[12,12,14],textColor:[228,196,110]},columnStyles:{2:{halign:'right'}},margin:{left:14,right:14}});y=doc.lastAutoTable.finalY+3}
      doc.autoTable({head:[['#','Terms']],body:AGREE_CLAUSES(rs(fz.fee)).map((c,i)=>[i+1,{content:c[0]+'. '+c[1]}]),startY:y,styles:{fontSize:8.6,cellPadding:1.6,valign:'top'},headStyles:{fillColor:[12,12,14],textColor:[228,196,110]},columnStyles:{0:{cellWidth:8}},margin:{left:14,right:14},
        didParseCell:d=>{if(d.section==='body'&&d.column.index===1)d.cell.styles.fontStyle='normal'}});y=doc.lastAutoTable.finalY+5;
      if(y>230){doc.addPage();y=16}
      doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text('Declaration by the Client',14,y);y+=3;doc.setFont('helvetica','normal');
      if(cl.noread){const im=await urduImg(UR_DECL,1100);const wmm=182,hmm=im.h*wmm/im.w;if(y+hmm>260){doc.addPage();y=16}doc.addImage(im.data,'PNG',14,y,wmm,hmm);y+=hmm+4}
      else{doc.setFontSize(9);const L=doc.splitTextToSize(EN_DECL,182);if(y+L.length*4.4>260){doc.addPage();y=16}doc.text(L,14,y+4);y+=L.length*4.4+6}
      if(y>240){doc.addPage();y=20}y+=16;doc.setDrawColor(150,118,40);doc.line(14,y,74,y);doc.line(W-74,y,W-14,y);
      if(cl.noread){doc.rect(84,y-22,32,26)}doc.setFontSize(8.5);doc.text(cl.noread?'Client (signature)':'Client signature',44,y+5,{align:'center'});if(cl.noread)doc.text('Thumb impression',100,y+8,{align:'center'});doc.text('Advocate',W-44,y+5,{align:'center'});
      y+=18;doc.line(14,y,74,y);doc.line(W-74,y,W-14,y);doc.text('Witness 1 (name, CNIC)',44,y+5,{align:'center'});doc.text('Witness 2 (name, CNIC)',W-44,y+5,{align:'center'});
      if(!fz.agreedOn&&isAdmin)put('fees',cid,{...strip(fz),agreedOn:TODAY})}
    else{const rows=[['Agreed fee','',rs(fz.fee)],...live(fz.expenses).filter(e=>e.bill!==false).map(e=>[fd(e.d),'Expense'+(e.note?': '+e.note:''),rs(e.amt)]),...live(fz.adjust).map(x=>[fd(x.d),(x.kind==='woff'?'Write-off':'Discount')+(x.note?': '+x.note:''),'- '+rs(x.amt)]),...live(fz.payments).slice().sort((a,b)=>a.d<b.d?-1:1).map(p=>[fd(p.d),'Payment received '+(p.rno||'')+(p.mode?' ('+p.mode+')':''),'- '+rs(p.amt)])];
      doc.autoTable({head:[['Date','Details','Amount']],body:rows,foot:[['',credit(cid)?'Advance (credit)':'Balance due',rs(credit(cid)||bal(cid))]],startY:y,styles:{fontSize:9.5},headStyles:{fillColor:[12,12,14],textColor:[228,196,110]},footStyles:{fillColor:[245,223,160],textColor:[20,20,20],fontStyle:'bold'},columnStyles:{2:{halign:'right'}},margin:{left:14,right:14}});
      const ni=nextInst(cid);if(ni){doc.setFontSize(10);doc.text('Next payment due: '+rs(ni.due)+' on '+fd(ni.d),14,doc.lastAutoTable.finalY+8)}}
    doc.setFontSize(7.5);doc.setTextColor(90,90,90);doc.text(FIRM.contact,W/2,290,{align:'center'});
    const name=(kind==='agree'?'Fee-agreement-':'Fee-statement-')+(cl.name||'client').replace(/[^\w]+/g,'-')+'.pdf';
    const msg=kind==='agree'?`Assalam-o-Alaikum ${cl.name||''}, please find the fee agreement for "${ctitle(c)}". — ${FIRM.name}`:`Assalam-o-Alaikum ${cl.name||''}, please find your fee statement for "${ctitle(c)}". Balance: ${rs(bal(cid))}. — ${FIRM.name}`;
    await shareOrSave(name,doc.output('blob'),{share:true,text:msg,wa:waLink(cl.phone,msg)})}
  catch(x){toast('Could not make the PDF')}}
async function receipt(cid,i,how){
  try{const r=await makeReceipt(cid,i);if(!r)return;
    if(how==='print'){openBlob(r.blob,r.name);return}
    const msg=`Assalam-o-Alaikum ${cname(r.c)}, received with thanks ${rs(r.p.amt)} on ${fd(r.p.d)} for "${ctitle(r.c)}". Receipt ${r.p.rno||''} attached. ${r.bal<0?'Advance: '+rs(-r.bal):'Balance: '+rs(r.bal)}. — ${FIRM.name}, 0333-3621111`;
    if(how==='wa')await shareOrSave(r.name,r.blob,{share:true,text:msg,wa:waLink(cphone(r.c),msg)});
    else if(how==='email'){const cl=cli(r.c.clientId);await shareOrSave(r.name,r.blob,{share:true,text:msg});if(!mobile()&&cl.email)window.open('mailto:'+encodeURIComponent(cl.email)+'?subject='+encodeURIComponent('Fee receipt '+(r.p.rno||''))+'&body='+encodeURIComponent(msg+'\n\n(PDF receipt attached)'),'_blank')}
    else await shareOrSave(r.name,r.blob)}
  catch(e){toast('Could not make the receipt')}
}

/* ---------- pieces ---------- */
const nextCourt=(d,n)=>{let x=addDays(d,n);if(new Date(x+'T00:00').getDay()===0)x=addDays(x,1);return x};
const addMon=d=>{const x=new Date(d+'T00:00');const m=x.getMonth();x.setMonth(m+1);if(x.getMonth()!==(m+1)%12)x.setDate(0);let r=iso(x);if(x.getDay()===0)r=addDays(r,1);return r};
function todayCards(tl){const g={};for(const c of tl)(g[c.court||'—']=g[c.court||'—']||[]).push(c);
  return Object.entries(g).map(([ct,l])=>`<div class="tc-court">⚖️ ${esc(ct)}${l[0].judge?' · '+esc(l[0].judge):''} <span>${l.length}</span></div>`+l.map(c=>{const w=waHear(c);return `<div class="tcard" data-tid="${esc(c.id)}">
    <div class="tc-h" data-a="tcOpen" data-id="${esc(c.id)}"><div><b>${esc(ctitle(c))}</b><small>${esc(cname(c)||'')}${c.caseNo?' · '+esc(c.caseNo):''}${c.stage?' · '+esc(c.stage):''}</small></div><span class="tc-go">✍️</span></div>
    <div class="tc-f" hidden><label>${esc(t('resOrder'))}<input type="text" data-f="order" autocomplete="off"></label>
      <div class="tc-chips">${[[7,'w1'],[14,'w2']].map(([n,k])=>`<button type="button" class="sm" data-a="tcChip" data-v="${nextCourt(TODAY,n)}">${esc(t(k))}</button>`).join('')}<button type="button" class="sm" data-a="tcChip" data-v="${addMon(TODAY)}">${esc(t('m1'))}</button><input type="date" data-f="next" aria-label="${esc(t('resNext'))}"></div>
      <label>${esc(t('resFor'))}<input type="text" data-f="stage" value="${esc(c.stage||'')}" autocomplete="off"></label>
      <div class="acts"><button class="pri" type="button" data-a="tcSave" data-id="${esc(c.id)}">${esc(t('resSave'))}</button><button type="button" class="ghost" data-a="open" data-id="${esc(c.id)}">${esc(t('details'))}</button><button type="button" class="ghost" data-a="editCase" data-id="${esc(c.id)}">✏️ ${esc(t('edit'))}</button>${w?`<a class="btn ghost" href="${esc(w)}" target="_blank" rel="noopener">💬</a>`:''}</div></div></div>`}).join('')).join('')}
function rowHTML(c,pre){
  const b=isAdmin?bal(c.id):0,w=waHear(c);
  const na=naOpen(c);
  return `<div class="row"><div class="main" data-a="open" data-id="${esc(c.id)}"><h3>${esc(ctitle(c))}</h3>
  <div class="meta">${pre?esc(pre)+' · ':''}${esc(cname(c))}${c.court?' · '+esc(c.court):''}${c.caseNo?' · '+esc(c.caseNo):''}</div>${na?`<div class="meta" style="color:var(--gold2)">➜ ${esc(na.text)}${na.d?' · '+fd(na.d):''}</div>`:''}
  <div class="tags">${c.stage?`<span class="tag">${esc(c.stage)}</span>`:''}${c.type?`<span class="tag">${esc(c.type)}</span>`:''}${isAdmin&&owed(c.id)?(b?`<span class="tag due">${esc(t('balance'))} ${rs(b)}</span>`:`<span class="tag paid">${esc(t('balance'))} 0</span>`):''}</div></div>
  <div class="acts"><button class="sm" type="button" data-a="hear" data-id="${esc(c.id)}">${esc(t('update'))}</button><button class="sm ghost" type="button" data-a="editCase" data-id="${esc(c.id)}">✏️ ${esc(t('edit'))}</button>${isAdmin?`<button class="sm" type="button" data-a="pay" data-id="${esc(c.id)}">${esc(t('addFee'))}</button>`:''}${w?`<a class="btn sm ghost" href="${esc(w)}" target="_blank" rel="noopener">${esc(t('whatsapp'))}</a>`:''}</div></div>`;
}
const chip=(v,l,alert)=>`<div class="chip ${alert?'alert':''}"><b>${esc(v)}</b><small>${esc(l)}</small></div>`;
const bars=(list,fmt)=>{const m=Math.max(1,...list.map(x=>x[1]));return list.length?`<div class="bars">${list.map(([l,v])=>`<div class="br"><span title="${esc(l)}">${esc(l)}</span><div class="tr"><div style="width:${(v/m*100).toFixed(1)}%"></div></div><b>${esc(fmt?fmt(v):v)}</b></div>`).join('')}</div>`:`<div class="meta">—</div>`};
const count=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x)||'—';m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
const clientBal=cid=>cases.filter(x=>x.clientId===cid).reduce((a,x)=>a+bal(x.id),0);
function feeRemLink(cid){const o=MASK;MASK=false;try{return feeRemLink_(cid)}finally{MASK=o}}
function feeRemLink_(cid){const cl=cli(cid);const cs=cases.filter(x=>x.clientId===cid&&bal(x.id)>0);if(!cs.length)return '';const tot=cs.reduce((a,x)=>a+bal(x.id),0);
  return waLink(cl.phone,`السلام علیکم ${cl.name||''}،\nمیاں لاء ایسوسی ایٹس کی جانب سے نرم یاددہانی: ${cs.map(x=>'"'+ctitle(x)+'" ('+rs(bal(x.id))+')').join('، ')} کی فیس میں ${rs(tot)} باقی ہیں۔ براہ کرم سہولت کے مطابق ادائیگی کا بندوبست فرما دیں۔ جزاک اللہ۔\n${FIRM.adv}، 0333-3621111\n\nAssalam-o-Alaikum ${cl.name||''}, a gentle reminder from ${FIRM.name}: fee balance of ${rs(tot)} is pending for ${cs.map(x=>'"'+ctitle(x)+'" ('+rs(bal(x.id))+')').join(', ')}. Kindly arrange it at your convenience. JazakAllah. — ${FIRM.adv}, 0333-3621111`)}
const dueSoon=()=>cases.filter(c=>c.status==='Active').flatMap(c=>(c.deadlines||[]).map((x,i)=>({c,x,i}))).filter(o=>!o.x.done&&o.x.d&&addDays(o.x.d,-(o.x.rem===0?0:(+o.x.rem||2)))<=TODAY).sort((a,b)=>a.x.d<b.x.d?-1:1);
const daysLeft=d=>Math.round((new Date(d+'T00:00')-new Date(TODAY+'T00:00'))/864e5);
const upcomingDl=()=>cases.filter(c=>c.status==='Active').flatMap(c=>(c.deadlines||[]).map((x,i)=>({c,x,i}))).filter(o=>!o.x.done&&o.x.d&&o.x.d<=addDays(TODAY,15)).sort((a,b)=>a.x.d<b.x.d?-1:1);

/* ---------- views ---------- */
function searchAll(q){q=q.toLowerCase().trim();if(!q)return '';const has=s=>String(s||'').toLowerCase().includes(q);
  const cl=clients.filter(c=>[c.name,c.phone,c.cnic,c.email].some(has)).slice(0,15);
  const cs=cases.filter(c=>[ctitle(c),cname(c),cphone(c),c.caseNo,c.fir,c.opp,c.court,c.judge,c.oppCounsel,c.ps,c.sections].some(has)).slice(0,20);
  if(!cl.length&&!cs.length)return `<div class="empty">${esc(t('noResults'))}</div>`;
  return `<div class="hist">${cl.map(c=>`<div><a href="#" data-a="openClient" data-id="${esc(c.id)}"><b>${esc(c.name||t('untitledClient'))}</b></a> <span class="meta">${esc(t('client'))}${c.phone?' · '+esc(c.phone):''} · ${cases.filter(x=>x.clientId===c.id).length} ${esc(t('cases_n'))}</span></div>`).join('')}${cs.map(c=>`<div><a href="#" data-a="open" data-id="${esc(c.id)}"><b>${esc(ctitle(c))}</b></a> <span class="meta">${esc(cname(c))}${c.caseNo?' · '+esc(c.caseNo):''}${c.court?' · '+esc(c.court):''} · ${esc(t('nextDate'))} ${fd(c.nextDate)}</span></div>`).join('')}</div>`}
function prepPanel(tml){const tom=addDays(TODAY,1),ap=apptsOn(tom);
  const nas=cases.filter(c=>c.status==='Active'&&naOpen(c)&&naOpen(c).d&&naOpen(c).d<=tom&&naOpen(c).d>=TODAY);
  const dls=cases.filter(c=>c.status==='Active').flatMap(c=>(c.deadlines||[]).filter(x=>!x.done&&x.d===tom).map(x=>({c,x})));
  const fus=clients.filter(c=>fuOpen(c)&&fuOpen(c).fu===tom);
  const fees2=isAdmin?cases.filter(c=>c.status==='Active').map(c=>({c,ni:nextInst(c.id)})).filter(o=>o.ni&&o.ni.d===tom):[];
  const ot=otasks().filter(x=>!x.done&&x.d===tom);
  if(!tml.length&&!ap.length&&!nas.length&&!dls.length&&!fus.length&&!fees2.length&&!ot.length)return `<h2 class="sec">${esc(t('prepTitle'))}</h2><div class="empty">${esc(t('prepNone'))}</div>`;
  const docsN=tml.reduce((s,c)=>s+(c.docs||[]).length,0);
  return `<div class="panel"><h3>${esc(t('prepTitle'))} · ${fd(tom)}</h3>
  ${tml.length?`<p class="meta">📁 ${esc(t('prepCarry'))}: <b>${tml.length}</b>${docsN?' · '+docsN+' '+esc(t('bkDocs')):''}</p><div class="hist">${tml.sort((a,b)=>(a.court||'').localeCompare(b.court||'')).map(c=>{const w=waHear(c),na=naOpen(c);return `<div><a href="#" data-a="open" data-id="${esc(c.id)}"><b>${esc(ctitle(c))}</b></a> <span class="meta">${esc(cname(c))}${c.court?' · '+esc(c.court):''}${c.stage?' · '+esc(c.stage):''}</span>${na?`<br><span style="color:var(--gold2)">➜ ${esc(na.text)}</span>`:''}<span class="sp"></span>${w?`<a class="btn sm ghost" href="${esc(w)}" target="_blank" rel="noopener">${esc(t('waRem'))}</a>`:''}</div>`}).join('')}</div>`:''}
  ${nas.length||dls.length||ot.length?`<h4>${esc(t('prepTodo'))}</h4><div class="hist">${ot.map(otRow).join('')}${nas.map(c=>`<div>➜ ${esc(naOpen(c).text)} <span class="meta">${esc(whoL(naOpen(c).who))} · ${esc(ctitle(c))}</span></div>`).join('')}${dls.map(o=>`<div class="x"><b>${esc(o.x.label)}</b> · ${esc(ctitle(o.c))}</div>`).join('')}</div>`:''}
  ${ap.length?`<h4>${esc(t('appointments'))}</h4><div class="hist">${ap.map(apptRow).join('')}</div>`:''}
  ${fus.length?`<h4>${esc(t('prepContact'))}</h4><div class="hist">${fus.map(c=>`<div><a href="#" data-a="openClient" data-id="${esc(c.id)}">${esc(c.name||'')}</a> <span class="meta">${esc(fuOpen(c).note||'')}</span></div>`).join('')}</div>`:''}
  ${fees2.length?`<h4>${esc(t('feesDueTom'))}</h4><div class="hist">${fees2.map(o=>`<div><b>${rs(o.ni.due)}</b> · ${esc(cname(o.c))} · ${esc(ctitle(o.c))}</div>`).join('')}</div>`:''}
  ${tml.length?`<div class="acts" style="margin-top:10px"><button class="sm" type="button" data-a="causePdf">${esc(t('causeList'))}</button><button class="sm" type="button" data-a="roundSheet">${esc(t('roundSheet'))}</button><button class="sm" type="button" data-a="waAll">${esc(t('waAll'))}</button></div>`:''}</div>`}
const otRow=x=>{const c=x.cid&&byId(x.cid);return `<div class="${x.done?'':x.d&&x.d<TODAY?'x':''}">${x.done?'<s>':''}<b>${esc(x.type&&x.type!=='Other'?x.type:'')}</b>${x.type&&x.type!=='Other'&&x.text?' — ':''}${esc(x.text||'')}${x.done?'</s>':''} <span class="meta">${esc(whoL(x.who))}${x.d?' · '+fd(x.d):''}${x.done&&x.doneOn?' · ✓ '+fd(x.doneOn):''}</span>${c?` · <a href="#" data-a="open" data-id="${esc(c.id)}">${esc(ctitle(c))}</a>`:''}<span class="sp"></span>${x.done?'':`<button class="sm" type="button" data-a="otDone" data-id="${esc(x.id)}">${esc(t('done'))}</button>`}<button class="sm ghost" type="button" data-a="otEdit" data-id="${esc(x.id)}">${esc(t('edit'))}</button></div>`};
function vTasks(){const open=otasks().filter(x=>!x.done).sort((x,y)=>(x.d||'9')<(y.d||'9')?-1:1),done=otasks().filter(x=>x.done).sort((x,y)=>(y.doneOn||'')<(x.doneOn||'')?-1:1).slice(0,20);
  const mine=w=>open.filter(x=>(WHO.includes(x.who)?x.who:'Advocate')===w);
  let h=`<div class="acts" style="margin-bottom:14px"><button class="pri" type="button" data-a="otEdit">${esc(t('otAdd'))}</button></div>`;
  if(!open.length)h+=`<div class="empty">${esc(t('otNone'))}</div>`;
  for(const w of WHO){const l=mine(w);if(l.length)h+=`<h2 class="sec">${esc(whoL(w))} · ${l.length}</h2><div class="hist">${l.map(otRow).join('')}</div>`}
  if(done.length)h+=`<h2 class="sec">${esc(t('otDoneList'))}</h2><div class="hist">${done.map(otRow).join('')}</div>`;
  return h}
function vHome(){
  const act=cases.filter(c=>c.status==='Active'),tom=addDays(TODAY,1),wk=addDays(TODAY,7),dd=new Date(TODAY+'T00:00');
  const tl=act.filter(c=>c.nextDate===TODAY).sort((a,b)=>(a.court||'').localeCompare(b.court||'')),tml=act.filter(c=>c.nextDate===tom);
  const pend=act.flatMap(c=>(c.deadlines||[]).map((x,i)=>({c,x,i}))).filter(o=>!o.x.done&&o.x.d&&o.x.d<=wk).sort((a,b)=>a.x.d<b.x.d?-1:1),odl=pend.filter(o=>o.x.d<TODAY);
  const noRes=act.filter(c=>c.nextDate&&c.nextDate<TODAY);
  const nas=act.filter(c=>naOpen(c)).map(c=>({c,na:naOpen(c)})).sort((x,y)=>(x.na.d||'9')<(y.na.d||'9')?-1:1),naOver=nas.filter(o=>o.na.d&&o.na.d<TODAY);
  const limChk=cases.filter(c=>c.status==='Decided'&&c.closeDate&&c.closeDate>=addDays(TODAY,-30)&&!/in favour/i.test(c.closeReason||'')&&!(c.deadlines||[]).some(x=>/^Limitation|limitation/i.test(x.label||'')));
  const fdue=isAdmin?act.map(c=>({c,ni:nextInst(c.id)})).filter(o=>o.ni&&o.ni.d<=wk):[];
  let h='';
  if(DRAFT)h+=`<div class="note">${esc(t('draftFound'))} <b>${esc(t('f_'+DRAFT.f))}</b> · <button class="sm pri" type="button" data-a="draftGo">${esc(t('continue'))}</button> <button class="sm ghost" type="button" data-a="draftDrop">${esc(t('discard'))}</button></div>`;
  h+=`<h2 class="sec" style="margin-top:0">${esc(WD[dd.getDay()])} · ${fd(TODAY)}</h2>`;
  h+=`<button type="button" class="pri as-home" data-a="asOpen">${esc(t('asHomeBtn'))}</button>`;
  h+=`<div class="bar"><input id="gq" type="search" placeholder="${esc(t('searchAll'))}" value="${esc(ui.gq)}" autocomplete="off"></div>`;
  if(ui.gq.trim())return h+searchAll(ui.gq);
  const card=(n,l,v,al)=>`<button type="button" class="chip ${al?'alert':''}" data-a="tab" data-v="${v}" data-nav="1"><b>${esc(n)}</b><small>${esc(l)}</small></button>`;
  h+=`<div class="chips">${card(tl.length,t('todayH'),'diary')}${card(tml.length,t('tomorrowH'),'diary')}${card(pend.length,t('filingsWeek'),'diary',odl.length)}${isAdmin?card(fdue.length,t('feesDueWeek'),'fee',fdue.some(o=>o.ni.d<TODAY)):''}</div>`;
  h+=`<div class="acts" style="margin:4px 0 14px"><button class="pri" type="button" data-a="tab" data-v="results">✍️ ${esc(t('resBtn'))} (${resList().length})</button><button class="pri" type="button" data-a="hearHome">📋 ${esc(t('qImport'))}</button><button type="button" data-a="waTom">💬 ${esc(t('qWa'))} (${tml.length})</button><button type="button" class="${dd.getDay()===0||dd.getDay()===1?'pri':''}" data-a="tab" data-v="brief">📊 ${esc(t('briefBtn'))}</button></div>`;
  h+=`<div class="acts" style="margin:-6px 0 18px"><button type="button" data-a="newEnq">${esc(t('newEnq'))}</button><button type="button" data-a="newClient">${esc(t('newClient'))}</button><button type="button" data-a="newCase">${esc(t('newCase'))}</button><button type="button" class="ghost" data-a="causePdf">${esc(t('causeList'))}</button><button type="button" class="ghost" data-a="roundSheet">${esc(t('roundSheet'))}</button></div>`;
  if(noRes.length||odl.length||naOver.length||limChk.length)h+=`<div class="panel" style="border-color:var(--tape)"><h3 class="danger">${esc(t('needAttention'))}</h3><div class="hist">${limChk.map(c=>`<div class="x"><b>${esc(t('limCheck'))}</b> · <a href="#" data-a="open" data-id="${esc(c.id)}">${esc(ctitle(c))}</a> <span class="meta">${esc(c.closeReason||t('st_Decided'))} · ${fd(c.closeDate)}</span><span class="sp"></span><button class="sm" type="button" data-a="limEdit" data-id="${esc(c.id)}">${esc(t('limSet'))}</button></div>`).join('')}${naOver.map(o=>`<div class="x"><b>${esc(t('nextAction'))}</b> · ${esc(o.na.text)} · ${fd(o.na.d)} · <a href="#" data-a="open" data-id="${esc(o.c.id)}">${esc(ctitle(o.c))}</a><span class="sp"></span><button class="sm" type="button" data-a="naDone" data-id="${esc(o.c.id)}">${esc(t('done'))}</button></div>`).join('')}${odl.map(o=>`<div class="x"><b>${esc(t('overdueDl'))}</b> ${esc(o.x.label||'')} · ${fd(o.x.d)} · <a href="#" data-a="open" data-id="${esc(o.c.id)}">${esc(ctitle(o.c))}</a><span class="sp"></span><button class="sm" type="button" data-a="dlDone" data-id="${esc(o.c.id)}" data-i="${o.i}">${esc(t('done'))}</button></div>`).join('')}${noRes.sort((a,b)=>a.nextDate<b.nextDate?-1:1).map(c=>`<div><b>${esc(t('noResult'))}</b> · ${fd(c.nextDate)} · <a href="#" data-a="open" data-id="${esc(c.id)}">${esc(ctitle(c))}</a> <span class="meta">${esc(cname(c))}</span><span class="sp"></span><button class="sm pri" type="button" data-a="hear" data-id="${esc(c.id)}">${esc(t('update'))}</button></div>`).join('')}</div></div>`;
  const apT=apptsOn(TODAY),fus=clients.map(c=>({c,f:fuOpen(c)})).filter(o=>o.f&&o.f.fu<=TODAY);
  if(apT.length)h+=`<h2 class="sec">${esc(t('apptToday'))}</h2><div class="hist">${apT.map(apptRow).join('')}</div>`;
  if(fus.length)h+=`<h2 class="sec">${esc(t('followUps'))}</h2><div class="hist">${fus.map(o=>`<div class="${o.f.fu<TODAY?'x':''}"><a href="#" data-a="openClient" data-id="${esc(o.c.id)}"><b>${esc(o.c.name||t('untitledClient'))}</b></a> · ${fd(o.f.fu)}${o.f.note?' · <span class="meta">'+esc(o.f.note)+'</span>':''}<span class="sp"></span>${o.c.phone?`<a class="btn sm ghost" href="tel:${esc(dg(o.c.phone))}">${esc(t('call'))}</a>`:''}<button class="sm" type="button" data-a="logFor" data-id="${esc(o.c.id)}">${esc(t('logAdd'))}</button></div>`).join('')}</div>`;
  if(settings.icsAt&&settings.icsSig&&settings.icsSig!==icsSig(settings.icsAt))h+=`<div class="note">📅 ${esc(t('icsStale'))} <button class="sm pri" type="button" data-a="ics">${esc(t('icsUpdate'))}</button></div>`;
  h+=`<h2 class="sec">${esc(t('todayH'))} · ${tl.length}</h2>`+(tl.length?todayCards(tl):`<div class="empty">${esc(t('nothingToday'))}</div>`);
  h+=prepPanel(tml);
  {const ot=otasks().filter(x=>!x.done&&(!x.d||x.d<=wk)).sort((x,y)=>(x.d||'9')<(y.d||'9')?-1:1);if(ot.length)h+=`<h2 class="sec">${esc(t('otTitle'))}</h2><div class="hist">${ot.slice(0,15).map(otRow).join('')}</div>`}
  const nw=nas.filter(o=>!o.na.d||o.na.d>=TODAY).slice(0,15);if(nw.length)h+=`<h2 class="sec">${esc(t('nextActions'))}</h2><div class="hist">${nw.map(o=>`<div><b>${esc(o.na.text)}</b> <span class="meta">${esc(whoL(o.na.who))}${o.na.d?' · '+fd(o.na.d):''}</span> · <a href="#" data-a="open" data-id="${esc(o.c.id)}">${esc(ctitle(o.c))}</a><span class="sp"></span><button class="sm ghost" type="button" data-a="naDone" data-id="${esc(o.c.id)}">${esc(t('done'))}</button></div>`).join('')}</div>`;
  const pw=pend.filter(o=>o.x.d>=TODAY);if(pw.length)h+=`<h2 class="sec">${esc(t('filingsWeek'))}</h2><div class="hist">${pw.map(o=>`<div><b>${fd(o.x.d)}</b> ${esc(o.x.label||'')} · <a href="#" data-a="open" data-id="${esc(o.c.id)}">${esc(ctitle(o.c))}</a><span class="sp"></span><button class="sm ghost" type="button" data-a="dlDone" data-id="${esc(o.c.id)}" data-i="${o.i}">${esc(t('done'))}</button></div>`).join('')}</div>`;
  if(fdue.length)h+=`<h2 class="sec">${esc(t('feesDueWeek'))}</h2><div class="hist">${fdue.map(o=>`<div class="${o.ni.d<TODAY?'x':''}"><b>${rs(o.ni.due)}</b> · ${fd(o.ni.d)} · <a href="#" data-a="openClient" data-id="${esc(o.c.clientId||'')}">${esc(cname(o.c)||t('untitledClient'))}</a> · ${esc(ctitle(o.c))}<span class="sp"></span><button class="sm" type="button" data-a="pay" data-id="${esc(o.c.id)}">${esc(t('addFee'))}</button></div>`).join('')}</div>`;
  if(!cases.length&&!clients.length)h+=`<div class="empty"><h3>${esc(t('emptyDiary'))}</h3><p>${esc(t('emptyDiary2'))}</p></div>`;
  return h}
function vDiary(){
  const act=cases.filter(c=>c.status==='Active'),tom=addDays(TODAY,1),wk=addDays(TODAY,7);
  const past=act.filter(c=>c.nextDate&&c.nextDate<TODAY),dls=upcomingDl();
  let h='';
  {const ap=appts().filter(x=>!x.done&&x.d>=TODAY&&x.d<=wk).sort((x,y)=>(x.d+(x.time||''))<(y.d+(y.time||''))?-1:1),apo=appts().filter(x=>!x.done&&x.d<TODAY);
   h+=`<div class="panel"><h3>${esc(t('appointments'))}</h3>${ap.length||apo.length?`<div class="hist">${apo.map(x=>`<div class="x">${fd(x.d)} · ${apptRow(x).replace(/^<div[^>]*>/,'').replace(/<\/div>$/,'')}</div>`).join('')}${ap.map(x=>`<div>${fd(x.d)} · ${apptRow(x).replace(/^<div[^>]*>/,'').replace(/<\/div>$/,'')}</div>`).join('')}</div>`:`<p class="meta">${esc(t('noAppt'))}</p>`}<button class="sm" type="button" data-a="appt">${esc(t('apptAdd'))}</button></div>`}
  const tomL=act.filter(c=>c.nextDate===tom),ds=dueSoon();
  const fd2=isAdmin?cases.filter(c=>c.status==='Active').map(c=>({c,ni:nextInst(c.id)})).filter(o=>o.ni&&addDays(o.ni.d,-(+o.ni.rem||0))<=TODAY):[];
  if(tomL.length||ds.length||fd2.length)h+=`<div class="panel"><h3>${esc(t('reminders'))}</h3><div class="hist">${fd2.map(o=>`<div class="${daysLeft(o.ni.d)<=0?'x':''}"><b>${esc(t('feeDueOn'))}</b> ${rs(o.ni.due)} — ${esc(cname(o.c))} · ${esc(ctitle(o.c))} · ${dl(o.ni.d)}<span class="sp"></span>${o.c.clientId&&cphone(o.c)?`<button class="sm" type="button" data-a="feeRem" data-id="${esc(o.c.clientId)}">${esc(t('feeReminder'))}</button>`:''}</div>`).join('')}${tomL.length?`<div><b>${esc(t('tomorrow'))}:</b> ${tomL.length} ${esc(t('cases_n'))} — ${tomL.slice(0,4).map(c=>esc(ctitle(c))).join(', ')}${tomL.length>4?'…':''}<span class="sp"></span><button class="sm" type="button" data-a="waAll">${esc(t('waAll'))}</button></div>`:''}${ds.map(o=>{const n=daysLeft(o.x.d);return `<div class="${n<=0?'x':''}"><b>${esc(o.x.label||t('deadline'))}</b> — ${esc(ctitle(o.c))} · ${n<0?esc(t('overdue')):n===0?esc(t('today')):n+' '+esc(t('daysLeft'))} (${fd(o.x.d)})<span class="sp"></span><button class="sm ghost" type="button" data-a="dlDone" data-id="${esc(o.c.id)}" data-i="${o.i}">${esc(t('done'))}</button></div>`}).join('')}</div></div>`;
  h+=`<div class="chips">${chip(act.filter(c=>c.nextDate===TODAY).length,t('today'))}${chip(act.filter(c=>c.nextDate===tom).length,t('tomorrow'))}${chip(act.filter(c=>c.nextDate>=TODAY&&c.nextDate<=wk).length,t('next7'))}${chip(past.length,t('passed'),past.length)}${chip(dls.length,t('deadlines'),dls.some(o=>o.x.d<=TODAY))}${chip(act.filter(c=>!c.nextDate).length,t('noDate'))}</div>`;
  h+=`<div class="bar"><b>${esc(t('causeList'))}</b><input type="date" id="causeD" value="${esc(ui.cause)}" aria-label="${esc(t('causeList'))}"><button class="sm" type="button" data-a="causePdf">${esc(t('pdf'))}</button><button class="sm" type="button" data-a="causeXls">${esc(t('excel'))}</button><button class="sm" type="button" data-a="causePrint">${esc(t('print'))}</button><button class="sm" type="button" data-a="roundSheet">${esc(t('roundSheet'))}</button><button class="sm" type="button" data-a="waAll">${esc(t('waAll'))}</button></div>`;
  if(!cases.length)return h+`<div class="empty"><h3>${esc(t('emptyDiary'))}</h3><p>${esc(t('emptyDiary2'))}</p></div>`;
  if(dls.length)h+=`<div class="day"><div class="dt past"><b>${esc(t('deadline'))}</b><span>${dls.length}</span></div><div class="rows">${dls.map(o=>`<div class="row"><div class="main" data-a="open" data-id="${esc(o.c.id)}"><h3>${esc(o.x.label||t('deadline'))} — ${fd(o.x.d)}</h3><div class="meta">${esc(ctitle(o.c))} · ${esc(cname(o.c))}</div></div><div class="acts"><button class="sm" type="button" data-a="dlDone" data-id="${esc(o.c.id)}" data-i="${o.i}">${esc(t('done'))}</button></div></div>`).join('')}</div></div>`;
  if(past.length)h+=`<div class="day"><div class="dt past"><b>${esc(t('update'))}</b><span>${esc(t('passed'))}</span></div><div class="rows">${past.sort((a,b)=>a.nextDate<b.nextDate?-1:1).map(c=>rowHTML(c,t('wasFixed')+' '+fd(c.nextDate))).join('')}</div></div>`;
  const up=act.filter(c=>c.nextDate>=TODAY).sort((a,b)=>a.nextDate<b.nextDate?-1:a.nextDate>b.nextDate?1:(a.court||'').localeCompare(b.court||''));
  const days=[...new Set(up.map(c=>c.nextDate))].slice(0,30);
  for(const d of days){const dd=new Date(d+'T00:00'),list=up.filter(c=>c.nextDate===d);
    h+=`<div class="day"><div class="dt"><b>${dd.getDate()} ${MON[dd.getMonth()]}</b><span>${esc(d===TODAY?t('today'):d===tom?t('tomorrow'):WD[dd.getDay()])} · ${list.length} ${esc(t('cases_n'))}</span></div><div class="rows">${list.map(c=>rowHTML(c)).join('')}</div></div>`}
  if(!days.length&&!past.length)h+=`<div class="empty">${esc(t('noUpcoming'))}</div>`;
  return h;
}
function vCal(){
  const [y,m]=calM.split('-').map(Number),first=new Date(y,m-1,1),start=new Date(y,m-1,1-first.getDay());
  const act=cases.filter(c=>c.status==='Active');
  const cnt={};act.forEach(c=>{if(c.nextDate)cnt[c.nextDate]=(cnt[c.nextDate]||0)+1});
  const dlc={};act.forEach(c=>(c.deadlines||[]).forEach(x=>{if(!x.done&&x.d)dlc[x.d]=(dlc[x.d]||0)+1}));appts().forEach(x=>{if(!x.done&&x.d)dlc[x.d]=(dlc[x.d]||0)+1});
  let h=`<div class="calh"><button class="sm" type="button" data-a="calPrev" aria-label="${esc(t('prev'))}">‹</button><h2>${MON[m-1]} ${y}</h2><button class="sm" type="button" data-a="calNext" aria-label="${esc(t('next'))}">›</button></div><div class="cal">${WD.map(w=>`<div class="wd">${w}</div>`).join('')}`;
  for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=iso(d);
    h+=`<button type="button" data-a="calDay" data-d="${s}" class="${d.getMonth()!==m-1?'out':''} ${s===TODAY?'td':''} ${s===calDay?'sel':''}">${d.getDate()}${cnt[s]?`<i>${cnt[s]}</i>`:''}${dlc[s]?`<u>● ${dlc[s]}</u>`:''}</button>`}
  h+=`</div><h2 class="sec">${WD[new Date(calDay+'T00:00').getDay()]}, ${fd(calDay)}</h2>`;
  const list=act.filter(c=>c.nextDate===calDay),dl=act.flatMap(c=>(c.deadlines||[]).filter(x=>!x.done&&x.d===calDay).map(x=>({c,x})));
  {const ap=apptsOn(calDay);h+=(ap.length?`<div class="hist" style="margin-bottom:12px">${ap.map(apptRow).join('')}</div>`:'')+`<div class="acts" style="margin-bottom:12px"><button class="sm" type="button" data-a="appt">${esc(t('apptAdd'))}</button></div>`}
  h+=dl.map(o=>`<div class="note">${esc(t('deadline'))}: ${esc(o.x.label||'')} — ${esc(ctitle(o.c))}</div>`).join('');
  return h+(list.length?`<div class="rows">${list.map(c=>rowHTML(c)).join('')}</div>`:`<div class="empty">${esc(t('nothingDay'))}</div>`);
}
function vCases(){
  const q=ui.q.toLowerCase(),f=ui.f;
  const list=cases.filter(c=>(f==='All'||c.status===f||(f==='Fee due'&&bal(c.id)>0))&&(!q||[ctitle(c),cname(c),cphone(c),c.opp,c.court,c.judge,c.oppCounsel,c.caseNo,c.fir,c.ps,c.sections,c.type].join(' ').toLowerCase().includes(q))).sort((a,b)=>(a.nextDate||'9')<(b.nextDate||'9')?-1:1);
  const opts=[...ST,...(isAdmin?['Fee due']:[]),'All'];
  let h=`<div class="bar"><input id="q" type="search" placeholder="${esc(t('search'))}" value="${esc(ui.q)}"><select id="f">${opts.map(o=>`<option value="${o}" ${o===f?'selected':''}>${esc(o==='All'?t('all'):o==='Fee due'?t('feeDue'):stL(o))}</option>`).join('')}</select><button type="button" class="sm" data-a="backup">${esc(t('backup'))}</button></div>`;
  if(!list.length)return h+`<div class="empty">${esc(t('noMatch'))}</div>`;
  return h+`<table class="stack"><thead><tr><th>${esc(t('title'))}</th><th>${esc(t('client'))}</th><th>${esc(t('court'))}</th><th>${esc(t('nextDate'))}</th><th>${esc(t('status'))}</th>${isAdmin?`<th class="n">${esc(t('balance'))}</th>`:''}<th></th></tr></thead><tbody>${list.map(c=>`<tr data-a="open" data-id="${esc(c.id)}"><td><b>${esc(ctitle(c))}</b>${c.caseNo||c.fir?`<div class="meta">${esc([c.caseNo,c.fir?'FIR '+c.fir:''].filter(Boolean).join(' · '))}</div>`:''}</td><td>${esc(cname(c))}</td><td>${esc(c.court)}</td><td style="white-space:nowrap">${fd(c.nextDate)}</td><td>${esc(stL(c.status))}</td>${isAdmin?`<td class="n">${owed(c.id)?rs(bal(c.id)):''}</td>`:''}<td><button class="sm ghost" type="button" data-a="editCase" data-id="${esc(c.id)}" aria-label="${esc(t('edit'))}">✏️</button></td></tr>`).join('')}</tbody></table>`;
}
function enqReport(){const en=clients.filter(c=>c.src&&c.enqD);if(!en.length)return '';
  const m0=TODAY.slice(0,7),d=new Date(TODAY+'T00:00');d.setDate(1);d.setMonth(d.getMonth()-1);const m1=iso(d).slice(0,7);
  const conv=c=>cases.some(x=>x.clientId===c.id)||c.cstatus==='Active';
  const row=(m,lab)=>{const l=en.filter(c=>c.enqD.startsWith(m));if(!l.length)return `<div><b>${esc(lab)}</b> · 0</div>`;const by={};l.forEach(c=>{const o=by[c.src]=by[c.src]||[0,0];o[0]++;if(conv(c))o[1]++});
    return `<div><b>${esc(lab)}</b> · ${l.length} ${esc(t('enqN'))} · ${l.filter(conv).length} ${esc(t('enqWon'))}<div class="tags">${Object.entries(by).sort((a,b)=>b[1][0]-a[1][0]).map(([s,o])=>`<span class="tag">${esc(t('src_'+s))}: ${o[0]}${o[1]?' ('+o[1]+' ✓)':''}</span>`).join('')}</div></div>`};
  return `<div class="panel"><h3>${esc(t('enqReport'))}</h3><div class="hist">${row(m0,t('thisMonth'))}${row(m1,t('lastMonth'))}</div><p class="meta">${esc(t('enqHelp'))}</p></div>`}
function vClients(){
  const q=ui.cq.toLowerCase();
  const list=clients.filter(c=>(ui.cf==='All'||(c.cstatus||'Active')===ui.cf)&&(!q||[c.name,c.phone,c.cnic,c.address,c.ref].join(' ').toLowerCase().includes(q))).sort((a,b)=>(a.name||'').localeCompare(b.name||''));
  let h=`<div class="bar"><input id="cq" type="search" placeholder="${esc(t('search'))}" value="${esc(ui.cq)}"><select id="cf">${['All',...CSTAT].map(s=>`<option value="${s}" ${s===ui.cf?'selected':''}>${esc(s==='All'?t('all'):t('cs_'+s))}</option>`).join('')}</select><button type="button" class="sm" data-a="newEnq">${esc(t('newEnq'))}</button><button type="button" class="sm pri" data-a="newClient">${esc(t('newClient'))}</button></div>`;
  if(!q&&ui.cf==='All')h+=enqReport();
  if(!list.length)return h+`<div class="empty">${esc(clients.length?t('noMatch'):t('noClients'))}<p class="meta">${esc(t('clientsHow'))}</p></div>`;
  return h+`<div class="rows">${list.map(c=>{const cs=cases.filter(x=>x.clientId===c.id),act=cs.filter(x=>x.status==='Active'),nx=act.map(x=>x.nextDate).filter(d=>d&&d>=TODAY).sort()[0],b=isAdmin?cs.reduce((a,x)=>a+bal(x.id),0):0,types=[...new Set(cs.map(x=>x.type||'Other'))];
    return `<div class="row"><div class="main" data-a="openClient" data-id="${esc(c.id)}"><h3>${esc(c.name||t('untitledClient'))}</h3><div class="meta">${esc(c.phone||'')}${c.phone&&cs.length?' · ':''}${cs.length?cs.length+' '+esc(t('cases_n')):''}</div>
    <div class="tags">${c.cstatus&&c.cstatus!=='Active'?`<span class="tag ${c.cstatus==='Conflict-restricted'?'due':''}">${esc(t('cs_'+c.cstatus))}</span>`:''}${fuOpen(c)&&fuOpen(c).fu<=TODAY?`<span class="tag due">${esc(t('followUp'))} ${fd(fuOpen(c).fu)}</span>`:''}${types.map(ty=>`<span class="tag">${esc(ty)}</span>`).join('')}${nx?`<span class="tag">${esc(t('nextHearing'))}: ${fd(nx)}</span>`:''}${isAdmin&&b?`<span class="tag due">${esc(t('remaining'))} ${rs(b)}</span>`:''}</div></div></div>`}).join('')}</div>`;
}
function allPays(){return cases.flatMap(c=>(F(c.id).payments||[]).map((p,i)=>({...p,c,i})).filter(p=>!p.void))}
function vFee(){
  if(!isAdmin)return `<div class="empty">${esc(t('staffNote'))}</div>`;
  const m=TODAY.slice(0,7),pays=allPays();
  const recM=pays.filter(p=>(p.d||'').startsWith(m)).reduce((a,p)=>a+(+p.amt||0),0),recA=pays.reduce((a,p)=>a+(+p.amt||0),0);
  const expM=cases.flatMap(c=>live(F(c.id).expenses)).filter(e=>(e.d||'').startsWith(m)).reduce((a,e)=>a+(+e.amt||0),0);
  const due=cases.reduce((a,c)=>a+bal(c.id),0);
  const od=cases.filter(c=>bal(c.id)>0).flatMap(c=>{let cum=0;const pd=paid(c.id);return (F(c.id).plan||[]).slice().sort((a,b)=>a.d<b.d?-1:1).filter(p=>{cum+=+p.amt||0;return p.d<=TODAY&&cum>pd}).map(p=>({c,p}))});
  const agreedAll=cases.reduce((a,c)=>a+owed(c.id),0);
  let h=`<div class="chips">${chip(rs(agreedAll),t('totalFee'))}${chip(rs(recA),t('recAll'))}${chip(rs(due),t('remaining'),due)}${chip(rs(recM),t('recMonth'))}${chip(rs(expM),t('expMonth'))}</div>`;
  const ups=cases.map(c=>({c,ni:nextInst(c.id)})).filter(o=>o.ni&&daysLeft(o.ni.d)<=30).sort((a,b)=>a.ni.d<b.ni.d?-1:1);
  const noPlan=cases.filter(c=>c.status==='Active'&&bal(c.id)>0&&!nextInst(c.id));
  h+=`<div class="panel"><h3>${esc(t('feeReminders'))}</h3>${cases.some(c=>bal(c.id)>0&&cphone(c))?`<div class="acts" style="margin:0 0 8px"><button class="pri sm" type="button" data-a="feeRemAll">💬 ${esc(t('feeRemAll'))}</button></div>`:''}${ups.length?`<div class="hist">${ups.map(o=>{const n=daysLeft(o.ni.d),due=addDays(o.ni.d,-(+o.ni.rem||0))<=TODAY;return `<div class="${n<0?'x':due?'p':''}"><b>${rs(o.ni.due)}</b> · ${fd(o.ni.d)} (${dl(o.ni.d)}) · <a href="#" data-a="openClient" data-id="${esc(o.c.clientId||'')}">${esc(cname(o.c)||t('untitledClient'))}</a> · ${esc(ctitle(o.c))}${due?` · <span class="tag due">${esc(t('remindNow'))}</span>`:''}<span class="sp"></span>${cphone(o.c)?`<button class="sm" type="button" data-a="feeRem" data-id="${esc(o.c.clientId)}">${esc(t('whatsapp'))}</button>`:''}<button class="sm ghost" type="button" data-a="pay" data-id="${esc(o.c.id)}">${esc(t('addFee'))}</button></div>`}).join('')}</div>`:`<p class="meta">${esc(t('noFeeRem'))}</p>`}
  ${noPlan.length?`<p class="meta" style="margin-top:10px">${esc(t('noDueSet'))}</p><div class="hist">${noPlan.map(c=>`<div>${esc(cname(c)||t('untitledClient'))} · ${esc(ctitle(c))} · ${esc(t('remaining'))} <b>${rs(bal(c.id))}</b><span class="sp"></span>${cphone(c)?`<button class="sm" type="button" data-a="feeRem" data-id="${esc(c.clientId)}">${esc(t('whatsapp'))}</button>`:''}<button class="sm ghost" type="button" data-a="inst" data-id="${esc(c.id)}">${esc(t('feeDueDate'))}</button></div>`).join('')}</div>`:''}</div>`;
  if(!cases.some(c=>owed(c.id)))h+=`<div class="empty">${esc(t('feeHowTo'))}</div>`;
  const dcl=[...new Set(cases.filter(c=>bal(c.id)>0).map(c=>c.clientId||''))].map(cid=>({cid,cs:cases.filter(c=>(c.clientId||'')===cid&&bal(c.id)>0)})).sort((a,b)=>clientBal(b.cid)-clientBal(a.cid));
  h+=`<h2 class="sec">${esc(t('feeDue'))}</h2>`+(dcl.length?`<table class="stack"><thead><tr><th>${esc(t('client'))}</th><th>${esc(t('cases'))}</th><th class="n">${esc(t('agreed'))}</th><th class="n">${esc(t('received'))}</th><th class="n">${esc(t('balance'))}</th><th>${esc(t('feeReminder'))}</th></tr></thead><tbody>${dcl.map(g=>{const cl=cli(g.cid),all=cases.filter(c=>(c.clientId||'')===g.cid);return `<tr><td><a href="#" data-a="openClient" data-id="${esc(g.cid)}"><b>${esc(cl.name||t('untitledClient'))}</b></a></td><td>${g.cs.map(c=>`<a href="#" data-a="open" data-id="${esc(c.id)}">${esc(ctitle(c))}</a>`).join('<br>')}</td><td class="n">${rs(all.reduce((a,c)=>a+owed(c.id),0))}</td><td class="n">${rs(all.reduce((a,c)=>a+paid(c.id),0))}</td><td class="n"><b>${rs(g.cs.reduce((a,c)=>a+bal(c.id),0))}</b></td><td>${cl.phone?`<button class="sm" type="button" data-a="feeRem" data-id="${esc(g.cid)}">${esc(t('whatsapp'))}</button>`:'<span class="meta">—</span>'}</td></tr>`}).join('')}</tbody></table>`:`<div class="empty">—</div>`);
  const rec=pays.sort((a,b)=>(b.d||'').localeCompare(a.d||'')).slice(0,20);
  h+=`<h2 class="sec">${esc(t('recentPay'))}</h2>`+(rec.length?`<table class="stack"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('client'))}</th><th>${esc(t('title'))}</th><th>${esc(t('mode'))}</th><th class="n">${esc(t('amount'))}</th><th>${esc(t('receipt'))}</th></tr></thead><tbody>${rec.map(p=>`<tr><td style="white-space:nowrap">${fd(p.d)}</td><td>${esc(cname(p.c))}</td><td>${esc(ctitle(p.c))}</td><td>${esc(p.mode)}</td><td class="n">${rs(p.amt)}</td><td><button class="sm" type="button" data-a="receipt" data-how="wa" data-id="${esc(p.c.id)}" data-i="${p.i}">${esc(t('waPdf'))}</button> <button class="sm ghost" type="button" data-a="receipt" data-how="print" data-id="${esc(p.c.id)}" data-i="${p.i}">${esc(t('print'))}</button></td></tr>`).join('')}</tbody></table>`:`<div class="empty">${esc(t('noPay'))}</div>`);
  return h;
}
function vAudit(){if(!isAdmin)return '';const l=AUD.slice(-60).reverse();if(!l.length)return '';
  const name=x=>x.coll==='clients'?(cli(x.id).name||'—'):ctitle([...cases,...arc.cases].find(c=>c.id===x.id)||{});
  return `<h2 class="sec">${esc(t('changeHist'))}</h2><div class="hist">${l.map(x=>`<div><span class="meta">${fd(x.at.slice(0,10))} ${esc(String(x.at||'').slice(11,16))} · ${esc(x.by)}</span> · <b>${esc(name(x))}</b><br>${esc(x.what)}</div>`).join('')}</div>`}
function vReports(){return vReports_()+vAudit()}
function vReports_(){
  const m=TODAY.slice(0,7),act=cases.filter(c=>c.status==='Active');
  const hm=cases.reduce((a,c)=>a+(c.hearings||[]).filter(h=>(h.d||'').startsWith(m)).length,0);
  let h=`<div class="chips">${chip(act.length,t('pending'))}${chip(cases.filter(c=>c.status==='Decided').length,t('decided'))}${chip(clients.length,t('clients'))}${chip(hm,t('hearMonth'))}</div>`;
  if(isAdmin){const months=[];for(let i=11;i>=0;i--){const d=new Date(+m.slice(0,4),+m.slice(5)-1-i,1);months.push(iso(d).slice(0,7))}
    const pays=allPays();h+=`<div class="panel"><h3>${esc(t('income12'))}</h3>${bars(months.map(k=>[MON[+k.slice(5)-1]+' '+k.slice(2,4),pays.filter(p=>(p.d||'').startsWith(k)).reduce((a,p)=>a+(+p.amt||0),0)]),rs)}</div>`;
    const top=clients.map(c=>[c.name||t('untitledClient'),cases.filter(x=>x.clientId===c.id).reduce((a,x)=>a+bal(x.id),0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,10);
    h+=`<div class="panel"><h3>${esc(t('feeDue'))}</h3>${bars(top,rs)}</div>`}
  h+=`<div class="panel"><h3>${esc(t('byCourt'))}</h3>${bars(count(act,c=>c.court).slice(0,12))}</div>`;
  h+=`<div class="panel"><h3>${esc(t('byType'))}</h3>${bars(count(act,c=>c.type))}</div>`;
  h+=`<div class="panel"><h3>${esc(t('status'))}</h3>${bars(ST.map(s=>[stL(s),cases.filter(c=>c.status===s).length]))}</div>`;
  return h;
}

const TABS=[['home','home','⌂'],['clients','clients','👥'],['diary','diary','📅'],['fee','fee','₨'],['more','more','☰']];
const GROUP={brief:'home',results:'home',home:'home',clients:'clients',diary:'diary',calendar:'diary',cases:'diary',tasks:'diary',fee:'fee',reports:'more',settings:'more'};
const SUB={diary:[['diary','list'],['calendar','calendar'],['cases','cases'],['tasks','tasksTab']],more:[['settings','settings'],['reports','reports']]};
const lastSub={diary:'diary',more:'settings'};
function render(){MASK=!!(settings.priv&&isAdmin);try{render_()}finally{MASK=false}}
function render_(){
  const g=GROUP[view]||'home';
  $('#tabs').innerHTML=TABS.filter(([v])=>v!=='fee'||isAdmin).map(([v,k,ic])=>`<button type="button" data-a="tab" data-v="${v}" data-nav="1" class="${v===g?'on':''}"><i aria-hidden="true">${ic}</i>${esc(t(k))}</button>`).join('');
  const pb=$('#privBtn');if(pb){pb.style.display=isAdmin?'':'none';pb.textContent=settings.priv?t('showAmounts'):t('hideAmounts')}
  if(!S.key)return;
  const V={brief:vBrief,results:vResults,tasks:vTasks,home:vHome,diary:vDiary,calendar:vCal,cases:vCases,clients:vClients,fee:vFee,reports:vReports,settings:vSettings};
  const seg=SUB[g]?`<div class="seg">${SUB[g].map(([v,k])=>`<button type="button" data-a="tab" data-v="${v}" class="${v===view?'on':''}">${esc(t(k))}</button>`).join('')}</div>`:'';
  $('#view').innerHTML=seg+(view!=='settings'?gBanner()+backupNote():'')+(V[view]||vHome)();if(view==='settings')storeInfo();
  {const use={};cases.forEach(c=>{if(c.court)use[c.court]=(use[c.court]||0)+1});$('#courts').innerHTML=[...new Set([...courtsDir().map(x=>x.name),...Object.keys(use).sort((x,y)=>use[y]-use[x])])].filter(Boolean).map(c=>{const z=courtsDir().find(x=>x.name===c);return `<option value="${esc(c)}">${z&&z.judge?esc(z.judge):''}</option>`}).join('')}
  {const u=k=>[...new Set(cases.map(c=>(c[k]||'').trim()).filter(Boolean))].sort().map(v=>`<option value="${esc(v)}">`).join('');$('#jgList').innerHTML=u('judge');$('#ocList').innerHTML=u('oppCounsel');$('#acList').innerHTML=[...new Set([...cases.map(c=>(c.assocCounsel||'').trim()).filter(Boolean)])].sort().map(v=>`<option value="${esc(v)}">`).join('')}
  $('#clientList').innerHTML=clients.map(c=>`<option value="${esc(c.name)}">${esc(c.phone||'')}</option>`).join('');
  if(curId&&$('#detDlg').open)detail(curId);
  if(curClient&&$('#clientDlg').open)clientCases(curClient);
}
function applyLang(){
  document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ur'?'rtl':'ltr';
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  const sel=(el,list,lab)=>{const v=el.value;el.innerHTML=list.map(x=>`<option value="${esc(x)}">${esc(lab?lab(x):x)}</option>`).join('');if(v)el.value=v};
  sel(E($('#caseForm')).type,TYPES);sel(E($('#caseForm')).status,ST,stL);sel(E($('#hearForm')).status,ST,stL);
  $$('.adm').forEach(e=>e.style.display=isAdmin?'':'none');
  render();
}

/* ---------- detail ---------- */
function detail(id){const o=MASK;MASK=!!(settings.priv&&isAdmin);try{return detail_(id)}finally{MASK=o}}
function detail_(id){
  const c=byId(id);if(!c){$('#detDlg').close();curId=null;return}curId=id;
  $('#dTitle').textContent=ctitle(c);
  const fz=F(id),hs=(c.hearings||[]).map((x,i)=>({...x,i})).sort((a,b)=>(b.d||'').localeCompare(a.d||''));
  const kv=(k,v)=>v?`<span>${esc(t(k))} <b>${esc(v)}</b></span>`:'';
  const w=waHear(c);
  let h=`<div class="sum">${kv('client',cname(c))}${kv('phone',cphone(c))}${kv('opp',c.opp)}${kv('status',stL(c.status))}${kv('type',c.type)}</div>
  <div class="sum">${kv('court',c.court)}${kv('judge',c.judge)}${kv('oppCounsel',c.oppCounsel)}${kv('caseNo',c.caseNo)}${kv('fir',c.fir)}${kv('ps',c.ps)}${kv('sections',c.sections)}</div>
  <div class="sum">${kv('filed',c.filed?fd(c.filed):'')}<span>${esc(t('nextDate'))} <b>${fd(c.nextDate)}</b></span>${kv('stage',c.stage)}</div>
  ${c.notes?`<div class="meta">${esc(c.notes)}</div>`:''}
  ${(()=>{const na=naOpen(c);return `<div class="panel na" style="margin:0 0 4px"><b>${esc(t('nextAction'))}:</b> ${na?`${esc(na.text)} <span class="meta">· ${esc(whoL(na.who))}${na.d?' · '+fd(na.d)+' ('+dl(na.d)+')':''}</span> <button class="sm" type="button" data-a="naDone" data-id="${esc(id)}">${esc(t('done'))}</button>`:`<span class="meta">${esc(t('naNone'))}</span>`} <button class="sm ghost" type="button" data-a="naEdit" data-id="${esc(id)}">${esc(na?t('edit'):t('naAdd'))}</button></div>`})()}
  ${(c.parties||[]).length||c.assocCounsel?`<div class="sum">${(c.parties||[]).map(p=>`<span>${esc(p.role)} <b>${esc(p.name)}</b></span>`).join('')}${kv('assocCounsel',c.assocCounsel)}</div>`:''}
  ${(()=>{const par=c.linkTo&&([...cases,...arc.cases].find(x=>x.id===c.linkTo)),kids=[...cases,...arc.cases].filter(x=>x.linkTo===id);return par||kids.length?`<div class="sum">${par?`<span>${esc(c.linkType||t('linked'))} ${esc(t('of'))} <a href="#" data-a="open" data-id="${esc(par.id)}"><b>${esc(ctitle(par))}</b></a></span>`:''}${kids.map(x=>`<span>${esc(x.linkType||t('linked'))}: <a href="#" data-a="open" data-id="${esc(x.id)}"><b>${esc(ctitle(x))}</b></a></span>`).join('')}</div>`:''})()}
  ${c.closeReason?`<div class="note">${esc(t('closedAs'))}: <b>${esc(c.closeReason)}</b>${c.closeDate?' · '+fd(c.closeDate):''}</div>`:''}
  <div class="acts"><button class="sm pri" type="button" data-a="hear" data-id="${esc(id)}">${esc(t('update'))}</button><button class="sm" type="button" data-a="editCase" data-id="${esc(id)}">${esc(t('edit'))}</button><button class="sm" type="button" data-a="scan">${esc(t('scan'))}</button><button class="sm" type="button" data-a="upload">${esc(t('upload'))}</button>${w?`<a class="btn sm ghost" href="${esc(w)}" target="_blank" rel="noopener">${esc(t('waRem'))}</a>`:''}${c.clientId?`<button class="sm ghost" type="button" data-a="openClient" data-id="${esc(c.clientId)}">${esc(t('client'))}</button>`:''}</div>`;
  if(isAdmin){const pays=(fz.payments||[]).map((p,i)=>({...p,i})).sort((a,b)=>(b.d||'').localeCompare(a.d||''));const cr=credit(id),ad=adjT(id);
    const vb=(k,i)=>`<button class="sm ghost danger" type="button" data-a="voidItem" data-k="${k}" data-i="${i}">${esc(t('voidBtn'))}</button>`;
    const vt=x=>`<span class="danger"> · ${esc(t('cancelledOn'))} ${fd(x.void.d)}: ${esc(x.void.why||'')}</span>`;
    h+=`<div class="panel" style="margin:0"><div class="sum"><span>${esc(t('agreed'))} <b>${rs(fz.fee)}</b></span><span>${esc(t('expenses'))} <b>${rs(expB(id))}</b></span>${ad?`<span>${esc(t('adjustments'))} <b>- ${rs(ad)}</b></span>`:''}<span>${esc(t('received'))} <b>${rs(paid(id))}</b></span>${cr?`<span>${esc(t('creditBal'))} <b style="color:#7bc47f">${rs(cr)}</b></span>`:`<span>${esc(t('balance'))} <b style="color:var(--tape)">${rs(bal(id))}</b></span>`}</div>
    <div class="acts" style="margin-top:8px"><button class="sm pri" type="button" data-a="txn" data-id="${esc(id)}">${esc(t('addTxn'))}</button><button class="sm ghost" type="button" data-a="feeDoc" data-k="agree" data-id="${esc(id)}">${esc(t('feeAgreement'))}</button><button class="sm ghost" type="button" data-a="feeDoc" data-k="stmt" data-id="${esc(id)}">${esc(t('feeStatement'))}</button></div></div>
    <h4>${esc(t('feeRec'))}</h4><div class="hist">${pays.length?pays.map(p=>`<div class="${p.void?'':'p'}">${p.void?'<s>':''}<b>${rs(p.amt)}</b> ${fd(p.d)} · ${esc(p.mode||'')}${p.note?' · '+esc(p.note):''}${p.void?'</s>'+vt(p):''}<span class="sp"></span><span class="meta">${esc(p.rno||'')}</span>${p.void?'':`<button class="sm" type="button" data-a="receipt" data-how="wa" data-id="${esc(id)}" data-i="${p.i}">${esc(t('waPdf'))}</button>`}<button class="sm ghost" type="button" data-a="receipt" data-how="print" data-id="${esc(id)}" data-i="${p.i}">${esc(t('print'))}</button>${p.void?'':`<button class="sm ghost" type="button" data-a="receipt" data-how="email" data-id="${esc(id)}" data-i="${p.i}">${esc(t('emailBtn'))}</button>`+vb('payments',p.i)}</div>`).join(''):`<div class="meta">${esc(t('noPay'))}</div>`}</div>
    <h4>${esc(t('expenses'))}</h4><div class="hist">${(fz.expenses||[]).length?(fz.expenses||[]).map((e,i)=>`<div>${e.void?'<s>':''}<b>${rs(e.amt)}</b> ${fd(e.d)}${e.note?' · '+esc(e.note):''}${e.bill===false?'':' · '+esc(t('billable'))}${e.void?'</s>'+vt(e):''}<span class="sp"></span>${e.void?'':vb('expenses',i)}</div>`).join(''):`<div class="meta">${esc(t('noExp'))}</div>`}</div>
    ${(fz.adjust||[]).length?`<h4>${esc(t('adjustments'))}</h4><div class="hist">${(fz.adjust||[]).map((x,i)=>`<div>${x.void?'<s>':''}<b>- ${rs(x.amt)}</b> ${fd(x.d)} · ${esc(t(x.kind==='woff'?'txnWoff':'txnDisc'))}${x.note?' · '+esc(x.note):''}${x.void?'</s>'+vt(x):''}<span class="sp"></span>${x.void?'':vb('adjust',i)}</div>`).join('')}</div>`:''}
    <h4>${esc(t('instalments'))}</h4><div class="hist">${(fz.plan||[]).length?(()=>{let cum=0;const pd=paid(id);return (fz.plan||[]).map((p,i)=>({...p,i})).sort((a,b)=>a.d<b.d?-1:1).map(p=>{cum+=+p.amt||0;const ok=cum<=pd;return `<div class="${ok?'p':p.d<=TODAY?'x':''}"><b>${rs(p.amt)}</b> ${fd(p.d)}${ok?' ✓':''}<span class="sp"></span><button class="sm ghost danger" type="button" data-a="rmItem" data-k="plan" data-i="${p.i}">${esc(t('del'))}</button></div>`}).join('')})():`<div class="meta">${esc(t('noInst'))}</div>`}</div>
    ${(fz.feeLog||[]).length?`<h4>${esc(t('feeChanges'))}</h4><div class="hist">${fz.feeLog.map(x=>`<div><b>${fd(x.d)}</b> ${rs(x.from)} → ${rs(x.to)}</div>`).join('')}</div>`:''}`}
  const dls=(c.deadlines||[]).map((x,i)=>({...x,i})).sort((a,b)=>(a.d||'').localeCompare(b.d||''));
  if(dls.length)h+=`<h4>${esc(t('deadlines'))}</h4><div class="hist">${dls.map(x=>`<div class="${x.done?'p':x.d<=TODAY?'x':''}"><b>${fd(x.d)}</b> ${esc(x.label||'')}${x.done?' ✓':''}<span class="sp"></span>${x.done?'':`<button class="sm ghost" type="button" data-a="dlDone" data-id="${esc(id)}" data-i="${x.i}">${esc(t('done'))}</button>`}</div>`).join('')}</div>`;
  h+=`<h4>${esc(t('docs'))}</h4><div class="hist">${(c.docs||[]).length?(c.docs||[]).map((d,i)=>`<div><a href="#" data-a="viewDoc" data-i="${i}">${esc(d.name||'Document')}</a> <span class="meta">${fd(d.d)}</span><span class="sp"></span>${isAdmin?`<button class="sm ghost danger" type="button" data-a="delDoc" data-i="${i}">${esc(t('del'))}</button>`:''}</div>`).join(''):`<div class="meta">${esc(t('noDocs'))}</div>`}</div>`;
  {const ot=otasks().filter(x=>x.cid===id&&!x.done);h+=`<h4>${esc(t('otTitle'))}</h4><div class="hist">${ot.map(otRow).join('')||`<div class="meta">${esc(t('otNone'))}</div>`}</div><button class="sm ghost" type="button" data-a="otEdit" data-cid="${esc(id)}">${esc(t('otAdd'))}</button>`}
  h+=`<h4>${esc(t('hearHist'))}</h4><div class="hist">${hs.length?hs.map(x=>`<div><b>${fd(x.d)}</b> — ${esc(x.note||'—')}${x.next?` <span class="meta">→ ${fd(x.next)}</span>`:''}${x.order?`<br><span class="meta">${esc(t('orderText'))}: </span><i>${esc(x.order)}</i>`:''}</div>`).join(''):`<div class="meta">${esc(t('noHear'))}</div>`}</div>`;
  {const hist=AUD.filter(x=>x.id===id).slice(-25).reverse();if(isAdmin&&hist.length)h+=`<details class="more"><summary>${esc(t('changeHist'))} · ${hist.length}</summary><div class="hist">${hist.map(x=>`<div><span class="meta">${fd(x.at.slice(0,10))} ${esc(String(x.at||'').slice(11,16))} · ${esc(x.by)}${x.coll==='fees'?' · '+esc(t('fee')):''}</span><br>${esc(x.what)}</div>`).join('')}</div></details>`}
  h+=`<div class="acts" style="margin-top:12px"><button class="sm pri" type="button" data-a="caseFile" data-id="${esc(id)}">${esc(t('caseFilePdf'))}</button></div>`;
  if(isAdmin)h+=`<div style="border-top:1px solid var(--line);padding-top:12px"><button class="sm ghost danger" type="button" data-a="delCase">${esc(t('toArchive'))}</button></div>`;
  $('#dBody').innerHTML=h;
  if(!$('#detDlg').open)$('#detDlg').showModal();
}

/* ---------- forms ---------- */
function dlRow(x){const lab=x.label||'';const known=TASKS.includes(lab);return `<div class="dlrow"><label><span>${esc(t('label'))}</span><select data-f="task">${TASKS.map(k=>`<option ${k===(known?lab:'Other')?'selected':''}>${esc(k)}</option>`).join('')}</select><input data-f="label" value="${esc(known?'':lab)}" placeholder="${esc(t('otherTask'))}" style="margin-top:4px;${known?'display:none':''}"></label><label><span>${esc(t('dueDate'))}</span><input type="date" data-f="d" value="${esc(x.d||'')}"></label><label><span>${esc(t('remindBefore'))}</span><select data-f="rem">${[1,2,3,7].map(n=>`<option value="${n}" ${n===(+x.rem||2)?'selected':''}>${n} ${esc(t('days'))}</option>`).join('')}</select></label><button class="sm ghost danger" type="button" data-a="rmDl" aria-label="${esc(t('del'))}">✕</button><input type="hidden" data-f="done" value="${x.done?1:''}"></div>`}
function fillPicks(root){root.querySelectorAll('[data-pick]').forEach(box=>{const k=box.dataset.pick;let list;
  if(k==='ctype')list=COURT_TYPES;else if(k==='city'){const rc=cases.map(c=>(c.court||'').split(',').slice(1).join(',').trim()).filter(Boolean);list=[...new Set([...CITIES,...rc])].slice(0,14).concat(['Other'])}
  else if(k==='task')list=TASKS.filter(x=>x!=='Other');else if(k==='rem')list=[['0',0],['1',1],['2',2],['3',3],['7',7]];else if(k==='jumpT')list=[['+3',3],['+7',7],['+15',15],['+30',30]];
  else if(k==='stage')list=STAGES;else if(k==='outcome')list=OUTCOMES;else if(k==='jump')list=[['+7',7],['+14',14],['+21',21],['+30',30]];
  box.innerHTML=list.map(x=>Array.isArray(x)?`<button type="button" data-a="pick" data-k="${k==='rem'?'rem':k==='jumpT'?'jumpT':'jump'}" data-v="${x[1]}">${esc(x[0])} ${esc(t('days'))}</button>`:`<button type="button" data-a="pick" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`).join('')})}
let CFMORE=false;
const ptRow=p=>`<div class="ptrow"><select data-f="role">${ROLES.map(r=>`<option ${r===(p.role||'')?'selected':''}>${esc(r)}</option>`).join('')}</select><input data-f="name" value="${esc(p.name||'')}" placeholder="Name"><button class="sm ghost danger" type="button" data-a="rmPt" aria-label="Remove">✕</button></div>`;
function openCase(c){editStart('cases',c);
  const f=E($('#caseForm'));f.reset();f.dataset.id=c?c.id:'';
  $('#cfTitle').textContent=c?t('edit'):t('newCase').replace('+','').trim();
  if(c){for(const k of ['title','opp','caseNo','fir','ps','sections','court','judge','type','status','filed','nextDate','stage','notes'])f[k].value=c[k]??'';f.client.value=cname(c);f.phone.value=cphone(c);f.fee.value=F(c.id).fee||''}
  else{f.status.value='Active';f.type.value='Civil';if(curClient){const cl=clients.find(x=>x.id===curClient);if(cl&&$('#clientDlg').open){f.client.value=cl.name||'';f.phone.value=cl.phone||''}}}
  $('#dlRows').innerHTML=(c&&c.deadlines||[]).map(dlRow).join('');
  const opt=(list,v)=>'<option value=""></option>'+list.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
  f.linkType.innerHTML=opt(LINKS,c&&c.linkType);f.closeReason.innerHTML=opt(CLOSES,c&&c.closeReason);
  f.linkTo.innerHTML='<option value=""></option>'+[...cases,...arc.cases].filter(x=>!c||x.id!==c.id).sort((x,y)=>ctitle(x).localeCompare(ctitle(y))).map(x=>`<option value="${esc(x.id)}" ${c&&c.linkTo===x.id?'selected':''}>${esc(ctitle(x)+(cname(x)?' · '+cname(x):''))}</option>`).join('');
  const na=c&&c.nextAct;f.naText.value=na&&!na.done?na.text||'':'';f.naWho.value=na&&na.who||'Advocate';f.naD.value=na&&!na.done?na.d||'':'';
  f.oppCounsel.value=c&&c.oppCounsel||'';f.assocCounsel.value=c&&c.assocCounsel||'';f.closeDate.value=c&&c.closeDate||'';f.limitD.value='';
  $('#ptRows').innerHTML=(c&&c.parties||[]).map(ptRow).join('');
  $('#cfMore').open=!!(c&&(naOpen(c)||(c.parties||[]).length||c.linkTo||c.closeReason))||CFMORE;CFMORE=false;
  fillPicks($('#caseDlg'));addMics();
  $('#caseDlg').showModal();
}
async function findOrMakeClient(name,phone){
  name=name.trim();phone=phone.trim();if(!name&&!phone)return '';
  let cl=clients.find(c=>name&&(c.name||'').trim().toLowerCase()===name.toLowerCase())||(!name&&clients.find(c=>phone&&c.phone===phone));
  if(cl){if(phone&&cl.phone!==phone)await put('clients',cl.id,{...strip(cl),phone});return cl.id}
  const pd=dg(phone).slice(-10),dupc=pd.length>=10&&clients.find(c=>dg(c.phone).slice(-10)===pd);if(dupc)setTimeout(()=>toast(t('phoneUsedBy')+' '+(dupc.name||'')),900);
  const id=newId('clients');return (await put('clients',id,{name,phone,created:new Date().toISOString()}))?id:'';
}
let CONFLICT_OK=false;
const nm=s=>String(s||'').toLowerCase().replace(/[^a-z\u0600-\u06ff ]/g,' ').replace(/\s+/g,' ').trim();
function conflicts(client,opp,selfId){const out=[];const c=nm(client),o=nm(opp);
  for(const x of clients.filter(x=>x.cstatus==='Conflict-restricted'))if(c&&nm(x.name)===c||o&&nm(x.name)===o)out.push(t('cfRestricted')+': '+x.name);
  for(const x of [...cases,...arc.cases]){if(x.id===selfId)continue;const xo=nm(x.opp),xc=nm(cname(x));
    if(c.length>3&&xo&&(xo.includes(c)||c.includes(xo)&&xo.length>3))out.push(t('cfClientOpp')+': '+ctitle(x));
    if(o.length>3&&xc&&(xc.includes(o)||o.includes(xc)&&xc.length>3))out.push(t('cfOppClient')+': '+ctitle(x)+' ('+cname(x)+')')}return [...new Set(out)]}
E($('#caseForm')).addEventListener('submit',async e=>{e.preventDefault();
  {const f0=E(e.target);if(!CONFLICT_OK){const cf=conflicts(f0.client.value,f0.opp.value,f0.dataset.id);if(cf.length){$('#conflictList').innerHTML=cf.map(x=>`<div class="x">${esc(x)}</div>`).join('');$('#conflictDlg').showModal();return}}CONFLICT_OK=false}const f=E(e.target),id=f.dataset.id||newId('cases');
  const old=f.dataset.id?strip(byId(f.dataset.id)):{hearings:[],docs:[],created:new Date().toISOString()};
  const d={...old};for(const k of ['title','opp','caseNo','fir','ps','sections','court','judge','type','status','filed','nextDate','stage','notes'])d[k]=f[k].value.trim();
  d.deadlines=$$('#dlRows .dlrow').map(r=>{const tk=r.querySelector('[data-f=task]').value,o=r.querySelector('[data-f=label]').value.trim();return{label:tk==='Other'?(o||'Other'):tk,d:r.querySelector('[data-f=d]').value,rem:+r.querySelector('[data-f=rem]').value||2,done:!!r.querySelector('[data-f=done]').value}}).filter(x=>x.d);
  {const tx=f.naText.value.trim(),od=old.nextAct;d.nextAct=tx?{text:tx,who:f.naWho.value,d:f.naD.value,done:false,set:od&&od.text===tx?od.set:TODAY}:(od&&od.done?od:null);if(!d.nextAct)delete d.nextAct}
  d.parties=$$('#ptRows .ptrow').map(r=>({role:r.querySelector('[data-f=role]').value,name:r.querySelector('[data-f=name]').value.trim()})).filter(p=>p.name);
  for(const k of ['oppCounsel','assocCounsel','linkType','linkTo','closeReason','closeDate'])d[k]=f[k].value.trim();
  if(d.closeReason&&!d.closeDate)d.closeDate=TODAY;if(d.closeReason&&d.status==='Active')d.status=/Withdrawn/.test(d.closeReason)?'Withdrawn':'Decided';
  if(f.limitD.value&&!d.deadlines.some(x=>x.d===f.limitD.value&&/^Limitation/.test(x.label)))d.deadlines.push({label:'Limitation'+(d.closeReason?' ('+d.closeReason+')':'')+' — verify',d:f.limitD.value,rem:7,done:false});
  d.clientId=await findOrMakeClient(f.client.value,f.phone.value);
  if(!(await put('cases',id,d)))return;
  if(isAdmin){const fee=num(f.fee.value),fz=strip(F(id));if(fee!==(+fz.fee||0)||!fees[id]&&fee){if(fees[id]&&fee!==(+fz.fee||0))fz.feeLog=[...(fz.feeLog||[]),{d:TODAY,from:+fz.fee||0,to:fee}];await put('fees',id,{...fz,fee})}}
  $('#caseDlg').close();toast(t('saved'));if($('#detDlg').open)detail(id);
});
E($('#clientForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),id=curClient||newId('clients');
  const d={...(curClient?strip(clients.find(c=>c.id===curClient)):{created:new Date().toISOString()})};for(const k of ['name','phone','cnic','ref','address','email','notes'])d[k]=f[k].value.trim();d.noread=f.noread.checked;d.cstatus=f.cstatus.value;d.src=f.src.value;d.enqType=f.enqType.value;d.enqD=f.enqD.value||(d.src&&!d.enqD?String(d.created||new Date().toISOString()).slice(0,10):'');
  d.related=$$('#relRows .ptrow').map(r=>({rel:r.querySelector('[data-f=rel]').value,id:r.querySelector('[data-f=cid]').value})).filter(r=>r.id);
  const ph=dg(d.phone).slice(-10),cn=dg(d.cnic);const dup=clients.find(x=>x.id!==id&&((ph.length>=10&&dg(x.phone).slice(-10)===ph)||(cn.length>=13&&dg(x.cnic)===cn)));
  if(dup&&!DUP_OK){DUPID=dup.id;$('#dupInfo').textContent=(dup.name||t('untitledClient'))+(dup.phone?' · '+dup.phone:'')+(dup.cnic?' · '+dup.cnic:'')+' — '+cases.filter(x=>x.clientId===dup.id).length+' '+t('cases_n');$('#dupDlg').showModal();return}DUP_OK=false;
  if(await put('clients',id,d)){curClient=id;$('#clTitle').textContent=d.name||t('untitledClient');$('#clEdit').open=false;delete $('#delClientBtn').dataset.sure;$('#delClientBtn').style.display=isAdmin?'':'none';toast('✓ '+t('clientSaved'));clientCases(id);if(!d.name&&!d.phone)setTimeout(()=>toast(t('warnNoName')),1800)}
});
const relRow=(r,self)=>`<div class="ptrow"><select data-f="rel">${RELS.map(x=>`<option ${x===r.rel?'selected':''}>${esc(x)}</option>`).join('')}</select><select data-f="cid"><option value=""></option>${clients.filter(x=>x.id!==self).sort((x,y)=>(x.name||'').localeCompare(y.name||'')).map(x=>`<option value="${esc(x.id)}" ${x.id===r.id?'selected':''}>${esc(x.name||t('untitledClient'))}${x.phone?' · '+esc(x.phone):''}</option>`).join('')}</select><button class="sm ghost danger" type="button" data-a="rmPt" aria-label="Remove">✕</button></div>`;
let DUP_OK=false,DUPID='';
E($('#otForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target);
  const x={id:f.dataset.id||'o'+newId(),type:f.type.value,text:f.text.value.trim(),who:f.who.value,d:f.d.value,cid:f.cid.value,done:false,by:who_(),at:new Date().toISOString()};
  const old=otasks().find(z=>z.id===x.id);if(old){x.by=old.by;x.at=old.at}await setList('tasks',[...otasks().filter(z=>z.id!==x.id),x]);if(x.cid)audit('cases',x.cid,(old?'Task edited: ':'Task added: ')+x.type+(x.text?' — '+x.text:''));
  await persist();$('#otDlg').close();render();toast(t('saved'))});
E($('#courtForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target);if(!f.name.value.trim()){f.name.focus();return}
  const z={id:f.dataset.id||'k'+newId()};for(const k of ['name','cat','city','judge','room','note'])z[k]=f[k].value.trim();
  const old=courtsDir().find(x=>x.id===z.id);await setList('courts',[...courtsDir().filter(x=>x.id!==z.id),z]);
  if(old&&old.name!==z.name&&confirm(t('courtRename')))for(const c of cases.filter(c=>c.court===old.name))await put('cases',c.id,{...strip(c),court:z.name});
  await persist();$('#courtDlg').close();render();toast(t('saved'))});
async function caseFile(cid){const c=byId(cid);if(!c)return;const cl=cli(c.clientId),fz=F(cid);
  try{const J=await jsPDF();const doc=new J({unit:'mm',format:'a4'});const W=210;await pdfHead(doc,W,'CASE FILE');
    doc.text('Prepared: '+fd(TODAY),W-14,48,{align:'right'});let y=52;
    const sec=(title,rows,head)=>{if(!rows.length)return;if(y>250){doc.addPage();y=16}doc.setFont('helvetica','bold');doc.setFontSize(11);doc.setTextColor(150,118,40);doc.text(title,14,y+4);doc.setTextColor(20,20,20);doc.setFont('helvetica','normal');
      doc.autoTable({...(head?{head:[head]}:{}),body:rows,startY:y+6,theme:head?'striped':'plain',styles:{fontSize:9,cellPadding:1.4,valign:'top'},headStyles:{fillColor:[12,12,14],textColor:[228,196,110]},...(head?{}:{columnStyles:{0:{fontStyle:'bold',cellWidth:42}}}),margin:{left:14,right:14}});y=doc.lastAutoTable.finalY+4};
    const kv=(k,v)=>v?[[k,String(v)]]:[];
    sec('Client',[...kv('Name',cl.name),...kv('Phone',cl.phone),...kv('CNIC',cl.cnic),...kv('Address',cl.address),...kv('Email',cl.email),...kv('Referred by',cl.ref)]);
    const par=c.linkTo&&[...cases,...arc.cases].find(x=>x.id===c.linkTo),kids=[...cases,...arc.cases].filter(x=>x.linkTo===cid);
    sec('Case particulars',[...kv('Title',ctitle(c)),...kv('Type',c.type),...kv('Status',c.status+(c.closeReason?' — '+c.closeReason+(c.closeDate?' ('+fd(c.closeDate)+')':''):'')),...kv('Court',c.court),...kv('Judge',c.judge),...kv('Case no.',c.caseNo),...kv('FIR',c.fir),...kv('Police station',c.ps),...kv('Sections',c.sections),...kv('Opposite party',c.opp),...kv('Opposing counsel',c.oppCounsel),...kv('Associate counsel',c.assocCounsel),...kv('Filed',c.filed?fd(c.filed):''),...kv('Next hearing',c.nextDate?fd(c.nextDate):''),...kv('Stage',c.stage),...(par?kv(c.linkType||'Linked to',ctitle(par)):[]),...kids.map(x=>[x.linkType||'Linked',ctitle(x)]),...kv('Notes',c.notes)]);
    sec('Parties',(c.parties||[]).map(p=>[p.role,p.name]));
    sec('Hearing history and orders',(c.hearings||[]).slice().sort((p,q)=>(p.d||'')<(q.d||'')?-1:1).map(x=>[fd(x.d),(x.note||'—')+(x.order?'\nOrder: '+x.order:''),x.next?fd(x.next):'']),['Date','Proceedings / order','Next date']);
    sec('Documents index',(c.docs||[]).map((d,i)=>[i+1,d.name||'Document',fd(d.d),d.by||'']),['#','Document','Added','By']);
    const na=naOpen(c),pend=[...(na?[['Next action',na.text+' ('+(na.who||'')+(na.d?', '+fd(na.d):'')+')']]:[]),...(c.deadlines||[]).filter(x=>!x.done).map(x=>[x.label||'Filing',fd(x.d)]),...otasks().filter(x=>x.cid===cid&&!x.done).map(x=>[x.type+(x.text?' — '+x.text:''),(x.who||'')+(x.d?', '+fd(x.d):'')])];
    sec('Pending tasks and deadlines',pend);
    if(isAdmin&&(fz.fee||(fz.payments||[]).length)){const rows=[['Agreed fee','',rs(fz.fee)],...live(fz.expenses).filter(e=>e.bill!==false).map(e=>[fd(e.d),'Expense'+(e.note?': '+e.note:''),rs(e.amt)]),...live(fz.adjust).map(x=>[fd(x.d),(x.kind==='woff'?'Write-off':'Discount'),'- '+rs(x.amt)]),...live(fz.payments).map(p=>[fd(p.d),'Received '+(p.rno||''),'- '+rs(p.amt)]),[ '',credit(cid)?'Advance (credit)':'Balance',rs(credit(cid)||bal(cid))]];sec('Fee statement',rows,['Date','Details','Amount'])}
    const pc=doc.getNumberOfPages();for(let i=1;i<=pc;i++){doc.setPage(i);doc.setFontSize(7.5);doc.setTextColor(90,90,90);doc.text(FIRM.contact+'  ·  Page '+i+' of '+pc,W/2,290,{align:'center'})}
    await shareOrSave('Case-file-'+ctitle(c).replace(/[^\w]+/g,'-').slice(0,60)+'.pdf',doc.output('blob'),{share:true})}
  catch(x){toast('Could not make the PDF')}}
E($('#logForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),cl=clients.find(x=>x.id===curClient);if(!cl)return;
  const d=strip(cl);d.log=[...(d.log||[]).map(x=>x.fu&&!x.fuDone?{...x,fuDone:true}:x),{d:TODAY,at:new Date().toISOString(),type:f.type.value,note:f.note.value.trim(),fu:f.fu.value}];
  if(await put('clients',cl.id,d)){$('#logDlg').close();toast(t('saved'));clientCases(cl.id)}});
E($('#apptForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target);if(!f.title.value.trim())f.title.value=f.kind.value==='Personal'?t('personal'):t('appointment');if(!f.d.value){f.d.value=TODAY;toast(t('warnToday'))}
  const nmv=f.who.value.trim().toLowerCase(),cl=nmv&&clients.find(c=>(c.name||'').trim().toLowerCase()===nmv);
  const x={id:f.dataset.id||'a'+newId(),kind:f.kind.value,title:f.title.value.trim(),d:f.d.value,time:f.time.value,cid:cl?cl.id:'',note:f.note.value.trim()+(nmv&&!cl?(f.note.value.trim()?' · ':'')+f.who.value.trim():''),done:false};
  await setList('appts',[...appts().filter(z=>z.id!==x.id),x]);await persist();$('#apptDlg').close();render();toast(t('saved'))});
function openClient(id){editStart('clients',id?clients.find(x=>x.id===id):null);const f=E($('#clientForm'));f.reset();curClient=id||null;const c=id?clients.find(x=>x.id===id):null;
  $('#clTitle').textContent=c?(c.name||t('untitledClient')):t('clientNew');
  if(c)for(const k of ['name','phone','cnic','ref','address','email','notes'])f[k].value=c[k]||'';f.noread.checked=!!(c&&c.noread);
  f.cstatus.innerHTML=CSTAT.map(s=>`<option value="${s}" ${s===((c&&c.cstatus)||(ENQ?'Prospective':'Active'))?'selected':''}>${esc(t('cs_'+s))}</option>`).join('');
  f.src.innerHTML=['',...SRC].map(s=>`<option value="${s}" ${s===((c&&c.src)||'')?'selected':''}>${esc(s?t('src_'+s):'—')}</option>`).join('');
  f.enqType.innerHTML=['',...TYPES].map(s=>`<option value="${esc(s)}" ${s===((c&&c.enqType)||'')?'selected':''}>${esc(s||'—')}</option>`).join('');
  f.enqD.value=(c&&c.enqD)||(ENQ?TODAY:'');if(!c&&ENQ)$('#clTitle').textContent=t('newEnqT');ENQ=false;
  $('#relRows').innerHTML=(c&&c.related||[]).map(r=>relRow(r,id)).join('');addMics();
  $('#clEdit').open=!c;
  $('#delClientBtn').style.display=c&&isAdmin?'':'none';delete $('#delClientBtn').dataset.sure;$('#delClientBtn').textContent=t('toArchive');
  clientCases(id);if(!$('#clientDlg').open)$('#clientDlg').showModal()}
function nextInst(cid){let cum=0;const pd=paid(cid);for(const p of (F(cid).plan||[]).slice().sort((a,b)=>a.d<b.d?-1:1)){cum+=+p.amt||0;if(cum>pd)return{...p,due:Math.min(+p.amt||0,cum-pd)}}return null}
const dl=d=>{const n=daysLeft(d);return n<0?`<span class="danger">${esc(t('overdue'))}</span>`:n===0?esc(t('today')):n+' '+esc(t('daysLeft'))};
function caseCard(x){const ni=isAdmin?nextInst(x.id):null,dls=(x.deadlines||[]).filter(d=>!d.done&&d.d).sort((a,b)=>a.d<b.d?-1:1),last=(x.hearings||[]).slice(-1)[0];
  return `<div class="ccard"><h6><a href="#" data-a="open" data-id="${esc(x.id)}">${esc(ctitle(x))}</a></h6>
  <div class="ln meta">${esc(stL(x.status))}${x.court?' · '+esc(x.court):''}${x.caseNo?' · '+esc(x.caseNo):''}</div>
  <div class="ln"><span>${esc(t('nextDate'))}: <b>${fd(x.nextDate)}</b>${x.nextDate&&x.status==='Active'?' ('+dl(x.nextDate)+')':''}</span>${x.stage?`<span class="tag">${esc(x.stage)}</span>`:''}</div>
  ${last?`<div class="ln meta">${esc(t('lastHearing'))}: ${fd(last.d)} — ${esc(last.note||'—')}</div>`:''}
  ${naOpen(x)?`<div class="ln"><span>➜ <b>${esc(naOpen(x).text)}</b> · ${esc(whoL(naOpen(x).who))}${naOpen(x).d?' · '+fd(naOpen(x).d)+' ('+dl(naOpen(x).d)+')':''}</span></div>`:''}
  ${isAdmin?`<div class="ln"><span>${esc(t('agreed'))} <b>${rs(owed(x.id))}</b></span><span>${esc(t('received'))} <b>${rs(paid(x.id))}</b></span><span>${esc(t('balance'))} <b style="color:var(--tape)">${rs(bal(x.id))}</b></span></div>
  <div class="ln">${ni?`<span>${esc(t('feeDueOn'))}: <b>${rs(ni.due)}</b> · ${fd(ni.d)} (${dl(ni.d)}) · ${esc(t('remindClient'))}: ${+ni.rem||0} ${esc(t('days'))}</span>`:`<span class="meta">${esc(t('noFeeDate'))}</span>`}</div>`:''}
  ${dls.map(d=>`<div class="ln"><span><b>${esc(d.label)}</b> · ${fd(d.d)} (${dl(d.d)}) · ${esc(t('remindBefore'))}: ${d.rem===0?0:(+d.rem||2)} ${esc(t('days'))}</span></div>`).join('')}
  <div class="acts"><button class="sm" type="button" data-a="hear" data-id="${esc(x.id)}">${esc(t('update'))}</button><button class="sm" type="button" data-a="task" data-id="${esc(x.id)}">${esc(t('addTask'))}</button>${isAdmin?`<button class="sm" type="button" data-a="pay" data-id="${esc(x.id)}">${esc(t('addFee'))}</button><button class="sm" type="button" data-a="inst" data-id="${esc(x.id)}">${esc(t('feeDueDate'))}</button>`:''}</div></div>`}
function clExtra(cl,id){
  const st=cl.cstatus&&cl.cstatus!=='Active'?`<span class="tag ${cl.cstatus==='Conflict-restricted'?'due':''}">${esc(t('cs_'+cl.cstatus))}</span> `:'';
  const own=(cl.related||[]).map(r=>({c:cli(r.id),id:r.id,lab:r.rel})).filter(x=>x.c.name),back=clients.filter(x=>(x.related||[]).some(r=>r.id===id)&&!(cl.related||[]).some(r=>r.id===x.id)).map(x=>({c:x,id:x.id,lab:t('linked')}));
  const fam=[...own,...back];const log=(cl.log||[]).slice().reverse().slice(0,8),fu=fuOpen(cl);
  return `<div style="margin-top:10px">${st}${fam.length?`<span class="meta">${esc(t('family'))}: </span>${fam.map(x=>`<a href="#" data-a="openClient" data-id="${esc(x.id)}">${esc(x.c.name)}</a> <span class="meta">(${esc(x.lab)})</span>`).join(' · ')}`:''}</div>
  <div class="grp"><h5>${esc(t('contactLog'))}${fu?` · <span class="${fu.fu<=TODAY?'danger':''}">${esc(t('followUp'))} ${fd(fu.fu)}</span>`:''}</h5><div class="hist">${log.map(x=>`<div><b>${fd(x.d)}</b> ${esc(x.type)}${x.note?' — '+esc(x.note):''}${x.fu?` <span class="meta">→ ${esc(t('followUp'))} ${fd(x.fu)}${x.fuDone?' ✓':''}</span>`:''}</div>`).join('')||`<div class="meta">${esc(t('noLog'))}</div>`}</div><button class="sm" type="button" data-a="logAdd">${esc(t('logAdd'))}</button></div>`}
function clientCases(id){const o=MASK;MASK=!!(settings.priv&&isAdmin);try{return clientCases_(id)}finally{MASK=o}}
function clientCases_(id){const cs=id?cases.filter(x=>x.clientId===id):[];if(!id){$('#clCases').innerHTML='';return}
  const cl=cli(id),groups={};cs.sort((a,b)=>(a.status==='Active'?0:1)-(b.status==='Active'?0:1)).forEach(x=>{(groups[x.type||'Other']=groups[x.type||'Other']||[]).push(x)});
  const tot=cs.reduce((a,x)=>a+owed(x.id),0),rec=cs.reduce((a,x)=>a+paid(x.id),0),b=clientBal(id),w=isAdmin&&b?feeRemLink(id):'',n=waNum(cl.phone);
  $('#clCases').innerHTML=`<div class="cl-top">${cl.phone?`<a class="btn sm" href="tel:${esc(String(cl.phone).replace(/[^\d+]/g,''))}">${esc(t('call'))} ${esc(cl.phone)}</a>`:''}${n?`<a class="btn sm" href="https://wa.me/${n}" target="_blank" rel="noopener">${esc(t('whatsapp'))}</a>`:''}${w?`<a class="btn sm" href="${esc(w)}" target="_blank" rel="noopener">${esc(t('feeReminder'))}</a>`:''}<button type="button" class="sm" data-a="editClient">${esc(t('edit'))}</button><button type="button" class="sm pri" data-a="newCase">${esc(t('newCase'))}</button></div>
  ${[cl.cnic?t('cnic')+': '+cl.cnic:'',cl.address?t('address')+': '+cl.address:'',cl.ref?t('referred')+': '+cl.ref:'',cl.email||''].filter(Boolean).length?`<p class="meta" style="margin:8px 0 0">${[cl.cnic?t('cnic')+': '+cl.cnic:'',cl.address?t('address')+': '+cl.address:'',cl.ref?t('referred')+': '+cl.ref:'',cl.email||''].filter(Boolean).map(esc).join(' · ')}</p>`:''}${cl.notes?`<p class="meta" style="margin:4px 0 0">${esc(cl.notes)}</p>`:''}
  ${isAdmin&&cs.length?`<div class="sum" style="margin-top:10px"><span>${esc(t('agreed'))} <b>${rs(tot)}</b></span><span>${esc(t('received'))} <b>${rs(rec)}</b></span><span>${esc(t('balance'))} <b style="color:var(--tape)">${rs(b)}</b></span></div>`:''}
  ${clExtra(cl,id)}
  ${Object.entries(groups).map(([ty,list])=>`<div class="grp"><h5>${esc(ty)} · ${list.length}</h5>${list.map(caseCard).join('')}</div>`).join('')||`<p class="meta">${esc(t('noCasesYet'))}</p>`}`}


E($('#taskForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),c=byId(curId);if(!c)return;if(!f.d.value)setTimeout(()=>toast(t('warnNoDate')),1500);
  const d=strip(c);d.deadlines=[...(d.deadlines||[]),{label:f.label.value.trim()||'Task',d:f.d.value,rem:Math.max(0,+f.rem.value||0),done:false}];if(await put('cases',c.id,d)){$('#taskDlg').close();toast(t('saved'))}});
E($('#hearForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),c=byId(curId);if(!c)return;
  const before=clone(c),d=strip(c);d.hearings=[...(d.hearings||[]),{d:f.d.value||TODAY,note:f.note.value.trim(),order:f.order.value.trim(),next:f.next.value}];
  d.nextDate=f.next.value;if(f.stage.value.trim())d.stage=f.stage.value.trim();d.status=f.status.value;
  if(d.status!=='Active'&&!d.closeReason){const n=f.note.value;d.closeReason=d.status==='Withdrawn'?'Withdrawn':/Compromise/i.test(n)?'Compromised':/dismiss/i.test(n)?'Dismissed':'';d.closeDate=f.d.value||TODAY}
  if(await put('cases',c.id,d)){$('#hearDlg').close();undoable(f.next.value?t('nextDate')+': '+fd(f.next.value):t('saved'),()=>put('cases',c.id,strip(before)))}});

const KINDS=[['pay','txnPay'],['exp','txnExp'],['inst','txnInst'],['disc','txnDisc'],['woff','txnWoff']];
function setKind(kind){moneyKind=kind;const f=E($('#moneyForm'));
  $('#mKinds').innerHTML=KINDS.map(([k,l])=>`<button type="button" data-a="mkind" data-k="${k}" class="${k===kind?'on':''}">${esc(t(l))}</button>`).join('');
  $('#mTitle').textContent=t('addTxn')+' · '+t(KINDS.find(x=>x[0]===kind)[1]);
  $('#mModeL').style.display=kind==='pay'?'':'none';$('#mBillL').style.display=kind==='exp'?'':'none';$('#mRemL').style.display=kind==='inst'?'':'none';
  f.d.value=kind==='inst'?addDays(TODAY,30):TODAY}
function openMoney(kind,id){curId=id;EDITV=fees[id]?{coll:'fees',id,u:fees[id].updated||''}:null;const c=byId(id),f=E($('#moneyForm'));f.reset();f.bill.checked=true;setKind(kind);fillPicks($('#moneyDlg'));
  $('#mCase').textContent=ctitle(c)+' · '+(credit(id)?t('creditBal')+' '+rs(credit(id)):t('balance')+' '+rs(bal(id)));addMics();$('#moneyDlg').showModal()}
E($('#moneyForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),id=curId,amt=num(f.amt.value);if(!amt)setTimeout(()=>toast(t('warnNoAmt')),1500);
  const fz=strip(F(id));const item={d:f.d.value||TODAY,amt,note:f.note.value.trim()};let key='payments';
  if(moneyKind==='pay'){item.mode=f.mode.value;if(amt)item.rno=nextRno(item.d.slice(0,4))}
  else if(moneyKind==='exp'){key='expenses';item.bill=f.bill.checked}else if(moneyKind==='disc'||moneyKind==='woff'){key='adjust';item.kind=moneyKind}else{key='plan';item.rem=Math.max(0,+f.rem.value||0)}
  item.at=new Date().toISOString();fz[key]=[...(fz[key]||[]),item];
  if(moneyKind==='pay')item.snap={owed:fzOwed(fz),paid:fzPaid(fz)};
  if(await put('fees',id,fz)){$('#moneyDlg').close();if(moneyKind==='pay'&&amt){const idx=fz.payments.length-1;$('#rcptInfo').textContent=rs(amt)+' · '+item.rno+' · '+cname(byId(id));$$('#rcptDlg [data-a=receipt]').forEach(b=>{b.dataset.id=id;b.dataset.i=idx});$('#rcptDlg').showModal()}else toast(t('saved'))}});
let VOID=null;
E($('#voidForm')).addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),why=f.why.value.trim();if(!why){f.why.focus();return}if(!VOID)return;
  const fz=strip(F(VOID.id)),it=(fz[VOID.k]||[])[VOID.i];if(!it)return;it.void={d:TODAY,at:new Date().toISOString(),why};const V0=VOID;if(await put('fees',V0.id,fz)){$('#voidDlg').close();VOID=null;undoable(t('cancelledOn')+' '+fd(TODAY),()=>{const z=strip(F(V0.id)),x=(z[V0.k]||[])[V0.i];if(x)delete x.void;return put('fees',V0.id,z)})}});
const pad4=n=>String(n).padStart(4,'0');
function nextRno(y){const used=Object.values(fees).flatMap(z=>z.payments||[]).map(p=>p.rno||'').filter(r=>r.startsWith('MLA-'+y+'-')).map(r=>+r.split('-')[2]||0);
  const last=Math.max(0,+((settings.rno||{})[y])||0,...used);settings.rno={...(settings.rno||{}),[y]:last+1};return 'MLA-'+y+'-'+pad4(last+1)}

/* ---------- events ---------- */
document.addEventListener('click',async e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,id=el.dataset.id,i=+el.dataset.i;
  if(el.tagName==='A'&&el.getAttribute('href')==='#')e.preventDefault();
  if(el.closest('#fabDlg')&&a!=='fab')$('#fabDlg').close();
  switch(a){
  case 'close':el.closest('dialog').close();if(el.closest('#clientDlg'))curClient=null;break;
  case 'tab':{const v=el.dataset.v;if(el.dataset.nav)view=SUB[v]?lastSub[v]:v;else{view=v;if(SUB[GROUP[v]])lastSub[GROUP[v]]=v}render();try{scrollTo(0,0)}catch(x){}break}
  case 'priv':settings.priv=!settings.priv;persist();render();break;
  case 'fab':$('#fabDlg').showModal();break;
  case 'goSearch':view='home';render();setTimeout(()=>{const g=$('#gq');if(g)g.focus()},30);break;
  case 'undo':{const fn=UNDO;UNDO=null;$('#undoBar').hidden=true;if(fn){await fn();toast(t('undone'))}break}
  case 'draftGo':resumeDraft();break;
  case 'draftDrop':DRAFT=null;idbDel('kv','draft').catch(()=>{});render();break;
  case 'lang':LANG=LANG==='en'?'ur':'en';try{localStorage.setItem('mla_lang',LANG)}catch(x){}applyLang();break;
  case 'newCase':openCase(null);break;
  case 'open':if($('#clientDlg').open){$('#clientDlg').close();curClient=null}detail(id);break;
  case 'editCase':openCase(byId(id));break;
  case 'openClient':if($('#detDlg').open)$('#detDlg').close();openClient(id);break;
  case 'newClient':openClient(null);break;
  case 'newEnq':ENQ=true;openClient(null);break;
  case 'hear':{curId=id;editStart('cases',byId(id));const c=byId(id),f=E($('#hearForm'));f.reset();f.d.value=c.nextDate&&c.nextDate<=TODAY?c.nextDate:TODAY;f.stage.value=c.stage||'';f.status.value=c.status||'Active';$('#hCase').textContent=ctitle(c)+' · '+cname(c);fillPicks($('#hearDlg'));addMics();$('#hearDlg').showModal();break}
  case 'pay':openMoney('pay',id);break;case 'exp':openMoney('exp',id);break;case 'inst':openMoney('inst',id);break;
  case 'receipt':if(el.closest('#rcptDlg'))$('#rcptDlg').close();receipt(id,i,el.dataset.how);break;
  case 'readyShare':if(READY){const r=READY;READY=null;$('#readyDlg').close();navigator.share({files:[r.file],...(r.opt.text?{text:r.opt.text}:{})}).catch(()=>{})}break;
  case 'readyDl':if(READY){download(READY.file);if(READY.opt.wa)window.open(READY.opt.wa,'_blank');READY=null;$('#readyDlg').close()}break;
  case 'txn':openMoney('pay',id);break;
  case 'mkind':setKind(el.dataset.k);break;
  case 'voidItem':{const fz=F(curId),it=(fz[el.dataset.k]||[])[i];if(!it||it.void)break;VOID={id:curId,k:el.dataset.k,i};E($('#voidForm')).reset();$('#voidInfo').textContent=rs(it.amt)+' · '+fd(it.d)+(it.rno?' · '+it.rno:'')+' · '+ctitle(byId(curId));$('#voidDlg').showModal();break}
  case 'rmItem':{if(el.dataset.k!=='plan')break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}const fz=strip(F(curId)),k=el.dataset.k;(fz[k]||[]).splice(i,1);if(await put('fees',curId,fz))toast(t('deleted'));break}
  case 'dlDone':{const c=byId(id);const before=clone(c),d=strip(c);if(d.deadlines&&d.deadlines[i]){d.deadlines[i].done=true;if(await put('cases',id,d))undoable(t('done'),()=>put('cases',id,strip(before)))}break}
  case 'pick':{const lab=el.closest('label');const inp=lab&&lab.querySelector('input,textarea');if(!inp)break;const k=el.dataset.k,v=el.dataset.v;if(k==='jump'){const base=E($('#hearForm')).d.value||TODAY;inp.value=addDays(base,+v)}else if(k==='jumpT')inp.value=addDays(TODAY,+v);else if(k==='ctype'||k==='city'){const parts=inp.value.split(',');let ty=parts[0].trim(),ci=parts.slice(1).join(',').trim();if(k==='ctype')ty=v;else if(v==='Other'){inp.value=ty?ty+', ':'';inp.focus();break}else ci=v;if(!ci&&k==='ctype')ci='Bahawalpur';inp.value=[ty,ci].filter(Boolean).join(', ')}else if(k==='outcome'){const cur=inp.value.trim(),pre=OUTCOMES.find(o=>cur===o||cur.startsWith(o+'. '));const rest=pre?cur.slice(pre.length).replace(/^\.\s*/,''):cur;inp.value=v+(rest?'. '+rest:'');const hf=E($('#hearForm'));if(v==='Decided'||v==='Compromise')hf.status.value='Decided';else if(v==='Withdrawn')hf.status.value='Withdrawn'}else inp.value=v;el.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===el));break}
  case 'task':{curId=id;const c=byId(id),f=E($('#taskForm'));f.reset();f.rem.value=2;$('#tkCase').textContent=ctitle(c)+' · '+cname(c);fillPicks($('#taskDlg'));$('#taskDlg').showModal();break}
  case 'feeRem':{const w=feeRemLink(id);if(w)window.open(w,'_blank');else toast(t('noPhone'));break}
  case 'limEdit':{CFMORE=true;openCase(byId(id));setTimeout(()=>{const n=E($('#caseForm')).limitD;if(n){try{n.scrollIntoView({block:'center'})}catch(x){}n.focus()}},60);break}
  case 'addRel':$('#relRows').insertAdjacentHTML('beforeend',relRow({rel:'Relative'},curClient));break;
  case 'dupOpen':$('#dupDlg').close();openClient(DUPID);break;
  case 'dupSave':DUP_OK=true;$('#dupDlg').close();$('#clientForm').requestSubmit();break;
  case 'logAdd':{if(!curClient)break;const f=E($('#logForm'));f.reset();$('#logWho').textContent=cli(curClient).name||'';fillPicks($('#logDlg'));addMics();$('#logDlg').showModal();break}
  case 'logFor':{openClient(id);const f=E($('#logForm'));f.reset();$('#logWho').textContent=cli(id).name||'';fillPicks($('#logDlg'));addMics();$('#logDlg').showModal();break}
  case 'appt':case 'apptEdit':{const x=a==='apptEdit'?appts().find(z=>z.id===id):null;const f=E($('#apptForm'));f.reset();f.dataset.id=x?x.id:'';f.kind.value=x?x.kind:'Appointment';f.title.value=x?x.title:'';f.d.value=x?x.d:(view==='calendar'?calDay:TODAY);f.time.value=x?x.time||'':'';f.who.value=x&&x.cid?cli(x.cid).name||'':'';f.note.value=x?x.note||'':'';$('#apptDel').style.display=x?'':'none';addMics();$('#apptDlg').showModal();break}
  case 'apptDone':{const before=clone(appts());await setList('appts',appts().map(z=>z.id===id?{...z,done:true}:z));await persist();render();undoable(t('done'),async()=>{await setList('appts',before);await persist();render()});break}
  case 'apptDel':{const fid=E($('#apptForm')).dataset.id;if(!fid)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}delete el.dataset.sure;el.textContent=t('del');await setList('appts',appts().filter(z=>z.id!==fid));await persist();$('#apptDlg').close();render();toast(t('deleted'));break}
  case 'otEdit':{const x=id?otasks().find(z=>z.id===id):null;const f=E($('#otForm'));f.reset();f.dataset.id=x?x.id:'';
    f.cid.innerHTML='<option value=""></option>'+cases.filter(c=>c.status==='Active').sort((p,q)=>ctitle(p).localeCompare(ctitle(q))).map(c=>`<option value="${esc(c.id)}">${esc(ctitle(c))}${cname(c)?' · '+esc(cname(c)):''}</option>`).join('');
    f.type.innerHTML=OTYPES.map(o=>`<option>${esc(o)}</option>`).join('');
    f.type.value=x?x.type||'Other':'Certified copy';f.text.value=x?x.text||'':'';f.who.value=x?x.who||'Advocate':'Munshi';f.d.value=x?x.d||'':addDays(TODAY,1);f.cid.value=x?x.cid||'':(el.dataset.cid||'');
    $('#otDel').style.display=x?'':'none';fillPicks($('#otDlg'));addMics();$('#otDlg').showModal();break}
  case 'otDone':{const before=clone(otasks());await setList('tasks',otasks().map(z=>z.id===id?{...z,done:true,doneOn:TODAY}:z));const x=otasks().find(z=>z.id===id);if(x&&x.cid)audit('cases',x.cid,'Task done: '+(x.type||'')+' '+(x.text||''));await persist();render();undoable(t('done'),async()=>{await setList('tasks',before);await persist();render()});break}
  case 'otDel':{const fid=E($('#otForm')).dataset.id;if(!fid)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}delete el.dataset.sure;el.textContent=t('del');await setList('tasks',otasks().filter(z=>z.id!==fid));await persist();$('#otDlg').close();render();toast(t('deleted'));break}
  case 'courtEdit':{const z=id?courtsDir().find(x=>x.id===id):null;const f=E($('#courtForm'));f.reset();f.dataset.id=z?z.id:'';f.cat.innerHTML='<option value=""></option>'+COURT_TYPES.map(o=>`<option>${esc(o)}</option>`).join('');
    for(const k of ['name','cat','city','judge','room','note'])f[k].value=z?z[k]||'':'';if(!z)f.city.value='Bahawalpur';$('#courtDel').style.display=z?'':'none';$('#courtDlg').showModal();break}
  case 'courtDel':{const fid=E($('#courtForm')).dataset.id;if(!fid)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}delete el.dataset.sure;el.textContent=t('del');await setList('courts',courtsDir().filter(z=>z.id!==fid));await persist();$('#courtDlg').close();render();break}
  case 'courtImport':{const have=new Set(courtsDir().map(z=>z.name));const add=[...new Set(cases.map(c=>c.court).filter(Boolean))].filter(c=>!have.has(c)).map(c=>{const j=cases.find(x=>x.court===c&&x.judge);const p=c.split(',');return{id:'k'+newId(),name:c,cat:COURT_TYPES.includes(p[0].trim())?p[0].trim():'',city:(p[1]||'').trim(),judge:j?j.judge:'',room:'',note:''}});await setList('courts',[...courtsDir(),...add]);await persist();render();toast(t('saved')+' · '+add.length);break}
  case 'caseFile':caseFile(id);break;
  case 'bkGo':$('#bkDlg').close();encBackup();break;
  case 'rpRestore':{if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}const o=await idbGet('kv',id);if(!o||!S.meta||o.salt!==b64(S.meta.salt))break;
    try{const data=await decJ(S.key,o.st);await saving;await idbPut('kv','rpundo',{st:await idbGet('kv','state'),salt:o.salt,at:new Date().toISOString()});await idbPut('kv','state',o.st);load_(data);audit('cases','-','Restored to restore point '+id.slice(3));await persist();render();toast(t('restored'))}catch(x){toast(t('badFile'))}break}
  case 'addPt':$('#ptRows').insertAdjacentHTML('beforeend',ptRow({role:'Respondent'}));break;
  case 'rmPt':el.closest('.ptrow').remove();break;
  case 'naEdit':{CFMORE=true;openCase(byId(id));setTimeout(()=>{const n=E($('#caseForm')).naText;if(n){try{n.scrollIntoView({block:'center'})}catch(x){}n.focus()}},60);break}
  case 'naDone':{const c=byId(id);if(!c||!c.nextAct)break;const before=clone(c),d=strip(c);d.nextAct={...d.nextAct,done:true,doneOn:TODAY};if(await put('cases',id,d))undoable(t('done'),()=>put('cases',id,strip(before)));break}
  case 'addDl':$('#dlRows').insertAdjacentHTML('beforeend',dlRow({}));break;
  case 'rmDl':el.closest('.dlrow').remove();break;
  case 'viewDoc':viewDoc(i);break;
  case 'scan':$('#camIn').value='';$('#camIn').click();break;
  case 'upload':$('#fileIn').value='';$('#fileIn').click();break;
  case 'delDoc':{if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}const c=byId(curId),d=strip(c),doc=(d.docs||[])[i];if(!doc)break;d.docs.splice(i,1);if(await put('cases',curId,d)){try{if(CLOUD&&!doc.local)C.fs.collection('files').doc(doc.id).delete().catch(()=>{});else await idbDel('files',doc.id)}catch(x){}toast(t('deleted'))}break}
  case 'delCase':{if(!isAdmin)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}const cid=curId;if(await archiveRec('cases',cid)){$('#detDlg').close();curId=null;undoable(t('archived'),()=>unarchive('cases',cid))}break}
  case 'delClient':{if(!isAdmin)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}const ccl=curClient;if(ccl&&await archiveRec('clients',ccl)){$('#clientDlg').close();curClient=null;undoable(t('archived'),()=>unarchive('clients',ccl))}break}
  case 'unarc':if(isAdmin){await unarchive(el.dataset.k,id);toast(t('restoredItem'))}break;
  case 'purge':{if(!isAdmin)break;if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');break}await purge(el.dataset.k,id);break}
  case 'calPrev':case 'calNext':{const [y,m]=calM.split('-').map(Number);const d=new Date(y,m-1+(a==='calNext'?1:-1),1);calM=iso(d).slice(0,7);render();break}
  case 'calDay':calDay=el.dataset.d;if(calDay.slice(0,7)!==calM)calM=calDay.slice(0,7);render();break;
  case 'causePdf':causeList('pdf');break;case 'roundSheet':causeList('round');break;
  case 'saveAnyway':CONFLICT_OK=true;$('#conflictDlg').close();$('#caseForm').requestSubmit();break;
  case 'editClient':{const d=$('#clEdit');d.open=true;setTimeout(()=>{d.scrollIntoView({behavior:'smooth',block:'start'});const n=d.querySelector('input');if(n)n.focus()},50);break}
  case 'feeDoc':feeDoc(id,el.dataset.k);break;
  case 'waTom':ui.cause=addDays(TODAY,1);
  case 'waAll':{const d=ui.cause||addDays(TODAY,1);const list=cases.filter(c=>c.status==='Active'&&c.nextDate===d);if(!list.length){toast(t('nothingDay'));break}waShow(list.map(c=>({name:cname(c),sub:ctitle(c),w:waHear(c)})));break}
  case 'waSent':{setTimeout(()=>{el.textContent='✓ '+t('sent');el.classList.add('ghost');waLeft()},300);break}
  case 'waNext':{const l=document.querySelector('#waAllList a[data-a="waSent"]:not(.ghost)');if(l)l.click();break}
  case 'feeRemAll':{const seen=new Set(),it=[];for(const c of cases)if(bal(c.id)>0&&c.clientId&&!seen.has(c.clientId)){seen.add(c.clientId);const cl=cli(c.clientId);it.push({name:cl.name,sub:rs(cases.filter(x=>x.clientId===c.clientId).reduce((a,x)=>a+bal(x.id),0)),w:feeRemLink(c.clientId)})}waShow(it,t('feeRemAll'));break}case 'causePrint':causeList('print');break;case 'causeXls':causeList('xlsx');break;
  case 'backup':backup();break;
  }
});
async function compressImg(file){try{const url=URL.createObjectURL(file);const img=await new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=url});
  const m=1800,r=Math.min(1,m/Math.max(img.naturalWidth,img.naturalHeight));const cv=document.createElement('canvas');cv.width=Math.round(img.naturalWidth*r);cv.height=Math.round(img.naturalHeight*r);
  cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);const b=await new Promise(ok=>cv.toBlob(ok,'image/jpeg',.8));return b&&b.size<file.size?b:file}catch(x){return file}}
async function addFile(file){if(!file||!S.key||!curId)return;
  if(file.size>25*1024*1024){toast('File over 25 MB');return}toast(t('uploading'));
  try{let blob=file,name=file.name||('scan-'+TODAY+'.jpg');if(/^image\//.test(file.type)){blob=await compressImg(file);if(blob!==file)name=name.replace(/\.[^.]+$/,'')+'.jpg'}
    const type=blob.type||file.type||'application/octet-stream',bytes=new Uint8Array(await blob.arrayBuffer()),id='f'+newId();let local=false;
    if(CLOUD){const p=pk(await enc(C.ok,bytes));if(p.length<950000)C.fs.collection('files').doc(id).set({p,type,u:Date.now()}).catch(e=>toast(cErr(e)));else{const o=await enc(C.ok,bytes);o.type=type;await idbPut('files',id,o);local=true}}
    else{const o=await enc(S.key,bytes);o.type=type;await idbPut('files',id,o)}
    const c=byId(curId),d=strip(c);d.docs=[...(d.docs||[]),{id,name,d:TODAY,size:bytes.length,by:who_(),...(local?{local:1}:{})}];if(await put('cases',curId,d))toast(local&&CLOUD?t('onlyDevice'):t('saved'))}
  catch(x){toast('Could not store file — storage may be full')}}
$('#fileIn').addEventListener('change',e=>addFile(e.target.files[0]));
$('#camIn').addEventListener('change',e=>addFile(e.target.files[0]));
async function fileBytes(doc){
  if(CLOUD&&!doc.local){const s=await C.fs.collection('files').doc(doc.id).get();if(!s.exists)return null;const v=s.data();return{type:v.type,bytes:await dec(C.ok,unpk(v.p))}}
  const o=await idbGet('files',doc.id);if(!o)return null;return{type:o.type,bytes:await dec(CLOUD?C.ok:S.key,o)}}
async function viewDoc(i){const c=byId(curId);const doc=c&&(c.docs||[])[i];if(!doc)return;
  try{const f=await fileBytes(doc);if(!f){toast(t('fileMissing'));return}const safe=/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(f.type||'');const blob=new Blob([f.bytes],{type:safe?f.type:'application/octet-stream'});openBlob(blob,doc.name)}catch(x){toast(CLOUD?t('needOnline'):'Could not open file')}}
function openBlob(blob,name){ext();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';if(!/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(blob.type))a.download=name||'file';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(url)},120000)}
document.addEventListener('input',e=>{const id=e.target.id;if(id==='q'||id==='cq'||id==='gq'){ui[id]=e.target.value;const p=e.target.selectionStart;render();const n=$('#'+id);n.focus();try{n.setSelectionRange(p,p)}catch(x){}}});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.f==='task'){const o=e.target.parentElement.querySelector('[data-f=label]');o.style.display=e.target.value==='Other'?'':'none'}if(e.target.id==='f'){ui.f=e.target.value;render()}if(e.target.id==='cf'){ui.cf=e.target.value;render()}if(e.target.name==='court'&&e.target.closest('#caseForm')){const z=courtsDir().find(x=>x.name===e.target.value.trim()),f=E($('#caseForm'));if(z&&z.judge&&!f.judge.value)f.judge.value=z.judge}if(e.target.id==='causeD')ui.cause=e.target.value});

/* ---------- backup / restore ---------- */
const pack=o=>({iv:b64(o.iv),ct:b64(o.ct),...(o.type?{type:o.type}:{})}),unpack=o=>({iv:unb64(o.iv),ct:unb64(o.ct),...(o.type?{type:o.type}:{})});
const packMeta=m=>({salt:b64(m.salt),ver:pack(m.ver),...(m.it?{it:m.it}:{}),...(m.rec?{rec:{salt:b64(m.rec.salt),blob:pack(m.rec.blob),made:m.rec.made||''}}:{})});
const unpackMeta=m=>({salt:unb64(m.salt),ver:unpack(m.ver),...(m.it?{it:+m.it}:{}),...(m.rec?{rec:{salt:unb64(m.rec.salt),blob:unpack(m.rec.blob),made:m.rec.made||''}}:{})});
async function encBackup(){
  if(CLOUD&&(!S.key||!C.adv)){toast(t('staffNote'));return}await saving;toast(t('working'));
  try{let out;
    if(!CLOUD){const meta=await idbGet('kv','meta'),state=await idbGet('kv','state'),keys=await idbKeys('files');if(!meta||!state){toast(t('nothingToBackup'));return}
      const files=[];for(const k of keys){const o=await idbGet('files',k);if(o)files.push({id:k,...pack(o)})}
      out={app:'mla-diary',v:1,schema:1,created:new Date().toISOString(),meta:packMeta(meta),state:pack(state),files}}
    else{const data={clients:[...clients,...arc.clients],cases:[...cases,...arc.cases],fees:C.fk?fees:{},settings:{...settings,appts:OFF.appts,tasks:OFF.tasks,courts:OFF.courts},audit:AUD};const files=[];
      for(const c of cases)for(const d of c.docs||[]){try{const f=await fileBytes(d);if(f){const o=await enc(S.key,f.bytes);o.type=f.type;files.push({id:d.id,...pack(o)})}}catch(x){}}
      out={app:'mla-diary',v:1,created:new Date().toISOString(),meta:{salt:C.ring.salt,ver:pack(unpk(C.ring.ver))},state:pack(await encJ(S.key,data)),files}}
    await shareOrSave('MLA-Diary-backup-'+TODAY+'.json',JSON.stringify(out),{text:'MLA Diary backup '+fd(TODAY),mail:1});
    if(S.key){settings.lastBackup=TODAY;await persist();render()}toast(t('backupMade'))}
  catch(e){toast(CLOUD?t('needOnline'):'Backup failed')}
}
async function readBackup(file,pass){
  let o;try{o=JSON.parse(await file.text())}catch(x){throw new Error(t('badFile'))}
  if(!o||o.app!=='mla-diary'||!o.meta||!o.state)throw new Error(t('badFile'));
  const meta=unpackMeta(o.meta);let pw=pass;if(meta.rec&&isRecCode(pass)){try{pw=await recOpen(meta.rec,pass)}catch(x){}}
  const key=await deriveKey(pw,meta.salt,meta.it);
  try{await dec(key,meta.ver)}catch(x){throw new Error(t('wrongPass'))}
  const st=unpack(o.state);return{o,meta,key,st,pw,data:await decJ(key,st)}}
async function doRestore(file,pass,pre){
  const b=pre||await readBackup(file,pass);
  if(!CLOUD){await idbClear('files');for(const f of b.o.files||[])await idbPut('files',f.id,unpack(f));
    await idbPut('kv','meta',b.meta);await idbPut('kv','state',b.st);S.key=b.key;S.meta=b.meta;load_(b.data);
    if(!(b.meta.it>=IT)){status(t('upgrading'));try{await rekey(b.pw,true)}finally{status('')}}return}
  // cloud: upload everything into the shared office data
  const d=b.data;let n=0;
  const newer=(coll,x)=>{const cur=(coll==='cases'?[...cases,...arc.cases]:[...clients,...arc.clients]).find(y=>y.id===x.id);return cur&&cur.updated&&x.updated&&cur.updated>x.updated};let skip=0;
  for(const c of d.clients||[]){if(newer('clients',c)){skip++;continue}const {id,...r}=c;await put('clients',id,r);n++}
  for(const c of d.cases||[]){if(newer('cases',c)){skip++;continue}const {id,...r}=c;for(const doc of r.docs||[]){const f=(b.o.files||[]).find(x=>x.id===doc.id);if(!f)continue;try{const bytes=await dec(b.key,unpack(f));const pp=pk(await enc(C.ok,bytes));if(pp.length<950000){await C.fs.collection('files').doc(doc.id).set({p:pp,type:f.type||'',u:Date.now()});delete doc.local}else{const oo=await enc(C.ok,bytes);oo.type=f.type;await idbPut('files',doc.id,oo);doc.local=1}}catch(x){}}
    await put('cases',id,r);n++}
  if(C.fk)for(const [id,f] of Object.entries(d.fees||{}))await put('fees',id,f);
  const ds=d.settings||{};for(const kind of ['appts','tasks','courts'])if((ds[kind]||[]).length)await setList(kind,[...OFF[kind].filter(x=>!ds[kind].some(y=>y.id===x.id)),...ds[kind]]);
  for(const e of (d.audit||[]).slice(-1500)){const fk=e.coll==='fees';if(fk&&!C.fk)continue;try{await C.fs.collection('audit').doc().set({p:await encS(fk?C.fk:C.ok,{...e,what:e.what+' (imported)'}),f:fk?1:0,by:C.email,u:Date.now()})}catch(x){}}
  toast(t('restored')+' · '+n)}
function load_(d){clients=d.clients||[];cases=d.cases||[];fees=d.fees||{};settings=d.settings||{};AUD=d.audit||[];arc={cases:[],clients:[]};moveArc()}

/* ---------- Excel import ---------- */
const ALIAS={client:['client','client name','name','party','موکل'],phone:['phone','mobile','contact','cell','whatsapp','فون'],cnic:['cnic','id card'],email:['email','e-mail'],title:['case','case title','title','case name','عنوان'],caseNo:['case no','case no.','case number','caseno','suit no'],opp:['opposite party','respondent','defendant','vs','versus'],fir:['fir','fir no','fir no.'],ps:['police station','ps','thana'],sections:['sections','section','offence','u/s'],court:['court','عدالت'],judge:['judge'],type:['type','category','nature','case type'],status:['status'],filed:['filed','filing date','institution date','instituted'],nextDate:['next date','next hearing','hearing date','date','next','تاریخ'],stage:['stage','for','purpose','proceedings'],fee:['agreed fee','fee','total fee','fees'],received:['received','paid','fee received','advance'],notes:['notes','remarks','note']};
function xDate(v){if(v==null||v==='')return '';if(typeof v==='number'){const d=new Date(Math.round((v-25569)*864e5));return isNaN(d)?'':d.toISOString().slice(0,10)}
  if(v instanceof Date)return iso(v);const s=String(v).trim();let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);if(m){let y=+m[3];if(y<100)y+=2000;return y+'-'+pad(+m[2])+'-'+pad(+m[1])}
  m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+pad(+m[2])+'-'+pad(+m[3]);const d=new Date(s);return isNaN(d)?'':iso(d)}
let IMPORT=null,IMPDUP=false;
async function importExcel(file){
  try{const X=await XL();const wb=X.read(await file.arrayBuffer(),{type:'array',cellDates:false});const ws=wb.Sheets[wb.SheetNames[0]];const rows=X.utils.sheet_to_json(ws,{defval:''});
    const out=rows.map(r=>{const o={};const keys=Object.keys(r);for(const [f,al] of Object.entries(ALIAS)){const k=keys.find(k=>al.includes(String(k).trim().toLowerCase()));if(k!==undefined)o[f]=r[k]}return o}).filter(o=>String(o.client||o.title||'').trim());
    for(const o of out){const no=hNo(o.caseNo),ti=hT(o.title);const c=cases.find(c=>(no&&hNo(c.caseNo)===no)||(ti&&hT(c.title)===ti));o._dup=c?c.id:''}IMPDUP=false;
    IMPORT=out;view='settings';render();if(!out.length)toast(t('importNone'))}catch(e){toast(t('badFile'))}}
async function runImport(){const rows=IMPORT&&IMPORT.filter(r=>IMPDUP||!r._dup);IMPORT=null;if(!rows)return;toast(t('working'));let n=0;
  for(const r of rows){const cid=await findOrMakeClient(String(r.client||''),String(r.phone||''));if(cid&&(r.cnic||r.email)){const cl=clients.find(x=>x.id===cid);if(cl)await put('clients',cid,{...strip(cl),...(r.cnic?{cnic:String(r.cnic)}:{}),...(r.email?{email:String(r.email)}:{})})}
    const st=String(r.status||'').toLowerCase();const status=st.startsWith('dec')?'Decided':st.startsWith('with')?'Withdrawn':st.startsWith('clos')||st.startsWith('dispos')?'Closed':'Active';
    const ty=String(r.type||'').trim();const type=TYPES.find(x=>x.toLowerCase().startsWith(ty.toLowerCase().slice(0,4))&&ty)||(ty||'Other');
    const id=newId();await put('cases',id,{title:String(r.title||'').trim(),clientId:cid,opp:String(r.opp||''),caseNo:String(r.caseNo||''),fir:String(r.fir||''),ps:String(r.ps||''),sections:String(r.sections||''),court:String(r.court||''),judge:String(r.judge||''),type,status,filed:xDate(r.filed),nextDate:xDate(r.nextDate),stage:String(r.stage||''),notes:String(r.notes||''),hearings:[],docs:[],deadlines:[],created:new Date().toISOString()});
    const fee=+String(r.fee||'').replace(/[^\d.]/g,'')||0,rec=+String(r.received||'').replace(/[^\d.]/g,'')||0;
    if(isAdmin&&(fee||rec))await put('fees',id,{fee,payments:rec?[{d:TODAY,amt:rec,mode:'Cash',note:'Opening balance (imported)',rno:''}]:[]});n++}
  toast(t('imported')+': '+n);render()}
/* ---------- hearing updates from the clerk's sheet (matches existing cases, never makes new ones) ---------- */
const HALIAS={title:['case','case title','title','case name','عنوان','کیس کا عنوان'],caseNo:['case no','case no.','case number','caseno','suit no','کیس نمبر'],court:['court','عدالت'],d:['hearing date','date','heard on','تاریخ پیشی'],order:['order','proceedings','order / proceedings','آرڈر','کارروائی'],next:['next date','next hearing','اگلی تاریخ'],stage:['next for','stage','purpose','مقصد','اگلی پیشی برائے']};
const hNo=s=>String(s||'').toLowerCase().replace(/[^a-z0-9؀-ۿ]/g,'');
const hT=s=>String(s||'').toLowerCase().replace(/\b(versus|vs|v\/s|v)\b\.?|بنام/g,' v ').replace(/[^a-z0-9؀-ۿ ]/g,' ').replace(/\s+/g,' ').trim();
function hCands(r){const pool=cases;const no=hNo(r.caseNo),ti=hT(r.title),co=String(r.court||'').toLowerCase().trim(),hd=xDate(r.d);
  const narrow=m=>{if(m.length<2)return m;let k=ti?m.filter(c=>hT(c.title)===ti):[];if(k.length===1)return k;k=co?m.filter(c=>String(c.court||'').toLowerCase().includes(co)):[];if(k.length===1)return k;k=hd?m.filter(c=>c.nextDate===hd):[];if(k.length===1)return k;const a=m.filter(c=>c.status==='Active');return a.length?a:m};
  let m=[];if(no)m=narrow(pool.filter(c=>hNo(c.caseNo)===no));
  if(!m.length&&ti)m=narrow(pool.filter(c=>hT(c.title)===ti));
  if(!m.length&&ti.length>=6)m=narrow(pool.filter(c=>{const x=hT(c.title);return x.length>=6&&(x.includes(ti)||ti.includes(x))}));
  return m}
function hMatch(r){const m=hCands(r);return m.length===1?m[0].id:''}
function hPrep(row){const c=byId(row.id);if(!c){row.dup=false;row.bad=false;row.on=false;return row}
  row.d=xDate(row.r.d)||(c.nextDate&&c.nextDate<=TODAY?c.nextDate:TODAY);row.next=xDate(row.r.next);
  row.dup=(c.hearings||[]).some(h=>h.d===row.d&&(h.next||'')===(row.next||''));row.bad=!!(row.next&&row.next<row.d);row.on=!row.dup&&!row.bad;return row}
let HIMPORT=null;
function hRows(rows){const out=rows.map(r=>{const o={};const keys=Object.keys(r);for(const [f,al] of Object.entries(HALIAS)){const k=keys.find(k=>al.includes(String(k).split('(')[0].trim().toLowerCase())||al.includes(String(k).trim().toLowerCase())||String(k)===f);if(k!==undefined)o[f]=String(r[k]).trim()}return o}).filter(o=>o.title||o.caseNo);
  HIMPORT=out.map(r=>{const m=hCands(r);return hPrep({r,id:m.length===1?m[0].id:'',cands:m.length>1?m.slice(0,6).map(c=>c.id):[]})});view='settings';render();const p=document.getElementById('hImpPanel');if(p)p.scrollIntoView({block:'start'});if(!out.length)toast(t('hImpNone'))}
async function importHearings(file){
  try{let rows;if(/\.json$/i.test(file.name)){const j=JSON.parse(await file.text());rows=Array.isArray(j)?j:(j.hearings||[])}
    else{const X=await XL();const wb=X.read(await file.arrayBuffer(),{type:'array',cellDates:false});rows=X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:'',raw:false})}
    hRows(rows)}catch(e){toast(t('badFile'))}}
function readPaste(){const el=document.getElementById('hrTxt');let tx=(el&&el.value||'').trim();if(!tx){toast(t('hImpNone'));return}
  tx=tx.replace(/^```[a-z]*\s*/i,'').replace(/```\s*$/,'').trim();
  try{let rows;if(/^[\[{]/.test(tx)){const j=JSON.parse(tx);rows=Array.isArray(j)?j:(j.hearings||[])}
    else{const L=tx.split(/\r?\n/).filter(l=>l.trim());const sep=L[0].includes('\t')?'\t':'|';const cells=l=>l.split(sep).map(x=>x.trim()).filter((x,i,a)=>!(sep==='|'&&(i===0||i===a.length-1)&&x===''));const H=cells(L[0]);rows=L.slice(1).filter(l=>!/^[\s|:-]+$/.test(l)).map(l=>{const c=cells(l),o={};H.forEach((h,i)=>o[h]=c[i]||'');return o})}
    hRows(rows)}catch(e){toast(t('badFile'))}}
/* Telegram bot link: #hear=<base64url table> fills the paste box (never saved until the user checks and taps Update) */
let PENDHR='';
function grabHear(){const m=location.hash.match(/^#hear=([A-Za-z0-9_-]+)/);if(!m)return;try{const b=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'));PENDHR=new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0)))}catch(e){PENDHR=''}try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}if(S.key)showHear()}
function showHear(){if(!PENDHR||!S.key)return;HIMPORT=null;view='settings';render();const el=document.getElementById('hrTxt');if(!el)return;el.value=PENDHR;PENDHR='';const p=document.getElementById('hImpPanel');if(p)p.scrollIntoView({block:'start'});toast(t('hFromBot'))}
addEventListener('hashchange',grabHear);
function hImpPanel(){
  let h=`<div class="panel" id="hImpPanel"><h3>${esc(t('hImp'))}</h3><p class="meta">${esc(t('hImpHelp'))}</p>`;
  if(!HIMPORT)return h+`<label class="meta" for="hrTxt"><b>${esc(t('hPasteL'))}</b></label><textarea id="hrTxt" rows="5" dir="ltr" placeholder="${esc(t('hPasteP'))}" style="width:100%;font-family:monospace;font-size:12px"></textarea><div class="acts"><button class="pri" type="button" data-a="readPaste">${esc(t('hPasteGo'))}</button></div><p class="meta">${esc(t('hOrFile'))}</p><div class="acts"><button type="button" data-a="pickHear">${esc(t('hImpPick'))}</button><button type="button" class="ghost" data-a="hearTemplate">${esc(t('template'))}</button></div></div>`;
  const act=cases.filter(c=>c.status==='Active').slice().sort((a,b)=>ctitle(a).localeCompare(ctitle(b)));
  h+=`<div class="note">${esc(t('hImpFound'))}: <b>${HIMPORT.length}</b> · ${esc(t('hImpReady'))}: <b>${HIMPORT.filter(x=>x.on).length}</b></div><div class="hist">`;
  HIMPORT.forEach((x,i)=>{const r=x.r,c=byId(x.id);
    const pick=`<select data-hs="${i}" style="width:auto;max-width:100%"><option value="">${esc(t('hImpChoose'))}</option>${act.map(k=>`<option value="${esc(k.id)}" ${k.id===x.id?'selected':''}>${esc(ctitle(k))}${k.caseNo?' · '+esc(k.caseNo):''}</option>`).join('')}</select>`;
    const flag=!c?`<b class="danger">${esc(t('hImpNo'))}</b>`:x.dup?`<b>${esc(t('hImpDup'))}</b>`:x.bad?`<b class="danger">${esc(t('hImpBadDate'))}</b>`:'';
    h+=`<div style="display:block"><label class="chk"><input type="checkbox" data-hi="${i}" ${x.on?'checked':''} ${c?'':'disabled'}> <b>${esc(r.title||r.caseNo||'')}</b>${r.caseNo&&r.title?' <span class="meta">· '+esc(r.caseNo)+'</span>':''}</label>
      <div class="meta">${c?esc(t('hImpTo'))+': '+esc(ctitle(c))+' · ':''}${esc(t('hImpOn'))} ${x.d?fd(x.d):'—'}${r.order?' · '+esc(r.order):''} → ${x.next?'<b>'+fd(x.next)+'</b>':esc(t('hImpNoNext'))}${r.stage?' ('+esc(r.stage)+')':''} ${flag}</div>${(x.cands||[]).length?`<div class="meta" style="margin-top:4px">${esc(t('hPickOne'))}</div><div class="acts" style="margin:4px 0">${x.cands.map(byId).filter(Boolean).map(k=>`<button type="button" class="sm${k.id===x.id?' pri':''}" data-a="hPick" data-i="${i}" data-id="${esc(k.id)}">${esc(ctitle(k))}${k.caseNo?' · '+esc(k.caseNo):''}${k.nextDate?' · '+fd(k.nextDate):''}</button>`).join('')}</div>`:''}<div>${pick}</div></div>`});
  return h+`</div><div class="acts"><button class="pri" type="button" data-a="runHear">${esc(t('hImpNow'))} (${HIMPORT.filter(x=>x.on).length})</button><button type="button" class="ghost" data-a="cancelHear">${esc(t('cancel'))}</button></div></div>`}
async function applyRows(rows){toast(t('working'));const befores=[];let n=0;
  for(const x of rows){const c=byId(x.id);if(!c)continue;const before=clone(c),d=strip(c);
    d.hearings=[...(d.hearings||[]),{d:x.d,note:'',order:String(x.r.order||''),next:x.next||''}];if(x.next)d.nextDate=x.next;if(x.r.stage)d.stage=String(x.r.stage);
    if(await put('cases',c.id,d)){befores.push(before);n++}}
  render();undoable(t('hImpDone')+': '+n,async()=>{for(const b of befores)await put('cases',b.id,strip(b))});
  const tell=rows.filter(x=>x.next&&byId(x.id)).map(x=>{const c=byId(x.id);return {name:cname(c),sub:ctitle(c)+' · '+fd(x.next),w:waHear({...c,nextDate:x.next,stage:x.r.stage||c.stage})}});
  if(tell.some(o=>o.w))setTimeout(()=>waShow(tell,t('waTellTitle')),400)}
async function runHearings(){const rows=(HIMPORT||[]).filter(x=>x.on&&byId(x.id));if(!rows.length){toast(t('hImpNone'));return}HIMPORT=null;await applyRows(rows)}
/* ---------- today's results: type the day's orders and next dates for many cases on one screen ---------- */
const resList=()=>cases.filter(c=>c.status==='Active'&&c.nextDate&&c.nextDate<=TODAY).sort((a,b)=>a.nextDate<b.nextDate?-1:a.nextDate>b.nextDate?1:(a.court||'').localeCompare(b.court||''));
function vBrief(){const a=addDays(TODAY,-7),z=addDays(TODAY,7),inW=d=>d&&d>a&&d<=TODAY;const act=cases.filter(c=>c.status==='Active');
  const heard=cases.flatMap(c=>(c.hearings||[]).filter(h=>inW(h.d)).map(h=>({c,h}))),dec=cases.filter(c=>c.status!=='Active'&&inW(c.closeDate)),nw=cases.filter(c=>inW((c.created||'').slice(0,10)));
  const rec=isAdmin?allPays().filter(p=>inW(p.d)).reduce((s,p)=>s+(+p.amt||0),0):0,due=isAdmin?cases.reduce((s,c)=>s+bal(c.id),0):0;
  const days=[];for(let d=addDays(TODAY,1);d<=z;d=addDays(d,1)){const l=act.filter(c=>c.nextDate===d);days.push({d,l})}
  const ot=otasks().filter(x=>!x.done&&x.d&&x.d<=z).length,stale=act.filter(c=>c.nextDate&&c.nextDate<TODAY).length;
  const big=(n,l)=>`<div class="bk"><b>${n}</b><small>${esc(l)}</small></div>`;
  let h=`<div class="brief"><div class="br-h"><small>${esc(FIRM.name)}</small><h2>${esc(t('briefT'))}</h2><small>${fd(addDays(a,1))} – ${fd(TODAY)}</small></div>
  <div class="br-g">${big(heard.length,t('briefHeard'))}${big(dec.length,t('briefDecided'))}${big(nw.length,t('briefNew'))}${big(act.length,t('briefActive'))}${isAdmin?big(rs(rec),t('briefRec'))+big(rs(due),t('remaining')):''}</div>
  <h3>${esc(t('briefAhead'))}</h3><div class="hist">${days.map(o=>`<div><b>${esc(WD[new Date(o.d+'T00:00').getDay()])} ${fd(o.d)}</b><span class="sp"></span>${o.l.length?`${o.l.length} ${esc(t('cases_n'))} · ${new Set(o.l.map(c=>c.court||'?')).size} ${esc(t('briefCourts'))}`:'<span class="meta">—</span>'}</div>`).join('')}</div>
  ${stale||ot?`<h3>${esc(t('needAttention'))}</h3><div class="hist">${stale?`<div class="x">${stale} · ${esc(t('briefStale'))}<span class="sp"></span><button class="sm" type="button" data-a="tab" data-v="results">${esc(t('resBtn'))}</button></div>`:''}${ot?`<div>${ot} · ${esc(t('otTitle'))}<span class="sp"></span><button class="sm ghost" type="button" data-a="tab" data-v="tasks">${esc(t('open'))}</button></div>`:''}</div>`:''}
  ${dec.length?`<h3>${esc(t('briefDecided'))}</h3><div class="hist">${dec.map(c=>`<div><a href="#" data-a="open" data-id="${esc(c.id)}">${esc(ctitle(c))}</a><span class="sp"></span><span class="meta">${esc(c.closeReason||c.status)}</span></div>`).join('')}</div>`:''}
  </div><div class="acts"><button type="button" class="ghost" data-a="tab" data-v="home" data-nav="1">${esc(t('back'))}</button><button type="button" data-a="briefPrint">🖨️ ${esc(t('print'))}</button></div>`;return h}
const BULKF=[['judge','judge'],['court','court'],['oppCounsel','oppCounsel'],['assocCounsel','assocCounsel'],['stage','stage'],['ps','ps']];
function bulkPanel(){const f=ui.bkF||'judge';const m={};for(const c of cases){const v=(c[f]||'').trim();if(v)m[v]=(m[v]||0)+1}
  const vals=Object.keys(m).sort((a,b)=>a.localeCompare(b));
  return `<div class="panel" id="bulkPanel"><h3>✏️ ${esc(t('bulkT'))}</h3><p class="meta">${esc(t('bulkHelp'))}</p>
  <div class="tc-chips">${BULKF.map(([k,l])=>`<button type="button" class="sm${k===f?' pri':''}" data-a="bkField" data-v="${k}">${esc(t(l))}</button>`).join('')}</div>
  <div class="hist">${vals.length?vals.map((v,i)=>ui.bkI===i&&ui.bkV===v?`<div style="display:block"><input type="text" id="bkNew" value="${esc(v)}" autocomplete="off"><div class="acts"><button class="pri sm" type="button" data-a="bkSave">${esc(t('bulkSave'))} (${m[v]})</button><button class="sm ghost" type="button" data-a="bkCancel">${esc(t('cancel'))}</button></div></div>`:`<div><b>${esc(v)}</b> <span class="meta">· ${m[v]} ${esc(t('cases_n'))}</span><span class="sp"></span><button class="sm" type="button" data-a="bkEdit" data-i="${i}" data-v="${esc(v)}">✏️ ${esc(t('edit'))}</button></div>`).join(''):`<div class="meta">—</div>`}</div></div>`}
async function bulkSave(){const f=ui.bkF||'judge',old=ui.bkV,el=document.getElementById('bkNew');const nv=(el&&el.value||'').trim();ui.bkI=null;ui.bkV=null;
  if(!old||nv===old){render();return}const list=cases.filter(c=>(c[f]||'').trim()===old);if(!list.length){render();return}
  if(!nv&&!confirm(t('bulkClear')))return render();
  toast(t('working'));const befores=[];for(const c of list){const b=clone(c);if(await put('cases',c.id,{...strip(c),[f]:nv}))befores.push(b)}
  if((f==='judge'||f==='court')&&isAdmin){const dir=courtsDir();if(dir.some(z=>(f==='judge'?z.judge:z.name)===old)){await setList('courts',dir.map(z=>f==='judge'&&z.judge===old?{...z,judge:nv}:f==='court'&&z.name===old?{...z,name:nv}:z));await persist()}}
  audit('cases','-','Renamed '+f+' in '+befores.length+' case(s)');
  render();undoable(t('bulkDone')+': '+befores.length,async()=>{for(const b of befores)await put('cases',b.id,strip(b))})}
function vResults(){const L=resList();let h=`<h2 class="sec" style="margin-top:0">${esc(t('resTitle'))}</h2><p class="meta">${esc(t('resHelp'))}</p>`;
  if(!L.length)return h+`<div class="empty">${esc(t('resNone'))}</div>`;
  h+=L.map(c=>`<div class="panel" data-rid="${esc(c.id)}"><h3 style="margin:0 0 4px">${esc(ctitle(c))}</h3><p class="meta">${c.caseNo?esc(c.caseNo)+' · ':''}${esc(c.court||'')} · ${c.nextDate<TODAY?'<b class="danger">':'<b>'}${fd(c.nextDate)}</b>${c.stage?' · '+esc(c.stage):''}</p>
    <label>${esc(t('resOrder'))}<input type="text" data-f="order" autocomplete="off"></label>
    <div class="row2" style="display:flex;gap:8px;flex-wrap:wrap"><label style="flex:1;min-width:140px">${esc(t('resNext'))}<input type="date" data-f="next"></label><label style="flex:1;min-width:140px">${esc(t('resFor'))}<input type="text" data-f="stage" value="${esc(c.stage||'')}" autocomplete="off"></label></div></div>`).join('');
  return h+`<div class="acts" style="position:sticky;bottom:70px"><button class="pri" type="button" data-a="saveRes">${esc(t('resSave'))}</button><button type="button" class="ghost" data-a="tab" data-v="home" data-nav="1">${esc(t('cancel'))}</button></div>`}
async function saveResults(){const rows=[];document.querySelectorAll('[data-rid]').forEach(p=>{const c=byId(p.dataset.rid);if(!c)return;const g=f=>(p.querySelector(`[data-f="${f}"]`)||{}).value||'';const order=g('order').trim(),next=g('next'),stage=g('stage').trim();
    if(!order&&!next)return;rows.push({id:c.id,d:c.nextDate,next,r:{order,stage:stage!==(c.stage||'')?stage:(next?stage:'')}})});
  if(!rows.length){toast(t('resEmpty'));return}if(rows.some(x=>x.next&&x.next<x.d)){toast(t('hImpBadDate'));return}view='home';await applyRows(rows)}
async function hearTemplate(){try{const X=await XL();const H=['Case title','Case no','Court','Hearing date','Order','Next date','Next for'];const ws=X.utils.aoa_to_sheet([H,['Ali Raza vs The State','123/2026','Sessions Judge, Bahawalpur','06/12/2026','Witness absent, adjourned','15/12/2026','Evidence']]);ws['!cols']=H.map(()=>({wch:22}));
  const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Hearings');await saveFile('MLA-Diary-hearing-updates-template.xlsx',new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]))}catch(e){toast('Could not load the file maker')}}
async function excelTemplate(){try{const X=await XL();const H=['Client','Phone','Case','Case no','Opposite party','FIR no','Police station','Sections','Court','Judge','Type','Status','Filing date','Next date','Stage','Agreed fee','Received','Notes'];const ws=X.utils.aoa_to_sheet([H]);ws['!cols']=H.map(()=>({wch:18}));const ex=X.utils.aoa_to_sheet([H,['Ali Raza','0300-1234567','Ali Raza vs The State','123/2026','The State','45/2026','City Bahawalpur','302/34 PPC','Sessions Judge, Bahawalpur','','Criminal','Active','01/10/2026','05/12/2026','Bail arguments',50000,20000,'']]);
  const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Cases');X.utils.book_append_sheet(wb,ex,'Example (not imported)');await saveFile('MLA-Diary-import-template.xlsx',new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]))}catch(e){toast('Could not load the file maker')}}

/* ---------- phone calendar reminders (.ics) ---------- */
const icsSig=(from=TODAY)=>{const str=cases.filter(c=>c.status==='Active'&&c.nextDate&&c.nextDate>=from).map(c=>c.id+c.nextDate).sort().join('|');let h=7;for(let k=0;k<str.length;k++)h=(h*31+str.charCodeAt(k))%1000000007;return 's'+h};
function icsEsc(s){return String(s||'').replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n')}
async function exportIcs(){
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MLA Diary//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH'];const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';let n=0;
  const ev=(uid,date,sum,desc,alarms)=>{const d=date.replace(/-/g,''),e=addDays(date,1).replace(/-/g,'');L.push('BEGIN:VEVENT','UID:'+uid+'@mla-diary','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+e,'SUMMARY:'+icsEsc(sum),'DESCRIPTION:'+icsEsc(desc));for(const a of alarms)L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(sum),'TRIGGER:'+a,'END:VALARM');L.push('END:VEVENT');n++};
  for(const c of cases.filter(c=>c.status==='Active')){
    if(c.nextDate&&c.nextDate>=TODAY)ev('h-'+c.id+'-'+c.nextDate,c.nextDate,'Hearing: '+ctitle(c),[cname(c),c.court,c.stage].filter(Boolean).join(' · '),['PT8H']);
    for(const x of c.deadlines||[])if(!x.done&&x.d&&x.d>=TODAY){const nd=+x.rem||2;ev('d-'+c.id+'-'+x.d+'-'+(x.label||'').replace(/\W/g,''),x.d,(x.label||t('deadline'))+': '+ctitle(c),[cname(c),c.court].filter(Boolean).join(' · '),['-P'+nd+'D','-PT4H'])}}
  {const by={};for(const c of cases)if(c.status==='Active'&&c.nextDate&&c.nextDate>=TODAY)(by[c.nextDate]=by[c.nextDate]||[]).push(c);
    for(const [d,l] of Object.entries(by)){const ct=new Set(l.map(c=>c.court||'?')).size;const sum='MLA: '+l.length+' case'+(l.length>1?'s':'')+', '+ct+' court'+(ct>1?'s':'');ev('day-'+d,d,sum,l.map(c=>ctitle(c)+(c.court?' — '+c.court:'')).join('\n'),['-PT5H'])}}
  L.push('END:VCALENDAR');if(!n){toast(t('noUpcoming'));return}
  const blob=new Blob([L.join('\r\n')],{type:'text/calendar'}),name='MLA-Diary-reminders-'+TODAY+'.ics';ICS={blob,name};
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;if(!/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)||!('ontouchend' in document))a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove()},1000);
  settings.icsAt=TODAY;settings.icsSig=icsSig();persist();$('#icsN').textContent=n+' '+t('icsEvents');if(!$('#icsDlg').open)$('#icsDlg').showModal()}
let ICS=null;

/* ---------- voice typing ---------- */
let REC=null;
function voice(target,btn){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast(t('micKeyboard'));target.focus();return}
  if(REC){try{REC.stop()}catch(x){}REC=null;return}
  const r=new SR();r.lang=LANG==='ur'?'ur-PK':'en-IN';r.interimResults=false;r.maxAlternatives=1;REC=r;btn.classList.add('on');toast(t('listening'));
  r.onresult=e=>{const txt=[...e.results].map(x=>x[0].transcript).join(' ');target.value=(target.value?target.value.trim()+' ':'')+txt;target.dispatchEvent(new Event('input',{bubbles:true}))};
  r.onerror=()=>toast(t('micKeyboard'));r.onend=()=>{REC=null;btn.classList.remove('on')};try{r.start()}catch(x){REC=null;btn.classList.remove('on')}}
function addMics(){$$('[data-voice]').forEach(el=>{if(el.nextElementSibling&&el.nextElementSibling.classList.contains('mic'))return;el.insertAdjacentHTML('afterend',`<button type="button" class="sm ghost mic" data-a="mic">${esc(t('speak'))}</button>`)})}

/* ---------- cloud (Firebase) ---------- */
async function cInit(){for(const f of ['vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js'])await load(f);
  firebase.initializeApp(CFG.firebase);C.auth=firebase.auth();C.fs=firebase.firestore();try{await C.fs.enablePersistence({synchronizeTabs:true})}catch(x){}
  await new Promise(r=>{const u=C.auth.onAuthStateChanged(()=>{u();r()})})}
function cUnsub(){C.unsub.forEach(u=>{try{u()}catch(x){}});C.unsub=[]}
function cRebuild(){const cs=[],cl=[],L={appt:[],task:[],court:[]};for(const [id,v] of C.cache){if(!v.o)continue;if(v.k==='case')cs.push({id,...v.o});else if(v.k==='client')cl.push({id,...v.o});else if(L[v.k])L[v.k].push({...v.o,id})}cases=cs;clients=cl;OFF.appts=L.appt;OFF.tasks=L.task;OFF.courts=L.court;arc={cases:[],clients:[]};moveArc()}
function cSubscribe(){cUnsub();C.cache.clear();C.aud.clear();AUD=[];clients=[];cases=[];fees={};let first=0;const need=C.fk?2:1;const timer=setTimeout(()=>status(t('offline')),12000);
  const ready=()=>{if(++first>=need){clearTimeout(timer);status('')}};let r1=0,r2=0;
  C.unsub.push(C.fs.collection('records').onSnapshot(snap=>{C.q=C.q.then(async()=>{for(const ch of snap.docChanges()){const id=ch.doc.id;if(ch.type==='removed'){C.cache.delete(id);continue}const d=ch.doc.data();const c=C.cache.get(id);if(c&&c.p===d.p)continue;try{C.cache.set(id,{k:d.k,p:d.p,o:await decS(C.ok,d.p)})}catch(x){try{if(!C.pk)throw 0;C.cache.set(id,{k:d.k,p:d.p,o:await decS(C.pk,d.p)})}catch(y){keyCheck()}}}cRebuild();if(!snap.metadata.fromCache&&!r1++)ready();render()})},e=>{clearTimeout(timer);status(cErr(e))}));
  C.unsub.push(C.fs.collection('audit').onSnapshot(snap=>{C.q=C.q.then(async()=>{for(const ch of snap.docChanges()){const id=ch.doc.id;if(ch.type==='removed'){C.aud.delete(id);continue}const d=ch.doc.data();if(d.f&&!C.fk)continue;try{const e=await decS(d.f?C.fk:C.ok,d.p);C.aud.set(id,{...e,by:d.by||e.by})}catch(x){}}AUD=[...C.aud.values()].sort((x,y)=>x.at<y.at?-1:1).slice(-3000);render()})},()=>{}));
  if(C.fk)C.unsub.push(C.fs.collection('fees').onSnapshot(snap=>{C.q=C.q.then(async()=>{for(const ch of snap.docChanges()){const id=ch.doc.id;if(ch.type==='removed'){delete fees[id];continue}try{fees[id]=await decS(C.fk,ch.doc.data().p)}catch(x){}}if(!snap.metadata.fromCache&&!r2++)ready();render()})},e=>toast(cErr(e))));
}
async function keyCheck(){if(keyCheck.busy)return;keyCheck.busy=1;try{const r=await C.fs.collection('keyrings').doc(C.email).get();if(!r.exists||r.data().ring!==C.ring.ring){lock();$('#lkErr').textContent=t('keyChanged')}}catch(x){}finally{setTimeout(()=>keyCheck.busy=0,5000)}}
async function rotateOffice(removed){if(!C.adv||!navigator.onLine)throw new Error(t('needOnline'));status(t('rotating'));const old=C.oraw,ok0=C.ok,nraw=rnd(32),nk=await rawKey(nraw);let n=0,bad=0;
  {const ring={...C.ring,ring:await encS(S.key,{o:nraw,prev:old,...(C.fraw?{f:C.fraw}:{})}),u:Date.now()};await C.fs.collection('keyrings').doc(C.email).set(ring);C.ring=ring;C.pk=ok0}
  for(const d of (await C.fs.collection('records').get()).docs){const v=d.data();let o;try{o=await decS(ok0,v.p)}catch(x){try{await decS(nk,v.p);continue}catch(y){bad++;continue}}try{await C.fs.collection('records').doc(d.id).set({...v,p:await encS(nk,o),u:Date.now()});n++}catch(x){bad++}}
  for(const d of (await C.fs.collection('files').get()).docs){const v=d.data();try{const b=await dec(ok0,unpk(v.p));await C.fs.collection('files').doc(d.id).set({...v,p:pk(await enc(nk,b)),u:Date.now()})}catch(x){}}
  for(const d of (await C.fs.collection('audit').get()).docs){const v=d.data();if(v.f)continue;try{const o=await decS(ok0,v.p);await C.fs.collection('audit').doc(d.id).set({...v,p:await encS(nk,o)})}catch(x){}}
  for(const k of await idbKeys('files')){try{const o=await idbGet('files',k);const b=await dec(ok0,o);const e=await enc(nk,b);e.type=o.type;await idbPut('files',k,e)}catch(x){}}
  if(!bad){const ring={...C.ring,ring:await encS(S.key,{o:nraw,...(C.fraw?{f:C.fraw}:{})}),u:Date.now()};await C.fs.collection('keyrings').doc(C.email).set(ring);C.ring=ring;C.pk=null}else setTimeout(()=>alert(t('rotateRetry')+' ('+bad+')'),300);
  const others=(await C.fs.collection('staff').get()).docs.map(d=>d.id).filter(e=>e!==removed&&e!==C.email);
  for(const e of others){await C.fs.collection('keyrings').doc(e).delete().catch(()=>{});await C.fs.collection('staff').doc(e).set({added:TODAY,by:C.email,readd:1}).catch(()=>{})}
  await C.fs.collection('meta').doc('office').set({created:TODAY,by:C.email,rotated:new Date().toISOString()}).catch(()=>{});
  C.oraw=nraw;C.ok=nk;status('');cSubscribe();return others}
async function makeRing(pass,keys){const salt=crypto.getRandomValues(new Uint8Array(16));const k=await deriveKey(pass,salt);return{k,doc:{salt:b64(salt),ver:pk(await enc(k,te.encode('mla-ok'))),ring:await encS(k,keys),u:Date.now()}}}
async function staffList(){const el=$('#staffList');if(!el||!C.adv)return;try{const q=await C.fs.collection('staff').get();el.innerHTML=q.docs.length?q.docs.map(d=>`<div><b>${esc(d.id)}</b> <span class="meta">${esc(t('added'))} ${fd(d.data().added)}${d.data().readd?' · <b class="danger">'+esc(t('needReadd'))+'</b>':''}</span><span class="sp"></span><button class="sm ghost danger" type="button" data-a="rmStaff" data-id="${esc(d.id)}">${esc(t('remove'))}</button></div>`).join(''):`<div class="meta">${esc(t('noStaff'))}</div>`}catch(e){el.textContent=cErr(e)}}
async function addStaff(email,pass){email=email.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(email)){toast(t('badEmail'));return}if(pass.length<12){toast(t('tempLong'));return}
  try{const r=await makeRing(pass,{o:C.oraw,...(ADVS().includes(email)&&C.fraw?{f:C.fraw}:{})});await C.fs.collection('keyrings').doc(email).set({...r.doc,temp:1});await C.fs.collection('staff').doc(email).set({added:TODAY,by:C.email});audit('cases','-','Staff added: '+email);toast(t('staffAdded'));staffList()}catch(e){toast(cErr(e))}}

/* ---------- settings view ---------- */
const daysSince=d=>d?Math.floor((new Date(TODAY+'T00:00')-new Date(d+'T00:00'))/864e5):Infinity;
async function dailyPoint(){try{const st=await idbGet('kv','state');if(!st||!S.meta)return;const k='rp_'+TODAY;
    const keys=(await idbKeys('kv')).filter(x=>String(x).startsWith('rp_')).sort();
    if(!keys.includes(k)){await idbPut('kv',k,{st,salt:b64(S.meta.salt),at:new Date().toISOString(),n:[cases.length+arc.cases.length,clients.length+arc.clients.length]});keys.push(k)}
    for(const old of keys.sort().slice(0,Math.max(0,keys.length-7)))await idbDel('kv',old)}catch(x){}}
async function rpList(){const el=$('#rpList');if(!el)return;try{const keys=(await idbKeys('kv')).filter(x=>String(x).startsWith('rp_')).sort().reverse();
  const rows=[];for(const k of keys){const o=await idbGet('kv',k);const same=S.meta&&o&&o.salt===b64(S.meta.salt);rows.push(`<div><b>${fd(k.slice(3))}</b> <span class="meta">${o&&o.n?o.n[0]+' '+esc(t('bkCases'))+', '+o.n[1]+' '+esc(t('bkClients')):''}${same?'':' · '+esc(t('rpOldPass'))}</span><span class="sp"></span>${same&&k.slice(3)!==TODAY?`<button class="sm ghost" type="button" data-a="rpRestore" data-id="${esc(k)}">${esc(t('restoreItem'))}</button>`:''}</div>`)}
  el.innerHTML=rows.join('')||`<div class="meta">${esc(t('never'))}</div>`}catch(x){}}
function backupNote(){if(!cases.length&&!clients.length)return '';const n=daysSince(settings.lastBackup);if(n<1)return '';return `<div class="note" style="${n>=3?'background:var(--tape2);border:1px solid var(--tape)':''}">${esc(t('lastBackup'))}: <b>${settings.lastBackup?fd(settings.lastBackup):esc(t('never'))}</b> · <button class="sm" type="button" data-a="encBackup">${esc(t('backupNow'))}</button></div>`}
function vSettings(){
  const al=settings.autoLock||5;
  let h=`<div class="panel"><h3>${esc(t('appVersion'))}: ${APPV}</h3><p class="meta">${esc(t('updHelp'))}</p><button class="pri" type="button" data-a="appUpdate">${esc(t('updNow'))}</button></div>`;
  h+=`<div class="panel"><h3>${esc(t('security'))}</h3>${CLOUD?`<p class="meta">${esc(t('signedInAs'))} <b>${esc(C.email)}</b>${C.adv?'':' · '+esc(t('staffNote'))}</p>`:''}
  <form id="pwForm" class="g2" autocomplete="off"><label><span>${esc(t('oldPass'))}</span><input type="password" name="o" autocomplete="current-password"></label><label><span>${esc(t('newPass'))}</span><input type="password" name="n" autocomplete="new-password"></label><label><span>${esc(t('confirmPass'))}</span><input type="password" name="c" autocomplete="new-password"></label><div style="align-self:end"><button class="pri" type="submit">${esc(t('changePass'))}</button></div></form>
  <div class="bar" style="margin:14px 0 0"><label class="chk" style="gap:10px">${esc(t('autoLock'))}<select id="autoLock" style="width:auto">${[1,5,15,30].map(m=>`<option value="${m}" ${m===al?'selected':''}>${m} ${esc(t('minutes'))}</option>`).join('')}</select></label><label class="chk" style="gap:10px">${esc(t('hideLock'))}<select id="hideLock" style="width:auto">${[0,2,10].map(m=>`<option value="${m}" ${m===(+settings.hideLock||0)?'selected':''}>${m?esc(t('hideAfter'))+' '+m+' '+esc(t('minutes')):esc(t('hideNow'))}</option>`).join('')}</select></label><button class="sm" type="button" data-a="lockNow">${esc(t('lockNow'))}</button></div></div>`;
  if(!CLOUD)h+=`<div class="panel"><h3>${esc(t('recTitle'))}</h3><p class="meta">${esc(t('recHelp'))}</p><p>${S.meta&&S.meta.rec?esc(t('recMadeOn'))+' <b>'+fd(S.meta.rec.made)+'</b>':'<b class="danger">'+esc(t('recNone'))+'</b>'}</p><button class="${S.meta&&S.meta.rec?'':'pri'}" type="button" data-a="recMake">${esc(S.meta&&S.meta.rec?t('recRemake'):t('recMake'))}</button></div>`;
  if(CLOUD&&C.adv)h+=`<div class="panel"><h3>${esc(t('team'))}</h3><p class="meta">${esc(t('teamHelp'))}</p><div class="hist" id="staffList"><div class="meta">…</div></div>
    <form id="staffForm" class="g2" style="margin-top:10px" autocomplete="off"><label><span>${esc(t('munshiEmail'))}</span><input name="e" type="email" inputmode="email"></label><label><span>${esc(t('tempPass'))}</span><input name="p" type="text" autocomplete="off"></label><div style="align-self:end"><button class="pri" type="submit">${esc(t('addMunshi'))}</button></div></form></div>`;
  h+=`<div class="panel"><h3>${esc(t('faceId'))}</h3><p class="meta">${esc(t('bioHelp'))}</p><div id="bioBox" class="acts"></div></div>`;
  h+=gPanel();
  h+=`<div class="panel"><h3>${esc(t('reminders'))}</h3><p class="meta">${esc(t('icsHelp'))}</p><p class="meta">${esc(t('lastIcs'))}: <b>${settings.icsAt?fd(settings.icsAt):esc(t('never'))}</b></p><button class="pri" type="button" data-a="ics">${esc(t('icsBtn'))}</button></div>`;
  h+=hImpPanel();
  h+=bulkPanel();
  h+=`<div class="panel"><h3>${esc(t('importExcel'))}</h3><p class="meta">${esc(t('importHelp'))}</p>`+(IMPORT?`<div class="note">${esc(t('importFound'))}: <b>${IMPORT.length}</b> · ${esc(t('impNew'))}: <b>${IMPORT.filter(r=>!r._dup).length}</b> — ${IMPORT.filter(r=>!r._dup).slice(0,3).map(r=>esc(r.title||r.client)).join(', ')}${IMPORT.filter(r=>!r._dup).length>3?'…':''}</div>${IMPORT.some(r=>r._dup)?`<div class="note"><b class="danger">${esc(t('impDupN'))}: ${IMPORT.filter(r=>r._dup).length}</b> — ${esc(t('impDupSkip'))}<div class="hist">${IMPORT.filter(r=>r._dup).map(r=>`<div>${esc(r.title||r.client)} <span class="sp"></span><a href="#" data-a="open" data-id="${esc(r._dup)}">${esc(t('impSee'))}</a></div>`).join('')}</div><label class="chk"><input type="checkbox" id="impDupAlso" ${IMPDUP?'checked':''}> ${esc(t('impDupAlso'))}</label></div>`:''}<div class="acts"><button class="pri" type="button" data-a="runImport">${esc(t('importNow'))} (${IMPORT.filter(r=>IMPDUP||!r._dup).length})</button><button type="button" class="ghost" data-a="cancelImport">${esc(t('cancel'))}</button></div>`:`<div class="acts"><button type="button" data-a="pickExcel">${esc(t('importExcel'))}</button><button type="button" class="ghost" data-a="xlTemplate">${esc(t('template'))}</button></div>`)+`</div>`;
  h+=`<div class="panel"><h3>${esc(t('backupEnc'))}</h3><p class="meta">${esc(t('backupHelp'))}</p><p>${esc(t('lastBackup'))}: <b>${settings.lastBackup?fd(settings.lastBackup):esc(t('never'))}</b> · <span class="meta">${esc(t('backupMail'))}: ${esc(settings.backupMail||BKMAIL)}</span></p>
  <div class="acts"><button class="pri" type="button" data-a="encBackup">${esc(t('backupNow'))}</button><button type="button" data-a="restoreStart">${esc(CLOUD?t('importBackup'):t('restore'))}</button><button type="button" data-a="backup">${esc(t('exportExcel'))}</button></div>
  ${CLOUD?'':`<h4>${esc(t('rpTitle'))}</h4><p class="meta">${esc(t('rpHelp'))}</p><div class="hist" id="rpList"><div class="meta">…</div></div>`}</div>
  ${isAdmin?`<div class="panel"><h3>${esc(t('courtDir'))}</h3><p class="meta">${esc(t('courtDirHelp'))}</p><div class="hist">${courtsDir().slice().sort((x,y)=>x.name.localeCompare(y.name)).map(z=>`<div><b>${esc(z.name)}</b> <span class="meta">${[z.judge,z.room?t('room')+' '+z.room:'',z.note].filter(Boolean).map(esc).join(' · ')} · ${cases.filter(c=>c.court===z.name&&c.status==='Active').length} ${esc(t('cases_n'))}</span><span class="sp"></span><button class="sm ghost" type="button" data-a="courtEdit" data-id="${esc(z.id)}">${esc(t('edit'))}</button></div>`).join('')||`<div class="meta">${esc(t('courtNone'))}</div>`}</div><div class="acts"><button class="sm" type="button" data-a="courtEdit">${esc(t('courtAdd'))}</button>${[...new Set(cases.map(c=>c.court).filter(Boolean))].filter(c=>!courtsDir().some(z=>z.name===c)).length?`<button class="sm ghost" type="button" data-a="courtImport">${esc(t('courtImport'))}</button>`:''}</div></div>`:''}
  ${vArchive()}
  <div class="panel"><h3>${esc(t('device'))}</h3><p class="meta">${esc(CLOUD?t('cloudOn'):t('localOnly'))}</p><p class="meta" id="storeInfo"></p><p class="meta">${esc(t('installHint'))}</p></div>
  <div class="panel"><h3 class="danger">${esc(CLOUD?t('removeDevice'):t('erase'))}</h3><p class="meta">${esc(CLOUD?t('removeDeviceHelp'):t('eraseHelp'))}</p><button type="button" class="ghost danger" data-a="eraseStart">${esc(CLOUD?t('removeDevice'):t('erase'))}</button></div>`;
  return h}
async function storeInfo(){rpList();staffList();bioBox();const el=$('#storeInfo');if(!el||!navigator.storage||!navigator.storage.estimate)return;try{const e=await navigator.storage.estimate();const p=navigator.storage.persisted?await navigator.storage.persisted():false;el.textContent=`${t('storageUsed')}: ${(e.usage/1048576).toFixed(1)} MB · ${p?t('persistOn'):t('persistOff')}`}catch(x){}}

/* ---------- Google Calendar sync (iPhone + Android via Google Calendar) ---------- */
const GCID=window.MLA_GOOGLE_CLIENT_ID||'';
const G={tok:null,exp:0,busy:false,timer:null,last:''};
const gOK=()=>G.tok&&Date.now()<G.exp;
function gConnect(prompt){return new Promise(async(ok,no)=>{try{await load('https://accounts.google.com/gsi/client')}catch(x){no(new Error(t('needOnline')));return}
  const c=google.accounts.oauth2.initTokenClient({client_id:GCID,scope:'https://www.googleapis.com/auth/calendar.app.created',prompt:prompt||'',
    callback:r=>{if(r.error){no(r);return}G.tok=r.access_token;G.exp=Date.now()+((+r.expires_in||3600)-120)*1000;ok()},error_callback:e=>no(e)});c.requestAccessToken()})}
async function gApi(method,path,body){const r=await fetch('https://www.googleapis.com/calendar/v3'+path,{method,headers:{Authorization:'Bearer '+G.tok,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  if(r.status===401){G.tok=null;throw new Error('auth')}if(r.status===204)return null;const j=await r.json().catch(()=>null);if(!r.ok){const e=new Error((j&&j.error&&j.error.message)||r.status);e.status=r.status;throw e}return j}
async function gid(key){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(key)));return 'mla'+[...h.slice(0,18)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const at9=n=>n>0?n*1440-540:0;
function gEvents(){const ev=[];const allDay=(d)=>({start:{date:d},end:{date:addDays(d,1)}});
  for(const c of cases.filter(c=>c.status==='Active')){const who=cname(c),ph=cphone(c);
    if(c.nextDate)ev.push({key:'h|'+c.id,body:{summary:'Hearing'+(c.caseNo?': '+c.caseNo:''),description:c.court||'',location:c.court||'',...allDay(c.nextDate),colorId:'9',reminders:{useDefault:false,overrides:[{method:'popup',minutes:240}]}}});
    (c.deadlines||[]).forEach((x,i)=>{if(x.done||!x.d)return;const n=x.rem===0?0:(+x.rem||2);ev.push({key:'d|'+c.id+'|'+i,body:{summary:(x.label||'Filing')+(c.caseNo?': '+c.caseNo:''),description:c.court||'',...allDay(x.d),colorId:'11',reminders:{useDefault:false,overrides:[{method:'popup',minutes:at9(n)},{method:'popup',minutes:240}].filter((o,j,a)=>a.findIndex(z=>z.minutes===o.minutes)===j)}}})});
    if(isAdmin){const ni=nextInst(c.id);if(ni)ev.push({key:'f|'+c.id,body:{summary:'Fee due'+(c.caseNo?': '+c.caseNo:''),description:'',...allDay(ni.d),colorId:'5',reminders:{useDefault:false,overrides:[{method:'popup',minutes:at9(+ni.rem||0)}]}}})}}
  return ev}
async function gSync(manual){if(!GCID||!(settings.gcal&&settings.gcal.on))return;if(G.busy){G.again=1;return}if(!gOK()){if(manual)toast(t('gcalReconnect'));render();return}
  G.busy=true;try{const st=settings.gcal;st.h=st.h||{};
    if(!st.cal){const cal=await gApi('POST','/calendars',{summary:'MLA Diary',timeZone:'Asia/Karachi',description:'Hearings, filings and fee due dates from MLA Diary'});st.cal=cal.id}
    const cal=encodeURIComponent(st.cal);const ev=gEvents(),seen=new Set();let n=0;
    for(const e of ev){const id=await gid(e.key);seen.add(id);const body={...e.body,id,status:'confirmed'};const hash=JSON.stringify(body);if(st.h[id]===hash)continue;
      try{await gApi('PUT','/calendars/'+cal+'/events/'+id,body)}catch(x){if(x.status===404)await gApi('POST','/calendars/'+cal+'/events',body);else throw x}st.h[id]=hash;n++}
    for(const id of Object.keys(st.h))if(!seen.has(id)){try{await gApi('DELETE','/calendars/'+cal+'/events/'+id)}catch(x){if(x.status!==404&&x.status!==410)throw x}delete st.h[id];n++}
    st.at=new Date().toISOString();await persist();if(manual)toast(t('gcalSynced')+' ('+n+')')}
  catch(x){if(x.message==='auth'){toast(t('gcalReconnect'))}else if(x.status===404&&settings.gcal){settings.gcal.cal='';settings.gcal.h={};await persist()}else toast(t('gcalFail'))}
  finally{G.busy=false;render();if(G.again){G.again=0;gQueue()}}}
function gQueue(){if(!(settings.gcal&&settings.gcal.on)||!gOK())return;clearTimeout(G.timer);G.timer=setTimeout(()=>gSync(false),4000)}
function gBanner(){if(!GCID||!(settings.gcal&&settings.gcal.on)||gOK())return '';return `<div class="note">${esc(t('gcalPaused'))} <button class="sm" type="button" data-a="gcalSync">${esc(t('gcalSyncNow'))}</button></div>`}
function gPanel(){const on=settings.gcal&&settings.gcal.on;
  if(!GCID)return `<div class="panel"><h3>${esc(t('gcal'))}</h3><p class="meta">${esc(t('gcalNeedsSetup'))}</p></div>`;
  return `<div class="panel"><h3>${esc(t('gcal'))}</h3><p class="meta">${esc(t('gcalHelp'))}</p>${on?`<p><span class="tag paid">${esc(t('gcalOn'))}</span> ${settings.gcal.at?`<span class="meta">${esc(t('lastSync'))}: ${fd(settings.gcal.at.slice(0,10))} ${settings.gcal.at.slice(11,16)} UTC</span>`:''}</p><div class="acts"><button class="pri" type="button" data-a="gcalSync">${esc(t('gcalSyncNow'))}</button><button class="ghost danger" type="button" data-a="gcalOff">${esc(t('gcalOff'))}</button></div>`:`<button class="pri" type="button" data-a="gcalConnect">${esc(t('gcalConnect'))}</button>`}</div>`}

/* ---------- Face ID / fingerprint (passkey + PRF) ---------- */
const bioKey=()=>CLOUD?'bio_'+C.email:'bio';
const PRF_SALT=new Uint8Array(32).map((_,i)=>'mla-diary-prf-salt-v1-0123456789'.charCodeAt(i));
const bioOK=()=>!!(window.PublicKeyCredential&&navigator.credentials);
async function prfGet(rawId){const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:rawId}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:PRF_SALT}}}}});
  const r=a&&a.getClientExtensionResults().prf;const b=r&&r.results&&r.results.first;if(!b)throw new Error('noprf');return crypto.subtle.importKey('raw',new Uint8Array(b),'AES-GCM',false,['encrypt','decrypt'])}
async function bioEnable(pass){
  if(!bioOK()){toast(t('bioNo'));return}
  try{if(CLOUD){const k=await deriveKey(pass,unb64(C.ring.salt));await dec(k,unpk(C.ring.ver))}else{const k=await deriveKey(pass,S.meta.salt,S.meta.it);await dec(k,S.meta.ver)}}catch(x){toast(t('wrongPass'));return}
  try{const cred=await navigator.credentials.create({publicKey:{rp:{name:'MLA Diary'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:CLOUD?C.email:'MLA Diary',displayName:'MLA Diary'},challenge:crypto.getRandomValues(new Uint8Array(32)),
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,extensions:{prf:{eval:{first:PRF_SALT}}}}});
    const raw=new Uint8Array(cred.rawId);toast(t('bioConfirm'));const key=await prfGet(raw);
    const blob=await enc(key,te.encode(pass));await idbPut('kv',bioKey(),{id:b64(raw),blob:pack(blob)});toast(t('bioOn'));render()}
  catch(x){toast(x&&x.message==='noprf'?t('bioNo'):(x&&x.name==='NotAllowedError'?t('bioCancel'):t('bioNo')))}}
async function bioUnlock(){try{const rec=await idbGet('kv',bioKey());if(!rec)return;const key=await prfGet(unb64(rec.id));let pass;try{pass=tdec.decode(await dec(key,unpack(rec.blob)))}catch(x){await idbDel('kv',bioKey());$('#lkBio').style.display='none';$('#lkErr').textContent=t('bioStale')+' (F2)';return}
  try{if(CLOUD){const k=await deriveKey(pass,unb64(C.ring.salt));await dec(k,unpk(C.ring.ver))}else{const k=await deriveKey(pass,S.meta.salt,S.meta.it);await dec(k,S.meta.ver)}}catch(x){await idbDel('kv',bioKey());$('#lkBio').style.display='none';$('#lkErr').textContent=t('bioStale')+' (F3)';return}
  BIOPASS=pass;$('#lockForm').requestSubmit()}catch(x){if(!(x&&x.name==='NotAllowedError'))$('#lkErr').textContent=t('bioFail')+' (F1'+(x&&x.message==='noprf'?'p':'')+')'}}
let BIOPASS='';
async function bioOff(){await idbDel('kv',bioKey());toast(t('bioOffDone'));render()}

async function bioBox(){const el=$('#bioBox');if(!el)return;const rec=await idbGet('kv',bioKey()).catch(()=>null);
  el.innerHTML=rec?`<span class="tag paid">${esc(t('bioActive'))}</span><button type="button" class="sm ghost danger" data-a="bioOff">${esc(t('bioDisable'))}</button>`:(S.pw?'':`<input type="password" id="bioPass" placeholder="${esc(t('password'))}" autocomplete="off" style="flex:1 1 180px;width:auto">`)+`<button type="button" class="pri" data-a="bioOn">${esc(t('bioEnable'))}</button>`}
/* ---------- unfinished entries ---------- */
const DRAFTF=['caseForm','clientForm','hearForm','taskForm','moneyForm'];let DRAFT=null,LOCKING=false;
function draftOf(f){const vals={};for(const el of f.elements){if(!el.name||el.type==='file'||el.type==='submit'||el.type==='button')continue;vals[el.name]=el.type==='checkbox'?el.checked:el.value}
  return{f:f.id,id:f.dataset.id||'',curId,curClient,kind:moneyKind,vals,at:Date.now()}}
document.addEventListener('input',e=>{const f=e.target.closest&&e.target.closest('form');if(!f||!DRAFTF.includes(f.id)||!S.key)return;clearTimeout(draftOf.h);
  draftOf.h=setTimeout(async()=>{if(!S.key)return;try{await idbPut('kv','draft',await encJ(S.key,draftOf(f)))}catch(x){}},300)},true);
DRAFTF.forEach(id=>{const dlg=$('#'+id)&&$('#'+id).closest('dialog');if(dlg)dlg.addEventListener('close',()=>{if(LOCKING)return;clearTimeout(draftOf.h);idbDel('kv','draft').catch(()=>{})})});
async function loadDraft(){try{const o=await idbGet('kv','draft');DRAFT=o&&S.key?await decJ(S.key,o):null;if(DRAFT&&Date.now()-DRAFT.at>7*864e5)DRAFT=null}catch(x){DRAFT=null}}
async function resumeDraft(){const d=DRAFT;DRAFT=null;if(!d){render();return}
  if((d.f==='hearForm'||d.f==='taskForm'||d.f==='moneyForm')&&!byId(d.curId)){idbDel('kv','draft').catch(()=>{});render();return}
  if(d.f==='caseForm')openCase(d.id?byId(d.id):null);
  else if(d.f==='clientForm'){openClient(d.curClient&&clients.find(x=>x.id===d.curClient)?d.curClient:null);$('#clEdit').open=true}
  else if(d.f==='moneyForm')openMoney(d.kind||'pay',d.curId);
  else{const b=document.createElement('button');b.type='button';b.dataset.a=d.f==='hearForm'?'hear':'task';b.dataset.id=d.curId;b.style.display='none';document.body.appendChild(b);b.click();b.remove()}
  const f=$('#'+d.f);if(d.f==='caseForm')f.dataset.id=d.id||'';
  for(const [k,v] of Object.entries(d.vals||{})){const el=f.elements.namedItem(k);if(!el||el.type==='file'||!('value' in el))continue;if(el.type==='checkbox')el.checked=!!v;else el.value=v}
  render()}
/* ---------- lock ---------- */
let idleT=null,hiddenAt=0,fails=0,waitUntil=0,LKMODE='';
function bump(){if(!S.key)return;clearTimeout(idleT);idleT=setTimeout(lock,(settings.autoLock||5)*60000)}
['pointerdown','keydown','touchstart','scroll'].forEach(ev=>document.addEventListener(ev,bump,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();if(S.key&&!(+settings.hideLock>0)&&Date.now()>EXTUNTIL&&!$$('dialog[open] form').length)lock()}
  else{rollDay();if(S.key&&hiddenAt&&Date.now()-hiddenAt>(+settings.hideLock>0?+settings.hideLock:2)*60000)lock();EXTUNTIL=0;hiddenAt=0}});
const EXTA=new Set(['scan','upload','pickExcel','pickHear','hearTemplate','waTom','bioOn','bioUnlock','gcalConnect','gcalSync','receipt','feeDoc','causePdf','causePrint','causeXls','roundSheet','encBackup','backup','ics','icsShare','icsGoogle','feeRem','readyShare','readyDl','viewDoc','recPrint','erCopy','mic']);
document.addEventListener('click',e=>{const el=e.target.closest('a[href]:not([href="#"]),input[type=file],[data-a]');if(!el)return;if(el.matches('a[href]:not([href="#"]),input[type=file]')||EXTA.has(el.dataset.a))ext()},true);
function rollDay(){const n=iso(new Date());if(n===TODAY)return;const old=TODAY;TODAY=n;if(ui.cause===addDays(old,1))ui.cause=addDays(n,1);if(calDay===old)calDay=n;if(calM===old.slice(0,7))calM=n.slice(0,7);if(S.key)render()}
setInterval(rollDay,60000);
const thr=()=>{try{return JSON.parse(localStorage.getItem('mla_thr'))||{n:0,u:0}}catch(x){return{n:0,u:0}}};
function thrFail(){const o=thr();o.n++;if(o.n>=5)o.u=Date.now()+(o.n>=10?30*60000:o.n>=8?5*60000:30000);try{localStorage.setItem('mla_thr',JSON.stringify(o))}catch(x){}}
function thrOk(){try{localStorage.removeItem('mla_thr')}catch(x){}}
/* ---------- recovery code ---------- */
const B32='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const recNew=()=>[...crypto.getRandomValues(new Uint8Array(25))].map(x=>B32[x&31]).join('').match(/.{5}/g).join('-');
const recNorm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const isRecCode=s=>recNorm(s).length===25&&/^[A-HJ-NP-Z2-9]+$/.test(recNorm(s));
async function recWrap(code,pass){const salt=crypto.getRandomValues(new Uint8Array(16));const k=await deriveKey(recNorm(code),salt,100000);return{salt,blob:await enc(k,te.encode(pass)),made:TODAY}}
async function recOpen(rec,code){const k=await deriveKey(recNorm(code),rec.salt,100000);return tdec.decode(await dec(k,rec.blob))}
async function idbMulti(ops){const d=await idbOpen();return new Promise((ok,no)=>{const tx=d.transaction(['kv','files'],'readwrite');for(const [st,k,v] of ops)tx.objectStore(st).put(v,k);tx.oncomplete=()=>ok();tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error)})}
function rekey(pass,keepRec){const job=saving.then(async()=>{const salt=crypto.getRandomValues(new Uint8Array(16)),key=await deriveKey(pass,salt,IT);const ops=[];
    for(const k of await idbKeys('files')){const o=await idbGet('files',k);const n=await enc(key,await dec(S.key,o));n.type=o.type;ops.push(['files',k,n])}
    const old=S.meta||{};const meta={salt,ver:await enc(key,te.encode('mla-ok')),it:IT,...(keepRec&&old.rec?{rec:old.rec}:{})};
    ops.push(['kv','state',await encJ(key,snapOf())],['kv','meta',meta]);await idbMulti(ops);S.meta=meta;S.key=key});
  saving=job.catch(()=>{});return job}
async function checkPass(p){if(!S.meta)return null;try{const k=await deriveKey(p,S.meta.salt,S.meta.it);await dec(k,S.meta.ver);return p}catch(x){}
  if(S.meta.rec&&isRecCode(p)){try{const pw=await recOpen(S.meta.rec,p);const k=await deriveKey(pw,S.meta.salt,S.meta.it);await dec(k,S.meta.ver);return pw}catch(x){}}return null}
async function recMake(){if(!S.pw){toast(t('recNeedPass'));return}const code=recNew();const rec=await recWrap(code,S.pw);
  saving=saving.then(async()=>{S.meta={...S.meta,rec};await idbPut('kv','meta',S.meta)});await saving;
  $('#recCodeShow').textContent=code;RECSHOW=code;$('#recDlg').showModal();render()}
let RECSHOW='';
async function recPdf(code){try{const J=await jsPDF();const doc=new J({unit:'mm',format:'a5'});const L=await logo();if(L)try{doc.addImage(L,'JPEG',14,12,22,22)}catch(x){}
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('MLA Diary — Recovery code',40,22);doc.setFont('helvetica','normal');doc.setFontSize(10);doc.text(FIRM.name+' · made '+fd(TODAY),40,29);
  doc.setFont('courier','bold');doc.setFontSize(17);doc.text(code,74,62,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(10);
  doc.text(doc.splitTextToSize('If the MLA Diary password is forgotten, open the app, tap "Forgot password?" and type this code. It also opens backup files made after this date. Keep this sheet in the chamber safe. Do not photograph it or send it on WhatsApp. If a new code is made, this one stops working.',120),14,80);
  openBlob(doc.output('blob'),'MLA-Diary-recovery-code.pdf')}catch(x){toast('Could not make PDF')}}
async function eraseReq(){return (await idbGet('kv','eraseReq').catch(()=>null))||0}
async function forgotBox(){const r=await eraseReq(),now=Date.now(),ready=r&&now-r>=864e5;
  $('#erInfo').textContent=!r?t('erNone'):ready?t('erReady'):t('erWait')+' '+new Date(r+864e5).toLocaleString();
  $('#erActs').innerHTML=`<button type="button" data-a="erCopy">${esc(t('erSaveCopy'))}</button>`+(!r?`<button type="button" class="ghost danger" data-a="erReq">${esc(t('erRequest'))}</button>`:ready?`<button type="button" class="danger" data-a="eraseStart">${esc(t('erNow'))}</button><button type="button" class="ghost" data-a="erCancel">${esc(t('erCancel'))}</button>`:`<button type="button" class="ghost" data-a="erCancel">${esc(t('erCancel'))}</button>`)}
function lock(){LOCKING=true;AUD=[];S.key=null;S.pw='';UNDO=null;try{$('#undoBar').hidden=true}catch(x){}DRAFT=null;arc={cases:[],clients:[]};if(CLOUD){cUnsub();C.ok=C.fk=null;C.oraw=C.fraw='';C.cache.clear()}clients=[];cases=[];fees={};curId=null;curClient=null;$$('dialog').forEach(d=>{if(d.open)d.close()});$('#view').innerHTML='';clearTimeout(idleT);setTimeout(()=>{LOCKING=false},400);showLock()}
async function showLock(){
  const f=E($('#lockForm'));f.reset();const err=$('#lkErr');err.textContent='';let mode;
  if(!CLOUD){const meta=await idbGet('kv','meta').catch(()=>null);S.meta=meta||null;mode=meta?'unlock':'setup'}
  else{const u=C.auth.currentUser;if(!u)mode='login';else{C.email=(u.email||'').toLowerCase();C.adv=ADVS().includes(C.email);
    try{const r=await C.fs.collection('keyrings').doc(C.email).get();C.ring=r.exists?r.data():null;mode=C.ring?'unlock':'wait';if(!C.ring&&C.adv){const m=await C.fs.collection('meta').doc('office').get().catch(()=>null);mode=m&&m.exists?'wait':'setup'}}catch(e){mode='wait';err.textContent=cErr(e)}}}
  LKMODE=mode;const show=(sel,on)=>{$(sel).style.display=on?'':'none'};
  $('#lkSub').textContent={login:t('loginSub'),setup:CLOUD?t('setupCloudSub'):t('setupSub'),unlock:CLOUD?t('signedInAs')+' '+C.email:t('unlockSub'),wait:t('waitAdd')}[mode];
  show('#lkE',mode==='login');show('#lkReset',mode==='login');show('#lkU',mode!=='login'&&mode!=='wait');f.un.value=CLOUD&&C.email?C.email:'MLA Diary';show('#lkP1',mode!=='wait');show('#lkC',mode==='setup');show('#lkBtn',mode!=='wait');show('#lkRetry',mode==='wait');show('#lkOut',CLOUD&&mode!=='login');
  $('#lkL1').textContent=mode==='login'?t('loginPass'):mode==='setup'?t('newPass'):t('password');
  $('#lkWarn').textContent=mode==='setup'?t('passWarn'):'';$('#lkBtn').textContent=mode==='login'?t('signIn'):mode==='setup'?t('setPass'):t('unlock');
  show('#lkErase',!CLOUD&&mode==='unlock');show('#lkRestore',!CLOUD);show('#lkHere',TABLOCK==='busy'||TABLOCK==='lost');if(TABLOCK==='busy')err.textContent=t('openElsewhere');if(TABLOCK==='lost')err.textContent=t('openedElsewhere');
  const bio=mode==='unlock'&&bioOK()?await idbGet('kv',bioKey()).catch(()=>null):null;show('#lkBio',!!bio);
  f.p1.setAttribute('autocomplete',mode==='setup'?'new-password':'current-password');
  $('#lkVer').textContent='MLA Diary '+APPV;
  $('#lock').hidden=false;$('#appWrap').hidden=true;setTimeout(()=>{try{(mode==='login'?f.em:f.p1).focus()}catch(x){}},50);
}
async function opened(){
  if(LASTP){S.pw=LASTP;LASTP='';try{if(window.PasswordCredential&&navigator.credentials&&navigator.credentials.store)navigator.credentials.store(new PasswordCredential({id:CLOUD&&C.email?C.email:'MLA Diary',password:S.pw,name:'MLA Diary'})).catch(()=>{})}catch(x){}}
  $('#lock').hidden=true;$('#appWrap').hidden=false;view='home';isAdmin=!CLOUD||!!C.fk;rollDay();applyLang();bump();
  if(!CLOUD){const r=await eraseReq();if(r){await idbDel('kv','eraseReq').catch(()=>{});setTimeout(()=>alert(t('erNote')),300)}}
  if(!CLOUD)await dailyPoint();
  await loadDraft();if(DRAFT)render();
  if((cases.length||clients.length)&&settings.lastBackup!==TODAY&&settings.bkAsked!==TODAY&&!RECUSED){settings.bkAsked=TODAY;persist();$('#bkLast').textContent=settings.lastBackup?fd(settings.lastBackup):t('never');setTimeout(()=>{if(S.key&&!$$('dialog[open]').length)$('#bkDlg').showModal()},600)}
  if(RECUSED){RECUSED=false;view='settings';render();toast(t('setNewPass'));setTimeout(()=>{const o=$('#pwForm [name=o]');if(o){o.value=S.pw;const n=$('#pwForm [name=n]');if(n){try{n.scrollIntoView({block:'center'})}catch(x){}n.focus()}}},80)}
  if(PENDHR)setTimeout(showHear,700);
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(x){}
  load(LIB.pdf).then(()=>load(LIB.at)).catch(()=>{});logo();
}
$('#lockForm').addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),err=$('#lkErr'),btn=$('#lkBtn');err.textContent='';const p1=BIOPASS||f.p1.value;BIOPASS='';LASTP=LKMODE==='login'?'':p1;
  if(Date.now()<thr().u){err.textContent=t('waitTry');return}
  if(TABLOCK==='busy'||TABLOCK==='lost'){err.textContent=t('openElsewhere');return}
  btn.disabled=true;
  try{
    if(LKMODE==='login'){try{await C.auth.signInWithEmailAndPassword(f.em.value.trim(),p1)}catch(x){err.textContent=x&&x.code==='auth/too-many-requests'?t('tooMany'):x&&x.code==='auth/network-request-failed'?t('netFail'):t('wrongLogin');return}await showLock();return}
    if(LKMODE==='setup'){if(p1.length<6){err.textContent=t('passShort');return}if(p1!==f.p2.value){err.textContent=t('passMismatch');return}
      if(!CLOUD){const salt=crypto.getRandomValues(new Uint8Array(16));const key=await deriveKey(p1,salt,IT);const ver=await enc(key,te.encode('mla-ok'));
        await idbPut('kv','meta',{salt,ver,it:IT});S.key=key;S.meta={salt,ver,it:IT};load_({});settings.created=TODAY;await persist();opened();return}
      const m=await C.fs.collection('meta').doc('office').get().catch(()=>null);if(m&&m.exists){err.textContent=t('alreadySetup');return}
      const keys={o:rnd(32),f:rnd(32)};const r=await makeRing(p1,keys);await C.fs.collection('keyrings').doc(C.email).set(r.doc);await C.fs.collection('meta').doc('office').set({created:TODAY,by:C.email});
      C.ring=r.doc;await unlockCloud(r.k,keys);return}
    if(!CLOUD){let key;try{key=await deriveKey(p1,S.meta.salt,S.meta.it);await dec(key,S.meta.ver)}catch(x){thrFail();err.textContent=t('wrongPass');return}
      thrOk();S.key=key;const st=await idbGet('kv','state');load_(st?await decJ(key,st):{});
      if(!(S.meta.it>=IT)){err.textContent=t('upgrading');try{await rekey(p1,true)}catch(x){}err.textContent=''}
      opened();return}
    try{const k=await deriveKey(p1,unb64(C.ring.salt));await dec(k,unpk(C.ring.ver));thrOk();await unlockCloud(k,await decS(k,C.ring.ring))}catch(x){thrFail();err.textContent=t('wrongPass')}
  }catch(x){err.textContent=cErr(x)}finally{btn.disabled=false}
});
async function unlockCloud(k,keys){S.key=k;S.meta={salt:unb64(C.ring.salt),ver:unpk(C.ring.ver)};C.oraw=keys.o;C.fraw=keys.f||'';C.ok=await rawKey(keys.o);C.pk=keys.prev?await rawKey(keys.prev):null;C.ring.temp&&setTimeout(()=>{view='settings';render();alert(t('tempPassNow'))},800);C.fk=keys.f?await rawKey(keys.f):null;
  {const s=await idbGet('kv','settings_'+C.email).catch(()=>null);try{settings=s&&s.iv&&s.ct?await decJ(k,s):(s||{})}catch(x){settings={}}}cSubscribe();opened()}
document.addEventListener('submit',async e=>{
  if(e.target.id==='staffForm'){e.preventDefault();const f=E(e.target);await addStaff(f.e.value,f.p.value);f.reset();return}
  if(e.target.id!=='pwForm')return;e.preventDefault();const f=E(e.target);
  if(f.n.value.length<6){toast(t('passShort'));return}if(f.n.value!==f.c.value){toast(t('passMismatch'));return}
  try{const old=await deriveKey(f.o.value,S.meta.salt,S.meta.it);await dec(old,S.meta.ver)}catch(x){toast(t('wrongPass'));return}
  toast(t('working'));
  try{if(CLOUD){const r=await makeRing(f.n.value,{o:C.oraw,...(C.fraw?{f:C.fraw}:{})});await C.fs.collection('keyrings').doc(C.email).set(r.doc);C.ring=r.doc;S.key=r.k;S.meta={salt:unb64(r.doc.salt),ver:unpk(r.doc.ver)};S.pw=f.n.value;await persist();f.reset();await idbDel('kv',bioKey()).catch(()=>{});toast(t('passChanged'));return}
    const hadRec=!!(S.meta&&S.meta.rec);await rekey(f.n.value,false);S.pw=f.n.value;f.reset();await idbDel('kv',bioKey()).catch(()=>{});toast(t('passChanged'));if(hadRec)setTimeout(()=>alert(t('recRedo')),400);render()}
  catch(x){toast(CLOUD?cErr(x):'Could not change password')}
});
document.addEventListener('change',e=>{if(e.target.id==='autoLock'){settings.autoLock=+e.target.value;persist();bump()}if(e.target.id==='hideLock'){settings.hideLock=+e.target.value;persist()}});
{let sx=0,sy=0,sc=null;document.addEventListener('touchstart',e=>{sc=e.target.closest&&e.target.closest('.tcard');if(sc&&!e.target.closest('input,button,a')){sx=e.touches[0].clientX;sy=e.touches[0].clientY}else sc=null},{passive:true});
  document.addEventListener('touchend',e=>{if(!sc)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){const f=sc.querySelector('.tc-f');f.hidden=!f.hidden;const k=sc;k.style.transform='translateX('+(dx>0?6:-6)+'px)';setTimeout(()=>k.style.transform='',180)}sc=null},{passive:true})}
$('#xlIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)importExcel(f)});
$('#hrIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)importHearings(f)});
document.addEventListener('change',e=>{const el=e.target;if(el.id==='impDupAlso'){IMPDUP=el.checked;const y=window.scrollY;render();window.scrollTo(0,y);return}if(!HIMPORT)return;if(el.dataset.hi!=null){const x=HIMPORT[+el.dataset.hi];if(x)x.on=el.checked;const b=document.querySelector('[data-a="runHear"]');if(b)b.textContent=t('hImpNow')+' ('+HIMPORT.filter(x=>x.on).length+')'}else if(el.dataset.hs!=null){const x=HIMPORT[+el.dataset.hs];if(x){x.id=el.value;hPrep(x);const y=window.scrollY;render();window.scrollTo(0,y)}}});
let RSTEST=false,RECUSED=false;
$('#restoreForm').addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),file=$('#restoreFile').files[0],err=$('#rsErr'),test=RSTEST;RSTEST=false;err.textContent='';$('#rsOk').textContent='';
  if(!file){err.textContent=t('badFile');return}
  $('#rsBtn').disabled=true;try{
    const b=await readBackup(file,f.rp.value);const nd=(b.o.files||[]).length,ncl=(b.data.clients||[]).length,nca=(b.data.cases||[]).length;
    const sum=`${t('bkMade')} ${fd(String(b.o.created||'').slice(0,10))}: ${ncl} ${t('bkClients')}, ${nca} ${t('bkCases')}, ${nd} ${t('bkDocs')}`;
    if(test){$('#rsOk').textContent='✓ '+t('testOk')+' — '+sum;return}
    if(!CLOUD&&S.meta&&!S.key){const ok=await checkPass(f.cp.value);if(!ok){thrFail();err.textContent=t('wrongCurrent');return}thrOk()}
    if(!confirm(sum+'\n\n'+t('replaceAsk')))return;
    if(!CLOUD)LASTP=b.pw;await doRestore(file,f.rp.value,b);$('#restoreDlg').close();if(!CLOUD){await idbDel('kv','eraseReq').catch(()=>{});toast(t('restored'));opened()}}
  catch(x){err.textContent=x.message||t('badFile')}finally{$('#rsBtn').disabled=false}});
$('#recForm').addEventListener('submit',async e=>{e.preventDefault();const f=E(e.target),er=$('#recErr');er.textContent='';
  if(Date.now()<thr().u){er.textContent=t('waitTry');return}
  if(!S.meta||!S.meta.rec){er.textContent=t('noRec');return}if(!isRecCode(f.code.value)){er.textContent=t('badRec');return}
  let pw;try{pw=await recOpen(S.meta.rec,f.code.value);const k=await deriveKey(pw,S.meta.salt,S.meta.it);await dec(k,S.meta.ver)}catch(x){thrFail();er.textContent=t('badRec');return}
  thrOk();$('#forgotDlg').close();RECUSED=true;BIOPASS=pw;$('#lockForm').requestSubmit()});
$('#eraseForm').addEventListener('submit',async e=>{e.preventDefault();if(E(e.target).w.value.trim().toUpperCase()!=='ERASE')return;
  if(!CLOUD&&!S.key){const r=await eraseReq();if(!r||Date.now()-r<864e5){toast(t('erNotYet'));$('#eraseDlg').close();return}}
  await idbClear('files');await idbClear('kv');$('#eraseDlg').close();
  if(CLOUD){try{await C.fs.clearPersistence().catch(()=>{});await C.auth.signOut()}catch(x){}location.reload();return}
  S.key=null;S.meta=null;load_({});lock();toast(t('erased'))});
document.addEventListener('click',async e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
  if(a==='lockNow')lock();
  if(a==='appUpdate')appUpdate();
  if(a==='gcalConnect'){try{await gConnect('consent');settings.gcal={on:true,cal:(settings.gcal&&settings.gcal.cal)||'',h:(settings.gcal&&settings.gcal.h)||{}};await persist();await gSync(true)}catch(x){toast(t('gcalFail'))}}
  if(a==='gcalSync'){try{if(!gOK())await gConnect('');await gSync(true)}catch(x){toast(t('gcalFail'))}}
  if(a==='gcalOff'){settings.gcal={on:false,cal:settings.gcal&&settings.gcal.cal||'',h:{}};G.tok=null;await persist();render();toast(t('gcalOffDone'))}
  if(a==='bioOn'){const v=S.pw||($('#bioPass')||{}).value||'';if(!v){toast(t('password'));return}bioEnable(v)}
  if(a==='bioOff')bioOff();
  if(a==='bioUnlock')bioUnlock();
  if(a==='encBackup')encBackup();
  if(a==='ics')exportIcs();
  if(a==='icsShare'&&ICS){const f=new File([ICS.blob],ICS.name,{type:'text/calendar'});try{await navigator.share({files:[f]})}catch(x){download(f)}}
  if(a==='icsGoogle'){window.open('https://calendar.google.com/calendar/u/0/r/settings/export','_blank')}
  if(a==='pickExcel'){$('#xlIn').value='';$('#xlIn').click()}
  if(a==='readPaste')readPaste();
  if(a==='hearHome'){HIMPORT=null;view='settings';render();const p=document.getElementById('hImpPanel');if(p){p.scrollIntoView({block:'start'});const x=document.getElementById('hrTxt');if(x)x.focus()}}
  if(a==='pickHear'){$('#hrIn').value='';$('#hrIn').click()}
  if(a==='hearTemplate')hearTemplate();
  if(a==='runHear')runHearings();
  if(a==='cancelHear'){HIMPORT=null;render()}
  if(a==='briefPrint')window.print();
  if(a==='bkField'){ui.bkF=el.dataset.v;ui.bkI=null;ui.bkV=null;const y=window.scrollY;render();window.scrollTo(0,y)}
  if(a==='bkEdit'){ui.bkI=+el.dataset.i;ui.bkV=el.dataset.v;const y=window.scrollY;render();window.scrollTo(0,y);const x=document.getElementById('bkNew');if(x){x.focus();x.select()}}
  if(a==='bkCancel'){ui.bkI=null;ui.bkV=null;const y=window.scrollY;render();window.scrollTo(0,y)}
  if(a==='bkSave')bulkSave();
  if(a==='tcOpen'){const f=el.closest('.tcard').querySelector('.tc-f');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus()}
  if(a==='tcChip'){const card=el.closest('.tcard');card.querySelector('[data-f="next"]').value=el.dataset.v;card.querySelectorAll('[data-a="tcChip"]').forEach(b=>b.classList.toggle('pri',b===el))}
  if(a==='tcSave'){const c=byId(el.dataset.id),card=el.closest('.tcard');if(c&&card){const g=f=>(card.querySelector(`[data-f="${f}"]`)||{}).value||'';const order=g('order').trim(),next=g('next'),stage=g('stage').trim();
    if(!order&&!next)toast(t('resEmpty'));else if(next&&next<(c.nextDate||TODAY))toast(t('hImpBadDate'));else applyRows([{id:c.id,d:c.nextDate||TODAY,next,r:{order,stage:stage!==(c.stage||'')?stage:(next?stage:'')}}])}}
  if(a==='hPick'){const x=HIMPORT&&HIMPORT[+el.dataset.i];if(x){x.id=el.dataset.id;hPrep(x);const y=window.scrollY;render();window.scrollTo(0,y)}}
  if(a==='xlTemplate')excelTemplate();
  if(a==='runImport')runImport();
  if(a==='cancelImport'){IMPORT=null;render()}
  if(a==='mic'){const tg=el.previousElementSibling;if(tg)voice(tg,el)}
  if(a==='rmStaff'){if(!el.dataset.sure){el.dataset.sure=1;el.textContent=t('tapAgain');return}const id=el.dataset.id;if(!navigator.onLine){toast(t('needOnline'));return}try{await C.fs.collection('staff').doc(id).delete();await C.fs.collection('keyrings').doc(id).delete();const others=await rotateOffice(id);audit('cases','-','Staff removed: '+id+' (office key changed)');toast(t('deleted'));if(others.length)alert(t('readdStaff')+' '+others.join(', '));staffList()}catch(x){status('');toast(cErr(x))}}
  if(a==='lkRetry')showLock();
  if(a==='saveRes')saveResults();
  if(a==='lkReset'){const em=(E($('#lockForm')).em.value||'').trim(),err=$('#lkErr');if(!em){err.textContent=t('resetNeedEmail');return}try{await C.auth.sendPasswordResetEmail(em);err.textContent='';toast(t('resetSent'));$('#lkWarn').textContent=t('resetSent')}catch(x){err.textContent=x&&x.code==='auth/too-many-requests'?t('tooMany'):x&&x.code==='auth/network-request-failed'?t('netFail'):t('resetFail')}}
  if(a==='lkOut'){try{await C.auth.signOut()}catch(x){}showLock()}
  if(a==='restoreStart'){E($('#restoreForm')).reset();$('#rsErr').textContent='';$('#rsOk').textContent='';$('#rsWarn').textContent=CLOUD?t('importWarn'):(S.meta?t('restoreWarn'):'');$('#rsCurL').style.display=!CLOUD&&S.meta&&!S.key?'':'none';$('#restoreDlg').showModal()}
  if(a==='rsTest'){RSTEST=true;$('#restoreForm').requestSubmit()}
  if(a==='forgotStart'){E($('#recForm')).reset();$('#recErr').textContent='';await forgotBox();$('#forgotDlg').showModal()}
  if(a==='erReq'){await idbPut('kv','eraseReq',Date.now());await forgotBox()}
  if(a==='erCancel'){await idbDel('kv','eraseReq');await forgotBox()}
  if(a==='erCopy')encBackup();
  if(a==='recMake')recMake();
  if(a==='recPrint'&&RECSHOW)recPdf(RECSHOW);
  if(a==='recDone'){RECSHOW='';$('#recCodeShow').textContent='';$('#recDlg').close()}
  if(a==='lkHere'){TABLOCK=await tabLock(true);showLock()}
  if(a==='eraseStart'){E($('#eraseForm')).reset();$('#eraseDlg').showModal()}
  if(a==='langLock'){LANG=LANG==='en'?'ur':'en';try{localStorage.setItem('mla_lang',LANG)}catch(x){}document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ur'?'rtl':'ltr';$$('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));showLock()}
});
let SWREG=null;
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').then(r=>{SWREG=r;r.update().catch(()=>{});
  r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='activated'&&navigator.serviceWorker.controller)$('#updBar').style.display=''})})}).catch(()=>{});
  setInterval(()=>{if(SWREG)SWREG.update().catch(()=>{})},30*60000)}
async function appUpdate(){toast(t('working'));try{if(SWREG)await SWREG.update()}catch(x){}try{for(const k of await caches.keys())await caches.delete(k)}catch(x){}location.reload()}
document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ur'?'rtl':'ltr';$$('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));
let TABLOCK='none';
function tabLock(steal){if(!navigator.locks||!navigator.locks.request)return Promise.resolve('none');
  return new Promise(res=>{navigator.locks.request('mla-diary-window',steal?{steal:true}:{ifAvailable:true},l=>{if(!l){res('busy');return}res('ok');return new Promise(()=>{})})
    .catch(()=>{TABLOCK='lost';if(S.key)lock();else showLock()})})}
grabHear();
(async()=>{TABLOCK=await tabLock(false);if(CLOUD){try{await cInit()}catch(x){$('#lock').hidden=false;$('#lkErr').textContent=t('needOnline');return}}showLock()})();
/* ---------- Assistant: find a client or case by name / phone / case no., then tap-button questions to update it. All on the phone, no AI, works offline ---------- */
const AS={cid:null,step:'',d:{},expect:'',undo:null,mic:0};
const asT=(k,o)=>{let s=t(k);for(const [a,b] of Object.entries(o||{}))s=s.split('{'+a+'}').join(b);return s};
const asRs=n=>{const o=MASK;MASK=!!(settings.priv&&isAdmin);try{return rs(n)}finally{MASK=o}};
const asD=d=>{const x=new Date(d+'T00:00');return WD[x.getDay()]+' '+x.getDate()+' '+MON[x.getMonth()]};
const asB=(l,act,v,cls)=>`<button type="button" class="${cls||''}" data-as="${esc(act)}" data-v="${esc(v??'')}">${l}</button>`;
const asL=(l,href,cls)=>href?`<a class="btn ${cls||''}" href="${esc(href)}" target="_blank" rel="noopener" data-as="ext">${l}</a>`:'';
function asSay(html,btns){const log=$('#asLog');if(!log)return;log.querySelectorAll('.as-b').forEach(b=>b.classList.add('old'));
  log.insertAdjacentHTML('beforeend',`<div class="as-m">${html}${btns?`<div class="as-b">${btns}</div>`:''}</div>`);setTimeout(()=>{log.scrollTop=log.scrollHeight},30)}
function asMe(txt){const log=$('#asLog');if(!log)return;log.querySelectorAll('.as-b').forEach(b=>b.classList.add('old'));log.insertAdjacentHTML('beforeend',`<div class="as-m me">${esc(txt)}</div>`);log.scrollTop=log.scrollHeight}
function asAsk(expect,ph){AS.expect=expect||'';const i=$('#asIn');if(!i)return;i.value='';i.placeholder=t(ph||'asFindPh');i.inputMode=expect==='amount'?'decimal':expect==='phone'?'tel':'text'}
function asOpen(){AS.cid=null;AS.step='';AS.d={};AS.undo=null;$('#asLog').innerHTML='';$('#asDlg').showModal();asHome(true)}
function asHome(first){AS.cid=null;AS.step='';AS.d={};const tl=cases.filter(c=>c.status==='Active'&&c.nextDate===TODAY).length,rl=resList().length;
  asSay(`<p>${esc(t(first?'asHello':'asWhich'))}</p>`,(tl?asB('⚖️ '+esc(t('asToday'))+' ('+tl+')','list','today'):'')+(rl?asB('✍️ '+esc(t('asPend'))+' ('+rl+')','list','pend'):'')+asB('📣 '+esc(t('asAllDates')),'all','')+asB('➕ '+esc(t('asNewCC')),'new','')+asB('✅ '+esc(t('asOffTask')),'task0',''));
  asAsk('search','asFindPh');setTimeout(()=>{const i=$('#asIn');if(i&&matchMedia('(pointer:fine)').matches)i.focus()},60)}
const asLo=s=>String(s||'').toLowerCase();
const AS_UR={'ب':'b','پ':'p','ت':'t','ٹ':'t','ث':'s','ج':'j','چ':'ch','ح':'h','خ':'kh','د':'d','ڈ':'d','ذ':'z','ر':'r','ڑ':'r','ز':'z','ژ':'zh','س':'s','ش':'sh','ص':'s','ض':'z','ط':'t','ظ':'z','غ':'gh','ف':'f','ق':'q','ک':'k','ك':'k','گ':'g','ل':'l','م':'m','ن':'n','ں':'n','ہ':'h','ھ':'h','ه':'h','ۃ':'h','ة':'h'};
/* sound skeleton: Urdu letters to Roman, vowels dropped, so "محمد", "Muhammad" and "Mohammad" all become "mhmd" */
const asSk=s=>asLo(s).replace(/[؀-ۿ]/g,ch=>AS_UR[ch]||'').replace(/[^a-z0-9]/g,'').replace(/[aeiouywv]/g,'').replace(/(.)\1+/g,'$1');
function asMatch(q){const raw=q.trim(),qd=dg(raw).replace(/^(0092|92|0)/,''),toks=asLo(raw).split(/[\s,]+/).filter(x=>x&&!['vs','v','the','case','of','ka','ki','ke','client'].includes(x));
  const hit=(hay,tk)=>hay.includes(tk)||(asSk(tk).length>=(/[؀-ۿ]/.test(tk)?2:3)&&asSk(hay).includes(asSk(tk)));
  const sc=c=>{const cl=cli(c.clientId);let s=0;
    if(qd.length>=4&&/^[\d\s+\-()]+$/.test(raw)){if(dg(cl.phone).includes(qd))s+=10;if(dg(c.caseNo).startsWith(dg(raw))||dg(c.fir).startsWith(dg(raw)))s+=8;return s}
    if(c.caseNo&&asLo(c.caseNo).replace(/\s/g,'')===asLo(raw).replace(/\s/g,''))return 20;
    const hay=[ctitle(c),cl.name,c.caseNo,c.fir,c.opp,c.ps,(c.parties||[]).map(p=>p.name).join(' ')].map(asLo).join(' | ');
    if(!toks.length||!toks.every(tk=>hit(hay,tk)))return 0;return 5+(toks.every(tk=>asLo(cl.name).includes(tk))?3:0)};
  const cs=cases.map(c=>({c,s:sc(c)})).filter(o=>o.s>0).sort((a,b)=>(a.c.status==='Active'?0:1)-(b.c.status==='Active'?0:1)||b.s-a.s||(a.c.nextDate||'9').localeCompare(b.c.nextDate||'9')).map(o=>o.c);
  const withCase=new Set(cs.map(c=>c.clientId));
  const cl=clients.filter(c=>!withCase.has(c.id)&&(qd.length>=4&&/^[\d\s+\-()]+$/.test(raw)?dg(c.phone).includes(qd):toks.length&&toks.every(tk=>hit(asLo(c.name),tk))));
  return {cs,cl}}
const asLine=c=>`${esc(ctitle(c))} <small>${esc(cname(c)||'')}${c.caseNo?' · '+esc(c.caseNo):''} · ${c.nextDate?fd(c.nextDate):'—'}${c.status!=='Active'?' · '+esc(t('st_'+c.status)||c.status):''}</small>`;
function asFind(q){const {cs,cl}=asMatch(q);
  if(cs.length===1&&!cl.length)return asCase(cs[0].id);
  if(!cs.length&&!cl.length){const isPh=dg(q).length>=7;AS.d={[isPh?'phone':'name']:q.trim()};
    return asSay(`<p>${esc(asT('asNone',{q:q.trim()}))}</p>`,asB('➕ '+esc(t('asNewCC')),'new','keep')+asB('🔎 '+esc(t('asAgain')),'home',''))}
  asSay(`<p>${esc(t(cs.length+cl.length>12?'asMany':'asPick'))}</p>`,cs.slice(0,12).map(c=>asB(asLine(c),'case',c.id,'as-row')).join('')+cl.slice(0,6).map(c=>asB(`👤 ${esc(c.name||t('untitledClient'))} <small>${esc(c.phone||'')} · ${esc(t('asNoCase'))}</small>`,'newFor',c.id,'as-row')).join(''))}
function asCard(c){const cl=cli(c.clientId),last=(c.hearings||[]).slice(-1)[0],na=naOpen(c),b=isAdmin?bal(c.id):0;
  const od=c.status==='Active'&&c.nextDate&&c.nextDate<TODAY;
  return `<div class="as-card"><b>${esc(ctitle(c))}</b><small>${esc(cl.name||'')}${cl.phone?' · '+esc(cl.phone):''}</small>
  <div>${c.court?'⚖️ '+esc(c.court):''}${c.judge?' · '+esc(c.judge):''}</div>
  ${c.caseNo||c.fir?`<div class="meta">${c.caseNo?esc(t('caseNo'))+' '+esc(c.caseNo):''}${c.fir?' · FIR '+esc(c.fir)+(c.ps?' '+esc(c.ps):''):''}</div>`:''}
  <div>📅 <b class="${od?'danger':''}">${c.nextDate?fd(c.nextDate):esc(t('asNoDate'))}</b>${c.stage?' · '+esc(c.stage):''}${c.status!=='Active'?' · <b>'+esc(c.status)+'</b>':''}</div>
  ${last&&last.order?`<div class="meta">${esc(t('asLast'))} (${fd(last.d)}): ${esc(last.order)}</div>`:''}
  ${na?`<div class="meta">➡️ ${esc(na.text)}${na.d?' · '+fd(na.d):''}</div>`:''}
  ${b>0?`<div>💰 ${esc(t('asBal'))}: <b>${asRs(b)}</b></div>`:''}</div>`}
function asCase(id,again){const c=byId(id);if(!c)return asHome();AS.cid=id;AS.step='';AS.d={};const due=c.status==='Active'&&c.nextDate&&c.nextDate<=TODAY;
  asSay((again?'':asCard(c))+`<p>${esc(t(again?'asMore':'asWhat'))}</p>`,
    asB('✍️ '+esc(t('asRes')),'res','',due?'pri':'')+asB('📅 '+esc(t('asMove')),'move','')+asB('🧭 '+esc(t('asStage')),'stage','')+
    asB('📨 '+esc(t('asSendDet')),'send','')+(isAdmin?asB('💰 '+esc(t('asFee')),'fee',''):'')+asB('💬 WhatsApp','wa','')+asB('✅ '+esc(t('asTask')),'task','')+
    asB('📂 '+esc(t('asOpenCase')),'open','')+asB('✏️ '+esc(t('edit')),'edit','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));
  asAsk('search','asFindPh')}
const ENDS=['Decided','Compromise','Withdrawn'];
function asDates(withNone){const o=[[1,'asTom'],[7,'w1'],[14,'w2'],[21,'asW3']].map(([n,k])=>{const d=nextCourt(TODAY,n);return asB(esc(t(k))+' <small>'+asD(d)+'</small>','date',d)}).join('')+
  [[1,'m1'],[2,'asM2']].map(([n,k])=>{let d=TODAY;for(let i=0;i<n;i++)d=addMon(d);return asB(esc(t(k))+' <small>'+asD(d)+'</small>','date',d)}).join('');
  return o+`<span class="as-pickd"><input type="date" min="${TODAY}" aria-label="${esc(t('asPickD'))}">${asB('OK','dateIn','','sm')}</span>`+(withNone?asB(esc(t('asNoNext')),'date','','ghost'):'')}
function asNext(){const c=byId(AS.cid),d=AS.d;if(!c)return asHome();
  if(AS.step==='res'){
    if(d.order===undefined){asSay(`<p>${esc(asT('asHappened',{d:fd(d.hd)}))}</p>`,OUTCOMES.map(o=>asB(esc(o),'set',o)).join('')+asB('⌨️ '+esc(t('asTypeIt')),'focus',''));return asAsk('text','asOrderPh')}
    if(ENDS.includes(d.order)&&d.status===undefined){d.status=d.order==='Withdrawn'?'Withdrawn':'Decided';d.next='';d.stage=c.stage||''}
    if(d.next===undefined){asSay(`<p>${esc(t('asNextQ'))}</p>`,asDates(true));return asAsk('date','asDatePh')}
    if(d.stage===undefined){asSay(`<p>${esc(t('asForQ'))}</p>`,(c.stage?asB(esc(t('asSame'))+': '+esc(c.stage),'set',c.stage,'pri'):'')+STAGES.filter(s=>s!==c.stage).map(s=>asB(esc(s),'set',s)).join('')+asB('⌨️ '+esc(t('asTypeIt')),'focus',''));return asAsk('text','asStagePh')}
    return asConfirm([[t('asRes'),fd(d.hd)],[t('resOrder'),d.order],[t('resNext'),d.next?fd(d.next):'—'],[t('resFor'),d.stage||'—'],...(d.status?[[t('status'),d.status]]:[])])}
  if(AS.step==='move'){if(d.next===undefined){asSay(`<p>${esc(asT('asMoveQ',{d:c.nextDate?fd(c.nextDate):'—'}))}</p>`,asDates(false));return asAsk('date','asDatePh')}
    return asConfirm([[t('resNext'),fd(d.next)]])}
  if(AS.step==='stage'){asSay(`<p>${esc(t('asForQ'))}</p>`,STAGES.filter(s=>s!==c.stage).map(s=>asB(esc(s),'set',s)).join('')+asB('⌨️ '+esc(t('asTypeIt')),'focus',''));return asAsk('text','asStagePh')}
  if(AS.step==='fee'){if(!isAdmin)return asCase(c.id,1);
    if(d.amt===undefined){const b=bal(c.id),ni=nextInst(c.id);const am=[...new Set([b,ni&&ni.due,5000,10000,20000,50000].filter(x=>x>0))].slice(0,6);
      asSay(`<p>${esc(t('asFeeQ'))}${b>0?' <span class="meta">('+esc(t('asBal'))+' '+asRs(b)+')</span>':''}</p>`,am.map(x=>asB((x===b?esc(t('asFull'))+' ':'')+'Rs '+x.toLocaleString('en-PK'),'set',x)).join('')+asB('⌨️ '+esc(t('asTypeAmt')),'focus',''));return asAsk('amount','asAmtPh')}
    if(!d.mode){asSay(`<p>${esc(t('asModeQ'))}</p>`,['Cash','Bank transfer','JazzCash','Easypaisa','Cheque'].map(m=>asB(esc(m),'set',m)).join(''));return asAsk('search','asFindPh')}
    return asConfirm([[t('amount'),'Rs '+(+d.amt).toLocaleString('en-PK')],[t('mode'),d.mode],[t('date'),fd(TODAY)]])}
  if(AS.step==='task')return asTaskNext()}
function asConfirm(rows,warn){AS.d._ok=1;asSay(`<div class="as-card">${rows.map(([k,v])=>`<div><span class="meta">${esc(k)}:</span> <b>${esc(v)}</b></div>`).join('')}${warn?`<div class="danger">${warn}</div>`:''}</div><p>${esc(t('asOk'))}</p>`,asB('✓ '+esc(t('save')),'save','','pri')+asB(esc(t('asRedo')),'redo','')+asB(esc(t('cancel')),'back','','ghost'));asAsk('search','asFindPh')}
function asTake(v,label){const d=AS.d,s=AS.step;asMe(label||v);
  if(s==='res'){if(d.order===undefined)d.order=String(v);else if(d.next===undefined)d.next=v;else if(d.stage===undefined)d.stage=String(v)}
  else if(s==='move')d.next=v;
  else if(s==='stage'){d.stage=String(v);return asSave()}
  else if(s==='fee'){if(d.amt===undefined){d.amt=num(v);if(!d.amt){asSay(`<p>${esc(t('asAmtBad'))}</p>`);d.amt=undefined;return asAsk('amount','asAmtPh')}}else d.mode=v}
  else if(s==='task')return asTaskTake(v);
  else if(s==='new')return asNewTake(v);
  else if(s==='phone'){return asSavePhone(v)}
  asNext()}
async function asDone(msg,before,coll,id){AS.undo=async()=>{await put(coll,id,before);render()};undoable(msg,AS.undo);render()}
async function asSave(){const c=byId(AS.cid),d=AS.d;if(AS.step==='new')return asNewSave();if(AS.step==='task')return asTaskSave();if(!c)return asHome();
  const before=strip(c),x=strip(c);let msg=t('saved'),tell=false;
  if(AS.step==='res'){x.hearings=[...(x.hearings||[]),{d:d.hd,note:'',order:d.order||'',next:d.next||''}];x.nextDate=d.next||'';if(d.stage)x.stage=d.stage;
    if(d.status){x.status=d.status;if(!x.closeReason){x.closeReason=d.status==='Withdrawn'?'Withdrawn':d.order==='Compromise'?'Compromised':'';x.closeDate=d.hd}}
    msg=d.next?t('nextDate')+': '+fd(d.next):t('saved');tell=!!d.next}
  else if(AS.step==='move'){x.nextDate=d.next;msg=t('nextDate')+': '+fd(d.next);tell=true}
  else if(AS.step==='stage'){x.stage=d.stage;msg=t('resFor')+': '+d.stage}
  else if(AS.step==='fee'){if(!isAdmin)return;const fz=strip(F(c.id)),item={d:TODAY,amt:+d.amt,note:t('asVia'),mode:d.mode,rno:nextRno(TODAY.slice(0,4)),at:new Date().toISOString()};fz.payments=[...(fz.payments||[]),item];item.snap={owed:fzOwed(fz),paid:fzPaid(fz)};
    const fb=fees[c.id]?strip(F(c.id)):null;if(!(await put('fees',c.id,fz)))return asSay(`<p class="danger">${esc(t('asFail'))}</p>`);
    AS.undo=async()=>{if(fb)await put('fees',c.id,fb);else{const z=strip(F(c.id));z.payments=(z.payments||[]).filter(p=>p.rno!==item.rno);await put('fees',c.id,z)}render()};undoable(rs(item.amt)+' · '+item.rno,AS.undo);render();
    const idx=fz.payments.length-1;asSay(`<p>✓ ${esc(t('asSaved'))} <b>${asRs(item.amt)}</b> · ${esc(item.rno)}</p>`,`<button type="button" class="pri" data-a="receipt" data-how="print" data-id="${esc(c.id)}" data-i="${idx}">🧾 ${esc(t('print'))}</button><button type="button" data-a="receipt" data-how="wa" data-id="${esc(c.id)}" data-i="${idx}">💬 ${esc(t('waPdf'))}</button>`+asB('↩ '+esc(t('undo')),'undo','','ghost')+asB(esc(t('asMoreBtn')),'menu','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));AS.step='';AS.d={};return}
  if(!(await put('cases',c.id,x)))return asSay(`<p class="danger">${esc(t('asFail'))}</p>`);
  await asDone(msg,before,'cases',c.id);const nc=byId(c.id)||{...c,...x};const w=tell&&nc.nextDate?waHear(nc):'';
  asSay(`<p>✓ ${esc(t('asSaved'))} ${esc(msg)}</p>${tell&&!w?`<p class="meta">${esc(t('asNoPhone'))}</p>`:''}`,(w?asL('💬 '+esc(t('asTell')),w,'pri'):'')+(tell&&!w?asB('📞 '+esc(t('asAddPhone')),'phone',''):'')+asB('↩ '+esc(t('undo')),'undo','','ghost')+asB(esc(t('asMoreBtn')),'menu','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));AS.step='';AS.d={}}
/* send next dates to many clients: reuses the WhatsApp send-next queue, one tap per client */
const asDue=(a,z)=>cases.filter(c=>c.status==='Active'&&c.nextDate&&c.nextDate>=a&&c.nextDate<=z).sort((x,y)=>x.nextDate<y.nextDate?-1:x.nextDate>y.nextDate?1:(x.court||'').localeCompare(y.court||''));
function asAll(a,z){const l=asDue(a,z);if(!l.length){asSay(`<p>${esc(t('nothingDay'))}</p>`,asB('📣 '+esc(t('asAllDates')),'all','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));return}
  const it=l.map(c=>({name:cname(c),sub:ctitle(c)+' · '+fd(c.nextDate),w:waHear(c)})),np=it.filter(o=>!o.w).length;
  asSay(`<p>${esc(asT('asAllReady',{n:it.length-np}))}${np?' '+esc(asT('asAllNoPh',{n:np})):''}</p>`,asB('💬 '+esc(t('asAllOpen')),'allOpen',a+'|'+z,'pri')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));
  waShow(it,t('asAllDates')+' · '+(a===z?fd(a):fd(a)+(z==='9999'?' →':' – '+fd(z))))}
/* send case details (and fee, advocate only) to the client's saved WhatsApp number */
const asPk=n=>'Rs '+Math.round(+n||0).toLocaleString('en-PK');
function asSendAsk(){const c=byId(AS.cid);if(!c)return asHome();
  if(!isAdmin||!(owed(c.id)>0||paid(c.id)>0))return asSendShow('case');
  const b=bal(c.id);asSay(`<p>${esc(t('asSendQ'))}</p><p class="meta">${esc(t('asFeeTot'))} ${asRs(owed(c.id))} · ${esc(t('asFeePaid'))} ${asRs(paid(c.id))} · ${esc(t('asFeeRem'))} <b>${asRs(b)}</b></p>`,
    asB(esc(t('asSendCase')),'sendK','case')+(b>0?asB(esc(t('asSendCaseRem')),'sendK','caseRem','pri'):'')+asB(esc(t('asSendCaseFull')),'sendK','caseFull')+(b>0?asB(esc(t('asSendRem')),'sendK','rem'):'')+asB(esc(t('cancel')),'menu','','ghost'))}
function asMsg(c,k){const cl=cli(c.clientId),nm=cl.name||'',fee=isAdmin&&k!=='case',tot=owed(c.id),pd=paid(c.id),b=bal(c.id);
  const ur=[`السلام علیکم ${nm}،`],en=[`Assalam-o-Alaikum ${nm},`];
  if(k!=='rem'){ur.push(`آپ کے مقدمہ "${ctitle(c)}"${c.caseNo?' (نمبر '+c.caseNo+')':''} کی تفصیل:`);en.push(`Details of your case "${ctitle(c)}"${c.caseNo?' (No. '+c.caseNo+')':''}:`);
    if(c.court){ur.push('عدالت: '+c.court+(c.judge?' ('+c.judge+')':''));en.push('Court: '+c.court+(c.judge?' ('+c.judge+')':''))}
    if(c.status!=='Active'){ur.push('حیثیت: '+(c.closeReason||c.status));en.push('Status: '+(c.closeReason||c.status))}
    else if(c.nextDate){ur.push('اگلی پیشی: '+dmy(c.nextDate)+(c.stage?' ('+c.stage+')':''));en.push('Next hearing: '+fd(c.nextDate)+(c.stage?' ('+c.stage+')':''))}
    const last=(c.hearings||[]).slice(-1)[0];if(last&&last.order){ur.push('آخری کارروائی ('+dmy(last.d)+'): '+last.order);en.push('Last hearing ('+fd(last.d)+'): '+last.order)}}
  if(fee){if(k==='caseFull'){ur.push(`فیس: کل ${asPk(tot)}، ادا شدہ ${asPk(pd)}، باقی ${asPk(b)}`);en.push(`Fee: total ${asPk(tot)}, paid ${asPk(pd)}, remaining ${asPk(b)}`)}
    else if(b>0){ur.push(`${k==='rem'?'مقدمہ "'+ctitle(c)+'" کی ':''}باقی فیس: ${asPk(b)}۔ براہ کرم سہولت کے مطابق ادائیگی فرما دیں۔`);en.push(`${k==='rem'?'Remaining fee for "'+ctitle(c)+'"':'Remaining fee'}: ${asPk(b)}. Kindly arrange it at your convenience.`)}}
  ur.push('کسی بھی معلومات کے لیے رابطہ کریں: 0333-3621111','میاں لاء ایسوسی ایٹس');en.push(`— ${FIRM.name}, 0333-3621111`);
  return ur.join('\n')+'\n\n'+en.join('\n')}
function asSendShow(k){const c=byId(AS.cid);if(!c)return asHome();if(!isAdmin)k='case';const msg=asMsg(c,k),ph=cphone(c);AS.msg=msg;
  asSay(`<p>${esc(asT('asSendTo',{n:cli(c.clientId).name||'',p:ph}))}</p><div class="as-card as-pre">${esc(msg)}</div>`,
    asL('💬 '+esc(t('asSendWa')),waLink(ph,msg),'pri')+asB('📋 '+esc(t('asCopy')),'copy','')+asB(esc(t('asMoreBtn')),'menu','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'))}
function asSavePhone(v){const c=byId(AS.cid);if(!c||!c.clientId)return asHome();const cl=cli(c.clientId);if(dg(v).length<10){asSay(`<p>${esc(t('asPhBad'))}</p>`);return asAsk('phone','asPhonePh')}
  put('clients',c.clientId,{...strip(cl),phone:v.trim()}).then(ok=>{AS.step='';if(!ok)return;render();if(AS.after==='send'){AS.after='';return asSendAsk()}const w=waHear(byId(AS.cid)||c);asSay(`<p>✓ ${esc(t('asSaved'))}</p>`,(w?asL('💬 '+esc(t('asTell')),w,'pri'):'')+asB(esc(t('asMoreBtn')),'menu',''))})}
/* office task */
function asTaskNext(){const d=AS.d;
  if(!d.type){asSay(`<p>${esc(t('asTaskQ'))}</p>`,OTYPES.map(o=>asB(esc(o),'set',o)).join(''));return asAsk('text','asTaskPh')}
  if(d.type==='Other'&&!d.text){asSay(`<p>${esc(t('asTaskTxt'))}</p>`);return asAsk('text','asTaskPh')}
  if(!d.who){asSay(`<p>${esc(t('asWhoQ'))}</p>`,WHO.map(w=>asB(esc(whoL(w)),'set',w)).join(''));return asAsk('search','asFindPh')}
  if(d.d===undefined){asSay(`<p>${esc(t('asWhenQ'))}</p>`,[[0,'asTdy'],[1,'asTom'],[3,'asD3'],[7,'w1']].map(([n,k])=>{const x=n?nextCourt(TODAY,n):TODAY;return asB(esc(t(k))+' <small>'+asD(x)+'</small>','set',x)}).join('')+`<span class="as-pickd"><input type="date" min="${TODAY}">${asB('OK','dateIn','','sm')}</span>`);return asAsk('date','asDatePh')}
  const c=byId(AS.cid);asConfirm([[t('asTask'),d.type+(d.text?' — '+d.text:'')],[t('asWhoL'),whoL(d.who)],[t('dueDate'),d.d?fd(d.d):'—'],...(c?[[t('asCaseL'),ctitle(c)]]:[])])}
function asTaskTake(v){const d=AS.d;if(!d.type){if(OTYPES.includes(v))d.type=v;else{d.type='Other';d.text=String(v)}}else if(d.type==='Other'&&!d.text)d.text=String(v);else if(!d.who)d.who=v;else if(d.d===undefined)d.d=v;asTaskNext()}
async function asTaskSave(){const d=AS.d,x={id:'o'+newId(),type:d.type,text:d.text||'',who:d.who,d:d.d||'',cid:AS.cid||'',done:false,by:who_(),at:new Date().toISOString()};
  await setList('tasks',[...otasks(),x]);if(x.cid)audit('cases',x.cid,'Task added: '+x.type+(x.text?' — '+x.text:''));await persist();render();
  AS.undo=async()=>{await setList('tasks',otasks().filter(z=>z.id!==x.id));await persist();render()};undoable(t('saved'),AS.undo);
  asSay(`<p>✓ ${esc(t('asSaved'))} ${esc(x.type)} · ${esc(whoL(x.who))}${x.d?' · '+fd(x.d):''}</p>`,asB('↩ '+esc(t('undo')),'undo','','ghost')+(AS.cid?asB(esc(t('asMoreBtn')),'menu',''):'')+asB('🔎 '+esc(t('asOther')),'home','','ghost'));AS.step='';AS.d={}}
/* new client + case */
const asCourts=()=>{const m={};for(const c of cases)if(c.court)m[c.court]=(m[c.court]||0)+1;return Object.keys(m).sort((a,b)=>m[b]-m[a]).slice(0,8)};
function asNewNext(){const d=AS.d;
  if(!d.name){asSay(`<p>${esc(t('asNameQ'))}</p>`);return asAsk('text','asNamePh')}
  if(d.phone===undefined){asSay(`<p>${esc(asT('asPhoneQ',{n:d.name}))}</p>`,asB(esc(t('asSkip')),'set','','ghost'));return asAsk('phone','asPhonePh')}
  if(d.title===undefined){asSay(`<p>${esc(t('asTitleQ'))}</p>`,asB(esc(d.name)+' vs The State','set',d.name+' vs The State')+asB(esc(t('asSkip')),'set','','ghost'));return asAsk('text','asTitlePh')}
  if(!d.type){asSay(`<p>${esc(t('asTypeQ'))}</p>`,TYPES.map(o=>asB(esc(o),'set',o)).join(''));return asAsk('search','asFindPh')}
  if(d.court===undefined){asSay(`<p>${esc(t('asCourtQ'))}</p>`,asCourts().map(o=>asB(esc(o),'set',o)).join('')+asB(esc(t('asSkip')),'set','','ghost'));return asAsk('text','asCourtPh')}
  if(d.next===undefined){asSay(`<p>${esc(t('asNextQ'))}</p>`,asDates(true));return asAsk('date','asDatePh')}
  if(d.stage===undefined){asSay(`<p>${esc(t('asForQ'))}</p>`,STAGES.map(s=>asB(esc(s),'set',s)).join('')+asB(esc(t('asSkip')),'set','','ghost'));return asAsk('text','asStagePh')}
  if(isAdmin&&d.fee===undefined){asSay(`<p>${esc(t('asAgreedQ'))}</p>`,[25000,50000,100000,150000].map(x=>asB('Rs '+x.toLocaleString('en-PK'),'set',x)).join('')+asB(esc(t('asSkip')),'set','','ghost'));return asAsk('amount','asAmtPh')}
  const opp=(String(d.title||'').split(/\s+(?:vs\.?|v\.?|versus)\s+/i)[1]||'').trim();d.opp=opp&&!/^the state$/i.test(opp)?opp:'';
  const cf=conflicts(d.name,d.opp,'');
  asConfirm([[t('client'),d.name],[t('phone'),d.phone||'—'],[t('asCaseL'),d.title||d.name],[t('type'),d.type],[t('court'),d.court||'—'],[t('nextDate'),d.next?fd(d.next):'—'],[t('stage'),d.stage||'—'],...(isAdmin&&d.fee?[[t('asAgreed'),asRs(d.fee)]]:[])],cf.length?'⚠️ '+esc(t('conflict'))+': '+cf.map(esc).join(' · '):'')}
function asNewTake(v){const d=AS.d;
  if(!d.name)d.name=String(v).trim();else if(d.phone===undefined){if(v&&dg(v).length<10){asSay(`<p>${esc(t('asPhBad'))}</p>`);return asAsk('phone','asPhonePh')}d.phone=String(v).trim()}
  else if(d.title===undefined)d.title=String(v).trim();else if(!d.type)d.type=v;else if(d.court===undefined)d.court=String(v).trim();
  else if(d.next===undefined)d.next=v;else if(d.stage===undefined)d.stage=String(v);else if(d.fee===undefined)d.fee=num(v);
  asNewNext()}
async function asNewSave(){const d=AS.d;const cid=d.clientId||await findOrMakeClient(d.name,d.phone||'');if(!cid)return asSay(`<p class="danger">${esc(t('asFail'))}</p>`);
  const id=newId();const x={title:d.title||d.name,opp:d.opp||'',caseNo:'',court:d.court||'',judge:'',type:d.type||'',status:'Active',nextDate:d.next||'',stage:d.stage||'',notes:'',hearings:[],docs:[],deadlines:[],created:new Date().toISOString(),clientId:cid};
  if(!(await put('cases',id,x)))return asSay(`<p class="danger">${esc(t('asFail'))}</p>`);if(isAdmin&&d.fee)await put('fees',id,{fee:+d.fee});
  render();AS.cid=id;AS.step='';AS.d={};const w=x.nextDate?waHear(byId(id)||{...x,id}):'';
  asSay(`<p>✓ ${esc(t('asCaseMade'))}</p>`,asB('✏️ '+esc(t('asMoreDet')),'edit','','pri')+(w?asL('💬 '+esc(t('asTell')),w):'')+asB(esc(t('asMoreBtn')),'menu','')+asB('🔎 '+esc(t('asOther')),'home','','ghost'))}
function asSend(){const i=$('#asIn');const v=(i.value||'').trim();if(!v)return;i.value='';
  if(AS.expect==='text'||AS.expect==='amount'||AS.expect==='phone'){if(AS.step==='res'||AS.step==='stage'||AS.step==='fee'||AS.step==='task'||AS.step==='new'||AS.step==='phone')return asTake(v)}
  if(AS.expect==='date'){const m=v.match(/^(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?$/);if(m){let y=m[3]?+m[3]:+TODAY.slice(0,4);if(y<100)y+=2000;let dd=y+'-'+pad(+m[2])+'-'+pad(+m[1]);if(!m[3]&&dd<TODAY)dd=(y+1)+dd.slice(4);if(!isNaN(new Date(dd+'T00:00'))&&+m[2]<=12&&+m[1]<=31){if(dd<(AS.step==='res'?AS.d.hd:TODAY)){toast(t('hImpBadDate'));return}return asTake(dd,fd(dd))}}}
  asMe(v);asFind(v)}
async function asClick(el){const a=el.dataset.as,v=el.dataset.v;if(a==='ext')return;
  if(el.closest('.as-b.old')&&!['undo','ext','allOpen'].includes(a)){toast(t('asOldBtn'));return}
  const lab=el.textContent.trim();
  switch(a){
  case 'home':asMe(lab);asHome();break;
  case 'list':{asMe(lab);const l=v==='today'?cases.filter(c=>c.status==='Active'&&c.nextDate===TODAY).sort((x,y)=>(x.court||'').localeCompare(y.court||'')):resList();asSay(`<p>${esc(t('asPick'))}</p>`,l.slice(0,30).map(c=>asB(asLine(c),'case',c.id,'as-row')).join(''));break}
  case 'case':asMe(byId(v)?ctitle(byId(v)):lab);asCase(v);break;
  case 'menu':asMe(lab);if(byId(AS.cid))asCase(AS.cid,1);else asHome();break;
  case 'res':{const c=byId(AS.cid);if(!c)break;asMe(lab);AS.step='res';AS.d={hd:c.nextDate&&c.nextDate<=TODAY?c.nextDate:TODAY};asNext();break}
  case 'move':case 'stage':case 'fee':asMe(lab);AS.step=a;AS.d={};asNext();break;
  case 'task':asMe(lab);AS.step='task';AS.d={};asTaskNext();break;
  case 'task0':asMe(lab);AS.cid=null;AS.step='task';AS.d={};asTaskNext();break;
  case 'new':asMe(lab);AS.step='new';AS.cid=null;AS.d=v==='keep'?AS.d:{};asNewNext();break;
  case 'newFor':{const cl=clients.find(x=>x.id===v);if(!cl)break;asMe(lab);AS.step='new';AS.cid=null;AS.d={name:cl.name||'',phone:cl.phone||'',clientId:cl.id};asNewNext();break}
  case 'wa':{const c=byId(AS.cid);if(!c)break;asMe(lab);const ph=cphone(c);if(!ph){AS.step='phone';asSay(`<p>${esc(t('asNoPhone'))}</p>`,asB(esc(t('cancel')),'menu','','ghost'));return asAsk('phone','asPhonePh')}
    const fr=isAdmin&&c.clientId?feeRemLink(c.clientId):'';asSay(`<p>${esc(t('asWaQ'))}</p>`,(c.nextDate&&c.nextDate>=TODAY?asL('📅 '+esc(t('asWaDate')),waHear(c),'pri'):'')+(fr?asL('💰 '+esc(t('asWaFee')),fr):'')+asL('💬 '+esc(t('asWaChat')),waLink(ph,''))+asL('📞 '+esc(t('call')),'tel:'+dg(ph))+asB(esc(t('asMoreBtn')),'menu','','ghost'));break}
  case 'send':{const c=byId(AS.cid);if(!c)break;asMe(lab);AS.after='';if(!cphone(c)){AS.step='phone';AS.after='send';asSay(`<p>${esc(t('asNoPhone'))} ${esc(t('asPhonePh'))}</p>`,asB(esc(t('cancel')),'menu','','ghost'));return asAsk('phone','asPhonePh')}asSendAsk();break}
  case 'all':{asMe(lab);const n=(a,z)=>asDue(a,z).length,tm=addDays(TODAY,1);
    asSay(`<p>${esc(t('asAllQ'))}</p><p class="meta">${esc(t('asAllHelp'))}</p>`,asB(esc(t('asTom'))+' ('+n(tm,tm)+')','allK',tm+'|'+tm,'pri')+asB(esc(t('asTdy'))+' ('+n(TODAY,TODAY)+')','allK',TODAY+'|'+TODAY)+asB(esc(t('asNext7'))+' ('+n(tm,addDays(TODAY,7))+')','allK',tm+'|'+addDays(TODAY,7))+asB(esc(t('asAllUp'))+' ('+n(tm,'9999')+')','allK',tm+'|9999')+`<span class="as-pickd"><input type="date" min="${TODAY}" aria-label="${esc(t('asPickD'))}">${asB('OK','allD','','sm')}</span>`);break}
  case 'allD':{const inp=el.parentElement.querySelector('input[type=date]');if(!inp||!inp.value){if(inp){try{inp.showPicker()}catch(x){inp.focus()}}break}asMe(fd(inp.value));asAll(inp.value,inp.value);break}
  case 'allOpen':{const [a,z]=v.split('|');asAll(a,z);break}
  case 'allK':{asMe(lab);const [a,z]=v.split('|');asAll(a,z);break}
  case 'sendK':asMe(lab);asSendShow(v);break;
  case 'copy':{const x=ltrNums(AS.msg||'');try{await navigator.clipboard.writeText(x);toast(t('asCopied'))}catch(e){toast(x.slice(0,60))}break}
  case 'phone':asMe(lab);AS.step='phone';asSay(`<p>${esc(t('asPhonePh'))}</p>`);asAsk('phone','asPhonePh');break;
  case 'open':{const id=AS.cid;$('#asDlg').close();if(byId(id))detail(id);break}
  case 'edit':{const id=AS.cid;$('#asDlg').close();if(byId(id))openCase(byId(id));break}
  case 'set':asTake(v,lab);break;
  case 'date':asTake(v,v?lab:t('asNoNext'));break;
  case 'dateIn':{const inp=el.parentElement.querySelector('input[type=date]');if(!inp||!inp.value){if(inp){try{inp.showPicker()}catch(x){inp.focus()}}break}if(AS.step==='res'&&inp.value<AS.d.hd){toast(t('hImpBadDate'));break}asTake(inp.value,fd(inp.value));break}
  case 'focus':{const i=$('#asIn');i.focus();break}
  case 'save':asMe(lab);await asSave();break;
  case 'redo':{asMe(lab);const s=AS.step;const keep=s==='res'?{hd:AS.d.hd}:s==='new'?{}:{};AS.d=keep;if(s==='new')asNewNext();else if(s==='task')asTaskNext();else asNext();break}
  case 'back':asMe(lab);AS.step='';AS.d={};if(byId(AS.cid))asCase(AS.cid,1);else asHome();break;
  case 'undo':{const fn=AS.undo;AS.undo=null;UNDO=null;$('#undoBar').hidden=true;if(fn){await fn();asSay(`<p>↩ ${esc(t('undone'))}</p>`,byId(AS.cid)?asB(esc(t('asMoreBtn')),'menu',''):asB('🔎 '+esc(t('asOther')),'home',''))}else toast(t('asUndoGone'));break}
  }}
document.addEventListener('click',e=>{const el=e.target.closest('[data-as]');if(el&&el.closest('#asDlg')){e.preventDefault&&el.tagName!=='A'&&e.preventDefault();asClick(el);return}
  const o=e.target.closest('[data-a="asOpen"]');if(o&&S.key)asOpen()});
$('#asForm').addEventListener('submit',e=>{e.preventDefault();asSend()});
$('#asIn').addEventListener('input',()=>{if(AS.mic){AS.mic=0;setTimeout(asSend,250)}});
$('#asMic').addEventListener('click',e=>{const i=$('#asIn');AS.mic=0;if(!REC&&(window.SpeechRecognition||window.webkitSpeechRecognition)){i.value='';AS.mic=1}voice(i,e.currentTarget)});
}
