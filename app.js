const content={crew:{label:'FOR THE CREW',title:'Your next job<br>starts here.',description:"Your next credit starts with your next job. FilmMeet is being built to help you discover crew openings, connect with production teams, and put your experience in front of the people hiring.",features:[['Get in front of the people hiring','Show production teams your skills, credits, and portfolio so they can see what you bring to their next project.'],['Find your next crew job','Explore crew openings across film, television, commercials, and digital production—all in one place.'],['Turn connections into your next call','Meet the producers and crew who could bring you onto your next set—and the one after that.']]},production:{label:'FOR PRODUCTION',title:'The right people.<br>For your next production.',description:"From the first call to the final wrap, your crew makes the difference. FilmMeet is being built to help production teams find professionals who fit the work.",features:[['Find the skills your project needs','Explore professional crew profiles by role, experience, and location.'],['Put the opportunity in the right place','Share crew positions with a community built around production work.'],['Build your network for the next one','Keep discovering collaborators beyond your existing contacts.']]},investors:{label:'FOR INVESTORS',title:'A connected industry.<br>A bigger possibility.',description:'FilmMeet is building a dedicated hiring and professional networking platform for the people behind film, television, commercial, and digital production.',features:[['A fragmented process','Crew hiring often lives across text threads, social groups, spreadsheets, and word of mouth.'],['One focused platform','Bring searchable professional profiles, crew jobs, and industry connections together.'],['A city-first approach','Launch first in Los Angeles and New York City, connect their independent production communities, and build toward expansion.']]}};
const tabs=[...document.querySelectorAll('[role="tab"]')];
function selectTab(tab){const c=content[tab.dataset.audience];tabs.forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1});document.getElementById('audience-panel').setAttribute('aria-labelledby',tab.id);document.getElementById('panel-label').textContent=c.label;document.getElementById('panel-title').innerHTML=c.title;document.getElementById('panel-description').textContent=c.description;document.getElementById('panel-features').innerHTML=c.features.map(([title,description],i)=>`<article><span>0${i+1}</span><div><h4>${title}</h4><p>${description}</p></div></article>`).join('');}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();selectTab(tabs[next]);tabs[next].focus();});});

const heroVideo=document.getElementById('hero-video');
if(heroVideo){
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  heroVideo.muted=true;
  const applyMotionPreference=()=>{
    heroVideo.autoplay=!reducedMotion.matches;
    if(reducedMotion.matches){heroVideo.pause();}
    else{heroVideo.play().catch(()=>{});}
  };
  reducedMotion.addEventListener('change',applyMotionPreference);
  applyMotionPreference();
}

// Add the demo URL here when it is ready.
const FILMMEET_DEMO_URL = './demo/';
const investorDemo = document.getElementById('investor-demo');
if (investorDemo && FILMMEET_DEMO_URL) {
  investorDemo.disabled = false;
  investorDemo.addEventListener('click', () => { window.location.href = FILMMEET_DEMO_URL; });
}

const demoNav=document.getElementById('header-demo');
const scrollPadding=30;
const prefersReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('header nav a[href^="#"]').forEach(link=>{
 link.addEventListener('click',event=>{
  const hash=link.getAttribute('href');
  const target=hash&&document.querySelector(hash);
  if(!target)return;
  event.preventDefault();
  if(link===demoNav)selectTab(document.getElementById('tab-investors'));
  const behavior=prefersReducedMotion.matches?'auto':'smooth';
  const scrollToTarget=b=>{
   const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
   const top=Math.min(maxScroll,Math.max(0,Math.round(target.getBoundingClientRect().top+window.scrollY-scrollPadding)));
   window.scrollTo({top,behavior:b});
   return top;
  };
  scrollToTarget(behavior);
  if(location.hash!==hash)history.pushState(null,'',hash);
  let settled=false;
  const correctIfShifted=()=>{
   if(settled)return;
   settled=true;
   window.removeEventListener('scrollend',correctIfShifted);
   const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
   const drift=target.getBoundingClientRect().top-scrollPadding;
   if(Math.abs(drift)>8&&!(window.scrollY>=maxScroll-2&&drift>0)){
    scrollToTarget('auto');
   }
  };
  if('onscrollend' in window)window.addEventListener('scrollend',correctIfShifted,{once:true});
  window.setTimeout(correctIfShifted,1200);
 });
});
const CONTEST_SUBMISSIONS_ENDPOINT='https://script.google.com/macros/s/AKfycbwMsEoT_YYy2L4-V9eW2ccX_DejIxwylmuFRgoS5WBjBsbpcA1TrLBi6cOhKHizdHWUzw/exec';
const form=document.getElementById('contest-form');
const newSubmissionId=()=>crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,'0')).join('');
let submissionId=newSubmissionId();

document.getElementById('open-contest-rules')?.addEventListener('click',()=>{
  const details=document.querySelector('#contest-rules details');
  if(details)details.open=true;
});

