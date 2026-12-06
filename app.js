// Pura Vida Spanish: app logic. Content is in data.js.
{
const IV=[0,1,3,7,14,30],K="pura-vida-spanish";
let S={names:["You","Partner"],trip:"2027-04-01",slow:true,strict:"normal",sc:0,i:0,rev:false,swap:false,easy:false,who:0,deck:"all",sdeck:"all",srs:[{},{}],pron:[{},{}],updated:0};
try{const s=JSON.parse(localStorage.getItem(K)||"null");if(s)S=Object.assign(S,s);}catch(e){}
if(!S.pron)S.pron=[{},{}];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const MIC='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const sayBtn=t=>`<button class="say" data-say="${esc(t)}" aria-label="Hear: ${esc(t)}">${ICON}</button>`;
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const today=()=>ymd(new Date());
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
let tt;const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2800)};
const name=i=>S.names[i]||(i?"Partner":"You");
const byId=Object.fromEntries(P.map(p=>[p[0],p]));
// "What's new" line on the Plan tab. Change it whenever you bump VERSION in sw.js,
// so you can tell at a glance that an update has reached the phone.
const WHATS_NEW={v:"v6",date:"6 Dec 2026",text:"Fixed the Settings panel layout on phones. Settings (top right): names, trip date, slow audio, mic strictness and reset progress."};

/* ---------- saving: on this device only ---------- */
function save(){S.updated=Date.now();try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}

/* ---------- voice: the phone's own Spanish text-to-speech ---------- */
function bvoice(){try{const vs=speechSynthesis.getVoices();for(const p of["es-CR","es-MX","es-US","es-419","es-"]){const v=vs.find(v=>v.lang.replace("_","-").startsWith(p));if(v)return v}}catch(e){}return null}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
// Slow mode speaks one word at a time, with a pause after each. Android's voices barely react
// to a lower rate on its own, but a pause between words always makes the slowdown easy to hear.
// sayRun counts calls to say(): a newer call stops an older one before its next word.
// curUtt keeps the current word alive; otherwise Chrome can tidy it away and onend never fires.
const PAUSE=350;let sayRun=0,curUtt=null;
function say(t,slow){const x=t.replace(/…/g,"").split(" / ").join(". ");
 const isSlow=slow!==undefined?slow:S.slow,parts=isSlow?x.split(/\s+/).filter(Boolean):[x],run=++sayRun;
 try{const v=bvoice();speechSynthesis.cancel();
  const next=k=>{if(run!==sayRun||k>=parts.length)return;
   const u=new SpeechSynthesisUtterance(parts[k]);u.lang="es-CR";if(v)u.voice=v;else u.lang="es-ES";
   u.rate=isSlow?0.6:1;u.onend=()=>setTimeout(()=>next(k+1),PAUSE);curUtt=u;speechSynthesis.speak(u)};
  next(0)}catch(e){toast("Audio isn't available in this browser")}}

