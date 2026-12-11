(function initialiseGeminiMatcher(root) {
  "use strict";

  const GLOBAL_FEATURE_PATTERNS = Object.freeze([
    /\bgemini\b/i,
    /\bAI\s+Mode\b/i,
    /\bAI\s+Overviews?\b/i,
    /\bAsk\s+YouTube\b/i,
    /\bAsk\s+Studio\b/i,
    /\bAsk\s+Advis[eo]r\b/i,
    /\bSide\s+Panel\s+Chat\b/i,
    /\bCode\s+Explain\b/i,
    /\bSearch\s+Summaries?\b/i
  ]);

  const PROMOTION_PATTERNS = Object.freeze([
    /\bGet\s+more\s+with\s+(?:Google\s+Workspace|Google\s+AI)\b/i,
    /\b(?:Google\s+Workspace|Google\s+AI)\s+(?:upgrade\s+)?(?:offers?|promotions?|promos?)\b/i,
    /\bUpgrade\s+(?:to|your)\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i,
    /\bTry\s+(?:Google\s+Workspace|Google\s+AI)\s+(?:features?|plans?)\b/i
  ]);

  const PROMOTION_PANEL_PATTERN = /^\s*(?:(?:Google\s+Workspace|Google\s+AI)\s+(?:upgrade\s+)?(?:offer|promotion|promo)|Get\s+more\s+with\s+(?:Google\s+Workspace|Google\s+AI)|Upgrade\s+to\s+(?:Google\s+Workspace|Google\s+AI|Gemini))\b/i;

  const SEARCH_PATTERNS = Object.freeze([
    /\bAI[-\s]+answers?\b/i,
    /\bAI[-\s]+responses?\b/i,
    /\bAI\s+tools?\b/i,
    /\bmodel\s+picker\b/i,
    /\bGoogle\s+Labs\b/i,
    /\bAI\s+(?:offers?|promotions?|promos?)\b/i,
    /\bGoogle\s+AI\s+(?:offers?|promotions?|plans?)\b/i,
    /\bTry\s+(?:Google\s+AI|AI\s+Mode)\b/i,
    /\bUpgrade\s+to\s+(?:Google\s+AI|Gemini)\b/i,
    ...PROMOTION_PATTERNS
  ]);

  const GMAIL_PATTERNS = Object.freeze([
    /\bAI\s+Inbox\b/i,
    /\b(?:email|conversation|thread|search)\s+summar(?:y|ies)\b/i,
    /\bAI\s+Overview\b/i,
    /\bSummari[sz]e\s+(?:this\s+)?(?:email|thread|conversation|message)\b/i,
    /\bWhat(?:'|’)s\s+this\s+email\s+about\??/i,
    /\bHelp\s+me\s+write\b/i,
    /\bProofread\b/i,
    /\bRefine\b/i,
    /\bAI[-\s]+(?:editing|writing)\b/i,
    /\bSuggested\s+repl(?:y|ies)\b/i,
    /\bSuggest\s+a\s+reply\b/i,
    /\bAutomate\b/i,
    /\bWorkspace\s+Studio\b/i,
    /^\s*Studio\s*$/i,
    /^\s*Upgrade(?:\s+now)?\s*$/i,
    /\b(?:Upgrade\s+to|Explore)\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i,
    /\b(?:Workspace|Google\s+AI)\s+upgrade\s+offers?\b/i,
    ...PROMOTION_PATTERNS
  ]);

  const DRIVE_PATTERNS = Object.freeze([
    /\bSummari[sz](?:e|ing|ed)?\s+(?:this\s+)?(?:file|folder|document|drive)\b/i,
    /\b(?:file|folder)\s+summar(?:y|ies)\b/i,
    /\bCatch[-\s]?up(?:\s+suggestions?)?\b/i,
    /\bAudio\s+Overviews?\b/i,
    /\bCreate\s+audio\s+overview\b/i,
    /\bAI[-\s]+search\b/i,
    /\bSearch\s+with\s+AI\b/i,
    /\bAI\s+prompt\s+suggestions?\b/i,
    /^\s*Upgrade(?:\s+now)?\s*$/i,
    /\b(?:Upgrade\s+to|Explore)\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i,
    ...PROMOTION_PATTERNS
  ]);

  const DOCS_COMMON_PATTERNS = Object.freeze([
    /\\bRefine\\b/i,
    /\bHelp\s+me\s+write\b/i,
    /\bProofread\b/i,
    /\bAI\s+editing\b/i,
    /\bAI[-\s]+(?:editing|writing|search|prompt)\s+suggestions?\b/i,
    /\bFloating\s+AI\s+prompts?\b/i,
    /\bAI\s+summar(?:y|ies)\b/i,
    /\bAI\s+columns?\b/i,
    /\bListen\s+to\s+this\s+tab\b/i,
    /^\s*Upgrade(?:\s+now)?\s*$/i,
    /\b(?:Upgrade\s+to|Explore)\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i,
    ...PROMOTION_PATTERNS
  ]);

  const DOCS_PATTERNS = Object.freeze([
    ...DOCS_COMMON_PATTERNS,
    /\b(?:Generate|Create)\s+(?:an?\s+)?(?:AI\s+)?images?\b/i,
    /\bAI\s+image\s+generation\b/i,
    /\b(?:Generate|Create)\s+(?:an?\s+)?(?:AI\s+)?tables?\s+(?:with|using)\s+(?:AI|Gemini)\b/i,
    /\bAI\s+tables?\b/i,
    /\b(?:Generate|Create)\s+(?:AI\s+)?columns?\s+(?:with|using)\s+(?:AI|Gemini)\b/i
  ]);

  const SHEETS_PATTERNS = Object.freeze([
    ...DOCS_COMMON_PATTERNS,
    /\bCanvas\b/i,
    /\bAI\s+tables?\b/i,
    /\bAI\s+columns?\b/i,
    /\bAI\s+analysis\b/i,
    /\bAnalysis\s+suggestions?\b/i,
    /\bAnaly[sz]e\s+(?:this\s+)?(?:spreadsheet|sheet|data)\s+with\s+AI\b/i,
    /\bHelp\s+me\s+analy[sz]e\b/i
  ]);

  const SLIDES_PATTERNS = Object.freeze([
    ...DOCS_COMMON_PATTERNS,
    /\b(?:Generate|Create)\s+(?:new\s+)?slides?\b/i,
    /\b(?:Generate|Create)\s+(?:a\s+)?presentation\b/i,
    /\bHelp\s+me\s+create\s+a\s+slide\b/i,
    /\bHelp\s+me\s+visuali[sz]e\b/i,
    /\b(?:Generate|Create)\s+(?:an?\s+)?(?:AI\s+)?images?\b/i,
    /\bAI\s+image\s+generation\b/i,
    /\bSummari[sz]e\s+(?:this\s+)?presentation\b/i,
    /\bTurn\s+into\s+video\b/i,
    /\bGenerate\s+video\b/i
  ]);

  const YOUTUBE_PATTERNS = Object.freeze([
    /\bAsk\s+AI\b/i,
    /\bSummari[sz]e\s+(?:this\s+)?video\b/i,
    /\bVideo\s+summar(?:y|ies)\b/i,
    /\bAI\s+video\s+summar(?:y|ies)\b/i,
    /\bAI\s+discover(?:y|ies)\b/i,
    /\bDiscover\s+with\s+AI\b/i
  ]);

  const YOUTUBE_STUDIO_PATTERNS = Object.freeze([
    /\bChannel\s+assistant\b/i,
    /\bCatch[-\s]?ups?\b/i,
    /\bInspiration(?:\s+and\s+brainstorming)?\b/i,
    /\bBrainstorm(?:ing)?\b/i,
    /\b(?:Generate|Create)\s+(?:an?\s+)?(?:AI\s+)?thumbnails?\b/i,
    /\bAI\s+thumbnails?\b/i
  ]);

  const MEET_PATTERNS = Object.freeze([
    /\bTake\s+notes\s+for\s+me\b/i,
    /\bIn[-\s]?person\s+(?:AI\s+)?notes\b/i,
    /\bAI\s+meeting\s+notes\b/i,
    /\bMeeting\s+summary\b/i,
    /\bSummary\s+so\s+far\b/i
  ]);

  const ADS_PATTERNS = Object.freeze([
    /\bAI\s+asset\s+generation\b/i,
    /\bGenerate\s+(?:AI\s+)?assets?\b/i,
    /\bAI[-\s]+generated\s+assets?\b/i,
    /\bAd\s+creation\s+assistant\b/i,
    /\bCreate\s+(?:an?\s+)?ad\s+with\s+AI\b/i,
    /\bAI[-\s]+powered\s+ad\s+creation\b/i
  ]);

  const CLOUD_PATTERNS = Object.freeze([
    /\bCode\s+Assist\b/i,
    /\bAI\s+code\s+help\b/i
  ]);

  const DEVELOPERS_PATTERNS = Object.freeze([
    /\bAI\s+summar(?:y|ies)\b/i,
    /\bAI\s+code\s+help\b/i,
    /\bCode\s+Assist\b/i,
    /\bAI\s+Overview\b/i
  ]);

  const LABEL_ATTRIBUTES = Object.freeze([
    "aria-label",
    "title",
    "data-tooltip",
    "data-original-title",
    "data-tooltip-text"
  ]);

  const INTERACTIVE_ROLES = new Set([
    "button",
    "link",
    "menuitem",
    "menuitemcheckbox",
    "menuitemradio",
    "tab",
    "combobox",
    "option",
    "switch"
  ]);

  const PANEL_ROLES = new Set(["region", "dialog", "alertdialog", "complementary"]);

  function readAttribute(element, name) {
    if (!element || typeof element.getAttribute !== "function") return null;
    return element.getAttribute(name);
  }

  function normalizeText(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function matchesAny(value, patterns) {
    const text = normalizeText(value);
    return Boolean(text) && patterns.some((pattern) => pattern.test(text));
  }

  function getFeaturePatterns(context) {
    const hostname = String(context && context.hostname ? context.hostname : "")
      .toLowerCase()
      .replace(/\.$/, "")
      .replace(/^www\./, "");
    const pathname = String(context && context.pathname ? context.pathname : "/");

    if (/^google\.[a-z.]+$/.test(hostname)) return SEARCH_PATTERNS;
    if (hostname === "mail.google.com") return GMAIL_PATTERNS;
    if (hostname === "drive.google.com") return DRIVE_PATTERNS;
    if (hostname === "docs.google.com") {
      if (pathname.startsWith("/spreadsheets")) return SHEETS_PATTERNS;
      if (pathname.startsWith("/presentation")) return SLIDES_PATTERNS;
      return DOCS_PATTERNS;
    }
    if (hostname === "meet.google.com") return MEET_PATTERNS;
    if (hostname === "youtube.com" || hostname.endsWith(".youtube.com")) {
      return hostname === "studio.youtube.com" ? YOUTUBE_STUDIO_PATTERNS : YOUTUBE_PATTERNS;
    }
    if (hostname === "ads.google.com") return ADS_PATTERNS;
    if (hostname === "console.cloud.google.com") return CLOUD_PATTERNS;
    if (hostname === "developers.google.com") return DEVELOPERS_PATTERNS;
    return [];
  }

  function getPanelHeadingPatterns(context) {
    const hostname = String(context && context.hostname ? context.hostname : "")
      .toLowerCase()
      .replace(/\.$/, "")
      .replace(/^www\./, "");
    const pathname = String(context && context.pathname ? context.pathname : "/");

    if (/^google\.[a-z.]+$/.test(hostname)) {
      return [/^\s*(?:AI\s+Overview|AI[-\s]+answer|AI[-\s]+response|AI[-\s]+generated\s+answer)\b/i];
    }
    if (hostname === "mail.google.com") {
      return [
        /^\s*(?:AI\s+Inbox|AI\s+Overview|Email\s+summary|Conversation\s+summary|Search\s+summary)\b/i,
        /^\s*(?:Google\s+Workspace|Google\s+AI)\s+(?:upgrade\s+)?(?:offer|promotion|promo)\b/i,
        /^\s*Get\s+more\s+with\s+(?:Google\s+Workspace|Google\s+AI)\b/i,
        /^\s*Upgrade\s+to\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i
      ];
    }
    if (hostname === "drive.google.com") {
      return [
        /^\s*(?:AI\s+Overview|Audio\s+Overview|File\s+summary|Folder\s+summary|AI\s+search)\b/i,
        /^\s*(?:Google\s+Workspace|Google\s+AI)\s+(?:upgrade\s+)?(?:offer|promotion|promo)\b/i,
        /^\s*Get\s+more\s+with\s+(?:Google\s+Workspace|Google\s+AI)\b/i,
        /^\s*Upgrade\s+to\s+(?:Google\s+Workspace|Google\s+AI|Gemini)\b/i
      ];
    }
    if (hostname === "docs.google.com") {
      if (pathname.startsWith("/spreadsheets")) {
        return [/^\s*(?:Gemini|AI\s+summary|Spreadsheet\s+summary|AI\s+analysis)\b/i, PROMOTION_PANEL_PATTERN];
      }
      if (pathname.startsWith("/presentation")) {
        return [/^\s*(?:Gemini|AI\s+summary|Presentation\s+summary)\b/i, PROMOTION_PANEL_PATTERN];
      }
      return [/^\s*(?:Gemini|AI\s+summary|Document\s+summary)\b/i, PROMOTION_PANEL_PATTERN];
    }
    if (hostname === "meet.google.com") {
      return [/^\s*(?:AI\s+meeting\s+notes|Meeting\s+summary|Summary\s+so\s+far)\b/i];
    }
    if (hostname === "youtube.com" || hostname.endsWith(".youtube.com")) {
      return hostname === "studio.youtube.com"
        ? [/^\s*(?:Channel\s+assistant|Inspiration|Brainstorming)\b/i]
        : [/^\s*(?:Video\s+summary|AI\s+video\s+summary)\b/i];
    }
    if (hostname === "ads.google.com") {
      return [/^\s*(?:AI\s+asset|Ad\s+creation\s+assistant)\b/i];
    }
    if (hostname === "developers.google.com") {
      return [/^\s*(?:AI\s+summary|AI\s+Overview|AI\s+code\s+help)\b/i];
    }
    return [];
  }

  function isInteractive(element) {
    const tagName = String(element && element.tagName ? element.tagName : "").toLowerCase();
    const role = String(readAttribute(element, "role") || "").toLowerCase();
    return tagName === "button" || tagName === "a" || INTERACTIVE_ROLES.has(role);
  }

  function isPanelLike(element) {
    const tagName = String(element && element.tagName ? element.tagName : "").toLowerCase();
    const role = String(readAttribute(element, "role") || "").toLowerCase();
    return PANEL_ROLES.has(role) || tagName === "aside" || (tagName === "section" && Boolean(role));
  }

  function serviceFor(context) {
    const host = String(context && context.hostname || '').toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
    const path = String(context && context.pathname || '/');
    if (/^google\.[a-z.]+$/.test(host)) return 'search';
    if (host === 'mail.google.com') return 'gmail';
    if (host === 'drive.google.com') return 'drive';
    if (host === 'docs.google.com') return path.startsWith('/spreadsheets') ? 'sheets' : path.startsWith('/presentation') ? 'slides' : 'docs';
    if (host === 'meet.google.com') return 'meet';
    if (host === 'youtube.com' || host.endsWith('.youtube.com')) return host === 'studio.youtube.com' ? 'youtubeStudio' : 'youtube';
    if (host === 'ads.google.com') return 'ads';
    if (host === 'console.cloud.google.com') return 'cloud';
    if (host === 'developers.google.com') return 'developers';
    return null;
  }
  function featureFor(element, context) {
    const host = String(context && context.hostname || '').toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
    const path = String(context && context.pathname || '/');
    const role = String(readAttribute(element, 'role') || '').toLowerCase();
    const text = normalizeText(LABEL_ATTRIBUTES.map((name) => readAttribute(element, name) || '').concat(isInteractive(element) ? [element.textContent || ''] : []).join(' '));
    if (/AI Mode/i.test(text)) return 'aimode';
    if ((/^google\./.test(host)) && /AI Overview|AI answer|AI response/i.test(text)) return 'overview';
    if (host === 'drive.google.com' && /Ask Gemini/i.test(text)) return 'drivechip';
    if (host === 'drive.google.com' && /menuitem/.test(role) && /Gemini/i.test(text)) return 'drivemenu';
    if (host === 'mail.google.com' && /Help me write/i.test(text)) return 'compose';
    if (host === 'docs.google.com' && /Listen to this tab/i.test(text)) return 'listen';
    if (host === 'docs.google.com' && /Refine/i.test(text)) return 'refine';
    if (/menuitem/.test(role) && /Gemini|AI|Refine|Proofread/i.test(text)) return 'menus';
    if (host === 'docs.google.com' && path.startsWith('/presentation') && /Generate|Create|image|slide|video|AI/i.test(text)) return 'sidetools';
    if (host === 'docs.google.com' && /Help me write/i.test(text)) return 'bottombar';
    if (/Ask Gemini/i.test(text)) return 'askbutton';
    if (isPanelLike(element) || /Gemini|Side Panel Chat|AI Inbox|summary/i.test(text)) return 'panel';
    if (matchesAny(text, GLOBAL_FEATURE_PATTERNS.concat(getFeaturePatterns(context)))) return 'panel';
    return null;
  }

  function featureEnabled(element, context, settings) {
    if (!settings.features) return true;
    const feature = featureFor(element, context);
    return feature ? settings.features[feature] !== false : false;
  }
  function shouldHideElement(element, context, settings = {}) {
    if (!element || typeof element !== "object") return false;

    const hostname = String(context && context.hostname ? context.hostname : "")
      .toLowerCase()
      .replace(/\.$/, "")
      .replace(/^www\./, "");
    // Calendar event and invitation controls are intentionally left untouched.
    const serviceEnabled = !settings.services || settings.services[serviceFor(context)] !== false;
    const globalPatterns = hostname === "calendar.google.com" || settings.globalGemini === false || !serviceEnabled ? [] : GLOBAL_FEATURE_PATTERNS;
    const featurePatterns = globalPatterns.concat(serviceEnabled ? getFeaturePatterns(context) : []);
    if (!featureEnabled(element, context, settings)) return false;
    for (const attribute of LABEL_ATTRIBUTES) {
      if (matchesAny(readAttribute(element, attribute), featurePatterns)) return true;
    }

    if (isInteractive(element) && matchesAny(element.textContent, featurePatterns)) return true;

    if (isPanelLike(element)) {
      const panelText = normalizeText(element.textContent).slice(0, 240);
      return serviceEnabled && matchesAny(panelText, getPanelHeadingPatterns(context));
    }

    return false;
  }

  const api = Object.freeze({
    labelAttributes: LABEL_ATTRIBUTES,
    shouldHideElement
  });

  root.HideGeminiMatcher = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
