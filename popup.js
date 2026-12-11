"use strict";
const SERVICE_LIST=[["search","Google Search"],["gmail","Gmail"],["drive","Google Drive"],["docs","Google Docs"],["sheets","Google Sheets"],["slides","Google Slides"],["meet","Google Meet"],["youtube","YouTube"],["youtubeStudio","YouTube Studio"],["ads","Google Ads (AI tools only)"],["cloud","Google Cloud Console"],["developers","Google Developers"]];
const KEY="hideGeminiSettings";
const defaults=()=>({globalGemini:true,services:Object.fromEntries(SERVICE_LIST.map(([id])=>[id,true]))});
const master=document.getElementById("master"),list=document.getElementById("services"),status=document.getElementById("status");
let settings=defaults();
function allOn(){return settings.globalGemini!==false&&SERVICE_LIST.every(([id])=>settings.services[id]!==false)}
function render(){
 master.checked=allOn();
 master.indeterminate=!allOn()&&(settings.globalGemini!==false||SERVICE_LIST.some(([id])=>settings.services[id]!==false));
 list.replaceChildren();
 for(const [id,label] of SERVICE_LIST){
  const row=document.createElement("div");row.className="service";
  const name=document.createElement("label");name.htmlFor="service-"+id;name.textContent=label;
  const wrap=document.createElement("label");wrap.className="switch";
  const input=document.createElement("input");input.type="checkbox";input.id="service-"+id;input.checked=settings.services[id]!==false;
  const track=document.createElement("span");track.setAttribute("aria-hidden","true");
  const accessible=document.createElement("span");accessible.className="sr-only";accessible.textContent="Hide "+label;
  input.addEventListener("change",()=>{settings.services[id]=input.checked;save()});
  wrap.append(input,track,accessible);row.append(name,wrap);list.append(row);
 }
}
function save(){chrome.storage.local.set({[KEY]:settings},()=>{status.textContent=chrome.runtime.lastError?"Could not save settings.":"Settings saved.";render()})}
master.addEventListener("change",()=>{settings.globalGemini=master.checked;for(const [id] of SERVICE_LIST)settings.services[id]=master.checked;save()});
chrome.storage.local.get(KEY,(stored)=>{if(chrome.runtime.lastError){status.textContent="Could not load settings.";return}settings=Object.assign(defaults(),stored[KEY]||{});settings.services=Object.assign(defaults().services,settings.services||{});status.textContent="";render()});
