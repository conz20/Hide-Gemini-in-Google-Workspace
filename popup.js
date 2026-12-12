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
    ["searchTryOn", "AI virtual try-on", "Hide AI-generated clothing try-on on Google Search."]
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
// Interim community-sourced Simple Icons artwork; not Google-approved 2026 Workspace product assets.
// See GOOGLE_BRAND_ASSET_REVIEW.md before replacing these files with approved artwork.
const SERVICE_ICONS = {
  search: "google", shopping: "google", gmail: "gmail", drive: "googledrive",
  docs: "googledocs", sheets: "googlesheets", slides: "googleslides",
  calendar: "googlecalendar", meet: "googlemeet", chat: "googlechat",
  keep: "googlekeep", sites: "google", forms: "googleforms", youtube: "youtube",
  youtubeStudio: "youtubestudio", maps: "googlemaps", photos: "googlephotos",
  ads: "googleads", cloud: "googlecloud", developers: "google",
  analytics: "googleanalytics", vids: "google", geminiApp: "googlegemini",
  notebooklmApp: "notebooklm", aiStudioApp: "google", labsApp: "google",
  pomelliApp: "google", stitchApp: "google", opalApp: "google", julesApp: "googlejules",
  firebaseStudioApp: "firebase", voice: "google", workspaceStudio: "google",
  flowApp: "google", flowMusicApp: "google", projectGenieApp: "google",
  staxApp: "google", learnYourWayApp: "google", vantageApp: "google",
  pillowfortApp: "google", tabletopApp: "google", discoApp: "google",
  playgroundApp: "google", puttyApp: "google", labsScienceApp: "google",
  stitchLoopApp: "google", colab: "googlecolab", ccApp: "google"
};

function makeServiceIcon(id) {
  const icon = document.createElement("img");
  icon.className = "service-icon";
  icon.src = chrome.runtime.getURL("assets/service-icons/" + (SERVICE_ICONS[id] || "google") + ".svg");
  icon.alt = "";
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

const serviceIds = SERVICE_LIST.map(([id]) => id);
const defaults = () => ({ features: Object.fromEntries(featureIds.map((id) => [id, true])), services: Object.fromEntries(serviceIds.map((id) => [id, true])) });
const master = document.getElementById("master");
const serviceList = document.getElementById("services");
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
  const sharedInput = document.getElementById("shared-hide-all");
  if (sharedInput) {
    const sharedIds = SERVICE_FEATURE_IDS.shared;
    const allSharedHidden = sharedIds.every((id) => settings.features[id] !== false);
    const someSharedHidden = sharedIds.some((id) => settings.features[id] !== false);
    sharedInput.checked = allSharedHidden;
    sharedInput.indeterminate = someSharedHidden && !allSharedHidden;
  }
  for (const id of serviceIds) {
    const input = document.getElementById("service-" + id);
    if (!input) continue;
    const productFeatureIds = SERVICE_FEATURE_IDS[id] || [];
    if (productFeatureIds.length) {
      const allProductFeaturesHidden = productFeatureIds.every((featureId) => settings.features[featureId] !== false);
      const someProductFeaturesHidden = productFeatureIds.some((featureId) => settings.features[featureId] !== false);
      const someProductFeaturesShown = productFeatureIds.some((featureId) => settings.features[featureId] === false);
      const serviceEnabled = settings.services[id] !== false;
      input.checked = serviceEnabled && allProductFeaturesHidden;
      input.indeterminate = serviceEnabled && someProductFeaturesHidden && someProductFeaturesShown;
    } else {
      input.checked = settings.services[id] !== false;
      input.indeterminate = false;
    }
  }
  for (const id of featureIds) {
    const input = document.getElementById("feature-" + id);
    if (input) input.checked = settings.features[id] !== false;
  }
}
function applyStoredSettings(saved) {
  settings = globalThis.HideGeminiStorage.mergeSettings(saved, defaults());
  let migrated = false;
  for (const id of serviceIds) {
    const productFeatureIds = SERVICE_FEATURE_IDS[id] || [];
    if (productFeatureIds.length && saved && saved.services && saved.services[id] === false) {
      // The old product-level switch disabled the whole service. Move that
      // preference into its individual options so those options can now work
      // independently beneath the new Hide all switch.
      for (const featureId of productFeatureIds) settings.features[featureId] = false;
      settings.services[id] = true;
      migrated = true;
    }
  }
  return migrated;
}

