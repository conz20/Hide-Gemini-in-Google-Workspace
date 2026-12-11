(function initialiseFeatureCatalog(root) {
  "use strict";
  const groups = [
    { id:"search", label:"Google Search", host:"search", features:[
      ["ai-mode","AI Mode and AI buttons",["AI Mode","AI tools?","Model picker","Google Labs","Try AI Mode"]],
      ["ai-overviews","AI Overviews and answer panels",["AI Overviews?","AI answers?","AI responses?","AI-generated answer"]],
      ["search-promotions","AI upgrade promotions",["Try Google AI","Google AI offers?","Google AI promotions?","Upgrade to Google AI"]]
    ]},
    { id:"gmail", label:"Gmail", host:"mail.google.com", features:[
      ["gemini-controls","Gemini buttons and menus",["Gemini"]],
      ["gmail-summaries","Email, conversation and search summaries",["Email summary","Conversation summary","Thread summary","Search summary","Summari[sz]e (this )?(email|thread|conversation|message)"]],
      ["gmail-writing","Help me write and AI editing",["Help me write","Proofread","AI editing","AI writing"]],
      ["gmail-replies","Suggested replies",["Suggested replies","Suggest a reply"]],
      ["gmail-inbox","AI Inbox",["AI Inbox"]],
      ["gmail-automation","Automate and Studio",["Automate","Workspace Studio","Studio"]],
      ["gmail-promotions","Upgrade offers and promotions",["Get more with Google Workspace","Google Workspace upgrade offer","Upgrade to Google Workspace","Google AI promotion"]]
    ]},
    { id:"youtube", label:"YouTube", host:"youtube.com", features:[
      ["youtube-ask","Ask AI and Ask YouTube",["Ask AI","Ask YouTube"]],
      ["youtube-summaries","Video summaries",["Summari[sz]e (this )?video","Video summaries","AI video summary"]],
      ["youtube-discovery","AI discovery",["AI discovery","Discover with AI"]]
    ]},
    { id:"drive", label:"Google Drive", host:"drive.google.com", features:[
      ["drive-gemini","Gemini buttons and menus",["Gemini"]],
      ["drive-summaries","File and folder summaries",["Summari[sz]e (this )?(file|folder|document|drive)","File summary","Folder summary","AI Overview"]],
      ["drive-catchup","Catch-up suggestions",["Catch[- ]?up"]],
      ["drive-audio","Audio Overviews",["Audio Overviews?","Create audio overview"]],
      ["drive-search","AI search and prompt suggestions",["AI search","Search with AI","AI prompt suggestions"]],
      ["drive-promotions","Upgrade offers and promotions",["Get more with Google Workspace","Google Workspace promotion","Upgrade to Google Workspace"]]
    ]},
    { id:"docs", label:"Google Docs", host:"docs", features:[
      ["docs-gemini","Gemini buttons and sidebar",["Gemini"]],
      ["docs-writing","Help me write and editing",["Help me write","Proofread","AI editing"]],
      ["docs-summaries","Document summaries",["Document summary","AI summary"]],
      ["docs-images","AI image generation",["Generate images?","Create images?","AI image generation"]],
      ["docs-tables","AI tables and columns",["AI tables?","Create table with Gemini","AI columns?"]],
      ["docs-prompts","Floating AI prompts and suggestions",["Floating AI prompts?","AI search suggestions?"]],
      ["docs-listen","Listen to this tab",["Listen to this tab"]],
      ["docs-promotions","Upgrade offers and promotions",["Get more with Google Workspace","Google Workspace upgrade offer"]]
    ]},
    { id:"sheets", label:"Google Sheets", host:"sheets", features:[
      ["sheets-gemini","Gemini buttons and sidebar",["Gemini"]],
      ["sheets-tables","AI tables and columns",["AI tables?","AI columns?","Create table with Gemini"]],
      ["sheets-analysis","AI analysis and suggestions",["AI analysis","Analysis suggestions?","Analy[sz]e (this )?(spreadsheet|sheet|data) with AI","Help me analy[sz]e"]],
      ["sheets-canvas","Canvas",["Canvas"]],
      ["sheets-writing","Help me write and editing",["Help me write","Proofread","AI editing"]],
      ["sheets-summaries","Spreadsheet summaries",["AI summary","Spreadsheet summary"]],
      ["sheets-prompts","Floating AI prompts and suggestions",["Floating AI prompts?","AI search suggestions?"]],
      ["sheets-promotions","Upgrade offers and promotions",["Get more with Google Workspace","Google Workspace upgrade offer"]]
    ]},
    { id:"slides", label:"Google Slides", host:"slides", features:[
      ["slides-gemini","Gemini buttons and sidebar",["Gemini"]],
      ["slides-creation","AI slide and presentation generation",["Generate slides?","Generate presentation","Help me create a slide","Help me visualize"]],
      ["slides-images","AI image generation",["Generate images?","Create images?","AI image generation"]],
      ["slides-writing","Help me write and editing",["Help me write","Proofread","AI editing"]],
      ["slides-summaries","Presentation summaries",["AI summary","Presentation summary"]],
      ["slides-video","Turn into video",["Turn into video","Generate video"]],
      ["slides-prompts","Floating AI prompts and suggestions",["Floating AI prompts?","AI search suggestions?"]],
      ["slides-listen","Listen to this tab",["Listen to this tab"]],
      ["slides-promotions","Upgrade offers and promotions",["Get more with Google Workspace","Google Workspace upgrade offer"]]
    ]},
    { id:"meet", label:"Google Meet", host:"meet.google.com", features:[
      ["meet-notes","AI meeting and in-person notes",["Take notes for me","In-person AI notes","AI meeting notes"]],
      ["meet-summaries","Meeting summaries and recaps",["Meeting summary","Summary so far"]]
    ]},
    { id:"chat", label:"Google Chat", host:"chat.google.com", features:[
      ["chat-gemini","Gemini and Ask Gemini",["Gemini","Ask Gemini"]]
    ]},
    { id:"studio", label:"YouTube Studio", host:"studio.youtube.com", features:[
      ["studio-assistant","Channel assistant and Ask Studio",["Channel assistant","Ask Studio"]],
      ["studio-catchup","Channel catch-ups",["Catch-ups?"]],
      ["studio-ideas","Inspiration and brainstorming",["Inspiration","Brainstorming"]],
      ["studio-thumbnails","AI thumbnails",["Generate thumbnails?","AI thumbnails?"]]
    ]},
    { id:"analytics", label:"Google Analytics", host:"analytics.google.com", features:[
      ["analytics-gemini","Gemini and Advisor controls",["Gemini","Ask Advisor","Ask Adviser"]]
    ]},
    { id:"ads", label:"Google Ads", host:"ads.google.com", features:[
      ["ads-assets","AI asset generation",["AI asset generation","Generate assets?","AI-generated assets"]],
      ["ads-creation","AI ad creation assistant",["Ad creation assistant","Create an ad with AI","AI-powered ad creation"]],
      ["ads-gemini","Gemini and Advisor controls",["Gemini","Ask Advisor","Ask Adviser"]]
    ]},
    { id:"cloud", label:"Google Cloud Console", host:"console.cloud.google.com", features:[
      ["cloud-gemini","Gemini controls",["Gemini"]],
      ["cloud-code","Code Assist and AI code help",["Code Assist","AI code help"]]
    ]},
    { id:"developers", label:"Google Developers", host:"developers.google.com", features:[
      ["developers-gemini","Gemini controls",["Gemini"]],
      ["developers-summaries","AI summaries and Overviews",["AI summaries?","AI Overview"]],
      ["developers-code","AI code help and Code Explain",["AI code help","Code Explain","Side Panel Chat","Search Summaries"]]
    ]}
  ];
  function serviceMatches(group, context) {
    const host=String(context && context.hostname || "").toLowerCase().replace(/^www\\./,"");
    if(group.host==="search") return /^google\\.[a-z.]+$/.test(host) && host!=="calendar.google.com";
    if(group.host==="docs") return host==="docs.google.com" && !String(context.pathname||"").startsWith("/spreadsheets") && !String(context.pathname||"").startsWith("/presentation");
    if(group.host==="sheets") return host==="docs.google.com" && String(context.pathname||"").startsWith("/spreadsheets");
    if(group.host==="slides") return host==="docs.google.com" && String(context.pathname||"").startsWith("/presentation");
    if(group.host==="youtube.com") return (host==="youtube.com" || host==="m.youtube.com" || host==="www.youtube.com");
    return host===group.host;
  }
  function match(element, context, settings) {
    const values=[];
    for(const attr of ["aria-label","title","data-tooltip","data-original-title","data-tooltip-text"]) {
      if(element && typeof element.getAttribute==="function") values.push(element.getAttribute(attr)||"");
    }
    if(element && /^(BUTTON|A)$/i.test(element.tagName||"")) values.push(element.textContent||"");
    const text=values.join(" ").replace(/\\s+/g," ").trim();
    if(!text) return false;
    for(const group of groups) {
      if(!serviceMatches(group,context)) continue;
      for(const feature of group.features) {
        if(settings && settings[feature[0]]===false) continue;
        if(feature[2].some(pattern=>new RegExp("\\b(?:"+pattern+")\\b","i").test(text))) return true;
      }
    }
    return false;
  }
  function defaults() {
    const result={};
    for(const group of groups) for(const feature of group.features) result[feature[0]]=true;
    return result;
  }
  root.HideGeminiFeatureCatalog=Object.freeze({groups,match,defaults});
})(globalThis);
