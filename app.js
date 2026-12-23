let me=null, authMode='login', doctorsCache=[];
const offs=[];
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const rows=s=>Object.entries(s.val()||{}).map(([id,v])=>({id,...v}));
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate=v=>v?new Date(v).toLocaleString('en-GB',{hour12:false,dateStyle:'short',timeStyle:'short'}):'';
const norm=s=>String(s??'').normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\s+/g,' ').trim().toLowerCase();
const normPhone=v=>String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d+]/g,'');
const STATUS={pending:'چاوەڕوان',confirmed:'پشتڕاستکراو',cancelled:'هەڵوەشاوە'};
const translations={
 ku:{home:'سەرەتا',doctors:'پزیشکان',services:'خزمەتگوزاری',login:'چوونەژوورەوە',signup:'خۆتۆمارکردن',eyebrow:'تەندروستی لە نزیکتردایە',heroTitle:'چاودێری تەندروستیت،<br><em>بە ئاسانی و دڵنیایی.</em>',heroText:'پزیشکی گونجاو بدۆزەرەوە، چاوپێکەوتن وەربگرە و زانیارییە تەندروستییەکانت بە شێوەیەکی پارێزراو بەڕێوەببە.',bookNow:'ئێستا چاوپێکەوتن وەربگرە ←',meetDoctors:'بینینی پزیشکان',support:'دەستڕاگەیشتن',languages:'زمان',private:'پاراستنی تایبەتی',careTeam:'تیمی پزیشکی',careCaption:'چاودێری پسپۆڕانە',easyBooking:'حجزکردنی ئاسان',yourHealth:'تەندروستیت لە پێشەوەیە',trustedCare:'چاودێری دڵنیابەخش',findCare:'چاودێری گونجاو بدۆزەرەوە',findCareSub:'بەپێی پسپۆڕی یان ناوی پزیشک بگەڕێ',search:'گەڕان',doctorsTitle:'پزیشکانی بە ئەزموون',doctorsSub:'پسپۆڕی گونجاو بۆ پێداویستییەکانت هەڵبژێرە.',refresh:'نوێکردنەوە',servicesTitle:'هەموو پێداویستییەکانت لە یەک شوێن',serviceBooking:'حجزکردنی چاوپێکەوتن',serviceBookingText:'کاتێکی گونجاو لە پزیشکی دڵخوازت حجز بکە.',serviceRecords:'تۆماری پزیشکی',serviceRecordsText:'زانیاری و تۆمارە تەندروستییەکانت بە شێوەیەکی پارێزراو.',serviceChat:'پەیوەندی',serviceChatText:'پەیوەندی لەگەڵ تیمی پزیشکی لە ناو سیستەمەکەدا.',myAppointments:'چاوپێکەوتنەکانم',doctorTools:'بەشی پزیشک',footerText:'چاودێری تەندروستی بە شێوەیەکی نوێ',bookAppointment:'حجزکردنی چاوپێکەوتن'},
 ar:{home:'الرئيسية',doctors:'الأطباء',services:'الخدمات',login:'تسجيل الدخول',signup:'إنشاء حساب',eyebrow:'الرعاية الصحية أقرب إليك',heroTitle:'اعتنِ بصحتك،<br><em>بسهولة وثقة.</em>',heroText:'اعثر على الطبيب المناسب واحجز موعدك وأدر معلوماتك الصحية بأمان.',bookNow:'احجز الآن ←',meetDoctors:'استعرض الأطباء',support:'متاحون',languages:'لغات',private:'خصوصية',careTeam:'الفريق الطبي',careCaption:'رعاية متخصصة',easyBooking:'حجز سهل',yourHealth:'صحتك أولويتنا',trustedCare:'رعاية موثوقة',findCare:'اعثر على الرعاية المناسبة',findCareSub:'ابحث حسب التخصص أو اسم الطبيب',search:'بحث',doctorsTitle:'أطباء ذوو خبرة',doctorsSub:'اختر التخصص المناسب لاحتياجاتك.',refresh:'تحديث',servicesTitle:'كل احتياجاتك في مكان واحد',serviceBooking:'حجز موعد',serviceBookingText:'احجز وقتاً مناسباً مع طبيبك المفضل.',serviceRecords:'السجل الطبي',serviceRecordsText:'معلوماتك الصحية محفوظة بأمان.',serviceChat:'التواصل',serviceChatText:'تواصل مع الفريق الطبي من داخل النظام.',myAppointments:'مواعيدي',doctorTools:'قسم الطبيب',footerText:'رعاية صحية بأسلوب جديد',bookAppointment:'حجز موعد'},
 en:{home:'Home',doctors:'Doctors',services:'Services',login:'Log in',signup:'Sign up',eyebrow:'Healthcare, closer to you',heroTitle:'Care for your health,<br><em>with ease and confidence.</em>',heroText:'Find the right doctor, book appointments and manage your health information securely.',bookNow:'Book an appointment ←',meetDoctors:'Meet our doctors',support:'Access',languages:'Languages',private:'Privacy',careTeam:'Medical team',careCaption:'Specialist care',easyBooking:'Easy booking',yourHealth:'Your health comes first',trustedCare:'Care you can trust',findCare:'Find the right care',findCareSub:'Search by specialty or doctor name',search:'Search',doctorsTitle:'Experienced doctors',doctorsSub:'Choose a specialist for your needs.',refresh:'Refresh',servicesTitle:'Everything you need in one place',serviceBooking:'Appointment booking',serviceBookingText:'Book a convenient time with your preferred doctor.',serviceRecords:'Medical records',serviceRecordsText:'Your health information, securely managed.',serviceChat:'Communication',serviceChatText:'Connect with your care team inside the platform.',myAppointments:'My appointments',doctorTools:'Doctor tools',footerText:'Healthcare in a new way',bookAppointment:'Book appointment'}
};