if(form){
  const TEXT_LIMIT=1000;
  const MAX_RUNTIME_SEC=1800;
  const EMAIL_DOMAINS=['gmail.com','icloud.com','yahoo.com','outlook.com','hotmail.com','proton.me','protonmail.com','me.com','mac.com','aol.com','live.com','msn.com'];
  const EMAIL_TYPOS={
    'gmial.com':'gmail.com','gmal.com':'gmail.com','gmil.com':'gmail.com','gmai.com':'gmail.com','gmaill.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gmail.cm':'gmail.com','gnail.com':'gmail.com',
    'yaho.com':'yahoo.com','yahooo.com':'yahoo.com','yhoo.com':'yahoo.com','yahoo.con':'yahoo.com','yahoo.co':'yahoo.com',
    'hotmal.com':'hotmail.com','hotmial.com':'hotmail.com','hotmail.con':'hotmail.com','hotmaill.com':'hotmail.com',
    'outlok.com':'outlook.com','outllok.com':'outlook.com','outlook.con':'outlook.com','outloo.com':'outlook.com',
    'iclod.com':'icloud.com','icoud.com':'icloud.com','icloud.con':'icloud.com','iclould.com':'icloud.com',
    'protonmal.com':'protonmail.com','protonmail.con':'protonmail.com'
  };
  const POPULAR_CITIES=[
    'Los Angeles, California, United States',
    'New York, New York, United States',
    'London, England, United Kingdom',
    'Toronto, Ontario, Canada',
    'Vancouver, British Columbia, Canada',
    'Atlanta, Georgia, United States',
    'Burbank, California, United States',
    'Chicago, Illinois, United States',
    'Austin, Texas, United States',
    'New Orleans, Louisiana, United States',
    'San Francisco, California, United States',
    'Seattle, Washington, United States',
    'Boston, Massachusetts, United States',
    'Miami, Florida, United States',
    'Montreal, Quebec, Canada',
    'Berlin, Berlin, Germany',
    'Paris, Île-de-France, France',
    'Rome, Lazio, Italy',
    'Madrid, Madrid, Spain',
    'Dublin, Leinster, Ireland',
    'Amsterdam, North Holland, Netherlands',
    'Prague, Prague, Czechia',
    'Tokyo, Tokyo, Japan',
    'Seoul, Seoul, South Korea',
    'Sydney, New South Wales, Australia',
    'Melbourne, Victoria, Australia',
    'Mexico City, Mexico City, Mexico',
    'Mumbai, Maharashtra, India'
  ];

  const submitBtn=document.getElementById('contest-submit-btn');
  const statusEl=document.getElementById('form-status');
  const summaryEl=document.getElementById('form-error-summary');
  const fields={
    name:document.getElementById('field-name'),
    email:document.getElementById('field-email'),
    instagram:document.getElementById('field-instagram'),
    title:document.getElementById('field-title'),
    director:document.getElementById('field-director'),
    runtimeMin:document.getElementById('runtime-min'),
    runtimeSec:document.getElementById('runtime-sec'),
    runtimeValue:document.getElementById('runtime-value'),
    runtimeReadout:document.getElementById('runtime-readout'),
    location:document.getElementById('field-location'),
    url:document.getElementById('field-url'),
    password:document.getElementById('field-password'),
    synopsis:document.getElementById('field-synopsis'),
    notes:document.getElementById('field-notes'),
    rules:document.getElementById('field-rules'),
    permission:document.getElementById('field-permission'),
    contact:document.getElementById('field-contact')
  };
  const emailList=document.getElementById('email-list');
  const locationList=document.getElementById('location-list');
  const urlCheckEl=document.getElementById('url-check');
  const rtButtons=Array.from(form.querySelectorAll('.rt-step'));

  const fieldLabels={
    name:'Your name',
    email:'Email address',
    title:'Film title',
    director:'Director’s name',
    runtime:'Runtime (MM:SS)',
    url:'Viewing link',
    synopsis:'Short synopsis',
    notes:'Crew / additional notes',
    rules:'Contest rules confirmation',
    permission:'Submission authorization',
    contact:'Contact permission'
  };

  const getWrap=key=>form.querySelector(`[data-field="${key}"]`);
  const getMsg=key=>document.getElementById(`msg-${key}`);
  const getFocusTarget=key=>{
    if(key==='runtime')return fields.runtimeMin;
    return fields[key]||null;
  };

  function setMsg(key,state,text,fix){
    const wrap=getWrap(key);
    const msgEl=getMsg(key);
    if(wrap){
      wrap.classList.toggle('is-invalid',state==='error');
      wrap.classList.toggle('is-valid',state==='ok');
    }
    if(msgEl){
      msgEl.className=`field-msg${wrap&&wrap.classList.contains('form-check')?' check-msg':''}${state?' is-'+state:''}`;
      msgEl.replaceChildren();
      if(text){
        const span=document.createElement('span');
        span.textContent=text;
        msgEl.appendChild(span);
      }
      if(fix&&typeof fix.onClick==='function'){
        const chip=document.createElement('button');
        chip.type='button';
        chip.className='fix-chip';
        chip.textContent=fix.label;
        chip.addEventListener('click',fix.onClick);
        msgEl.appendChild(chip);
      }
    }
    return state!=='error';
  }

  function setUrlCheck(state,text,fix){
    if(!urlCheckEl)return;
    urlCheckEl.className=`url-check${state?' is-'+state:''}`;
    urlCheckEl.replaceChildren();
    if(text){
      const span=document.createElement('span');
      span.textContent=text;
      urlCheckEl.appendChild(span);
    }
    if(fix&&typeof fix.onClick==='function'){
      const chip=document.createElement('button');
      chip.type='button';
      chip.className='fix-chip';
      chip.textContent=fix.label;
      chip.addEventListener('click',fix.onClick);
      urlCheckEl.appendChild(chip);
    }
  }

  // --- Email validation & domain autocomplete ---
  let emailActiveIdx=-1;
  let emailItems=[];

  function hideEmailList(){
    emailActiveIdx=-1;
    emailItems=[];
    if(emailList)emailList.hidden=true;
    if(fields.email)fields.email.setAttribute('aria-expanded','false');
  }

  function renderEmailSuggestions(){
    if(!fields.email||!emailList)return;
    const raw=fields.email.value.trim();
    const at=raw.indexOf('@');
    if(at<=0||raw.includes(' ')){hideEmailList();return;}
    const local=raw.slice(0,at);
    const typedDomain=raw.slice(at+1).toLowerCase();
    const matches=EMAIL_DOMAINS.filter(d=>!typedDomain||(d.startsWith(typedDomain)&&d!==typedDomain)).slice(0,6);
    if(!matches.length){hideEmailList();return;}
    emailItems=matches.map(d=>`${local}@${d}`);
    emailActiveIdx=-1;
    emailList.replaceChildren(...emailItems.map((addr,idx)=>{
      const li=document.createElement('li');
      li.className='ac-item';
      li.setAttribute('role','option');
      li.dataset.idx=String(idx);
      const main=document.createElement('span');
      main.textContent=addr;
      const meta=document.createElement('span');
      meta.className='ac-meta';
      meta.textContent='Tab / Click';
      li.append(main,meta);
      li.addEventListener('mousedown',ev=>{
        ev.preventDefault();
        fields.email.value=addr;
        hideEmailList();
        validateEmail(true);
      });
      return li;
    }));
    emailList.hidden=false;
    fields.email.setAttribute('aria-expanded','true');
  }

  function highlightEmailItem(idx){
    const rows=emailList?Array.from(emailList.children):[];
    rows.forEach((r,i)=>r.classList.toggle('active',i===idx));
  }

  function validateEmail(forceShow){
    const raw=fields.email.value;
    const val=raw.trim();
    if(!val){
      if(!forceShow)return setMsg('email','','');
      return setMsg('email','error','Enter your email address so we can send your confirmation letter.');
    }
    if(/\s/.test(val)){
      const cleaned=val.replace(/\s+/g,'');
      return setMsg('email','error','Email addresses cannot contain spaces.',{
        label:'Remove spaces',
        onClick:()=>{fields.email.value=cleaned;validateEmail(true);fields.email.focus();}
      });
    }
    const atCount=(val.match(/@/g)||[]).length;
    if(atCount===0){
      return setMsg('email','error','Include an @ and domain (for example, name@gmail.com).');
    }
    if(atCount>1){
      return setMsg('email','error','Email addresses can only have one @ symbol.');
    }
    const [local,domain]=val.split('@');
    if(!local){
      return setMsg('email','error','Add your username before the @ symbol (for example, alex@gmail.com).');
    }
    if(!domain||!domain.includes('.')){
      return setMsg('email','error','Add the full domain after @ (for example, gmail.com).');
    }
    const domainParts=domain.split('.');
    const tld=domainParts[domainParts.length-1];
    if(domainParts.some(p=>!p)||!/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/.test(domain)||tld.length<2){
      return setMsg('email','error','That domain looks incomplete — check for missing letters or extra dots.');
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)){
      return setMsg('email','error','Please enter a valid email address (for example, you@domain.com).');
    }
    const lowerDomain=domain.toLowerCase();
    const typoFix=EMAIL_TYPOS[lowerDomain];
    if(typoFix){
      const suggested=`${local}@${typoFix}`;
      return setMsg('email','warn',`Did you mean ${suggested}?`,{
        label:`Use ${suggested}`,
        onClick:()=>{fields.email.value=suggested;hideEmailList();validateEmail(true);fields.email.focus();}
      });
    }
    return setMsg('email','ok','Email format verified.');
  }

  if(fields.email){
    fields.email.addEventListener('input',()=>{
      renderEmailSuggestions();
      if(fields.email.value.trim())validateEmail(false);else setMsg('email','','');
    });
    fields.email.addEventListener('blur',()=>{
      fields.email.value=fields.email.value.trim();
      setTimeout(hideEmailList,120);
      if(fields.email.value)validateEmail(true);
    });
    fields.email.addEventListener('keydown',ev=>{
      if(emailList.hidden||!emailItems.length)return;
      if(ev.key==='ArrowDown'){
        ev.preventDefault();
        emailActiveIdx=(emailActiveIdx+1)%emailItems.length;
        highlightEmailItem(emailActiveIdx);
      }else if(ev.key==='ArrowUp'){
        ev.preventDefault();
        emailActiveIdx=emailActiveIdx<=0?emailItems.length-1:emailActiveIdx-1;
        highlightEmailItem(emailActiveIdx);
      }else if(ev.key==='Enter'||ev.key==='Tab'){
        const pick=emailActiveIdx>=0?emailItems[emailActiveIdx]:(ev.key==='Tab'?emailItems[0]:null);
        if(pick){
          if(ev.key==='Enter')ev.preventDefault();
          fields.email.value=pick;
          hideEmailList();
          validateEmail(true);
        }
      }else if(ev.key==='Escape'){
        hideEmailList();
      }
    });
  }

  // --- Instagram helper ---
  if(fields.instagram){
    fields.instagram.addEventListener('blur',()=>{
      const raw=fields.instagram.value.trim();
      if(!raw){setMsg('instagram','','');return;}
      const m=raw.match(/instagram\.com\/([^/?#]+)/i);
      if(m&&m[1]){
        const handle=`@${m[1].replace(/^@/,'')}`;
        setMsg('instagram','info',`Tip: use your handle ${handle} instead of the full URL.`,{
          label:`Use ${handle}`,
          onClick:()=>{fields.instagram.value=handle;setMsg('instagram','','');}
        });
      }else{
        setMsg('instagram','','');
      }
    });
  }

  // --- Runtime MM:SS stepper & hidden decimal sync ---
  const pad2=n=>String(n).padStart(2,'0');
  const parsePart=val=>{
    if(val===''||val==null)return null;
    if(!/^\d+$/.test(String(val).trim()))return NaN;
    return parseInt(String(val).trim(),10);
  };

  function syncRuntimeFromInputs(options={}){
    const {pad=false,forceShow=false}=options;
    const minStr=fields.runtimeMin.value.trim();
    const secStr=fields.runtimeSec.value.trim();
    if(!minStr&&!secStr){
      fields.runtimeValue.value='';
      if(fields.runtimeReadout)fields.runtimeReadout.textContent='';
      updateRuntimeButtons(null);
      if(!forceShow)return setMsg('runtime','','');
      return setMsg('runtime','error','Enter your film runtime in MM:SS format (00:01 to 30:00).');
    }
    const mins=minStr===''?0:parsePart(minStr);
    const secs=secStr===''?0:parsePart(secStr);
    if(Number.isNaN(mins)||Number.isNaN(secs)){
      fields.runtimeValue.value='';
      if(fields.runtimeReadout)fields.runtimeReadout.textContent='';
      return setMsg('runtime','error','Use numbers only for minutes and seconds (MM:SS).');
    }
    if(pad){
      fields.runtimeMin.value=pad2(mins);
      fields.runtimeSec.value=pad2(secs);
    }
    if(secs>=60){
      const extraMin=Math.floor(secs/60);
      const normTotal=Math.min(MAX_RUNTIME_SEC,(mins+extraMin)*60+(secs%60));
      const nm=Math.floor(normTotal/60);
      const ns=normTotal%60;
      fields.runtimeValue.value='';
      if(fields.runtimeReadout)fields.runtimeReadout.textContent='';
      return setMsg('runtime','error','Seconds must be 00–59.',{
        label:`Convert to ${pad2(nm)}:${pad2(ns)}`,
        onClick:()=>setRuntimeTotal(normTotal,true)
      });
    }
    const total=mins*60+secs;
    if(total<=0){
      fields.runtimeValue.value='';
      if(fields.runtimeReadout)fields.runtimeReadout.textContent='0 min 00 sec';
      updateRuntimeButtons(0);
      return setMsg('runtime','error','Runtime must be at least 00:01.');
    }
    if(total>MAX_RUNTIME_SEC){
      fields.runtimeValue.value='';
      if(fields.runtimeReadout)fields.runtimeReadout.textContent=`${mins} min ${pad2(secs)} sec`;
      updateRuntimeButtons(total);
      return setMsg('runtime','error','Contest films must be 30:00 or under (including credits).',{
        label:'Set to 30:00',
        onClick:()=>setRuntimeTotal(MAX_RUNTIME_SEC,true)
      });
    }
    const decimal=Math.max(0.01,total/60).toFixed(2);
    fields.runtimeValue.value=decimal;
    if(fields.runtimeReadout){
      const parts=[];
      if(mins>0)parts.push(`${mins} min`);
      parts.push(`${secs} sec`);
      fields.runtimeReadout.textContent=parts.join(' ');
    }
    updateRuntimeButtons(total);
    if(forceShow||total>0)return setMsg('runtime','ok',`Recorded as ${pad2(mins)}:${pad2(secs)}.`);
    return true;
  }

  function updateRuntimeButtons(total){
    rtButtons.forEach(btn=>{
      const dir=Number(btn.dataset.dir);
      if(total===null){btn.disabled=false;return;}
      btn.disabled=(dir>0&&total>=MAX_RUNTIME_SEC)||(dir<0&&total<=1);
    });
  }

  function setRuntimeTotal(totalSec,validateNow=true){
    const clamped=Math.max(1,Math.min(MAX_RUNTIME_SEC,totalSec));
    const mins=Math.floor(clamped/60);
    const secs=clamped%60;
    fields.runtimeMin.value=pad2(mins);
    fields.runtimeSec.value=pad2(secs);
    if(validateNow)syncRuntimeFromInputs({pad:true,forceShow:true});
  }

  function stepRuntime(unit,dir){
    const hasVal=fields.runtimeMin.value.trim()!==''||fields.runtimeSec.value.trim()!=='';
    if(!hasVal){
      if(dir>0)return setRuntimeTotal(unit==='min'?60:1,true);
      return setRuntimeTotal(1,true);
    }
    const curMin=Math.max(0,parseInt(fields.runtimeMin.value.replace(/\D/g,'')||'0',10));
    const curSec=Math.max(0,parseInt(fields.runtimeSec.value.replace(/\D/g,'')||'0',10));
    const curTotal=curMin*60+curSec;
    const step=unit==='min'?60*dir:dir;
    setRuntimeTotal(curTotal+step,true);
  }

  rtButtons.forEach(btn=>{
    btn.addEventListener('click',()=>{
      stepRuntime(btn.dataset.unit,Number(btn.dataset.dir));
    });
  });

  function handleRuntimePaste(ev){
    const text=(ev.clipboardData||window.clipboardData)?.getData('text')||'';
    const m=text.trim().match(/^(\d{1,2})\s*[:.]\s*(\d{1,2})$/);
    if(m){
      ev.preventDefault();
      fields.runtimeMin.value=m[1];
      fields.runtimeSec.value=m[2];
      syncRuntimeFromInputs({pad:true,forceShow:true});
    }
  }

  [fields.runtimeMin,fields.runtimeSec].forEach((input,idx)=>{
    if(!input)return;
    input.addEventListener('input',()=>{
      const cleaned=input.value.replace(/\D/g,'').slice(0,2);
      if(input.value!==cleaned)input.value=cleaned;
      if(idx===0&&cleaned.length===2&&document.activeElement===input){
        fields.runtimeSec.focus();
        fields.runtimeSec.select();
      }
      syncRuntimeFromInputs({pad:false,forceShow:false});
    });
    input.addEventListener('blur',()=>{
      if(fields.runtimeMin.value.trim()||fields.runtimeSec.value.trim()){
        syncRuntimeFromInputs({pad:true,forceShow:true});
      }
    });
    input.addEventListener('paste',handleRuntimePaste);
    input.addEventListener('keydown',ev=>{
      const unit=idx===0?'min':'sec';
      if(ev.key==='ArrowUp'){ev.preventDefault();stepRuntime(unit,1);}
      else if(ev.key==='ArrowDown'){ev.preventDefault();stepRuntime(unit,-1);}
      else if((ev.key===':'||ev.key==='ArrowRight')&&idx===0&&input.selectionStart===input.value.length){
        ev.preventDefault();fields.runtimeSec.focus();fields.runtimeSec.select();
      }else if((ev.key==='ArrowLeft'||(ev.key==='Backspace'&&input.value===''))&&idx===1&&input.selectionStart===0){
        ev.preventDefault();fields.runtimeMin.focus();
      }
    });
  });

  // --- City / Country autocomplete (local hubs + Open-Meteo Geocoding) ---
  let locActiveIdx=-1;
  let locItems=[];
  let locTimer=null;
  let locAbort=null;
  const locCache=new Map();

  function hideLocList(){
    locActiveIdx=-1;
    locItems=[];
    if(locationList)locationList.hidden=true;
    if(fields.location)fields.location.setAttribute('aria-expanded','false');
  }

  function renderLocList(items){
    if(!locationList||!fields.location)return;
    locItems=items;
    locActiveIdx=-1;
    if(!items.length){hideLocList();return;}
    locationList.replaceChildren(...items.map((item,idx)=>{
      const li=document.createElement('li');
      li.className='ac-item';
      li.setAttribute('role','option');
      li.dataset.idx=String(idx);
      const main=document.createElement('span');
      main.textContent=item.label;
      const meta=document.createElement('span');
      meta.className='ac-meta';
      meta.textContent=item.source||'Location';
      li.append(main,meta);
      li.addEventListener('mousedown',ev=>{
        ev.preventDefault();
        fields.location.value=item.label;
        hideLocList();
        setMsg('location','ok','');
      });
      return li;
    }));
    locationList.hidden=false;
    fields.location.setAttribute('aria-expanded','true');
  }

  function highlightLocItem(idx){
    const rows=locationList?Array.from(locationList.children):[];
    rows.forEach((r,i)=>r.classList.toggle('active',i===idx));
  }

  async function lookupLocations(query){
    const q=query.trim();
    if(q.length<2){hideLocList();return;}
    const lower=q.toLowerCase();
    const localMatches=POPULAR_CITIES
      .filter(c=>c.toLowerCase().includes(lower))
      .slice(0,4)
      .map(label=>({label,source:'Popular hub'}));

    if(localMatches.length&&document.activeElement===fields.location){
      renderLocList(localMatches);
    }

    if(locCache.has(lower)){
      if(document.activeElement===fields.location)renderLocList(locCache.get(lower));
      return;
    }

    clearTimeout(locTimer);
    if(locAbort)locAbort.abort();
    locTimer=setTimeout(async()=>{
      locAbort=new AbortController();
      try{
        const resp=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`,{signal:locAbort.signal});
        if(!resp.ok)return;
        const json=await resp.json();
        const remote=(json.results||[]).map(r=>{
          const parts=[r.name];
          if(r.admin1&&r.admin1!==r.name)parts.push(r.admin1);
          if(r.country)parts.push(r.country);
          return {label:parts.join(', '),source:r.country_code||'City'};
        });
        const seen=new Set();
        const merged=[];
        [...localMatches,...remote].forEach(it=>{
          const key=it.label.toLowerCase();
          if(!seen.has(key)){seen.add(key);merged.push(it);}
        });
        const top=merged.slice(0,7);
        locCache.set(lower,top);
        if(document.activeElement===fields.location&&fields.location.value.trim().toLowerCase()===lower){
          renderLocList(top);
        }
      }catch(_){/* Fallback keeps local matches only */}
    },180);
  }

  if(fields.location){
    fields.location.addEventListener('input',()=>lookupLocations(fields.location.value));
    fields.location.addEventListener('focus',()=>{
      if(fields.location.value.trim().length>=2)lookupLocations(fields.location.value);
    });
    fields.location.addEventListener('blur',()=>{
      setTimeout(hideLocList,140);
    });
    fields.location.addEventListener('keydown',ev=>{
      if(locationList.hidden||!locItems.length)return;
      if(ev.key==='ArrowDown'){
        ev.preventDefault();
        locActiveIdx=(locActiveIdx+1)%locItems.length;
        highlightLocItem(locActiveIdx);
      }else if(ev.key==='ArrowUp'){
        ev.preventDefault();
        locActiveIdx=locActiveIdx<=0?locItems.length-1:locActiveIdx-1;
        highlightLocItem(locActiveIdx);
      }else if(ev.key==='Enter'&&locActiveIdx>=0){
        ev.preventDefault();
        fields.location.value=locItems[locActiveIdx].label;
        hideLocList();
      }else if(ev.key==='Escape'){
        hideLocList();
      }
    });
  }

  // --- Viewing Link syntax validation (permissive; allows private/unlisted/password links) ---
  function validateUrl(forceShow=false,autoPrefix=false){
    let raw=fields.url.value.trim();
    if(!raw){
      setUrlCheck('','');
      if(!forceShow)return setMsg('url','','');
      return setMsg('url','error','Paste your viewing link.');
    }
    if(/[\s\u0000-\u001F\u007F]/.test(raw)){
      const cleaned=raw.replace(/[\s\u0000-\u001F\u007F]+/g,'');
      setUrlCheck('','');
      return setMsg('url','error','Links cannot contain spaces.',{
        label:'Remove spaces',
        onClick:()=>{fields.url.value=cleaned;validateUrl(true,true);fields.url.focus();}
      });
    }
    if(!/^https?:\/\//i.test(raw)){
      if(/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw)){
        if(autoPrefix){
          raw=`https://${raw}`;
          fields.url.value=raw;
        }else{
          setUrlCheck('','');
          if(!forceShow)return setMsg('url','','');
          return setMsg('url','error','Include https:// at the beginning of your viewing link.',{
            label:'Add https://',
            onClick:()=>{fields.url.value=`https://${raw}`;validateUrl(true,false);fields.url.focus();}
          });
        }
      }else{
        setUrlCheck('','');
        if(!forceShow)return setMsg('url','','');
        return setMsg('url','error','Enter a full web link starting with https:// or http://.');
      }
    }
    let parsed;
    try{parsed=new URL(raw);}catch(_){
      setUrlCheck('','');
      return setMsg('url','error','Please check this web link for typos or invalid characters.');
    }
    if(parsed.protocol!=='https:'&&parsed.protocol!=='http:'){
      setUrlCheck('','');
      return setMsg('url','error','Only https:// or http:// viewing links are accepted.');
    }
    if(parsed.username||parsed.password){
      setUrlCheck('','');
      return setMsg('url','error','Remove username/password from the URL; enter any viewing password below.');
    }
    const host=parsed.hostname.toLowerCase();
    if(!host||!host.includes('.')||host.startsWith('.')||host.endsWith('.')){
      setUrlCheck('','');
      return setMsg('url','error','Please enter a valid web domain (for example, vimeo.com or drive.google.com).');
    }
    const cleanHost=host.replace(/^www\./,'');
    if(cleanHost==='drive.google.com'){
      setUrlCheck('info','Tip: make sure Google Drive sharing is set to “Anyone with the link” (Viewer).');
    }else{
      setUrlCheck('','');
    }
    return setMsg('url','ok','');
  }

  if(fields.url){
    fields.url.addEventListener('input',()=>{
      if(fields.url.value.trim())validateUrl(false,false);
      else{setUrlCheck('','');setMsg('url','','');}
    });
    fields.url.addEventListener('blur',()=>{
      fields.url.value=fields.url.value.trim();
      if(fields.url.value)validateUrl(true,true);
      else{setUrlCheck('','');setMsg('url','','');}
    });
  }

  // --- Client-side error logger (fires silently to Error Log sheet tab) ---
  let clientErrorCount=0;
  const MAX_CLIENT_ERROR_LOGS=8;
  function reportClientError(stage,message,fieldsDetail){
    if(clientErrorCount>=MAX_CLIENT_ERROR_LOGS)return;
    clientErrorCount++;
    const payload={
      action:'log_error',
      stage:String(stage||'unknown').slice(0,60),
      message:String(message||'').slice(0,500),
      fields:String(fieldsDetail||'').slice(0,800),
      id:submissionId,
      email:(fields.email?.value||'').trim().slice(0,254),
      title:(fields.title?.value||'').trim().slice(0,200),
      url:(fields.url?.value||'').trim().slice(0,500),
      runtime:(fields.runtimeValue?.value||`${fields.runtimeMin?.value||''}:${fields.runtimeSec?.value||''}`).slice(0,30),
      userAgent:(navigator.userAgent||'').slice(0,300)
    };
    try{
      fetch(CONTEST_SUBMISSIONS_ENDPOINT,{
        method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify(payload),
        keepalive:true
      }).catch(()=>{});
    }catch(_){}
  }

  // --- Textarea counters (1,000-character limit) ---
  function bindTextCounter(key,input,countId,required){
    const countEl=document.getElementById(countId);
    const update=(showError=false)=>{
      const val=input.value;
      const len=val.length;
      if(countEl){
        countEl.textContent=`${len.toLocaleString()} / ${TEXT_LIMIT.toLocaleString()}`;
        countEl.classList.toggle('near',len>=850&&len<=TEXT_LIMIT);
        countEl.classList.toggle('over',len>TEXT_LIMIT);
      }
      if(len>TEXT_LIMIT){
        return setMsg(key,'error',`Please shorten to ${TEXT_LIMIT.toLocaleString()} characters or fewer (${len - TEXT_LIMIT} over).`);
      }
      if(required&&!val.trim()){
        if(!showError)return setMsg(key,'','');
        return setMsg(key,'error','Share a short synopsis or logline for your film (up to 1,000 characters).');
      }
      if(required&&val.trim())return setMsg(key,'ok','');
      return setMsg(key,'','');
    };
    input.addEventListener('input',()=>update(false));
    input.addEventListener('blur',()=>{if(required||input.value.length>TEXT_LIMIT)update(true);});
    return update;
  }

  const validateSynopsis=fields.synopsis?bindTextCounter('synopsis',fields.synopsis,'synopsis-count',true):()=>true;
  const validateNotes=fields.notes?bindTextCounter('notes',fields.notes,'notes-count',false):()=>true;

  // --- Simple required text & checkbox validators ---
  function validateRequiredText(key,emptyMsg){
    const input=fields[key];
    if(!input)return true;
    const val=input.value.trim();
    if(!val)return setMsg(key,'error',emptyMsg);
    return setMsg(key,'ok','');
  }

  [['name','Enter your full name.'],['title','Enter your film’s title.'],['director','Enter the director’s name.']].forEach(([key,msg])=>{
    const el=fields[key];
    if(!el)return;
    el.addEventListener('input',()=>{if(el.value.trim())setMsg(key,'ok','');else setMsg(key,'','');});
    el.addEventListener('blur',()=>{el.value=el.value.trim();validateRequiredText(key,msg);});
  });

  [['rules','Confirm you meet the age, single-entry, and contest rules.'],
   ['permission','Confirm you are authorized to submit this film.'],
   ['contact','Allow FilmMeet to contact you about this submission.']].forEach(([key,msg])=>{
    const el=fields[key];
    if(!el)return;
    el.addEventListener('change',()=>{
      if(el.checked)setMsg(key,'','');
      else setMsg(key,'error',msg);
    });
  });

  // --- Error summary & full validation ---
  function renderSummary(invalidKeys){
    if(!summaryEl)return;
    summaryEl.replaceChildren();
    if(!invalidKeys.length){summaryEl.hidden=true;return;}
    const heading=document.createElement('strong');
    heading.textContent=`Please fix ${invalidKeys.length} item${invalidKeys.length>1?'s':''} before submitting:`;
    const list=document.createElement('ul');
    invalidKeys.forEach(key=>{
      const li=document.createElement('li');
      const btn=document.createElement('button');
      btn.type='button';
      const detail=getMsg(key)?.querySelector('span')?.textContent||'Required';
      btn.textContent=`${fieldLabels[key]||key}: ${detail}`;
      btn.addEventListener('click',()=>{
        const target=getFocusTarget(key);
        if(target){target.scrollIntoView({behavior:'smooth',block:'center'});target.focus({preventScroll:true});}
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    summaryEl.append(heading,list);
    summaryEl.hidden=false;
  }

  function resetAllValidationUI(){
    Object.keys(fieldLabels).forEach(k=>{setMsg(k,'','');});
    setMsg('instagram','','');
    setMsg('location','','');
    setUrlCheck('','');
    if(fields.runtimeReadout)fields.runtimeReadout.textContent='';
    fields.runtimeValue.value='';
    updateRuntimeButtons(null);
    if(document.getElementById('synopsis-count'))document.getElementById('synopsis-count').textContent=`0 / ${TEXT_LIMIT.toLocaleString()}`;
    if(document.getElementById('notes-count'))document.getElementById('notes-count').textContent=`0 / ${TEXT_LIMIT.toLocaleString()}`;
    document.querySelectorAll('#contest-form .char-count').forEach(el=>el.classList.remove('near','over'));
    hideEmailList();
    hideLocList();
    if(summaryEl){summaryEl.hidden=true;summaryEl.replaceChildren();}
  }

  form.addEventListener('submit',async event=>{
    event.preventDefault();
    statusEl.className='form-status';
    statusEl.replaceChildren();

    const invalid=[];
    if(!validateRequiredText('name','Enter your full name.'))invalid.push('name');
    if(!validateEmail(true))invalid.push('email');
    if(!validateRequiredText('title','Enter your film’s title.'))invalid.push('title');
    if(!validateRequiredText('director','Enter the director’s name.'))invalid.push('director');
    if(!syncRuntimeFromInputs({pad:true,forceShow:true}))invalid.push('runtime');
    if(!validateUrl(true,true))invalid.push('url');
    if(!validateSynopsis(true))invalid.push('synopsis');
    if(!validateNotes(true))invalid.push('notes');
    if(!fields.rules.checked){setMsg('rules','error','Confirm you meet the age, single-entry, and contest rules.');invalid.push('rules');}
    if(!fields.permission.checked){setMsg('permission','error','Confirm you are authorized to submit this film.');invalid.push('permission');}
    if(!fields.contact.checked){setMsg('contact','error','Allow FilmMeet to contact you about this submission.');invalid.push('contact');}

    if(invalid.length){
      reportClientError(
        'client_validation',
        `Blocked by client-side validation (${invalid.length} field${invalid.length>1?'s':''})`,
        invalid.map(k=>`${k}: ${getMsg(k)?.querySelector('span')?.textContent||'invalid'}`).join(' | ')
      );
      renderSummary(invalid);
      const first=getFocusTarget(invalid[0]);
      if(first){
        first.scrollIntoView({behavior:'smooth',block:'center'});
        first.focus({preventScroll:true});
      }
      return;
    }

    renderSummary([]);
    const btnLabel=submitBtn.querySelector('.btn-label');
    submitBtn.disabled=true;
    submitBtn.classList.add('is-loading');
    if(btnLabel)btnLabel.textContent='Submitting Your Film…';
    statusEl.textContent='Sending your film and generating your confirmation…';

    const data=Object.fromEntries(new FormData(form));
    data.id=submissionId;

    try{
      const response=await fetch(CONTEST_SUBMISSIONS_ENDPOINT,{
        method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify(data)
      });
      let result={};
      try{result=await response.json();}catch(_){}
      if(!response.ok||result.error||!result.id){
        throw new Error(result.error||'We couldn’t save your submission. Please try again.');
      }
      const ref=String(result.id);
      const submittedEmail=fields.email.value.trim();
      statusEl.className='form-status is-success';
      statusEl.replaceChildren();
      const lead=document.createElement('div');
      lead.textContent=`Your film has been submitted! A confirmation letter has been sent to ${submittedEmail}. Thank you for sharing your work with FilmMeet.`;
      const meta=document.createElement('div');
      meta.className='status-meta';
      const code=document.createElement('span');
      code.className='ref-code';
      code.textContent=`Reference: ${ref}`;
      const copyBtn=document.createElement('button');
      copyBtn.type='button';
      copyBtn.className='copy-ref-btn';
      copyBtn.textContent='Copy Reference ID';
      copyBtn.addEventListener('click',async()=>{
        try{await navigator.clipboard.writeText(ref);copyBtn.textContent='Copied!';setTimeout(()=>{copyBtn.textContent='Copy Reference ID';},1800);}catch(_){}
      });
      meta.append(code,copyBtn);
      statusEl.append(lead,meta);
      form.reset();
      resetAllValidationUI();
      submissionId=newSubmissionId();
    }catch(error){
      const errMsg=error?.message||'Unable to connect. Please try again; your details are still here.';
      reportClientError('submit_failed',errMsg,`POST ${CONTEST_SUBMISSIONS_ENDPOINT}`);
      statusEl.className='form-status is-error';
      statusEl.textContent=errMsg;
    }finally{
      submitBtn.disabled=false;
      submitBtn.classList.remove('is-loading');
      if(btnLabel)btnLabel.textContent='Submit Your Film';
    }
  });

  if(Date.now()>=Date.parse('2027-02-02T08:00:00Z')){
    submitBtn.disabled=true;
    statusEl.className='form-status is-error';
    statusEl.textContent='Submissions are closed. Winners are scheduled to be announced March 1, 2027; this date may be extended if judges need more time.';
  }else if(Date.now()<Date.parse('2026-12-01T08:00:00Z')){
    submitBtn.disabled=true;
    statusEl.className='form-status is-error';
    statusEl.textContent='Submissions open December 1, 2026.';
  }
}
