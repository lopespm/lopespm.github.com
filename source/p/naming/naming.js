(function () {
  const metricConfig = [
    { key: "fairness", label: "Hiring fairness / lower discrimination risk", defaultWeight: 0, evidence: "strong" },
    { key: "credibility", label: "Professional credibility signal", defaultWeight: 0, evidence: "moderate" },
    { key: "warmth", label: "Warmth / likability perception", defaultWeight: 0, evidence: "moderate" },
    { key: "leadership", label: "Leadership / executive signal", defaultWeight: 0, evidence: "mixed" },
    { key: "distinctive", label: "Distinctive but not extreme", defaultWeight: 0, evidence: "moderate" },
    { key: "pronounceability", label: "Local pronounceability", defaultWeight: 0, evidence: "strong" },
    { key: "portability", label: "International portability", defaultWeight: 0, evidence: "moderate" }
  ];
  const weightLabels = ["V-Low", "Low", "Med", "High", "V-High", "Crucial"];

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

  const elements = {
    modeInputs: Array.from(document.querySelectorAll('input[name="mode"]')),
    runButton: document.getElementById("runButton"),
    rerunButton: document.getElementById("rerunButton"),
    regenerateButton: document.getElementById("regenerateButton"),
    rankSection: document.getElementById("rankSection"),
    generateSection: document.getElementById("generateSection"),
    nameInput: document.getElementById("nameInput"),
    weightsSection: document.getElementById("weightsSection"),
    weightsGrid: document.getElementById("weightsGrid"),
    resultsCard: document.getElementById("resultsCard"),
    resultsHeading: document.getElementById("resultsHeading"),
    resultsSubtitle: document.getElementById("resultsSubtitle"),
    resultsBody: document.getElementById("resultsBody"),
    detailSummary: document.getElementById("detailSummary"),
    detailConfidence: document.getElementById("detailConfidence"),
    detailDrivers: document.getElementById("detailDrivers"),
    regionSelect: document.getElementById("regionSelect"),
    mobilitySelect: document.getElementById("mobilitySelect"),
    sexSelect: document.getElementById("sexSelect"),
    styleSelect: document.getElementById("styleSelect"),
    lengthSelect: document.getElementById("lengthSelect"),
    startsWithInput: document.getElementById("startsWithInput"),
    containsInput: document.getElementById("containsInput"),
    avoidInput: document.getElementById("avoidInput"),
    countSelect: document.getElementById("countSelect"),
    datasetStatus: document.getElementById("datasetStatus")
  };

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

  init();

  function init() {
    renderWeightControls();
    elements.modeInputs.forEach((input) => input.addEventListener("change", onModeChange));
    elements.runButton.addEventListener("click", runAnalysis);
    elements.rerunButton.addEventListener("click", () => {
      document.getElementById("modeCard").scrollIntoView({ behavior: "smooth" });
    });
    elements.regenerateButton.addEventListener("click", () => {
      if (currentMode !== "generate") {
        return;
      }
      runAnalysis();
    });
    loadLocalDataset();
    onModeChange();
  }

  function renderWeightControls() {
    elements.weightsGrid.innerHTML = metricConfig.map((metric) => (
      `<article class="weight-item">
        <header>
          <span>${metric.label}</span>
          <output id="weight-label-${metric.key}" class="weight-level">${weightLabels[metric.defaultWeight]}</output>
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
    elements.generateSection.classList.toggle("hidden", rankVisible);
    elements.generateSection.setAttribute("aria-hidden", String(rankVisible));
    elements.weightsSection.classList.toggle("hidden", rankVisible);
    elements.weightsSection.setAttribute("aria-hidden", String(rankVisible));
    elements.runButton.textContent = rankVisible ? "Rank names" : "Generate & rank";
    elements.regenerateButton.disabled = currentMode !== "generate";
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
      elements.datasetStatus.textContent = `Using local dataset: ${namesDataset.length.toLocaleString()} names loaded with regional priors.`;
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
      elements.datasetStatus.textContent = "Using bundled fallback set because the local dataset could not be loaded.";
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

    const weights = currentMode === "generate" ? readWeights() : rankModeWeights();
    const context = readContext();
    const resultLimit = currentMode === "generate" ? Number(elements.countSelect.value) : 50;
    lastCandidateCountByMode[currentMode] = names.length;
    const scored = names.map((name) => scoreName(name, weights, context))
      .sort((a, b) => b.overall - a.overall)
      .slice(0, resultLimit)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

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
    const region = elements.regionSelect.value;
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

    if (!contains && (region === "latam" || region === "apac")) {
      const regionAligned = pool.filter((item) => getRegionAffinity(item, region) >= 6);
      if (regionAligned.length >= Math.max(40, count * 3)) {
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
      fairness: 1,
      credibility: 1,
      warmth: 1,
      leadership: 1,
      distinctive: 1,
      pronounceability: 1,
      portability: 1
    };
  }

  function readContext() {
    return {
      region: elements.regionSelect.value,
      mobility: elements.mobilitySelect.value
    };
  }

  function scoreName(name, weights, context) {
    const profile = namesByLower.get(name.toLowerCase()) || null;
    const base = deriveBaseScores(name, context, profile);
    const metrics = {
      fairness: clamp(base.fairness),
      credibility: clamp(base.credibility),
      warmth: clamp(base.warmth),
      leadership: clamp(base.leadership),
      distinctive: clamp(base.distinctive),
      pronounceability: clamp(base.pronounceability),
      portability: clamp(base.portability)
    };

    const localFit = weightedScore(metrics, {
      fairness: weights.fairness,
      credibility: weights.credibility,
      warmth: weights.warmth,
      leadership: weights.leadership,
      distinctive: weights.distinctive,
      pronounceability: weights.pronounceability
    });

    const overall = weightedScore(metrics, weights);
    const globalPortability = metrics.portability;

    return {
      name,
      overall,
      localFit,
      globalPortability,
      metrics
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

    let fairness = 22 + pronounceability * 0.48 + popularity * 0.34;
    let credibility = 18 + pronounceability * 0.45 + popularity * 0.46;
    let leadership = 16 + pronounceability * 0.42 + popularity * 0.42;
    let warmth = 24 + pronounceability * 0.52 + vowelRatio * 16 + (endsSoft ? 3 : 0) - rareLetters * 3;
    let portability = 18 + pronounceability * 0.58 + popularity * 0.3 - rareLetters * 4;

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
    portability += regionAffinity * 0.35;

    fairness += context.region === "us" || context.region === "uk" ? 1 : 0;
    if (context.region === "apac" && rareLetters > 0) {
      fairness -= 4;
    }

    const distinctiveTarget = 58;
    let distinctive = 100 - Math.abs(rarity - distinctiveTarget) * 1.7;
    if (style === "unique") {
      distinctive += 3;
    }
    if (!known) {
      distinctive -= 6;
    }

    if (context.mobility === "high") {
      portability += 4;
      fairness -= 2;
    } else if (context.mobility === "low") {
      portability -= 3;
      fairness += 1;
    }

    fairness = applyContrast(clamp(fairness), 1.25);
    credibility = applyContrast(clamp(credibility), 1.25);
    warmth = applyContrast(clamp(warmth), 1.15);
    leadership = applyContrast(clamp(leadership), 1.3);
    distinctive = applyContrast(clamp(distinctive), 1.05);
    pronounceability = applyContrast(pronounceability, 1.3);
    portability = applyContrast(clamp(portability), 1.25);

    return { pronounceability, warmth, credibility, leadership, distinctive, fairness, portability };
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
      return 0;
    }
    const weighted = entries.reduce((sum, entry) => sum + metrics[entry[0]] * entry[1], 0);
    return Math.round(weighted / totalWeight);
  }

  function clamp(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  function renderCurrentModeResults(scrollIntoView) {
    const modeResults = lastResultsByMode[currentMode];
    if (!modeResults.length) {
      elements.resultsCard.classList.add("hidden");
      return;
    }

    elements.resultsHeading.textContent = currentMode === "rank" ? "Rank results" : "Generated results";
    elements.resultsSubtitle.textContent = currentMode === "rank"
      ? "These rankings come from your provided candidate list using a fixed balanced weighting."
      : `Showing top ${modeResults.length} of ${lastCandidateCountByMode.generate.toLocaleString()} matched names from ${usingFallbackDataset ? "the fallback bundled set" : "the local names dataset"}${namesDataset.length ? ` (${namesDataset.length.toLocaleString()} total)` : ""}.`;
    renderResults(modeResults, currentMode);

    if (scrollIntoView) {
      elements.resultsCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderResults(rows, mode) {
    elements.resultsBody.innerHTML = rows.map((row) => (
      `<tr data-name="${row.name}">
        <td>${row.rank}</td>
        <td>${row.name}</td>
        <td>${row.overall}</td>
        <td>${row.localFit}</td>
        <td>${row.globalPortability}</td>
        <td>${formatMetricCell("fairness", row.metrics.fairness)}</td>
        <td>${formatMetricCell("credibility", row.metrics.credibility)}</td>
        <td>${formatMetricCell("warmth", row.metrics.warmth)}</td>
        <td>${formatMetricCell("leadership", row.metrics.leadership)}</td>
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

  function formatMetricCell(metricKey, value) {
    const descriptor = metricConfig.find((metric) => metric.key === metricKey);
    const evidence = descriptor ? descriptor.evidence : "mixed";
    const label = evidence === "strong" ? "S" : evidence === "moderate" ? "M" : "X";
    return `${value} <span class="score-tag ${evidence}">${label}</span>`;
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
    if (item.metrics.leadership >= 70) {
      anchors.push("moderate leadership projection");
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
    list.push("Interpretation remains population-level and non-deterministic.");
    return list;
  }
})();