function toast(msg,bad=false){const t=$('#toast');t.textContent=msg;t.classList.add('show');t.classList.toggle('bad',bad);clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),3500)}
function setLanguage(lang){const t=translations[lang]||translations.ku;document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';$$('[data-i18n]').forEach(el=>{const v=t[el.dataset.i18n];if(v)el.innerHTML=v});localStorage.setItem('nexoLang',lang)}
const openModal=id=>$('#'+id).classList.remove('hidden'), closeModal=id=>{$('#'+id).classList.add('hidden');if(id==='profileModal')closeProfile()};

/* ---------- Login: phone only; signup: name + phone, checked against users/ (created by reception or by self-signup) ---------- */
function showAuth(mode){authMode=mode;
  /* login = phone only (no verification yet); the name is asked only on signup */
  const nameInput=$('#authForm [name=name]');nameInput.required=mode==='signup';nameInput.closest('label').classList.toggle('hidden',mode==='login');
  $('#authHint').textContent=mode==='login'?'تەنیا ژمارەی تەلەفۆنەکەت بنووسە':'ناو و ژمارەی تەلەفۆنەکەت بنووسە';$('#authTitle').textContent=mode==='login'?'چوونەژوورەوە':'دروستکردنی هەژمار';$('#authSubmit').textContent=mode==='login'?'چوونەژوورەوە':'خۆتۆمارکردن';$('#switchAuth').innerHTML=mode==='login'?'هەژمارت نییە؟ <a href="#" id="switchMode">خۆتۆمار بکە</a>':'هەژمارت هەیە؟ <a href="#" id="switchMode">بچۆ ژوورەوە</a>';openModal('authModal')}
$('#loginOpen').onclick=()=>showAuth('login');
$('#heroBook').onclick=()=>me?$('#doctors').scrollIntoView({behavior:'smooth'}):showAuth('login');
$('#switchAuth').onclick=e=>{if(e.target.id==='switchMode'){e.preventDefault();showAuth(authMode==='login'?'signup':'login')}};
$$('[data-close]').forEach(b=>b.onclick=()=>closeModal(b.dataset.close));$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
$('#language').value=localStorage.getItem('nexoLang')||'ku';setLanguage($('#language').value);$('#language').onchange=e=>setLanguage(e.target.value);

$('#authForm').onsubmit=async e=>{
  e.preventDefault();const f=new FormData(e.target),name=f.get('name').trim(),phone=normPhone(f.get('phone')),btn=$('#authSubmit');
  if(phone.length<7)return toast('ژمارەی تەلەفۆن دروست نییە',true);
  btn.disabled=true;
  try{
    const found=rows(await db.ref('users').orderByChild('phone').equalTo(phone).get()).filter(u=>(u.role||'patient')==='patient');
    if(authMode==='login'){
      if(found.length>1)return toast('ئەم ژمارەیە بۆ زیاتر لە نەخۆشێک تۆمار کراوە، سەردانی پێشوازی بکە.',true);
      const u=found[0];
      if(!u)return toast('ئەم ژمارەیە نەدۆزرایەوە. لە پێشوازی تۆمار بکرێ یان خۆتۆمار بکە.',true);
      loginAs(u);
    }else{
      if(found.length)return toast('ئەم ژمارەیە پێشتر تۆمار کراوە، بچۆ ژوورەوە.',true);
      const r=db.ref('users').push(),u={name,phone,role:'patient',createdBy:'self'};
      await r.set({...u,createdAt:TS()});loginAs({id:r.key,...u});
    }
  }catch(err){toast('هەڵە: '+(err.code||err.message),true)}
  btn.disabled=false;
};
function loginAs(u){me=u;localStorage.setItem('nexoPatient',u.id);closeModal('authModal');$('#authForm').reset();toast('بە سەرکەوتوویی چوویتە ژوورەوە');startSession()}
$('#logoutBtn').onclick=()=>{closeModal('profileModal');offs.splice(0).forEach(f=>f());deskChat.close();localStorage.removeItem('nexoPatient');me=null;setTab('book');renderSession();showAuth('login')};
async function resume(){const id=localStorage.getItem('nexoPatient');if(!id){showAuth('login');return}try{const s=await db.ref('users/'+id).get();if(s.exists()&&(s.val().role||'patient')==='patient'){me={id,...s.val()};startSession()}else{localStorage.removeItem('nexoPatient');showAuth('login')}}catch{}}
function renderSession(){const on=!!me;
  $('#loginOpen').classList.toggle('hidden',on);$('#logoutBtn').classList.toggle('hidden',!on);$('#greet').classList.toggle('hidden',!on);
  $('#dashboard').classList.toggle('hidden',!on);document.body.classList.toggle('app',on);
  $('#greetName').textContent=on?me.name||'':'';$('#accName').textContent=on?me.name||'':'میوان';$('#accPhone').textContent=on?me.phone||'':''}
function setTab(t){document.body.dataset.tab=t;$('#account').classList.toggle('hidden',t!=='account');$$('#tabbar button').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));window.scrollTo({top:0})}
$$('#tabbar button').forEach(b=>b.onclick=()=>{const t=b.dataset.tab;if(!me&&t!=='book'&&t!=='account')return showAuth('login');setTab(t)});
function startSession(){setTab('book');renderSession();listenAppointments();listenMeds();listenLabs();deskChat.open('reception')}

