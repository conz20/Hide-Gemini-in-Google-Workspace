(function(){
"use strict";
const api=globalThis.chrome||globalThis.browser;
const catalog=globalThis.HideGeminiFeatureCatalog;
const root=document.getElementById("settings");
const status=document.getElementById("status");
const defaults=catalog.defaults();
function read(){return new Promise(resolve=>api.storage.local.get({featureSettings:defaults},data=>resolve(data.featureSettings||defaults)));}
function save(settings){return new Promise(resolve=>api.storage.local.set({featureSettings:settings},resolve));}
function render(settings){
 root.textContent="";
 for(const group of catalog.groups){
  const section=document.createElement("section");section.className="service";
  const heading=document.createElement("h2");heading.textContent=group.label;section.append(heading);
  for(const feature of group.features){
   const row=document.createElement("label");row.className="feature";
   const name=document.createElement("span");name.textContent=feature[1];
   const wrap=document.createElement("span");wrap.className="switch";
   const input=document.createElement("input");input.type="checkbox";input.checked=settings[feature[0]]!==false;input.setAttribute("aria-label","Hide "+feature[1]);
   const track=document.createElement("span");track.className="track";
   input.addEventListener("change",async()=>{settings[feature[0]]=input.checked;await save(settings);status.textContent="Saved.";});
   wrap.append(input,track);row.append(name,wrap);section.append(row);
  }
  root.append(section);
 }
 const enabled=Object.values(settings).filter(Boolean).length;
 status.textContent=enabled+" of "+Object.keys(settings).length+" AI features set to hide.";
}
(async()=>{
 let settings=await read();render(settings);
 document.getElementById("hide-all").addEventListener("click",async()=>{settings=Object.fromEntries(Object.keys(defaults).map(key=>[key,true]));await save(settings);render(settings);});
 document.getElementById("show-all").addEventListener("click",async()=>{settings=Object.fromEntries(Object.keys(defaults).map(key=>[key,false]));await save(settings);render(settings);});
})();
})();