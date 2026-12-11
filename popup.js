"use strict";
const GROUPS=[
 ["Docs, Sheets and Slides",[
  ["panel","Gemini side panel","Shared across Docs, Sheets, Slides, Drive, Gmail and Search."],
  ["askbutton","Ask Gemini button","Shared across Docs, Sheets, Slides, Drive, Gmail and Search."],
  ["bottombar","Docs bottom bar","Hide the Gemini bar at the bottom of Docs."],
  ["refine","Refine selection tool","Hide Refine in the text-selection popup."],
  ["menus","Gemini menu entries","Hide Gemini entries in menus."],
  ["listen","Listen to this tab","Hide the AI listening control."],
  ["sidetools","Slides side-rail AI tools","Hide AI buttons in the Slides side rail."]
 ]],
 ["Google Drive",[
  ["drivechip","Ask Gemini chip","Hide the Gemini chip in Drive."],
  ["drivemenu","Drive right-click menu","Hide Gemini entries in Drive context menus."]
 ]],
 ["Gmail",[
  ["compose","Help me write","Hide the Gemini writing control in Gmail compose."]
 ]],
 ["Google Search",[
  ["overview","AI Overview","Hide AI Overview panels in Search."],
  ["aimode","AI Mode button and tab","Hide the AI Mode entry points in Search."]
 ]]
];
const KEY="hideGeminiSettings";
const ids=GROUPS.flatMap(([,items])=>items.map(([id])=>id));
const defaults=()=>({features:Object.fromEntries(ids.map(id=>[id,true]))});
const master=document.getElementById("master"),list=document.getElementById("services"),status=document.getElementById("status");
let settings=defaults();
function allOn(){return ids.every(id=>settings.features[id]!==false)}
function render(){
 master.checked=allOn();master.indeterminate=!allOn()&&ids.some(id=>settings.features[id]!==false);
 list.replaceChildren();
 for(const [group,items] of GROUPS){
  const heading=document.createElement("h2");heading.textContent=group;list.append(heading);
  for(const [id,label,description] of items){
   const row=document.createElement("div");row.className="service";
   const copy=document.createElement("div");copy.className="feature-copy";
   const name=document.createElement("label");name.htmlFor="feature-"+id;name.textContent=label;
   const detail=document.createElement("small");detail.textContent=description;copy.append(name,detail);
   const wrap=document.createElement("label");wrap.className="switch";
   const input=document.createElement("input");input.type="checkbox";input.id="feature-"+id;input.checked=settings.features[id]!==false;
   const track=document.createElement("span");track.setAttribute("aria-hidden","true");
   const accessible=document.createElement("span");accessible.className="sr-only";accessible.textContent="Hide "+label;
   input.addEventListener("change",()=>{settings.features[id]=input.checked;save()});
   wrap.append(input,track,accessible);row.append(copy,wrap);list.append(row);
  }
 }
}
function save(){chrome.storage.sync.set({[KEY]:settings},()=>{status.textContent=chrome.runtime.lastError?"Could not save settings.":"Settings saved.";render()})}
master.addEventListener("change",()=>{for(const id of ids)settings.features[id]=master.checked;save()});
chrome.storage.sync.get(KEY,(stored)=>{if(chrome.runtime.lastError){status.textContent="Could not load settings.";return}settings=Object.assign(defaults(),stored[KEY]||{});settings.features=Object.assign(defaults().features,settings.features||{});status.textContent="";render()});