/* ---------- Doctors ---------- */
async function loadDoctors(){const box=$('#doctorList');try{doctorsCache=rows(await db.ref('doctors').get()).filter(d=>d.approved===true||d.status==='approved');renderDoctors(doctorsCache)}catch(e){box.innerHTML='<div class="empty-state">پزیشکان لەم کاتەدا بەردەست نین. پەیوەندی ئینتەرنێت و یاساکانی داتابەیس بپشکنە.</div>'}}
function renderDoctors(list){const box=$('#doctorList');if(!list.length){box.innerHTML='<div class="empty-state">هێشتا پزیشکێکی پشتڕاستکراو تۆمار نەکراوە.</div>';return}
  box.innerHTML=list.map(d=>`<article class="doc-card book-doctor" data-id="${esc(d.id)}" tabindex="0" role="button"><div class="doc-photo">${photo(d)}</div><div class="doc-text"><h3 dir="auto">${esc(d.name||'پزیشک')}</h3><p>${esc(d.specialty||'پسپۆڕی دیارینەکراو')}</p><hr><small>${esc(d.bio||'کلیک بکە بۆ وەرگرتنی چاوپێکەوتن')}</small></div></article>`).join('');
  $$('.book-doctor').forEach(b=>{b.onclick=()=>startBooking(b.dataset.id);b.onkeydown=e=>{if(e.key==='Enter')b.click()}})}