/* ---------- pronunciation checking with the browser's speech recognition ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let dicOK=!!SR,rec=null,srLang="es-CR",mic={on:false,target:null,ctx:null,buf:""};const R={};
function startMic(target,ctx){
 if(!SR)return;
 if(mic.on){try{rec.stop()}catch(e){}return}
 mic={on:true,target,ctx,buf:""};
 rec=new SR();rec.lang=srLang;rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
 rec.onresult=e=>{let fin="",mid="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin+=r[0].transcript+" ";else mid+=r[0].transcript}
  if(fin)mic.buf+=fin;document.querySelectorAll(".live").forEach(l=>l.textContent=mid?("Hearing: "+mid):"")};
 rec.onerror=e=>{const c=e.error;
  if(c==="not-allowed"||c==="service-not-allowed"){mic.target=null;dicOK=false;toast("Microphone blocked. Allow it in Chrome's site settings, or use partner check.");all()}
  else if(c==="language-not-supported"&&srLang!=="es-ES"){mic.target=null;srLang=srLang==="es-CR"?"es-MX":"es-ES";toast("Tap the mic again")}
  else if(c==="network"){mic.target=null;toast("The mic check needs an internet connection")}
  else if(c!=="no-speech"&&c!=="aborted"){mic.target=null;toast("The mic didn't work. Try again.")}};
 rec.onend=()=>{mic.on=false;paintMic();finishMic()};
 try{rec.start()}catch(e){mic.on=false;mic.target=null}
 paintMic();
}
function paintMic(){document.querySelectorAll("[data-mic]").forEach(b=>{const on=mic.on&&mic.ctx===b.dataset.mic;b.classList.toggle("on",on);b.innerHTML=MIC+(on?"Listening… tap to stop":esc(b.dataset.label||"Say it"))})}
const micBtn=(ctx,label)=>dicOK?`<button class="mic" data-mic="${ctx}" data-label="${esc(label||"Say it")}">${MIC}${esc(label||"Say it")}</button>`:"";
function finishMic(){if(!mic.target)return;const heard=mic.buf.trim(),t=mic.target,ctx=mic.ctx;mic.target=null;
 document.querySelectorAll(".live").forEach(l=>l.textContent="");
 if(!heard){toast("Didn't catch anything. Tap the mic and speak up.");return}
 const r=score(t.es,heard);R[ctx]={r,heard};
 if(t.id){const b=S.pron[S.who];b[t.id]=Math.max(b[t.id]||0,r.pct);}
 if(ctx==="rp")S.rev=true;if(ctx==="card")flip=true;save();
 if(ctx==="rp")together();else if(ctx==="card")cards();else sound();}

const NUM={"2":"dos","4":"cuatro","7":"siete","8":"ocho","10":"diez","11":"once","50":"cincuenta","60":"sesenta","100":"cien","911":"nueve uno uno","1000":"mil","8000":"ocho mil"};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/(\d)[.,](\d)/g,"$1$2").replace(/\d+/g,n=>" "+(NUM[n]||n)+" ").replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean);
function sim(a,b){if(a===b)return 1;const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return 1-p[n]/Math.max(m,n)}
// Mic strictness: how similar a heard word must be to count as green, and as amber.
// 1 means identical, 0 means nothing in common. "casa" vs "casado" is about 0.67.
const STRICT={relaxed:[.75,.45],normal:[.86,.55],strict:[.93,.65]};
function score(target,heard){
 const [okAt,closeAt]=STRICT[S.strict]||STRICT.normal;
 const toks=target.split(" / ")[0].replace(/…/g,"").split(/\s+/).filter(t=>norm(t).length);
 const H=norm(heard);let j=0,pts=0,n=0;const rank={ok:0,close:1,miss:2};
 const out=toks.map(tok=>{let worst="ok";for(const w of norm(tok)){n++;let best=0,bi=-1;
   for(let k=j;k<Math.min(H.length,j+3);k++){const s=sim(w,H[k]);if(s>best){best=s;bi=k}}
   let st="miss";if(best>=okAt){st="ok";pts+=1;j=bi+1}else if(best>=closeAt){st="close";pts+=.5;j=bi+1}
   if(rank[st]>rank[worst])worst=st}return[tok,worst]});
 return{pct:Math.round(pts/Math.max(n,1)*100),tokens:out}}
function resHTML(x){if(!x)return"";const p=x.r.pct;
 const msg=p>=90?"¡Excelente! That came across clearly.":p>=70?"Muy bien. Listen again for any amber or red words.":p>=40?"Getting there. Play it slowly and copy the rhythm.":"Not quite yet. Listen slowly, then say it in small chunks.";
 return `<div class="res"><div class="pct" style="--p:${p}"><span>${p}%</span></div><div><div class="words">${x.r.tokens.map(([w,s])=>`<span class="${s}">${esc(w)}</span>`).join(" ")}</div><div class="note">${esc(msg)} We heard: “${esc(x.heard)}”</div></div></div>`}

/* ---------- header and settings ---------- */
function header(){
 $("n0").value=S.names[0];$("n1").value=S.names[1];$("trip").value=S.trip;$("slow").checked=S.slow;
 document.querySelectorAll('[name=strict]').forEach(r=>r.checked=r.value===S.strict);
 $("resetWho").innerHTML=[0,1].map(i=>`<option value="${i}">${esc(name(i))} only</option>`).join("")+`<option value="both">Both of us</option>`;
 const [y,m,d]=S.trip.split("-").map(Number);const t=new Date();t.setHours(0,0,0,0);
 const n=Math.round((new Date(y,m-1,d)-t)/864e5);$("days").textContent=isNaN(n)?"–":Math.max(n,0);
}
const TABS=["together","sound","cards","book","plan"];
function tab(nm){
 document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===nm));
 document.querySelectorAll(".panel").forEach(p=>p.hidden=p.id!=="p-"+nm);
 if(location.hash.slice(1)!==nm)history.replaceState(null,"","#"+nm);
}
const whoChips=(id)=>{$(id).innerHTML=[0,1].map(i=>`<button data-who="${i}" aria-pressed="${i===S.who}">${esc(name(i))}</button>`).join("")};
const deckOpts=v=>`<option value="all">All topics</option>`+Object.entries(CATS).map(([k,c])=>`<option value="${k}" ${v===k?"selected":""}>${esc(c)}</option>`).join("");

