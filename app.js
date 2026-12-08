const domainContent={
identity:{code:"DOMAIN / 01",title:"Identity is the new perimeter.",description:"Identity security establishes who or what is requesting access, what they are allowed to do, and how that access should be reviewed. It connects authentication, authorisation, account recovery and least privilege.",tags:["Authentication","Multi-factor security","Least privilege"],question:"How do we make access straightforward for legitimate users and difficult for everyone else?"},
network:{code:"DOMAIN / 02",title:"Every connection is a trust decision.",description:"Network security protects the paths data travels. Segmentation, secure protocols, traffic visibility and resilient architecture help limit exposure and contain incidents.",tags:["Segmentation","Secure protocols","Monitoring"],question:"If one part of a network is compromised, how do we prevent the problem spreading?"},
data:{code:"DOMAIN / 03",title:"Data deserves protection at every stage.",description:"Data security considers information throughout its lifecycle: collection, storage, use, sharing, retention and deletion. Privacy asks whether that information should be collected or used at all.",tags:["Encryption","Data minimisation","Retention"],question:"Are we collecting only what is needed—and can we protect it for as long as we keep it?"},
application:{code:"DOMAIN / 04",title:"Secure software is designed, not wished for.",description:"Application security integrates security into design, development, testing and operation. Input handling, access control, dependency management and secure defaults all influence risk.",tags:["Secure design","Code review","Dependency risk"],question:"How can security be built into the development lifecycle rather than bolted on afterwards?"},
cloud:{code:"DOMAIN / 05",title:"The cloud changes where responsibility sits.",description:"Cloud and supply-chain security examine shared responsibility, configuration, identities, service dependencies and the provenance of software and infrastructure.",tags:["Shared responsibility","Provenance","Configuration"],question:"Do we know which providers and dependencies our services rely on—and what happens if one fails?"},
human:{code:"DOMAIN / 06",title:"People are part of the security system.",description:"Human factors include usability, training, organisational culture, fatigue and social engineering. Good security makes safe behaviour practical instead of relying on perfect people.",tags:["Awareness","Usability","Social engineering"],question:"Are our processes designed for how people actually work under pressure?"},
response:{code:"DOMAIN / 07",title:"Resilience is measured when things go wrong.",description:"Detection and response bring together logging, alerting, investigation, containment, communication and recovery. Preparation helps teams act calmly when time and information are limited.",tags:["Detection","Incident response","Recovery"],question:"Can we recognise an incident quickly, limit harm and restore trustworthy operations?"}
};
const tabs=[...document.querySelectorAll(".domain-tab")];
tabs.forEach(tab=>tab.addEventListener("click",()=>{
 const item=domainContent[tab.dataset.domain];if(!item)return;
 tabs.forEach(button=>{const active=button===tab;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));});
 const panel=document.querySelector(".domain-panel");panel.classList.add("changing");
 window.setTimeout(()=>{
  document.getElementById("domainCode").textContent=item.code;
  document.getElementById("domainTitle").textContent=item.title;
  document.getElementById("domainDescription").textContent=item.description;
  document.getElementById("domainQuestion").textContent=item.question;
  const tags=document.getElementById("domainTags");tags.replaceChildren(...item.tags.map(value=>{const node=document.createElement("span");node.textContent=value;return node;}));
  panel.classList.remove("changing");
 },140);
}));
const search=document.getElementById("glossarySearch");
const entries=[...document.querySelectorAll(".glossary-item")];
const count=document.getElementById("glossaryCount");
function filterGlossary(){const query=(search?.value||"").trim().toLowerCase();let shown=0;entries.forEach(entry=>{const match=entry.textContent.toLowerCase().includes(query);entry.hidden=!match;if(match)shown++;});count.textContent=shown+" ENTRIES";}
search?.addEventListener("input",filterGlossary);
document.addEventListener("keydown",event=>{if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){event.preventDefault();search?.focus();}if(event.key==="Escape"&&document.activeElement===search){search.blur();search.value="";filterGlossary();}});
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menuToggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const cookieBanner=document.getElementById("cookieBanner"),consentKey="nova-optional-country-lookup";
let consent=null;try{consent=localStorage.getItem(consentKey);}catch(error){}
if(!consent)cookieBanner.hidden=false;
function closeCookie(){cookieBanner.hidden=true;}
document.getElementById("acceptCookies")?.addEventListener("click",async()=>{
 try{localStorage.setItem(consentKey,"accepted");}catch(error){}
 closeCookie();
 try{const response=await fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"}});if(!response.ok)return;const result=await response.json();if(result&&typeof result.country_name==="string"){sessionStorage.setItem("nova-country",result.country_name);document.documentElement.dataset.region=result.country_code||"";}}catch(error){}
});
document.getElementById("declineCookies")?.addEventListener("click",()=>{try{localStorage.setItem(consentKey,"declined");}catch(error){}closeCookie();});
if(window.gsap&&window.ScrollTrigger&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".hero-title span",{y:65,opacity:0,duration:1.05,stagger:.12,ease:"power4.out",delay:.12});
 gsap.from(".eyebrow,.hero-bottom",{y:20,opacity:0,duration:.8,stagger:.15,delay:.25,ease:"power2.out"});
 gsap.from(".radar",{scale:.82,opacity:0,duration:1.2,delay:.3,ease:"power3.out"});
 gsap.utils.toArray(".section-meta,.section-heading,.manifesto-grid,.metric-row,.path-card,.domain-interface,.concept-list article,.threat-row,.frontier-grid article,.principle-grid article,.glossary-item").forEach((element)=>{
  gsap.from(element,{y:24,opacity:0,duration:.72,ease:"power2.out",scrollTrigger:{trigger:element,start:"top 88%",once:true}});
 });
 gsap.to(".frontier:after",{y:100,ease:"none",scrollTrigger:{trigger:".frontier",start:"top bottom",end:"bottom top",scrub:true}});
}else{
 document.querySelectorAll(".reveal").forEach(element=>element.style.opacity="1");
}

/* Mandatory Terms of Use gate. The versioned key makes future terms updates re-prompt visitors. */
const tosGate=document.getElementById("tosGate");
const tosCheck=document.getElementById("tosAgreeCheck");
const tosAccept=document.getElementById("tosAccept");
const tosStorageKey="nova-terms-accepted-v1";
let tosAccepted=false;
try{tosAccepted=localStorage.getItem(tosStorageKey)==="yes";}catch(error){}
const pageRegions=[document.querySelector(".header"),document.querySelector("main"),document.querySelector(".footer")].filter(Boolean);
if(tosGate&&!tosAccepted){
 tosGate.hidden=false;
 document.body.classList.add("tos-locked");
 pageRegions.forEach(region=>region.inert=true);
 window.setTimeout(()=>tosCheck?.focus(),0);
}
tosGate?.addEventListener("keydown",event=>{
 if(event.key!=="Tab")return;
 const focusable=[...tosGate.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled)')];
 if(!focusable.length)return;
 const first=focusable[0],last=focusable[focusable.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});
tosCheck?.addEventListener("change",()=>{if(tosAccept)tosAccept.disabled=!tosCheck.checked;});
tosAccept?.addEventListener("click",()=>{
 if(!tosCheck?.checked)return;
 try{localStorage.setItem(tosStorageKey,"yes");}catch(error){}
 if(tosGate)tosGate.hidden=true;
 document.body.classList.remove("tos-locked");
 pageRegions.forEach(region=>region.inert=false);
});