const SERVICE_FEATURE_IDS = {
  shared: ["panel", "askbutton", "otherAI", "workspaceAgent"],
  search: ["overview", "aimode", "searchPersonal", "searchTryOn"],
  shopping: ["shoppingTryOn"],
  gmail: ["compose", "gmailInbox", "gmailVoice", "gmailSchedule"],
  drive: ["drivechip", "drivemenu", "driveOverview", "driveAudio", "driveCatchup", "driveOrganize"],
  docs: ["bottombar", "refine", "menus", "listen", "docsCreate"],
  sheets: ["sheetsFunction", "sheetsFill", "sheetsCanvas", "sheetsAnalyze"],
  slides: ["sidetools", "slidesImages", "slidesVideo"],
  meet: ["meetAsk", "meetNotes", "meetTranslation", "meetBackground", "meetStudioEffects", "meetAdaptiveAudio"],
  chat: ["chatAsk", "chatSummaries", "chatFiles", "chatTranslation", "chatGemini"],
  keep: ["keepVoice"],
  forms: ["formsGemini", "formsGenerateQuestions", "formsSummarize"],
  youtube: ["youtubeAsk", "youtubeSummary", "youtubeDubbing"],
  youtubeStudio: ["studioAssistant", "studioAssets"],
  maps: ["mapsAsk", "mapsNavigation"],
  photos: ["photosAsk", "photosCreate"],
  calendar: ["calendarGemini"],
  ads: ["adsCreate"],
  cloud: ["cloudAssist"],
  developers: ["developerAI"],
  analytics: ["analyticsAI"],
  geminiApp: ["geminiApp"],
  notebooklmApp: ["notebooklmApp"],
  aiStudioApp: ["aiStudioApp"],
  firebaseStudioApp: ["firebaseStudioApp"],
  labsApp: ["labsApp"],
  vids: ["vidsVideo", "vidsVoice", "vidsMedia"],
  pomelliApp: ["pomelliApp"],
  stitchApp: ["stitchApp"],
  opalApp: ["opalApp"],
  julesApp: ["julesApp"],
  voice: ["voiceNotes"],
  workspaceStudio: ["workspaceStudioAI"],
  flowApp: ["flowApp"],
  flowMusicApp: ["flowMusicApp"],
  projectGenieApp: ["projectGenieApp"],
  staxApp: ["staxApp"],
  learnYourWayApp: ["learnYourWayApp"],
  vantageApp: ["vantageApp"],
  pillowfortApp: ["pillowfortApp"],
  tabletopApp: ["tabletopApp"],
  discoApp: ["discoApp"],
  playgroundApp: ["playgroundApp"],
  puttyApp: ["puttyApp"],
  stitchLoopApp: ["stitchLoopApp"],
  labsScienceApp: ["labsScienceApp"],
  colab: ["colabAI"],
  ccApp: ["ccApp"]
};

const FEATURE_ITEMS = new Map(GROUPS.flatMap(([, items]) => items.map((item) => [item[0], item])));
const collapsedProducts = new Set();

function makeSwitch(id, checked, accessibleLabel, onChange) {
  const wrap = document.createElement("label");
  wrap.className = "switch";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = id;
  input.checked = checked;
  const track = document.createElement("span");
  track.setAttribute("aria-hidden", "true");
  const accessible = document.createElement("span");
  accessible.className = "sr-only";
  accessible.textContent = accessibleLabel;
  input.addEventListener("change", () => onChange(input.checked));
  wrap.append(input, track, accessible);
  return { wrap, input };
}

function renderFeatureRows(container, ids, serviceId = null) {
  for (const id of ids) {
    const item = FEATURE_ITEMS.get(id);
    if (!item) continue;
    const [, label, description] = item;
    const row = document.createElement("div");
    row.className = "service feature-row";
    const copy = document.createElement("div");
    copy.className = "feature-copy";
    const name = document.createElement("label");
    name.htmlFor = "feature-" + id;
    name.textContent = label;
    const detail = document.createElement("small");
    detail.textContent = description;
    copy.append(name, detail);
    const toggle = makeSwitch("feature-" + id, settings.features[id] !== false, "Hide " + label, (checked) => {
      settings.features[id] = checked;
      if (serviceId) settings.services[serviceId] = true;
      save();
    });
    row.append(copy, toggle.wrap);
    container.append(row);
  }
}

