"use strict";

const GROUPS = [
  ["Shared Google AI controls", [
    ["panel", "Gemini side panels", "Hide Gemini side panels across supported Google apps."],
    ["askbutton", "Ask Gemini buttons", "Hide shared Ask Gemini entry points."],
    ["otherAI", "Other clearly labelled AI controls", "Catch new or renamed controls that clearly mention AI, Gemini or artificial intelligence."],
    ["workspaceAgent", "Gemini agent and minis", "Hide the Gemini agent, coworker agents, personal/team minis, create/select/assign/invitation/mention controls and explicit hand-off actions across Gmail, Chat, Docs, Sheets, Slides and Drive."]
  ]],
  ["Google Search", [
    ["overview", "AI Overviews and AI answers", "Hide AI-generated answer panels in Search."],
    ["aimode", "AI Mode", "Hide AI Mode tabs, buttons and entry points."],
    ["searchPersonal", "Personal Intelligence", "Hide Search features that connect personal apps to AI Mode."],
    ["shoppingTryOn", "AI virtual try-on", "Hide AI-generated clothing try-on on Google Search and Shopping."]
  ]],
  ["Gmail", [
    ["compose", "Help me write and AI replies", "Hide writing, proofreading, suggested replies and AI editing."],
    ["gmailInbox", "AI Inbox and summaries", "Hide AI Inbox, Suggested to-dos, Topics to catch up on, Bundled for you, priority tasks and email summaries."],
    ["gmailVoice", "Gmail Live and voice AI", "Hide voice conversations with Gmail and AI voice controls."],
    ["gmailSchedule", "Help me schedule in Gmail", "Hide AI meeting-time suggestions inside Gmail."]
  ]],
  ["Google Drive", [
    ["drivechip", "Ask Gemini in Drive", "Hide the Ask Gemini chip and entry point."],
    ["drivemenu", "Gemini in Drive menus", "Hide Gemini actions in Drive context menus."],
    ["driveOverview", "Drive AI Overviews and summaries", "Hide AI summaries of files, folders and search results."],
    ["driveAudio", "Drive audio overviews", "Hide generated audio summaries for files and PDFs."],
    ["driveCatchup", "Catch me up in Drive", "Hide AI summaries of recent file activity."],
    ["driveOrganize", "Organize my files", "Hide Gemini file and folder organization."]
  ]],
  ["Google Docs", [
    ["bottombar", "Writing, proofreading and editing", "Hide Help me write, Proofread and AI editing controls."],
    ["refine", "Refine selection", "Hide the AI Refine action in text-selection menus."],
    ["menus", "Gemini and AI menu entries", "Hide AI actions in menus and toolbars."],
    ["listen", "Listen and audio generation", "Hide generated document audio and Listen to this tab."],
    ["docsCreate", "Generate content and images", "Hide Gemini document creation, image, table and Google Pics controls."]
  ]],
  ["Google Sheets", [
    ["sheetsFunction", "AI function and AI columns", "Hide the AI function, AI columns and insert actions."],
    ["sheetsFill", "Fill with Gemini and Smart Fill", "Hide Gemini-assisted filling and enhanced Smart Fill."],
    ["sheetsCanvas", "Sheets Canvas", "Hide the AI Canvas feature."],
    ["sheetsAnalyze", "AI analysis and insights", "Hide AI analysis and generated spreadsheet insights."]
  ]],
  ["Google Slides", [
    ["sidetools", "Slides AI side tools", "Hide AI tools in the Slides side rail."],
    ["slidesImages", "Generate images and visuals", "Hide AI image generation, image editing and background removal."],
    ["slidesVideo", "Generate video", "Hide AI video generation and Turn into video."]
  ]],
  ["Google Meet", [
    ["meetAsk", "Ask Gemini in Meet", "Hide Gemini's in-meeting assistant and questions."],
    ["meetNotes", "AI meeting notes and summaries", "Hide Take notes for me, AI notes and meeting summaries."],
    ["meetTranslation", "Speech translation and translated captions", "Hide AI speech translation and translated captions."],
    ["meetBackground", "Generate a Meet background", "Hide AI-generated video-call backgrounds."],
    ["meetStudioEffects", "Studio sound, look and lighting", "Hide AI-enhanced meeting audio, appearance and lighting."],
    ["meetAdaptiveAudio", "Adaptive audio", "Hide Meet's AI-assisted multi-device audio feature."]
  ]],
  ["Google Chat", [
    ["chatAsk", "Ask Gemini in Chat", "Hide the Gemini chat assistant."],
    ["chatSummaries", "Chat summaries and answers", "Hide AI Overviews, conversation summaries, automated meeting recap cards and generated action items."],
    ["chatFiles", "Summarize files in Chat", "Hide Gemini file-summary actions inside conversations."],
    ["chatTranslation", "Automatic Chat translation", "Hide AI-powered translation of chat messages."],
    ["chatGemini", "Other Gemini features in Chat", "Hide other Gemini-labelled Chat controls."]
  ]],
  ["Google Keep", [
    ["keepVoice", "Keep voice and writing AI", "Hide voice-based AI note creation and Gemini writing tools."]
  ]],
  ["Google Forms", [
    ["formsGemini", "Create forms with Gemini", "Hide Help me create a form and Gemini form generation."],
    ["formsGenerateQuestions", "Generate questions", "Hide AI-generated questions for Forms."],
    ["formsSummarize", "Summarize responses", "Hide AI summaries and analysis of form responses."]
  ]],
  ["YouTube", [
    ["youtubeAsk", "Ask YouTube and Ask AI", "Hide conversational AI while watching videos."],
    ["youtubeSummary", "AI video summaries", "Hide AI video summaries and discovery tools."],
    ["youtubeDubbing", "AI dubbing", "Hide AI dubbing controls and related options."]
  ]],
  ["YouTube Studio", [
    ["studioAssistant", "Ask Studio and creator assistant", "Hide Ask Studio, brainstorm, inspiration and channel assistant tools."],
    ["studioAssets", "AI titles and thumbnails", "Hide AI title, thumbnail and creative asset generation."]
  ]],
  ["Google Maps", [
    ["mapsAsk", "Ask Maps", "Hide the conversational AI search and trip-planning feature."],
    ["mapsNavigation", "Gemini in navigation", "Hide Gemini navigation and in-route assistant controls."]
  ]],
  ["Google Photos", [
    ["photosAsk", "Ask Photos", "Hide the Ask Photos and Gemini photo-search assistant."],
    ["photosCreate", "AI photo and video creation", "Hide Photo to video, Photo remix, Video remix and AI editing."]
  ]],
  ["Google Calendar", [
    ["calendarGemini", "Gemini and AI in Calendar", "Hide AI scheduling, summaries and Gemini entry points."]
  ]],
  ["Google Ads", [
    ["adsCreate", "AI ad creation and assets", "Hide AI-generated ad assets and campaign creation assistants."]
  ]],
  ["Google Cloud", [
    ["cloudAssist", "Gemini and Cloud Assist", "Hide Code Assist, Cloud Assist and Gemini controls."]
  ]],
  ["Google Developers and Analytics", [
    ["developerAI", "AI developer tools and summaries", "Hide Gemini coding help, AI summaries and code assistance."],
    ["analyticsAI", "Analytics AI Advisor", "Hide Ask Advisor and AI analytics controls."]
  ]],
  ["Standalone Google AI apps", [
    ["geminiApp", "Hide the Gemini app", "Replace gemini.google.com with a simple hidden-page notice."],
    ["notebooklmApp", "Hide Gemini Notebook", "Replace notebooklm.google.com with a simple hidden-page notice for Gemini Notebook (formerly NotebookLM)."],
    ["aiStudioApp", "Hide Google AI Studio", "Replace aistudio.google.com with a simple hidden-page notice."],
    ["firebaseStudioApp", "Hide Firebase Studio (legacy)", "Hide the legacy AI development environment. New workspace creation and signup are disabled; existing owner workspaces remain available until March 22, 2027."],
    ["labsApp", "Hide Google Labs experiments", "Hide the Google Labs experiments page."]
  ]],
  ["Google Vids", [
    ["vidsVideo", "AI video creation and editing", "Hide Create AI videos, Generate video and AI video editing."],
    ["vidsVoice", "AI voiceovers and avatars", "Hide AI voiceovers, AI avatars and AI-powered Slides to Vids."],
    ["vidsMedia", "AI images, music and backgrounds", "Hide AI image and music generation and background removal."]
  ]],
  ["More Google AI apps", [
    ["pomelliApp", "Hide Pomelli", "Hide Google's AI marketing and promotional content creator."],
    ["stitchApp", "Hide Stitch", "Hide Google's AI interface and prototype design tool."],
    ["opalApp", "Hide Opal", "Hide Google's AI mini-app and agent workflow builder."],
    ["julesApp", "Hide Jules (legacy, read-only)", "Hide Google's legacy AI coding agent site. Jules has been read-only since November 11, 2026 and is scheduled to wind down on December 31, 2026."]
  ]],
  ["Google Voice and Workspace Studio", [
    ["voiceNotes", "Google Voice AI call notes", "Hide Take notes for me, AI call notes and AI transcription."],
    ["workspaceStudioAI", "Workspace Studio AI flows", "Hide Gemini-created flows and AI-powered workflow steps."]
  ]],
  ["Google Labs science tools", [
    ["labsScienceApp", "Literature Insights, Hypothesis Generation and Computational Discovery", "Hide Google Labs' AI research tools page."]
  ]],
  ["Google Labs creative and research tools", [
    ["flowApp", "Google Flow", "Hide Google's AI image and video creative studio."],
    ["flowMusicApp", "Google Flow Music", "Hide Google's AI music creation studio."],
    ["projectGenieApp", "Project Genie", "Hide Google's AI-generated interactive world creator."],
    ["staxApp", "Stax", "Hide Google's AI model and prompt evaluation toolkit."],
    ["learnYourWayApp", "Learn Your Way", "Hide Google's AI learning and study experience."],
    ["vantageApp", "Vantage", "Hide Google's GenAI-simulated teamwork and skills experiment."],
    ["pillowfortApp", "Pillowfort", "Hide Google's Gemini-powered game creation canvas."],
    ["tabletopApp", "Tabletop", "Hide Google's AI-assisted group planning and agent workspace."],
    ["discoApp", "Disco and GenTabs", "Hide Google's AI browser experiment and generated mini-apps."],
    ["playgroundApp", "Playground", "Hide Google's prompt-based AI game creation experiment."],
    ["puttyApp", "Play with Putty", "Hide Google's AI collaborative vibe-coding experiment."],

    ["stitchLoopApp", "Stitch Loop", "Hide Google's continuous AI product agent."]
  ]],
  ["Google Colab and CC", [
    ["colabAI", "Google Colab AI", "Hide Gemini chat, AI autocomplete, code generation, code explanations and the Data Science Agent."],
    ["ccApp", "CC family AI agent", "Hide Google's CC household agent page."]
  ]]
];

