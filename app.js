const domainContent={
identity:{label:"DOMAIN / 01",icon:"◈",title:"Identity is the new perimeter.",description:"Identity security asks a deceptively simple question: how can a system know that someone—or something—is who it claims to be? It connects authentication, authorisation, account recovery and the principle of least privilege.",tags:["Authentication","Multi-factor security","Least privilege"],question:"How do we make access easy for the right people and difficult for everyone else?"},
network:{label:"DOMAIN / 02",icon:"⌁",title:"Every connection is a trust decision.",description:"Network security protects the paths that data travels. Segmentation, secure protocols, traffic visibility and resilient architecture help limit exposure and contain incidents.",tags:["Segmentation","Secure protocols","Monitoring"],question:"If one part of a network is compromised, how do we prevent the problem spreading?"},
data:{label:"DOMAIN / 03",icon:"◇",title:"Data deserves protection at every stage.",description:"Data security considers information throughout its lifecycle: collection, storage, use, sharing, retention and deletion. Privacy asks whether that information should be collected or used in the first place.",tags:["Encryption","Data minimisation","Retention"],question:"Are we collecting only what is needed—and can we protect it for as long as we keep it?"},
application:{label:"DOMAIN / 04",icon:"⌘",title:"Secure software is designed, not wished for.",description:"Application security integrates security into design, development, testing and operation. Input handling, access control, dependency management and secure defaults all influence risk.",tags:["Secure design","Code review","Dependency risk"],question:"How can security be built into the development lifecycle rather than bolted on afterwards?"},
cloud:{label:"DOMAIN / 05",icon:"☁",title:"The cloud changes where responsibility sits.",description:"Cloud and supply-chain security examine shared responsibility, configuration, identities, service dependencies and the provenance of software and infrastructure.",tags:["Shared responsibility","Provenance","Configuration"],question:"Do we know which providers and dependencies our services rely on—and what happens if one fails?"},
human:{label:"DOMAIN / 06",icon:"◎",title:"People are part of the security system.",description:"Human factors include usability, training, organisational culture, fatigue and social engineering. Good security makes safe behaviour practical instead of relying on perfect people.",tags:["Awareness","Usability","Social engineering"],question:"Are our processes designed for how people actually work under pressure?"},
response:{label:"DOMAIN / 07",icon:"✳",title:"Resilience is measured when things go wrong.",description:"Detection and response bring together logging, alerting, investigation, containment, communication and recovery. Preparation helps teams act calmly when time and information are limited.",tags:["Detection","Incident response","Recovery"],question:"Can we recognise an incident quickly, limit harm and restore trustworthy operations?"}
};
const domainButtons=[...document.querySelectorAll(".domain-item")];
domainButtons.forEach(button=>button.addEventListener("click",()=>{
 const data=domainContent[button.dataset.domain];if(!data)return;
 domainButtons.forEach(item=>item.classList.toggle("active",item===button));
 document.getElementById("domainLabel").textContent=data.label;
 document.getElementById("domainIcon").textContent=data.icon;
 document.getElementById("domainTitle").textContent=data.title;
 document.getElementById("domainDescription").textContent=data.description;
 document.getElementById("domainQuestion").textContent=data.question;
 const tags=document.getElementById("domainTags");tags.replaceChildren(...data.tags.map(tag=>{const span=document.createElement("span");span.textContent=tag;return span;}));
}));
const search=document.getElementById("glossarySearch");
const glossaryItems=[...document.querySelectorAll(".glossary-item")];
search?.addEventListener("input",()=>{
 const query=search.value.trim().toLowerCase();let visible=0;
 glossaryItems.forEach(item=>{const match=item.textContent.toLowerCase().includes(query);item.hidden=!match;if(match)visible++;});
 document.getElementById("glossaryCount").textContent=visible+" TERMS";
 document.getElementById("noResults").hidden=visible!==0;
});
const menu=document.getElementById("mobileMenu"),nav=document.getElementById("mainNav");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));
const themeToggle=document.getElementById("themeToggle");
themeToggle?.addEventListener("click",()=>{document.body.classList.toggle("light");const light=document.body.classList.contains("light");themeToggle.setAttribute("aria-label",light?"Switch to dark theme":"Switch to light theme");try{localStorage.setItem("nova-theme",light?"light":"dark");}catch(error){}});
try{if(localStorage.getItem("nova-theme")==="light")document.body.classList.add("light");}catch(error){}
document.getElementById("year").textContent=new Date().getFullYear();
// Optional country lookup is requested only after explicit consent. The IP is processed by the provider;
// NOVA does not send it to its own server or persist it. Provider processing is disclosed in privacy.html.
const cookieBanner=document.getElementById("cookieBanner");
const consentKey="nova-optional-country-lookup";
let consent=null;try{consent=localStorage.getItem(consentKey);}catch(error){}
if(!consent)cookieBanner.hidden=false;
function closeCookie(){cookieBanner.hidden=true;}
document.getElementById("acceptCookies")?.addEventListener("click",async()=>{
 try{localStorage.setItem(consentKey,"accepted");}catch(error){}
 closeCookie();
 // A privacy-respecting approximate lookup: provider receives the request IP to return country metadata.
 // No IP is read by NOVA code, transmitted to a NOVA backend, or stored by this site.
 try{const response=await fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"}});if(!response.ok)return;const result=await response.json();if(result&&typeof result.country_name==="string"){sessionStorage.setItem("nova-country",result.country_name);document.documentElement.dataset.region=result.country_code||"";}}catch(error){/* Optional enhancement; the site works without it. */}
});
document.getElementById("declineCookies")?.addEventListener("click",()=>{try{localStorage.setItem(consentKey,"declined");}catch(error){}closeCookie();});
document.getElementById("cookieClose")?.addEventListener("click",closeCookie);