/* ---------- role-play ---------- */
function together(){
 const sc=D[S.sc],ln=sc.l[S.i],trav=S.swap?1:0;
 $("scenes").innerHTML=D.map((d,k)=>`<button data-sc="${k}" aria-pressed="${k===S.sc}">${esc(d.t)}</button>`).join("");
 $("easy").checked=S.easy;
 const who=ln[0]==="A"?name(trav)+" · traveller":name(1-trav)+" · local";
 const show=S.easy||S.rev,last=S.i===sc.l.length-1;
 $("cue").innerHTML=`<div class="row" style="justify-content:space-between"><span class="who ${ln[0]}">${esc(who)}</span><span class="note">${esc(sc.w)}</span></div>
 <div class="prog"><i style="width:${(S.i+1)/sc.l.length*100}%"></i></div>
 <div class="en">${esc(ln[2])}</div>
 <div class="es">${show?esc(ln[1])+sayBtn(ln[1]):'<span class="hidden">Say it in Spanish first, then check.</span>'}</div>
 ${resHTML(R.rp)}<div class="live"></div>
 <div class="row" style="margin-top:14px">
  <button id="back" ${S.i?"":"disabled"} aria-label="Previous line">Back</button>
  ${micBtn("rp")}
  ${show?`<button class="primary" id="next">${last?"Finish scene":"Next line"}</button>`:`<button class="primary" id="reveal">Show the Spanish</button>`}
  <button id="cb">Curveball</button>
 </div>`;
 $("log").innerHTML=sc.l.slice(0,S.i).map(l=>`<div class="${l[0]}">${esc(l[1])}<small>${esc(l[2])}</small></div>`).join("")||'<span class="note">Lines you have said will appear here.</span>';
}
function curveball(){
 const c=D[S.sc].c,x=c[Math.floor(Math.random()*c.length)],loc=name(S.swap?0:1),trav=name(S.swap?1:0);
 const b=$("curve");b.classList.add("on");
 b.innerHTML=`<div class="note">${esc(loc)}, say this. ${esc(trav)}, answer as best you can.</div><div style="font-size:19px;font-weight:500;color:var(--leaf);display:flex;gap:8px;align-items:center;margin:6px 0">${esc(x[0])}${sayBtn(x[0])}</div><div class="note">${esc(x[1])}</div>`;
}
const rpTarget=()=>({es:D[S.sc].l[S.i][1]});