const KEY = "hideGeminiSettings";
const SERVICE_LIST = [
  ["search", "Google Search", "Control all AI hiding on Search."],
  ["shopping", "Google Shopping", "Control AI virtual try-on and other Google Shopping AI features."],
  ["gmail", "Gmail", "Control all AI hiding in Gmail."],
  ["drive", "Google Drive", "Control all AI hiding in Drive."],
  ["docs", "Google Docs", "Control all AI hiding in Docs."],
  ["sheets", "Google Sheets", "Control all AI hiding in Sheets."],
  ["slides", "Google Slides", "Control all AI hiding in Slides."],
  ["calendar", "Google Calendar", "Control all AI hiding in Calendar."],
  ["meet", "Google Meet", "Control all AI hiding in Meet."],
  ["chat", "Google Chat", "Control all AI hiding in Chat."],
  ["keep", "Google Keep", "Control all AI hiding in Keep."],
  ["sites", "Google Sites", "Control all AI hiding in Sites."],
  ["forms", "Google Forms", "Control all AI hiding in Forms."],
  ["youtube", "YouTube", "Control all AI hiding on YouTube."],
  ["youtubeStudio", "YouTube Studio", "Control all AI hiding in YouTube Studio."],
  ["maps", "Google Maps", "Control all AI hiding in Maps."],
  ["photos", "Google Photos", "Control all AI hiding in Photos."],
  ["ads", "Google Ads", "Control all AI hiding in Ads."],
  ["cloud", "Google Cloud Console", "Control all AI hiding in Cloud Console."],
  ["developers", "Google Developers", "Control all AI hiding on Google Developers."],
  ["analytics", "Google Analytics", "Control all AI hiding in Analytics."],
  ["vids", "Google Vids", "Control all AI hiding in Vids."],
  ["geminiApp", "Gemini", "Hide or show the Gemini app."],
  ["notebooklmApp", "Gemini Notebook", "Hide or show Gemini Notebook (formerly NotebookLM)."],
  ["aiStudioApp", "Google AI Studio", "Hide or show Google AI Studio."],
  ["labsApp", "Google Labs", "Hide or show the Google Labs experiments page."],
  ["pomelliApp", "Pomelli", "Hide or show Pomelli."],
  ["stitchApp", "Stitch", "Hide or show Stitch."],
  ["opalApp", "Opal", "Hide or show Opal."],
  ["julesApp", "Jules (legacy, read-only)", "Hide or show Google's read-only legacy coding agent before its December 31, 2026 wind-down."],
  ["firebaseStudioApp", "Firebase Studio (legacy)", "Hide or show existing owner workspaces before the March 22, 2027 shutdown. New workspaces and signups are disabled."],
  ["voice", "Google Voice", "Control AI call features in Google Voice."],
  ["workspaceStudio", "Workspace Studio", "Control Gemini-powered workflow automation."],
  ["flowApp", "Google Flow", "Hide or show Google Flow."],
  ["flowMusicApp", "Google Flow Music", "Hide or show Google Flow Music."],
  ["projectGenieApp", "Project Genie", "Hide or show Project Genie."],
  ["staxApp", "Stax", "Hide or show Stax."],
  ["learnYourWayApp", "Learn Your Way", "Hide or show Learn Your Way."],
  ["vantageApp", "Vantage", "Hide or show Vantage."],
  ["pillowfortApp", "Pillowfort", "Hide or show Pillowfort."],
  ["tabletopApp", "Tabletop", "Hide or show Tabletop."],
  ["discoApp", "Disco", "Hide or show Disco."],
  ["playgroundApp", "Playground", "Hide or show Playground."],
  ["puttyApp", "Play with Putty", "Hide or show Play with Putty."],
  ["labsScienceApp", "Google Labs Science tools", "Hide or show Literature Insights, Hypothesis Generation and Computational Discovery."],
  ["stitchLoopApp", "Stitch Loop", "Hide or show Stitch Loop."],
  ["colab", "Google Colab", "Control AI hiding in Google Colab notebooks."],
  ["ccApp", "CC family AI agent", "Hide or show the CC household agent."]
];