const photo=d=>String(d.photo||'').startsWith('data:image/')?`<img src="${esc(d.photo)}" alt="">`:'⚕';
$('#refreshDoctors').onclick=loadDoctors;
function searchDoctors(){const q=$('#doctorSearch').value.trim().toLowerCase();renderDoctors(doctorsCache.filter(d=>[d.name,d.specialty].join(' ').toLowerCase().includes(q)))}
$('#searchBtn').onclick=searchDoctors;$('#doctorSearch').oninput=searchDoctors;

/* ---------- Booking + my appointments ---------- */
const DAYS=['یەکشەممە','دووشەممە','سێشەممە','چوارشەممە','پێنجشەممە','هەینی','شەممە'];
const SLOTS=40;
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let prof=null,profDate='',profSlot=0,taken=new Set(),slotRef=null,slotCb=null;

async function startBooking(id){
  if(!me){showAuth('login');toast('بۆ حجزکردن سەرەتا بچۆ ژوورەوە');return}
  let d=doctorsCache.find(x=>x.id===id);if(!d)return;
  try{const s=await db.ref('doctors/'+id).get();if(s.exists())d={id,...s.val()}}catch{}
  stopSlots();prof=d;profDate='';profSlot=0;
  $('#profPhoto').innerHTML=photo(d);
  $('#profName').textContent=d.name||'پزیشک';
  $('#profInfo').textContent=`${d.specialty||'پسپۆڕی دیارینەکراو'} · ${Number(d.fee||0).toLocaleString()} IQD`;
  $('#profBio').textContent=d.bio||'';
  $('#slotArea').classList.add('hidden');$('#bookingForm').reset();
  renderDays();
  docChat.close();$('#profChat').classList.add('hidden');
  openModal('profileModal');
}
function renderDays(){
  const work=Object.values(prof.workDays||{}).map(Number);
  $('#dayList').innerHTML=Array.from({length:7},(_,i)=>{
    const d=new Date();d.setDate(d.getDate()+i);const ok=work.includes(d.getDay());
    return `<button type="button" class="day-btn" data-date="${ymd(d)}" ${ok?'':'disabled'}><b>${DAYS[d.getDay()]}</b><small dir="ltr">${d.getDate()}/${d.getMonth()+1}</small><small>${ok?'بەردەستە':'بەردەست نییە'}</small></button>`}).join('');
  $$('#dayList .day-btn').forEach(b=>b.onclick=()=>selectDay(b));
}
function selectDay(btn){
  stopSlots();profDate=btn.dataset.date;profSlot=0;
  $$('#dayList .day-btn').forEach(b=>b.classList.toggle('active',b===btn));
  $('#slotArea').classList.remove('hidden');
  $('#slotGrid').innerHTML='<p class="muted">بارکردن...</p>';updateBookBtn();
  slotRef=db.ref('appointments').orderByChild('doctorId').equalTo(prof.id);
  slotCb=slotRef.on('value',s=>{
    taken=new Set(rows(s).filter(x=>x.date===profDate&&x.status!=='cancelled'&&x.slot).map(x=>Number(x.slot)));
    if(taken.has(profSlot))profSlot=0;
    renderSlots();
  },()=>{$('#slotGrid').innerHTML='<p class="muted">نەتوانرا چاوپێکەوتنەکان بخوێندرێنەوە.</p>'});
}
function renderSlots(){
  $('#slotGrid').innerHTML=Array.from({length:SLOTS},(_,i)=>{const n=i+1,busy=taken.has(n);
    return `<button type="button" class="slot${busy?' busy':''}${n===profSlot?' active':''}" data-n="${n}" ${busy?'disabled':''}><b>${n}</b><small>${busy?'بەردەست نییە':'بەردەستە'}</small></button>`}).join('');
  $$('#slotGrid .slot').forEach(b=>b.onclick=()=>{profSlot=Number(b.dataset.n);renderSlots();openBooking()});
  updateBookBtn();
}
function updateBookBtn(){$('#bookBtn').disabled=booking||!profSlot;if(!profSlot)closeModal('bookModal')}
function openBooking(){$('#bookingForm').reset();$('#bookTitle').textContent=`ژمارە ${profSlot}`;openModal('bookModal')}
function stopSlots(){if(slotRef)slotRef.off('value',slotCb);slotRef=null;taken=new Set()}
function closeProfile(){stopSlots();docChat.close();$('#profChat').classList.add('hidden')}