/* ---------- pronunciation coach ---------- */
let sPos=0,sCustom=null;
function sOrder(){const b=S.pron[S.who];return P.filter(p=>S.sdeck==="all"||p[1]===S.sdeck).map(p=>[p,b[p[0]]===undefined?-1:b[p[0]]]).sort((a,c)=>a[1]-c[1]).map(x=>x[0])}
let sList=[];
function sCurrent(){if(sCustom)return sCustom;if(!sList.length)sList=sOrder();const p=sList[sPos%sList.length];return{id:p[0],es:p[2],en:p[3],note:p[4],cat:CATS[p[1]]}}
function sound(){
 whoChips("whoSound");$("sdeck").innerHTML=deckOpts(S.sdeck);
 $("micWarn").innerHTML=dicOK===false?`<div class="warn">The automatic check needs Chrome with microphone access and an internet connection. Until then, use <b>partner check</b>: one of you says it, the other listens and judges.</div>`:"";
 const b=S.pron[S.who],pool=P.filter(p=>S.sdeck==="all"||p[1]===S.sdeck),good=pool.filter(p=>(b[p[0]]||0)>=80).length,tried=pool.filter(p=>b[p[0]]!==undefined).length;
 $("sstats").innerHTML=`<div><b>${good} / ${pool.length}</b><span>phrases at 80% or better</span></div><div><b>${tried}</b><span>phrases tried</span></div>`;
 const c=sCurrent(),best=c.id&&b[c.id]!==undefined?b[c.id]:null;
 $("drill").innerHTML=`<div class="row" style="justify-content:space-between"><span class="who">${esc(sCustom?"Sound practice":c.cat)}</span><span class="note">${esc(name(S.who))}${best!==null?" · best "+best+"%":""}</span></div>
 <span class="es">${esc(c.es)}</span><p class="en">${esc(c.en)}${c.note?" · "+esc(c.note):""}</p>
 <div class="row"><button data-slow="1">Listen slowly</button><button data-slow="0">Normal speed</button>${micBtn("drill","Say it and check")}</div>
 ${resHTML(R.drill)}<div class="live"></div>
 <div class="judge"><div class="note" style="margin-bottom:8px">Partner check: how did ${esc(name(S.who))} sound?</div>
 <div class="row"><button data-judge="100">Spot on</button><button data-judge="60">Nearly</button><button data-judge="20">Not yet</button><span style="flex:1"></span><button class="primary" id="snext">${sCustom?"Back to phrases":"Next phrase"}</button></div></div>`;
 $("tips").innerHTML=TIPS.map((t,k)=>`<div class="tip"><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p><div class="row" style="gap:6px"><b style="font-weight:500">${esc(t[2])}</b>${sayBtn(t[2])}</div><button data-tip="${k}">Practise this</button></div>`).join("");
}

/* ---------- phrase cards ---------- */
function queue(){
 const box=S.srs[S.who],t=today(),pool=P.filter(p=>S.deck==="all"||p[1]===S.deck);
 const due=pool.filter(p=>box[p[0]]&&box[p[0]].d<=t).sort((a,b)=>box[a[0]].d<box[b[0]].d?-1:1);
 const fresh=pool.filter(p=>!box[p[0]]).slice(0,10);
 return {pool,due,fresh,q:due.concat(fresh)};
}
let flip=false;
function cards(){
 whoChips("whoCards");$("deck").innerHTML=deckOpts(S.deck);
 const {pool,due,q}=queue(),box=S.srs[S.who],known=pool.filter(p=>box[p[0]]&&box[p[0]].b>=3).length;
 $("stats").innerHTML=`<div><b>${due.length}</b><span>due for review</span></div><div><b>${pool.filter(p=>!box[p[0]]).length}</b><span>not seen yet</span></div><div><b>${known} / ${pool.length}</b><span>phrases solid</span></div>`;
 $("meter").style.width=(pool.length?known/pool.length*100:0)+"%";
 const p=q[0];
 if(!p){$("card").innerHTML=`<div class="en" style="margin-top:0">All done for today, ${esc(name(S.who))}.</div><p class="note">Come back tomorrow, or pick another topic. A role-play scene is a good way to use what you've just reviewed.</p>`;return}
 $("card").innerHTML=`<div class="row" style="justify-content:space-between"><span class="who">${esc(CATS[p[1]])}</span><span class="note">${q.length} left in this session</span></div>
 <div class="en">${esc(p[3])}</div>
 <div class="es">${flip?esc(p[2])+sayBtn(p[2]):'<span class="hidden">Say it out loud, then flip.</span>'}</div>
 ${flip&&p[4]?`<p class="note" style="margin:8px 0 0">${esc(p[4])}</p>`:""}
 ${resHTML(R.card)}<div class="live"></div>
 ${flip?`<div class="rate"><button data-r="0">Again</button><button data-r="1" class="primary">Got it</button><button data-r="2">Easy</button></div>`:`<div class="row" style="margin-top:14px">${micBtn("card")}<button class="primary" id="flip">Flip card</button></div>`}`;
}
function rate(r){
 const p=queue().q[0];if(!p)return;const box=S.srs[S.who],c=box[p[0]]||{b:0};
 c.b=r===0?0:Math.min(c.b+r,IV.length-1);c.d=r===0?today():addDays(IV[c.b]);box[p[0]]=c;flip=false;delete R.card;save();cards();
}