function renderProductGroup(id, label, description, featureIdsForProduct, isShared = false) {
  const group = document.createElement("section");
  group.className = "product-group";
  group.id = "product-" + id;

  const serviceRow = document.createElement("div");
  serviceRow.className = "service product-service";
  const copy = document.createElement("div");
  copy.className = "feature-copy";
  copy.append(makeServiceIcon(id === "shared" ? "search" : id));
  const textCopy = document.createElement("div");
  const name = document.createElement("strong");
  name.className = "product-name";
  name.textContent = label;
  const detail = document.createElement("small");
  detail.textContent = description;
  textCopy.append(name, detail);
  copy.append(textCopy);

  const masterControl = document.createElement("div");
  masterControl.className = "product-master-control";
  const masterLabel = document.createElement("label");
  masterLabel.className = "hide-all-label";
  masterLabel.textContent = "Hide all";
  const toggleId = isShared ? "shared-hide-all" : "service-" + id;
  masterLabel.htmlFor = toggleId;
  const allProductFeaturesHidden = featureIdsForProduct.every((featureId) => settings.features[featureId] !== false);
  const someProductFeaturesHidden = featureIdsForProduct.some((featureId) => settings.features[featureId] !== false);
  const someProductFeaturesShown = featureIdsForProduct.some((featureId) => settings.features[featureId] === false);
  const serviceEnabled = isShared || settings.services[id] !== false;
  const masterToggle = makeSwitch(
    toggleId,
    featureIdsForProduct.length
      ? serviceEnabled && allProductFeaturesHidden
      : serviceEnabled,
    "Hide all AI features in " + label,
    (checked) => {
      if (featureIdsForProduct.length) {
        if (!isShared) settings.services[id] = true;
        for (const featureId of featureIdsForProduct) settings.features[featureId] = checked;
      } else {
        settings.services[id] = checked;
      }
      save();
    }
  );
  if (!isShared && featureIdsForProduct.length) masterToggle.input.indeterminate = serviceEnabled && someProductFeaturesHidden && someProductFeaturesShown;
  masterControl.append(masterLabel, masterToggle.wrap);
  serviceRow.append(copy, masterControl);
  group.append(serviceRow);

  const contentId = "product-options-" + id;
  const dropdown = document.createElement("button");
  dropdown.type = "button";
  dropdown.className = "product-options-toggle";
  dropdown.id = contentId + "-toggle";
  dropdown.setAttribute("aria-expanded", String(!collapsedProducts.has(id)));
  dropdown.setAttribute("aria-controls", contentId);
  const dropdownLabel = document.createElement("span");
  dropdownLabel.className = "product-options-label";
  dropdownLabel.textContent = isShared ? "Individual shared options" : "Individual options";
  const count = document.createElement("span");
  count.className = "product-options-count";
  count.textContent = String(featureIdsForProduct.length);
  const chevron = document.createElement("span");
  chevron.className = "group-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "⌄";
  dropdown.append(dropdownLabel, count, chevron);

  const content = document.createElement("div");
  content.className = "product-options-content";
  content.id = contentId;
  content.setAttribute("role", "group");
  content.setAttribute("aria-labelledby", dropdown.id);
  content.hidden = collapsedProducts.has(id);
  if (featureIdsForProduct.length) {
    renderFeatureRows(content, featureIdsForProduct, isShared ? null : id);
  } else {
    const empty = document.createElement("p");
    empty.className = "no-product-options";
    empty.textContent = "No individual AI controls are currently available for this product.";
    content.append(empty);
  }
  dropdown.addEventListener("click", () => {
    const willCollapse = dropdown.getAttribute("aria-expanded") === "true";
    dropdown.setAttribute("aria-expanded", String(!willCollapse));
    content.hidden = willCollapse;
    if (willCollapse) collapsedProducts.add(id);
    else collapsedProducts.delete(id);
  });
  group.append(dropdown, content);
  serviceList.append(group);
}

function render() {
  master.checked = allHidden();
  master.indeterminate = !allHidden() && (featureIds.some((id) => settings.features[id] !== false) || serviceIds.some((id) => settings.services[id] !== false));
  serviceList.replaceChildren();

  renderProductGroup(
    "shared",
    "Across Google Workspace",
    "Shared Gemini controls that can appear in more than one Google app.",
    SERVICE_FEATURE_IDS.shared,
    true
  );

  for (const [id, label, description] of SERVICE_LIST) {
    renderProductGroup(id, label, description, SERVICE_FEATURE_IDS[id] || []);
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
  for (const id of serviceIds) {
    settings.services[id] = (SERVICE_FEATURE_IDS[id] || []).length ? true : master.checked;
  }
  save();
});
if (storageSelection && chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== storageSelection.name || !changes[KEY]) return;
    const migrated = applyStoredSettings(changes[KEY].newValue || {});
    syncControlsFromSettings();
    if (migrated) save();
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
    const migrated = applyStoredSettings(stored[KEY] || {});
    status.textContent = "";
    render();
    if (migrated) save();
  });
}