const featureIds = GROUPS.flatMap(([, items]) => items.map(([id]) => id));
const collapsedGroups = new Set();

function makeGroupIcon(label) {
  const initials = label.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const palette = ["#4285f4", "#ea4335", "#34a853", "#fbbc04", "#673ab7", "#00897b", "#e37400"];
  const color = palette[Array.from(label).reduce((sum, character) => sum + character.charCodeAt(0), 0) % palette.length];
  const symbols = [
    [/search/i, "⌕"], [/shopping/i, "▣"], [/gmail/i, "✉"], [/drive/i, "△"],
    [/docs/i, "▤"], [/sheets/i, "▦"], [/slides/i, "▧"], [/meet/i, "◉"],
    [/chat/i, "▱"], [/keep/i, "✦"], [/forms/i, "☷"], [/youtube/i, "▶"],
    [/maps/i, "⌖"], [/photos/i, "✿"], [/calendar/i, "▦"], [/ads/i, "◈"],
    [/cloud/i, "☁"], [/developer/i, "‹›"], [/analytics/i, "▥"], [/vids/i, "▣"],
    [/voice/i, "☎"], [/studio/i, "⚙"], [/labs/i, "✧"], [/colab/i, "▧"],
    [/flow/i, "◉"], [/genie/i, "✧"], [/shared/i, "✦"], [/standalone/i, "◎"]
  ];
  const symbol = symbols.find(([pattern]) => pattern.test(label))?.[1] || initials;
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.classList.add("group-icon");
  icon.setAttribute("viewBox", "0 0 40 40");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");
  const background = document.createElementNS(namespace, "rect");
  background.setAttribute("width", "40");
  background.setAttribute("height", "40");
  background.setAttribute("rx", "11");
  background.setAttribute("fill", color);
  const initialsText = document.createElementNS(namespace, "text");
  initialsText.setAttribute("x", "20");
  initialsText.setAttribute("y", "25");
  initialsText.setAttribute("text-anchor", "middle");
  initialsText.setAttribute("font-family", "Arial, sans-serif");
  initialsText.setAttribute("font-size", symbol === initials ? "14" : "22");
  initialsText.setAttribute("font-weight", "700");
  initialsText.setAttribute("fill", "#fff");
  initialsText.textContent = symbol;
  icon.append(background, initialsText);
  return icon;
}
const serviceIds = SERVICE_LIST.map(([id]) => id);
const defaults = () => ({ features: Object.fromEntries(featureIds.map((id) => [id, true])), services: Object.fromEntries(serviceIds.map((id) => [id, true])) });
const master = document.getElementById("master");
const serviceList = document.getElementById("services");
const list = document.getElementById("features");
const status = document.getElementById("status");
const openOptionsButton = document.getElementById("open-options");
if (openOptionsButton && chrome.runtime && typeof chrome.runtime.openOptionsPage === "function") {
  openOptionsButton.addEventListener("click", () => chrome.runtime.openOptionsPage());
}