/* ---------- phrasebook ---------- */
function book(){
 const q=$("q").value.trim().toLowerCase(),f=p=>!q||(p[2]+" "+p[3]+" "+p[4]).toLowerCase().includes(q);
 const badge=id=>[0,1].map(i=>S.pron[i][id]!==undefined?`<span class="badge" title="${esc(name(i))}'s best">${esc(name(i).slice(0,10))} ${S.pron[i][id]}%</span>`:"").join(" ");
 const html=Object.entries(CATS).map(([k,v])=>{const rows=P.filter(p=>p[1]===k&&f(p));if(!rows.length)return"";
  return `<h3 class="cat">${esc(v)}</h3>`+rows.map(p=>`<div class="ph">${sayBtn(p[2])}<div class="es">${esc(p[2])}</div><div class="en">${esc(p[3])}${p[4]?`<small>${esc(p[4])}</small>`:""}</div><div class="row" style="gap:4px;justify-content:end">${badge(p[0])}</div></div>`).join("")}).join("");
 $("book").innerHTML=html||'<p class="note">Nothing matches that. Try a shorter word.</p>';
}

/* ---------- plan ---------- */
function plan(){
 const n=Number($("days").textContent)||0,w=Math.floor(n/7);
 $("whatsNew").innerHTML=`<b>What's new · ${esc(WHATS_NEW.v)}</b> <span>${esc(WHATS_NEW.date)}</span><br>${esc(WHATS_NEW.text)}`;
 $("planIntro").textContent=`About ${w} weeks to go. Duolingo has given you vocabulary and grammar; what's missing is saying things clearly and understanding fast replies. Each phase below shifts more of the work from reading to talking.`;
 const m=new Date().getMonth();
 const ph=[
  {when:"December to January",t:"Sounds and survival phrases",now:m===11||m===0,li:["Go through every sound tip in the pronunciation coach","Get Basics and Food and drink to 80% or better","Run each role-play with Spanish shown, then once without"]},
  {when:"February",t:"Say it before you see it",now:m===1,li:["Role-plays with Spanish hidden and the mic on","The local throws at least one curveball per scene","Start the weekly Spanish-only dinner"]},
  {when:"March",t:"Improvise",now:m===2,li:["Change details in scenes: different food, places, problems","Ask each other follow-up questions in Spanish","Use normal-speed audio, not slow"]},
  {when:"April, before you fly",t:"Refresh and relax",now:m===3,li:["Phrase cards for Help and health, and Money","One run of every scene each","Accept that you'll get stuck. Pura vida."]}];
 $("phases").innerHTML=ph.map(p=>`<div class="phase ${p.now?"now":""}"><div class="when">${esc(p.when)}${p.now?" · now":""}</div><h3>${esc(p.t)}</h3><ul>${p.li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
}
function openSettings(){header();$("resetOk").value="";$("doReset").disabled=true;$("settings").showModal()}
function resetProgress(){
 const v=$("resetWho").value,who=v==="both"?[0,1]:[+v];
 who.forEach(i=>{S.srs[i]={};S.pron[i]={}});
 flip=false;delete R.card;delete R.drill;delete R.rp;sList=[];sPos=0;sCustom=null;save();all();
 $("resetOk").value="";$("doReset").disabled=true;
 toast(v==="both"?"Progress reset for both of you":"Progress reset for "+name(+v));
}
function all(){header();together();sound();cards();book();plan()}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.mic){const c=t.dataset.mic;startMic(c==="rp"?rpTarget():c==="card"?(()=>{const p=queue().q[0];return{id:p[0],es:p[2]}})():sCurrent(),c);return}
 if(t.dataset.say!==undefined){say(t.dataset.say);return}
 if(t.dataset.slow!==undefined){say(sCurrent().es,t.dataset.slow==="1");return}
 if(t.dataset.tab){tab(t.dataset.tab);return}
 if(t.dataset.sc){S.sc=+t.dataset.sc;S.i=0;S.rev=false;delete R.rp;$("curve").classList.remove("on");save();together();return}
 if(t.dataset.who){S.who=+t.dataset.who;flip=false;delete R.card;delete R.drill;sList=[];sPos=0;save();cards();sound();return}
 if(t.dataset.r){rate(+t.dataset.r);return}
 if(t.dataset.tip){const x=TIPS[+t.dataset.tip];sCustom={es:x[2],en:x[3],note:x[0]};delete R.drill;sound();$("drill").scrollIntoView({behavior:"smooth",block:"center"});return}
 if(t.dataset.judge){const c=sCurrent();if(c.id){const b=S.pron[S.who];b[c.id]=Math.max(b[c.id]||0,+t.dataset.judge);save()}toast("Noted");sound();return}
 switch(t.id){
  case"reveal":S.rev=true;together();say(D[S.sc].l[S.i][1]);break;
  case"next":delete R.rp;if(S.i<D[S.sc].l.length-1){S.i++;S.rev=false;save();together();}else{S.i=0;S.rev=false;S.swap=!S.swap;save();together();toast("Scene done. Roles swapped, go again!")}$("curve").classList.remove("on");break;
  case"back":delete R.rp;S.i=Math.max(0,S.i-1);S.rev=false;together();break;
  case"cb":curveball();break;
  case"swap":S.swap=!S.swap;save();together();break;
  case"flip":flip=true;cards();break;
  case"openSet":openSettings();break;
  case"setClose":$("settings").close();break;
  case"doReset":if($("resetOk").value.trim().toLowerCase()==="reset")resetProgress();break;
  case"snext":delete R.drill;if(sCustom)sCustom=null;else sPos++;sound();break;
 }
});
$("easy").addEventListener("change",e=>{S.easy=e.target.checked;save();together()});
$("deck").addEventListener("change",e=>{S.deck=e.target.value;flip=false;delete R.card;save();cards()});
$("sdeck").addEventListener("change",e=>{S.sdeck=e.target.value;sList=[];sPos=0;sCustom=null;delete R.drill;save();sound()});
$("q").addEventListener("input",book);
$("slow").addEventListener("change",e=>{S.slow=e.target.checked;save()});
document.querySelectorAll('[name=strict]').forEach(r=>r.addEventListener("change",e=>{S.strict=e.target.value;save()}));
$("resetOk").addEventListener("input",e=>{$("doReset").disabled=e.target.value.trim().toLowerCase()!=="reset"});
$("trip").addEventListener("change",e=>{if(e.target.value){S.trip=e.target.value;save();header();plan()}});
["n0","n1"].forEach((id,i)=>$(id).addEventListener("input",e=>{S.names[i]=e.target.value.trim();save();together();cards();sound();book()}));
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(TABS.includes(h))tab(h)});

all();
const h0=location.hash.slice(1);tab(TABS.includes(h0)?h0:"together");
}