let booking=false;
$('#bookingForm').onsubmit=async e=>{e.preventDefault();if(booking||!me||!prof||!profDate||!profSlot)return;booking=true;
  const f=e.target,n=profSlot,btn=$('#bookBtn');btn.disabled=true;
  const data={patientId:me.id,patientName:me.name||'',doctorId:prof.id,doctorName:prof.name||'پزیشک',date:profDate,slot:n,time:'ژمارە '+n,reason:new FormData(f).get('reason'),status:'confirmed',createdAt:TS()};
  try{
    /* one active number per patient for each doctor */
    const today=ymd(new Date()),mine=rows(await db.ref('appointments').orderByChild('patientId').equalTo(me.id).get());
    const has=mine.find(a=>a.doctorId===data.doctorId&&a.status!=='cancelled'&&!a.note&&(a.date||'')>=today);
    if(has){toast(`تۆ پێشتر لای ئەم دکتۆرە سەرەت هەیە (${has.date} · ${has.time})`,true);closeModal('bookModal');booking=false;updateBookBtn();return}
    /* one fixed key per doctor+day+number, so two patients cannot take the same one */
    const ref=db.ref(`appointments/${prof.id}_${profDate}_${n}`),old=(await ref.get()).val();
    if(old&&old.status==='cancelled')await db.ref('appointments').push(old);
    const r=await ref.transaction(cur=>(!cur||cur.status==='cancelled')?data:undefined,undefined,false);
    if(!r.committed){toast('ئەم ژمارەیە ئێستا گیرا، یەکێکی تر هەڵبژێرە',true)}
    else{f.reset();profSlot=0;renderSlots();toast(`چاوپێکەوتنی ژمارە ${n} حجز کرا`)}
  }catch(err){toast('حجزکردن سەرکەوتوو نەبوو: '+err.message,true)}
  booking=false;updateBookBtn()};
function listenAppointments(){const r=db.ref('appointments').orderByChild('patientId').equalTo(me.id),box=$('#appointmentList');
  const cb=r.on('value',s=>{const l=rows(s).sort((a,b)=>((b.date||'')+(b.time||'')).localeCompare((a.date||'')+(a.time||'')));
    const today=ymd(new Date()),past=l.filter(a=>(a.date||'')<today||a.status==='cancelled'||a.note),next=l.filter(a=>!past.includes(a));
    $('#historyList').innerHTML=past.length?past.map(a=>`<div class="appointment-row"><div><b>${esc(a.doctorName||'پزیشک')}</b><small>${esc(a.date||'')} · ${esc(a.time||'')}</small><small>هۆکار: ${esc(a.reason||'—')}</small><p class="note">تێبینی پزیشک: ${esc(a.note||'هێشتا نەنووسراوە')}</p></div>${a.status==='cancelled'?'<span class="status cancelled">هەڵوەشاوە</span>':''}</div>`).join(''):'<p class="muted">هیچ سەردانێکی پێشوو نییە.</p>';
    box.innerHTML=next.length?next.map(a=>`<div class="appointment-row"><div><b>${esc(a.doctorName||'پزیشک')}</b><small>${esc(a.date||'')} · ${esc(a.time||'')}</small><small>${esc(a.reason||'')}</small></div><span class="status ${esc(a.status||'pending')}">${esc(STATUS[a.status||'pending']||a.status)}</span>${a.status!=='cancelled'?`<button class="mini-btn" data-cancel="${esc(a.id)}">هەڵوەشاندنەوە</button>`:''}</div>`).join(''):'<p class="muted">هیچ چاوپێکەوتنێک تۆمار نەکراوە.</p>';
    $$('[data-cancel]',box).forEach(b=>b.onclick=async()=>{if(!confirm('ئەم چاوپێکەوتنە هەڵبوەشێنرێتەوە؟'))return;try{await db.ref('appointments/'+b.dataset.cancel).update({status:'cancelled'});toast('چاوپێکەوتنەکە هەڵوەشێنرایەوە')}catch(e){toast(e.message,true)}})},
    err=>{box.innerHTML='<p class="muted">نەتوانرا چاوپێکەوتنەکان بخوێندرێنەوە.</p>'});
  offs.push(()=>r.off('value',cb))}

