(function () {
  const hasDOM = typeof document !== "undefined";
  const metricConfig = [
    { key: "fairness", label: "Hiring fairness & low bias", description: "Prioritizes the modeled likelihood of lower name-related bias in hiring-style treatment. This is a population-level proxy, not an individual outcome.", defaultWeight: 0, evidence: "strong" },
    { key: "credibility", label: "Professional credibility signal", description: "Prioritizes names with stronger modeled professional-status and competence perceptions. Evidence is moderate and context-dependent.", defaultWeight: 0, evidence: "moderate" },
    { key: "warmth", label: "Warmth / likability perception", description: "Prioritizes names with stronger modeled warmth and likability perceptions. These are social stereotypes, not objective personal traits.", defaultWeight: 0, evidence: "moderate" },
    { key: "leadership", label: "Leadership / executive signal", description: "Prioritizes an exploratory proxy for leadership or executive perception. Evidence is mixed, and the score does not predict actual leadership ability.", defaultWeight: 0, evidence: "mixed" },
    { key: "distinctive", label: "Distinctive but not extreme", description: "Prioritizes names in a modeled middle ground between common familiarity and extreme rarity, using popularity and style signals.", defaultWeight: 0, evidence: "moderate" },
    { key: "pronounceability", label: "Local pronounceability", description: "Prioritizes spelling and phonetic patterns likely to be easier to pronounce in the selected region, including vowels, clusters, and rare letters.", defaultWeight: 0, evidence: "strong" },
    { key: "portability", label: "International portability", description: "Prioritizes names with broader regional presence and phonetic patterns that the model treats as easier to transfer across language contexts.", defaultWeight: 0, evidence: "moderate" }
  ];
  const weightLabels = ["V-Low", "Low", "Med", "High", "V-High", "Crucial"];
  const metricEvidenceCatalog = {
    fairness: {
      evidenceStrength: "strong",
      sampleCoverage: "US + multi-country correspondence studies (1990s-2020s)",
      sources: ["10.1257/0002828042002561", "10.1073/pnas.1706255114", "10.1016/j.euroecorev.2022.104315"]
    },
    credibility: {
      evidenceStrength: "moderate",
      sampleCoverage: "Name-stereotype and expectation studies (US-focused, multiple decades)",
      sources: ["10.1037/h0034978", "10.1177/0261927X07309514"]
    },
    warmth: {
      evidenceStrength: "moderate",
      sampleCoverage: "Name-perception and stereotype studies (primarily social-perception contexts)",
      sources: ["10.1037/h0034978", "10.1177/0261927X07309514"]
    },
    leadership: {
      evidenceStrength: "mixed",
      sampleCoverage: "Indirect/contested proxies; exploratory interpretation only",
      sources: ["10.1037/a0021990", "10.1177/0956797611413937"]
    },
    distinctive: {
      evidenceStrength: "moderate",
      sampleCoverage: "Frequency/perception proxy evidence; context dependent",
      sources: ["10.1177/0261927X07309514"]
    },
    pronounceability: {
      evidenceStrength: "strong",
      sampleCoverage: "Cross-context name-recognition and treatment pathway relevance",
      sources: ["10.15195/v4.a19", "10.15195/v6.a18", "10.1016/j.euroecorev.2022.104315"]
    },
    portability: {
      evidenceStrength: "moderate",
      sampleCoverage: "Cross-market transfer proxy from region priors + phonetic ease",
      sources: ["10.15195/v6.a18", "10.1016/j.euroecorev.2022.104315"]
    }
  };

  const fallbackGeneratedPool = [
    { name: "Elena", sex: "girl", style: "international" },
    { name: "Nora", sex: "girl", style: "classic" },
    { name: "Maya", sex: "girl", style: "modern" },
    { name: "Sofia", sex: "girl", style: "classic" },
    { name: "Amelia", sex: "girl", style: "classic" },
    { name: "Mila", sex: "girl", style: "modern" },
    { name: "Lea", sex: "girl", style: "international" },
    { name: "Ayla", sex: "girl", style: "unique" },
    { name: "Noah", sex: "boy", style: "classic" },
    { name: "Liam", sex: "boy", style: "modern" },
    { name: "Ethan", sex: "boy", style: "classic" },
    { name: "Leo", sex: "boy", style: "international" },
    { name: "Milo", sex: "boy", style: "modern" },
    { name: "Kai", sex: "boy", style: "international" },
    { name: "Hugo", sex: "boy", style: "classic" },
    { name: "Arlo", sex: "boy", style: "unique" },
    { name: "Ari", sex: "any", style: "international" },
    { name: "Sage", sex: "any", style: "unique" },
    { name: "Remi", sex: "any", style: "modern" },
    { name: "Rowan", sex: "any", style: "modern" },
    { name: "Alex", sex: "any", style: "classic" },
    { name: "Jordan", sex: "any", style: "classic" },
    { name: "Robin", sex: "any", style: "classic" },
    { name: "Nova", sex: "any", style: "unique" },
    { name: "Luca", sex: "any", style: "international" },
    { name: "Iris", sex: "girl", style: "classic" },
    { name: "Theo", sex: "boy", style: "classic" },
    { name: "Clara", sex: "girl", style: "classic" },
    { name: "Nico", sex: "any", style: "international" },
    { name: "Zara", sex: "girl", style: "modern" }
  ];

  const elements = hasDOM ? {
    modeInputs: Array.from(document.querySelectorAll('input[name="mode"]')),
    runButton: document.getElementById("runButton"),
    rankSection: document.getElementById("rankSection"),
    generateSection: document.getElementById("generateSection"),
    nameInput: document.getElementById("nameInput"),
    weightsSection: document.getElementById("weightsSection"),
    weightsGrid: document.getElementById("weightsGrid"),
    resultsCard: document.getElementById("resultsCard"),
    resultsHeading: document.getElementById("resultsHeading"),
    resultsSubtitle: document.getElementById("resultsSubtitle"),
    resultsBody: document.getElementById("resultsBody"),
    sortButtons: Array.from(document.querySelectorAll("button[data-sort-key]")),
    detailSummary: document.getElementById("detailSummary"),
    detailConfidence: document.getElementById("detailConfidence"),
    detailDrivers: document.getElementById("detailDrivers"),
    regionSelect: document.getElementById("regionSelect"),
    regionGenerateSelect: document.getElementById("regionGenerateSelect"),
    rankContextControls: document.getElementById("rankContextControls"),
    sexSelect: document.getElementById("sexSelect"),
    styleSelect: document.getElementById("styleSelect"),
    lengthSelect: document.getElementById("lengthSelect"),
    startsWithInput: document.getElementById("startsWithInput"),
    containsInput: document.getElementById("containsInput"),
    avoidInput: document.getElementById("avoidInput"),
    countSelect: document.getElementById("countSelect")
  } : null;

  let currentMode = "rank";
  let namesDataset = [];
  let namesByLower = new Map();
  let regionalPriors = {};
  let usingFallbackDataset = false;
  const lastResultsByMode = {
    rank: [],
    generate: []
  };
  const lastCandidateCountByMode = {
    rank: 0,
    generate: 0
  };
  const sortStateByMode = {
    rank: { key: null, direction: null },
    generate: { key: null, direction: null }
  };

  if (hasDOM) {
    init();
  }

  function init() {
    renderWeightControls();
    elements.modeInputs.forEach((input) => input.addEventListener("change", onModeChange));
    elements.regionSelect.addEventListener("change", () => {
      elements.regionGenerateSelect.value = elements.regionSelect.value;
    });
    elements.regionGenerateSelect.addEventListener("change", () => {
      elements.regionSelect.value = elements.regionGenerateSelect.value;
    });
    elements.runButton.addEventListener("click", runAnalysis);
    elements.sortButtons.forEach((button) => {
      button.addEventListener("click", () => cycleResultSort(button.dataset.sortKey));
    });
    loadLocalDataset();
    onModeChange();
  }

  function renderWeightControls() {
    elements.weightsGrid.innerHTML = metricConfig.map((metric) => (
      `<article class="weight-item">
        <header>
          <span>${metric.label}</span>
          <span class="weight-status">
            <output id="weight-label-${metric.key}" class="weight-level">${weightLabels[metric.defaultWeight]}</output>
            <span class="help-icon" tabindex="0" role="note" title="${metric.description}" aria-label="${metric.description}">?</span>
          </span>
        </header>
        <input type="range" min="0" max="5" step="1" value="${metric.defaultWeight}" id="slider-${metric.key}" aria-label="${metric.label} importance">
      </article>`
    )).join("");

    metricConfig.forEach((metric) => {
      const slider = document.getElementById(`slider-${metric.key}`);
      const label = document.getElementById(`weight-label-${metric.key}`);
      updateWeightLabel(label, Number(slider.value));
      slider.addEventListener("input", () => {
        updateWeightLabel(label, Number(slider.value));
      });
    });
  }

  function updateWeightLabel(labelElement, level) {
    labelElement.textContent = weightLabels[level];
    labelElement.className = `weight-level level-${level}`;
  }

  function onModeChange() {
    const selected = elements.modeInputs.find((input) => input.checked);
    currentMode = selected ? selected.value : "rank";

    const rankVisible = currentMode === "rank";
    elements.rankSection.classList.toggle("hidden", !rankVisible);
    elements.rankSection.setAttribute("aria-hidden", String(!rankVisible));
    elements.rankContextControls.classList.toggle("hidden", !rankVisible);
    elements.rankContextControls.setAttribute("aria-hidden", String(!rankVisible));
    elements.generateSection.classList.toggle("hidden", rankVisible);
    elements.generateSection.setAttribute("aria-hidden", String(rankVisible));
    elements.weightsSection.classList.toggle("hidden", rankVisible);
    elements.weightsSection.setAttribute("aria-hidden", String(rankVisible));
    elements.runButton.textContent = rankVisible ? "Rank names" : "Generate & rank";
    renderCurrentModeResults();
  }

  async function loadLocalDataset() {
    try {
      const [namesResponse, priorsResponse] = await Promise.all([
        fetch("/p/naming/names-dataset.json", { cache: "no-store" }),
        fetch("/p/naming/region-name-priors.json", { cache: "no-store" })
      ]);
      if (!namesResponse.ok) {
        throw new Error(`Names dataset HTTP ${namesResponse.status}`);
      }
      if (!priorsResponse.ok) {
        throw new Error(`Region priors HTTP ${priorsResponse.status}`);
      }

      const payload = await namesResponse.json();
      regionalPriors = await priorsResponse.json();
      if (!Array.isArray(payload) || !payload.length || typeof regionalPriors !== "object" || regionalPriors === null) {
        throw new Error("Invalid dataset shape");
      }
      namesDataset = buildEnrichedDataset(payload, regionalPriors);
      namesByLower = new Map(namesDataset.map((item) => [item.name.toLowerCase(), item]));
      usingFallbackDataset = false;
    } catch (error) {
      namesDataset = fallbackGeneratedPool.map((item) => ({
        name: item.name,
        sex: item.sex,
        style: item.style,
        popularity: 50,
        avgYear: 2000,
        regionHints: []
      }));
      namesByLower = new Map(namesDataset.map((item) => [item.name.toLowerCase(), item]));
      usingFallbackDataset = true;
      console.error("Failed to load local names dataset:", error);
    }
  }

  function runAnalysis() {
    const names = currentMode === "rank" ? parseManualNames() : buildGeneratedNames();
    if (!names.length) {
      window.alert("Please provide at least one valid name or broaden your generator filters.");
      return;
    }

    const context = readContext();
    const weights = currentMode === "generate" ? readWeights() : rankModeWeights();
    const resultLimit = currentMode === "generate" ? Number(elements.countSelect.value) : 50;
    lastCandidateCountByMode[currentMode] = names.length;
    let scored = [];
    try {
      scored = names.map((name) => scoreName(name, weights, context))
        .sort((a, b) => b.overall - a.overall)
        .slice(0, resultLimit)
        .map((item, idx) => ({ ...item, rank: idx + 1 }));
    } catch (error) {
      console.error("Scoring failed:", error);
      window.alert("Unable to compute research-backed scores because some evidence metadata is missing.");
      return;
    }

    lastResultsByMode[currentMode] = scored;
    renderCurrentModeResults(true);
  }

  function parseManualNames() {
    return elements.nameInput.value
      .split(/[\n,]+/)
      .map((chunk) => chunk.trim())
      .filter((chunk, index, arr) => chunk.length > 1 && arr.indexOf(chunk) === index);
  }

  function buildGeneratedNames() {
    const poolSource = namesDataset.length ? namesDataset : fallbackGeneratedPool;
    const region = elements.regionGenerateSelect.value;
    const sex = elements.sexSelect.value;
    const style = elements.styleSelect.value;
    const length = elements.lengthSelect.value;
    const startsWith = elements.startsWithInput.value.trim().toLowerCase();
    const contains = elements.containsInput.value.trim().toLowerCase();
    const avoidChars = elements.avoidInput.value.toLowerCase().replace(/[^a-z]/g, "");
    const count = Number(elements.countSelect.value);

    let pool = poolSource.filter((item) => {
      if (sex !== "any" && item.sex !== sex && item.sex !== "any") {
        return false;
      }
      if (style !== "any" && item.style !== style) {
        return false;
      }
      if (length !== "any") {
        if (length === "short" && (item.name.length < 3 || item.name.length > 4)) {
          return false;
        }
        if (length === "medium" && (item.name.length < 5 || item.name.length > 6)) {
          return false;
        }
        if (length === "long" && item.name.length < 7) {
          return false;
        }
      }
      if (startsWith && !item.name.toLowerCase().startsWith(startsWith)) {
        return false;
      }
      if (contains && !item.name.toLowerCase().includes(contains)) {
        return false;
      }
      if (avoidChars && [...avoidChars].some((char) => item.name.toLowerCase().includes(char))) {
        return false;
      }
      return true;
    });

    if (!pool.length) {
      return [];
    }

    if (region === "latam" || region === "apac") {
      const regionAligned = pool.filter((item) => getRegionAffinity(item, region) >= 6);
      if (regionAligned.length > 0) {
        pool = regionAligned;
      }
    }

    return pool.map((item) => item.name);
  }

  function readWeights() {
    const weights = {};
    metricConfig.forEach((metric) => {
      const slider = document.getElementById(`slider-${metric.key}`);
      weights[metric.key] = Number(slider.value);
    });
    return weights;
  }

  function rankModeWeights() {
    return {
      fairness: 1.25,
      credibility: 1.0,
      warmth: 1.0,
      leadership: 0,
      distinctive: 0.75,
      pronounceability: 1.25,
      portability: 0.95
    };
  }

  function readContext() {
    return {
      region: currentMode === "generate" ? elements.regionGenerateSelect.value : elements.regionSelect.value
    };
  }

  function scoreName(name, weights, context) {
    const profile = namesByLower.get(name.toLowerCase()) || null;
    const base = deriveBaseScores(name, context, profile);
    const rawMetrics = {
      fairness: clamp(base.fairness),
      credibility: clamp(base.credibility),
      warmth: clamp(base.warmth),
      leadership: clamp(base.leadership),
      distinctive: clamp(base.distinctive),
      pronounceability: clamp(base.pronounceability),
      portability: clamp(base.portability)
    };
    const scoredMetrics = buildConfidenceAdjustedMetrics(rawMetrics, context, base.signals);
    const metrics = extractMetricScores(scoredMetrics);
    const localFit = computeLocalFit(metrics, base.signals, context);

    const overall = weightedScore(metrics, weights);
    const globalPortability = computeGlobalPortability(metrics, base.signals);

    return {
      name,
      overall,
      localFit,
      globalPortability,
      metrics,
      metricDetails: scoredMetrics,
      contextScope: {
        region: context.region
      }
    };
  }

  function deriveBaseScores(name, context, profile) {
    const clean = name.toLowerCase().replace(/[^a-z]/g, "");
    const length = clean.length || 1;
    const vowels = (clean.match(/[aeiou]/g) || []).length;
    const vowelRatio = vowels / length;
    const rareLetters = (clean.match(/[qzxjk]/g) || []).length;
    const consonantClusters = countConsonantClusters(clean);
    const endsSoft = /[aei]$/.test(clean);
    const known = Boolean(profile);
    const popularity = known && typeof profile.popularity === "number" ? profile.popularity : 10;
    const style = known && typeof profile.style === "string" ? profile.style : "unique";
    const avgYear = known && typeof profile.avgYear === "number" ? profile.avgYear : 2005;
    const rarity = 100 - popularity;
    const regionAffinity = getRegionAffinity(profile, context.region);
    const lexicalSignals = detectLexicalSignals(clean);

    let pronounceability = 75;
    pronounceability += vowelRatio >= 0.3 && vowelRatio <= 0.75 ? 4 : -4;
    pronounceability += endsSoft ? 2 : 0;
    pronounceability -= rareLetters * 12;
    pronounceability -= consonantClusters * 12;
    pronounceability -= Math.max(0, length - 9) * 3;
    pronounceability -= Math.max(0, 3 - length) * 8;
    if (!known) {
      pronounceability -= 5;
    }
    pronounceability = clamp(pronounceability);

    let fairness = 24 + pronounceability * 0.44 + popularity * 0.3;
    let credibility = 20 + pronounceability * 0.42 + popularity * 0.4;
    let leadership = 18 + pronounceability * 0.39 + popularity * 0.39;
    let warmth = 24 + pronounceability * 0.52 + vowelRatio * 16 + (endsSoft ? 3 : 0) - rareLetters * 3;
    let portability = 22 + pronounceability * 0.27 + popularity * 0.18 + vowelRatio * 12 - rareLetters * 8 - consonantClusters * 10;

    if (style === "international") {
      portability += 7;
    }
    if (style === "classic") {
      credibility += 4;
      leadership += 3;
    }
    if (style === "unique") {
      fairness -= 5;
      leadership -= 3;
      credibility -= 2;
    }
    if (avgYear < 1985) {
      credibility += 2;
    }
    if (!known) {
      fairness -= 8;
      credibility -= 7;
      leadership -= 7;
      portability -= 6;
    }

    fairness += regionAffinity * 1.0;
    credibility += regionAffinity * 0.8;
    leadership += regionAffinity * 0.65;
    warmth += regionAffinity * 0.45;

    fairness += context.region === "us" || context.region === "uk" ? 1 : 0;
    if (context.region === "apac" && rareLetters > 0) {
      fairness -= 4;
    }

    const distinctiveTarget = 58;
    let distinctive = 100 - Math.abs(rarity - distinctiveTarget) * 1.1;
    if (style === "unique") {
      distinctive += 5;
    }
    if (known && popularity >= 85) {
      distinctive -= 8;
    }
    if (known && popularity <= 8) {
      distinctive -= 8;
    }
    if (!known) {
      distinctive -= 6;
    }

    if (lexicalSignals.isProfane) {
      pronounceability -= 18;
      fairness -= 28;
      credibility -= 35;
      leadership -= 45;
      warmth -= 22;
      portability -= 20;
      distinctive -= 12;
    } else if (lexicalSignals.isClearlyNonNameToken) {
      fairness -= 8;
      credibility -= 12;
      leadership -= 14;
      warmth -= 5;
      portability -= 8;
      distinctive -= 6;
    }

    fairness = applyContrast(clamp(fairness), 1.12);
    credibility = applyContrast(clamp(credibility), 1.12);
    warmth = applyContrast(clamp(warmth), 1.08);
    leadership = applyContrast(clamp(leadership), 1.12);
    distinctive = applyContrast(clamp(distinctive), 1.0);
    pronounceability = applyContrast(pronounceability, 1.12);
    portability = applyContrast(clamp(portability), 1.14);

    return {
      pronounceability,
      warmth,
      credibility,
      leadership,
      distinctive,
      fairness,
      portability,
      signals: {
        known,
        style,
        popularity,
        avgYear,
        regionAffinity,
        regionHintCount: known && Array.isArray(profile.regionHints) ? profile.regionHints.length : 0,
        vowelRatio,
        length,
        endsSoft,
        rareLetters,
        consonantClusters,
        lexicalSignals
      }
    };
  }

  function detectLexicalSignals(clean) {
    const profanityAllowlist = new Set([
      "rakshit",
      "dick"
    ]);
    const profanityFragments = [
      "shit",
      "fuck",
      "cunt",
      "dick",
      "whore",
      "slut",
      "bitch"
    ];
    const nonNameTokenBlocklist = new Set([
      "backrub"
    ]);
    const bodyFragments = ["back", "butt", "ass"];
    const actionFragments = ["rub", "lick", "slap", "stab", "kill", "punch"];
    const containsBodyFragment = bodyFragments.some((fragment) => clean.includes(fragment));
    const containsActionFragment = actionFragments.some((fragment) => clean.includes(fragment));
    const isProfane = !profanityAllowlist.has(clean) && profanityFragments.some((fragment) => clean.includes(fragment));
    return {
      isProfane,
      isClearlyNonNameToken: nonNameTokenBlocklist.has(clean) || (containsBodyFragment && containsActionFragment)
    };
  }

  function countConsonantClusters(value) {
    let clusters = 0;
    let run = 0;
    for (const char of value) {
      if ("aeiou".includes(char)) {
        run = 0;
      } else {
        run += 1;
        if (run === 3) {
          clusters += 1;
        }
      }
    }
    return clusters;
  }

  function applyContrast(score, factor) {
    return clamp(50 + (score - 50) * factor);
  }

  function buildEnrichedDataset(baseDataset, priors) {
    const byName = new Map();

    baseDataset.forEach((item) => {
      const normalized = normalizeName(item.name);
      if (!normalized) {
        return;
      }
      byName.set(normalized, {
        ...item,
        name: item.name,
        regionHints: []
      });
    });

    Object.entries(priors).forEach(([region, names]) => {
      if (!Array.isArray(names)) {
        return;
      }
      names.forEach((name) => {
        const normalized = normalizeName(name);
        if (!normalized) {
          return;
        }
        if (byName.has(normalized)) {
          const existing = byName.get(normalized);
          if (!existing.regionHints.includes(region)) {
            existing.regionHints.push(region);
          }
          return;
        }
        byName.set(normalized, {
          name: name.trim(),
          sex: "any",
          style: "international",
          popularity: 42,
          avgYear: 2000,
          regionHints: [region]
        });
      });
    });

    return Array.from(byName.values()).sort((a, b) => {
      if (b.popularity !== a.popularity) {
        return b.popularity - a.popularity;
      }
      return a.name.localeCompare(b.name);
    });
  }

  function normalizeName(value) {
    if (typeof value !== "string") {
      return "";
    }
    return value.trim().toLowerCase();
  }

  function getRegionAffinity(profile, region) {
    if (!profile || !Array.isArray(profile.regionHints) || !profile.regionHints.length) {
      return 0;
    }

    const hints = new Set(profile.regionHints);
    if (hints.has(region)) {
      return 14;
    }

    if (region === "uk") {
      if (hints.has("us")) {
        return 7;
      }
      if (hints.has("eu")) {
        return 4;
      }
    }
    if (region === "us") {
      if (hints.has("uk")) {
        return 7;
      }
      if (hints.has("eu")) {
        return 3;
      }
    }
    if (region === "eu") {
      if (hints.has("uk") || hints.has("latam")) {
        return 4;
      }
      if (hints.has("us")) {
        return 2;
      }
    }
    if (region === "latam") {
      if (hints.has("eu")) {
        return 3;
      }
      if (hints.has("us") || hints.has("uk")) {
        return -5;
      }
    }
    if (region === "apac") {
      if (hints.has("eu")) {
        return 1;
      }
      if (hints.has("us") || hints.has("uk")) {
        return -6;
      }
      if (hints.has("latam")) {
        return -3;
      }
    }

    return -2;
  }

  function weightedScore(metrics, weights) {
    const entries = Object.entries(weights);
    const totalWeight = entries.reduce((sum, entry) => sum + entry[1], 0);
    if (!totalWeight) {
      return Math.round(entries.reduce((sum, entry) => sum + metrics[entry[0]], 0) / entries.length);
    }
    const weighted = entries.reduce((sum, entry) => sum + metrics[entry[0]] * entry[1], 0);
    return Math.round(weighted / totalWeight);
  }

  function computeLocalFit(metrics, signals, context) {
    const familiarity = signals.known ? clamp(22 + signals.popularity * 0.65) : 32;
    let regionalResonance = 50 + signals.regionAffinity * 2.8;
    if (!signals.regionHintCount && signals.known) {
      const baseByPopularity = 50 + (signals.popularity - 40) * 0.18;
      const styleBoost = signals.style === "international" ? 4 : signals.style === "classic" ? 2 : 0;
      regionalResonance = baseByPopularity + styleBoost;

      if (context.region === "uk" || context.region === "us") {
        regionalResonance += 6;
      } else if (context.region === "eu") {
        regionalResonance += 2;
      } else if (context.region === "latam") {
        regionalResonance -= 8;
        regionalResonance += (signals.endsSoft ? 4 : 0) + signals.vowelRatio * 6;
        regionalResonance -= signals.consonantClusters * 4 + signals.rareLetters * 2;
      } else if (context.region === "apac") {
        regionalResonance -= 10;
        regionalResonance += signals.vowelRatio >= 0.35 && signals.vowelRatio <= 0.65 ? 4 : 0;
        regionalResonance -= signals.consonantClusters * 5 + signals.rareLetters * 3;
        regionalResonance -= signals.length >= 8 ? 3 : 0;
      }
    }
    const localFitRaw = (
      metrics.pronounceability * 0.3 +
      familiarity * 0.2 +
      clamp(regionalResonance) * 0.3 +
      metrics.warmth * 0.07 +
      metrics.credibility * 0.07 +
      metrics.fairness * 0.06
    );
    return clamp(localFitRaw);
  }

  function computeGlobalPortability(metrics, signals) {
    const crossRegionCoverage = signals.regionHintCount
      ? clamp(35 + signals.regionHintCount * 13)
      : (signals.known ? clamp(30 + signals.popularity * 0.5) : 40);
    const phoneticEase = clamp(
      100
      - signals.rareLetters * 18
      - signals.consonantClusters * 16
      + (signals.vowelRatio >= 0.35 && signals.vowelRatio <= 0.65 ? 8 : 0)
    );
    const portabilityRaw = (
      metrics.portability * 0.42 +
      metrics.pronounceability * 0.33 +
      crossRegionCoverage * 0.2 +
      phoneticEase * 0.05
    );
    return clamp(portabilityRaw);
  }

  function buildConfidenceAdjustedMetrics(rawMetrics, context, signals) {
    const details = {};
    Object.entries(rawMetrics).forEach(([metricKey, rawScore]) => {
      const evidence = metricEvidenceCatalog[metricKey] || {
        evidenceStrength: "weak",
        sampleCoverage: "No validated coverage",
        sources: []
      };
      if (!evidence.sources.length) {
        throw new Error(`Missing evidence sources for metric "${metricKey}"`);
      }
      const confidenceInterval = estimateConfidenceInterval(rawScore, evidence.evidenceStrength, context, signals);
      const confidenceAdjustedScore = clamp(rawScore - confidenceInterval.halfWidth * 0.6);
      details[metricKey] = {
        score: confidenceAdjustedScore,
        raw_score: rawScore,
        effect_size: computeProxyEffectSize(rawScore),
        confidence_interval: [confidenceInterval.lower, confidenceInterval.upper],
        evidence_strength: evidence.evidenceStrength,
        sample_coverage: evidence.sampleCoverage,
        sources: evidence.sources
      };
    });
    return details;
  }

  function estimateConfidenceInterval(score, evidenceStrength, context, signals) {
    const baseWidthByStrength = {
      strong: 8,
      moderate: 13,
      mixed: 19,
      weak: 25
    };
    const regionPenalty = (context.region === "latam" || context.region === "apac") ? 2 : 0;
    const unknownPenalty = signals.known ? 0 : 3;
    const halfWidth = baseWidthByStrength[evidenceStrength] + regionPenalty + unknownPenalty;
    return {
      lower: clamp(score - halfWidth),
      upper: clamp(score + halfWidth),
      halfWidth
    };
  }

  function computeProxyEffectSize(score) {
    return Number(((score - 50) / 20).toFixed(2));
  }

  function extractMetricScores(metricDetails) {
    const metrics = {};
    Object.entries(metricDetails).forEach(([metricKey, detail]) => {
      metrics[metricKey] = detail.score;
    });
    return metrics;
  }

  function clamp(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      deriveBaseScores,
      weightedScore,
      buildEnrichedDataset,
      sortResultsForColumn,
      scoreNameWithProfileForTest(name, context, profile, weights) {
        const scopedContext = {
          region: context.region || "uk"
        };
        const base = deriveBaseScores(name, scopedContext, profile);
        const rawMetrics = {
          fairness: clamp(base.fairness),
          credibility: clamp(base.credibility),
          warmth: clamp(base.warmth),
          leadership: clamp(base.leadership),
          distinctive: clamp(base.distinctive),
          pronounceability: clamp(base.pronounceability),
          portability: clamp(base.portability)
        };
        const metricDetails = buildConfidenceAdjustedMetrics(rawMetrics, scopedContext, base.signals);
        const metrics = extractMetricScores(metricDetails);
        return {
          metrics,
          metricDetails,
          localFit: computeLocalFit(metrics, base.signals, scopedContext),
          globalPortability: computeGlobalPortability(metrics, base.signals),
          overall: weightedScore(metrics, weights)
        };
      }
    };
  }

  function renderCurrentModeResults(scrollIntoView) {
    const modeResults = lastResultsByMode[currentMode];
    if (!modeResults.length) {
      elements.resultsCard.classList.add("hidden");
      return;
    }

    elements.resultsHeading.textContent = currentMode === "rank" ? "Rank results" : "Generated results";
    const activeContext = modeResults[0].contextScope;
    const contextSuffix = ` Context: ${activeContext.region.toUpperCase()}.`;
    elements.resultsSubtitle.textContent = currentMode === "rank"
      ? `These rankings come from your provided candidate list using evidence-gated weighting.${contextSuffix}`
      : `Showing top ${modeResults.length} of ${lastCandidateCountByMode.generate.toLocaleString()} matched names from ${usingFallbackDataset ? "the fallback bundled set" : "the local names dataset"}${namesDataset.length ? ` (${namesDataset.length.toLocaleString()} total)` : ""}.${contextSuffix}`;
    const sortState = sortStateByMode[currentMode];
    updateSortHeaders(sortState);
    renderResults(sortResultsForColumn(modeResults, sortState.key, sortState.direction), currentMode);

    if (scrollIntoView) {
      elements.resultsCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function cycleResultSort(key) {
    const current = sortStateByMode[currentMode];
    if (current.key !== key || current.direction === null) {
      sortStateByMode[currentMode] = { key, direction: "descending" };
    } else if (current.direction === "descending") {
      sortStateByMode[currentMode] = { key, direction: "ascending" };
    } else {
      sortStateByMode[currentMode] = { key: null, direction: null };
    }
    renderCurrentModeResults();
  }

  function updateSortHeaders(sortState) {
    elements.sortButtons.forEach((button) => {
      const header = button.closest("th");
      const isActive = button.dataset.sortKey === sortState.key;
      header.setAttribute("aria-sort", isActive ? sortState.direction : "none");
      const directionLabel = isActive
        ? ` currently sorted ${sortState.direction}`
        : " not currently sorted";
      const explanation = button.dataset.tooltip || button.textContent.trim();
      button.title = `${explanation}${directionLabel}.`;
      button.setAttribute("aria-label", `${button.dataset.sortKey} score. ${explanation}${directionLabel}. Activate to change sorting.`);
    });
  }

  function sortResultsForColumn(rows, key, direction) {
    if (!key || !direction) {
      return rows.slice();
    }

    const multiplier = direction === "ascending" ? 1 : -1;
    return rows
      .map((row, index) => ({ row, index }))
      .sort((a, b) => {
        const difference = readSortValue(a.row, key) - readSortValue(b.row, key);
        return difference === 0 ? a.index - b.index : difference * multiplier;
      })
      .map(({ row }) => row);
  }

  function readSortValue(row, key) {
    const value = key === "overall" || key === "localFit" || key === "globalPortability"
      ? row[key]
      : row.metrics[key];
    return Number(value);
  }

  function renderResults(rows, mode) {
    elements.resultsBody.innerHTML = rows.map((row) => (
      `<tr data-name="${row.name}">
        <td data-label="Name">${row.name}</td>
        <td data-label="Overall">${row.overall}</td>
        <td data-label="Local Fit">${row.localFit}</td>
        <td data-label="Global Portability">${row.globalPortability}</td>
        <td data-label="Fairness">${row.metrics.fairness}</td>
        <td data-label="Credibility">${row.metrics.credibility}</td>
        <td data-label="Warmth">${row.metrics.warmth}</td>
        <td data-label="Leadership">${row.metrics.leadership}</td>
      </tr>`
    )).join("");

    Array.from(elements.resultsBody.querySelectorAll("tr")).forEach((tr) => {
      tr.addEventListener("click", () => {
        const selected = lastResultsByMode[mode].find((item) => item.name === tr.dataset.name);
        if (selected) {
          renderDetail(selected);
        }
      });
    });

    elements.resultsCard.classList.remove("hidden");
    renderDetail(rows[0]);
  }

  function renderDetail(item) {
    elements.detailSummary.textContent = `${item.name} has a ${item.overall}/100 overall score, with local fit ${item.localFit} and global portability ${item.globalPortability}.`;
    elements.detailConfidence.textContent = confidenceLabel(item);

    const drivers = buildDrivers(item);
    elements.detailDrivers.innerHTML = drivers.map((driver) => `<li>${driver}</li>`).join("");
  }

  function confidenceLabel(item) {
    const anchors = [];
    if (item.metrics.fairness >= 75) {
      anchors.push("strong fairness signal");
    }
    if (item.metrics.pronounceability >= 78) {
      anchors.push("high pronounceability support");
    }
    return anchors.length
      ? `Confidence profile: ${anchors.join(", ")}.`
      : "Confidence profile: mixed-to-moderate across available indicators.";
  }

  function buildDrivers(item) {
    const list = [];
    if (item.metrics.portability >= 80) {
      list.push("High international portability across language contexts.");
    }
    if (item.metrics.pronounceability >= 80) {
      list.push("Pronunciation profile is robust for mainstream language groups.");
    }
    if (item.metrics.distinctive >= 70) {
      list.push("Distinctive profile without being extreme.");
    } else {
      list.push("Balanced familiarity profile with lower novelty risk.");
    }
    if (item.metrics.fairness >= 75) {
      list.push("Fairness index trends favorable in this selected context.");
    } else {
      list.push("Fairness index is moderate and context-sensitive.");
    }
    list.push(`Context scope: ${item.contextScope.region.toUpperCase()}.`);
    list.push(`Fairness evidence: ${formatMetricEvidence(item.metricDetails.fairness)}.`);
    list.push(`Credibility evidence: ${formatMetricEvidence(item.metricDetails.credibility)}.`);
    list.push(`Warmth evidence: ${formatMetricEvidence(item.metricDetails.warmth)}.`);
    list.push(`Leadership evidence: ${formatMetricEvidence(item.metricDetails.leadership)}.`);
    list.push("Interpretation remains population-level and non-deterministic.");
    return list;
  }

  function formatMetricEvidence(detail) {
    const sourceList = detail.sources.join(", ");
    const ciLabel = `${detail.confidence_interval[0]}-${detail.confidence_interval[1]}`;
    return `${detail.evidence_strength} support, proxy effect ${detail.effect_size}, CI ${ciLabel}, sources: ${sourceList}`;
  }
})();