const storageSelection = globalThis.HideGeminiStorage
  ? globalThis.HideGeminiStorage.getStorageArea(globalThis.chrome)
  : null;
let settings = defaults();

function allHidden() {
  return featureIds.every((id) => settings.features[id] !== false) && serviceIds.every((id) => settings.services[id] !== false);
}
function syncControlsFromSettings() {
  master.checked = allHidden();
  master.indeterminate = !allHidden() && (featureIds.some((id) => settings.features[id] !== false) || serviceIds.some((id) => settings.services[id] !== false));
  for (const id of serviceIds) {
    const input = document.getElementById("service-" + id);
    if (input) input.checked = settings.services[id] !== false;
  }
  for (const id of featureIds) {
    const input = document.getElementById("feature-" + id);
    if (input) input.checked = settings.features[id] !== false;
  }
}
function applyStoredSettings(saved) {
  const fallback = defaults();
  const stored = saved && typeof saved === "object" ? saved : {};
  settings = Object.assign(fallback, stored);
  settings.features = Object.assign(fallback.features, stored.features || {});
  settings.services = Object.assign(fallback.services, stored.services || {});
}
function render() {
  master.checked = allHidden();
  master.indeterminate = !allHidden() && (featureIds.some((id) => settings.features[id] !== false) || serviceIds.some((id) => settings.services[id] !== false));
  serviceList.replaceChildren();
  for (const [id, label, description] of SERVICE_LIST) {
    const row = document.createElement("div");
    row.className = "service";
    const copy = document.createElement("div");
    copy.className = "feature-copy";
    const name = document.createElement("label");
    name.htmlFor = "service-" + id;
    name.textContent = label;
    const detail = document.createElement("small");
    detail.textContent = description;
    const textCopy = document.createElement("div");
    textCopy.append(name, detail);
    copy.append(makeGroupIcon(label), textCopy);
    const wrap = document.createElement("label");
    wrap.className = "switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = "service-" + id;
    input.checked = settings.services[id] !== false;
    const track = document.createElement("span");
    track.setAttribute("aria-hidden", "true");
    const accessible = document.createElement("span");
    accessible.className = "sr-only";
    accessible.textContent = "Hide AI features on " + label;
    input.addEventListener("change", () => {
      settings.services[id] = input.checked;
      save();
    });
    wrap.append(input, track, accessible);
    row.append(copy, wrap);
    serviceList.append(row);
  }
  list.replaceChildren();
  for (const [groupName, items] of GROUPS) {
    const groupId = "feature-group-" + groupName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const group = document.createElement("section");
    group.className = "feature-group";
    const headingElement = document.createElement("h3");
    headingElement.className = "feature-group-heading";
    const heading = document.createElement("button");
    heading.type = "button";
    heading.id = groupId + "-toggle";
    heading.className = "feature-group-toggle";
    heading.setAttribute("aria-expanded", String(!collapsedGroups.has(groupId)));
    heading.setAttribute("aria-controls", groupId + "-content");
    heading.append(makeGroupIcon(groupName));
    const headingText = document.createElement("span");
    headingText.className = "feature-group-title";
    headingText.textContent = groupName;
    const chevron = document.createElement("span");
    chevron.className = "group-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "⌄";
    heading.append(headingText, chevron);
    const content = document.createElement("div");
    content.className = "feature-group-content";
    content.id = groupId + "-content";
    content.setAttribute("role", "group");
    content.setAttribute("aria-labelledby", heading.id);
    content.hidden = collapsedGroups.has(groupId);
    heading.addEventListener("click", () => {
      const willCollapse = heading.getAttribute("aria-expanded") === "true";
      heading.setAttribute("aria-expanded", String(!willCollapse));
      content.hidden = willCollapse;
      if (willCollapse) collapsedGroups.add(groupId);
      else collapsedGroups.delete(groupId);
    });
    headingElement.append(heading);
    group.append(headingElement, content);
    list.append(group);
    for (const [id, label, description] of items) {
      const row = document.createElement("div");
      row.className = "service";
      const copy = document.createElement("div");
      copy.className = "feature-copy";
      const name = document.createElement("label");
      name.htmlFor = "feature-" + id;
      name.textContent = label;
      const detail = document.createElement("small");
      detail.textContent = description;
      copy.append(name, detail);
      const wrap = document.createElement("label");
      wrap.className = "switch";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = "feature-" + id;
      input.checked = settings.features[id] !== false;
      const track = document.createElement("span");
      track.setAttribute("aria-hidden", "true");
      const accessible = document.createElement("span");
      accessible.className = "sr-only";
      accessible.textContent = "Hide " + label;
      input.addEventListener("change", () => {
        settings.features[id] = input.checked;
        save();
      });
      wrap.append(input, track, accessible);
      row.append(copy, wrap);
      content.append(row);
    }
  }
}
function save() {
  if (!storageSelection) {
    status.textContent = "Settings storage is unavailable.";
    return;
  }
  storageSelection.area.set({ [KEY]: settings }, () => {
    status.textContent = chrome.runtime && chrome.runtime.lastError
      ? "Could not save settings."
      : "Settings saved.";
    syncControlsFromSettings();
  });
}
master.addEventListener("change", () => {
  for (const id of featureIds) settings.features[id] = master.checked;
  for (const id of serviceIds) settings.services[id] = master.checked;
  save();
});
if (storageSelection && chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== storageSelection.name || !changes[KEY]) return;
    applyStoredSettings(changes[KEY].newValue || {});
    syncControlsFromSettings();
  });
}
if (!storageSelection) {
  status.textContent = "Settings storage is unavailable.";
  render();
} else {
  storageSelection.area.get(KEY, (stored) => {
    if (chrome.runtime && chrome.runtime.lastError) {
      status.textContent = "Could not load settings.";
      return;
    }
    applyStoredSettings(stored[KEY] || {});
    status.textContent = "";
    render();
  });
}