/* ---------- Medicines & lab results (written by pharmacy / lab staff) ---------- */
function listenMeds(){const r=db.ref('medicines/'+me.id),box=$('#medList');
  const cb=r.on('value',s=>{const l=rows(s).sort((a,b)=>(b.at||0)-(a.at||0));box.innerHTML=l.length?l.map(m=>`<div class="appointment-row"><div><b>${esc(m.name)}</b><small>${esc(m.usage)}</small><small>${esc(fmtDate(m.at))}</small></div></div>`).join(''):'<p class="muted">هیچ دەرمانێک نییە.</p>'});
  offs.push(()=>r.off('value',cb))}
function listenLabs(){const r=db.ref('labResults/'+me.id),box=$('#labGrid');
  const cb=r.on('value',s=>{const l=rows(s).sort((a,b)=>(b.at||0)-(a.at||0));box.innerHTML=l.length?l.map(x=>`<div class="lab-card"><img class="lab-img" src="${esc(x.image)}" alt="${esc(x.title)}"><b>${esc(x.title)}</b><small>${esc(fmtDate(x.at))}</small></div>`).join(''):'<p class="muted">هیچ فەحسێک نییە.</p>'});
  offs.push(()=>r.off('value',cb))}
document.addEventListener('click',e=>{const i=e.target.closest('.lab-img');if(i){$('#imgBig').src=i.src;openModal('imgModal')}});

/* ---------- Chats: chats/<doctorId or 'reception'>/<patientId> ---------- */
function makeChat(box){
  box.innerHTML='<div class="chat-pane"><div class="msgs"></div><form class="send"><input placeholder="نامەیەک بنووسە..." maxlength="1000" autocomplete="off"><button class="btn btn-primary">ناردن</button></form></div>';
  const list=$('.msgs',box),form=$('form',box),input=$('input',box);let ref=null,cb=null,key='';
  const close=()=>{if(ref)ref.off('child_added',cb);ref=null;key='';list.innerHTML=''};
  form.onsubmit=async e=>{e.preventDefault();const text=input.value.trim();if(!text||!key||!me)return;input.value='';const base=db.ref(`chats/${key}/${me.id}`);
    try{await base.child('messages').push({from:'patient',text,at:TS()});await base.update({patientName:me.name||'',patientId:me.id,doctorId:key,lastText:text,lastAt:TS()})}catch(err){toast('نەنێردرا: '+err.message,true)}};
  return{close,open(k){close();key=k;ref=db.ref(`chats/${k}/${me.id}/messages`).limitToLast(100);
    cb=ref.on('child_added',s=>{const m=s.val();list.insertAdjacentHTML('beforeend',`<div class="msg ${m.from==='patient'?'me':''}">${esc(m.text)}<small>${esc(fmtDate(m.at))}</small></div>`);list.scrollTop=list.scrollHeight})}};
}
const deskChat=makeChat($('#deskChat')),docChat=makeChat($('#profChat'));
$('#profChatBtn').onclick=()=>{const hidden=$('#profChat').classList.toggle('hidden');if(hidden)docChat.close();else docChat.open(prof.id)};

/* ---------- Screen colour (mixed with black so the light text stays readable) ---------- */
function setTheme(hex){
  const root=document.documentElement.style;
  if(hex){const n=parseInt(hex.slice(1),16),c='#'+[16,8,0].map(s=>Math.round((n>>s&255)*.45).toString(16).padStart(2,'0')).join('');root.setProperty('--bg',c);$('#themeColor').value=hex;localStorage.setItem('nexoTheme',hex)}
  else{root.removeProperty('--bg');$('#themeColor').value='#0a2335';localStorage.removeItem('nexoTheme')}
  document.body.classList.toggle('themed',!!hex);$('#themeReset').classList.toggle('hidden',!hex);
}
$('#themeColor').oninput=e=>setTheme(e.target.value);$('#themeReset').onclick=()=>setTheme('');
setTheme(localStorage.getItem('nexoTheme'));

$('#menuBtn').onclick=()=>document.querySelector('.topbar nav').classList.toggle('nav-open');
setTab('book');renderSession();loadDoctors();resume();
