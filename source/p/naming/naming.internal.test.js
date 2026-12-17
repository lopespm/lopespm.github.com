const test = require("node:test");
const assert = require("node:assert/strict");
const naming = require("./naming.js");

const rankWeights = {
  fairness: 1.25,
  credibility: 1.0,
  warmth: 1.0,
  leadership: 0,
  distinctive: 0.75,
  pronounceability: 1.25,
  portability: 0.95
};

function score(name, profile = null) {
  return naming.scoreNameWithProfileForTest(name, { region: "uk" }, profile, rankWeights);
}

test("offensive tokens are strongly down-ranked for leadership", () => {
  const offensive = score("shithole");
  const baseline = score("janny");

  assert.ok(offensive.metrics.leadership < baseline.metrics.leadership);
  assert.ok(offensive.overall < baseline.overall);
});

test("clearly non-name dictionary tokens rank below plausible unknown names", () => {
  const nonName = score("backrub");
  const baseline = score("janny");

  assert.ok(nonName.metrics.leadership < baseline.metrics.leadership);
  assert.ok(nonName.overall < baseline.overall);
});

test("known mainstream names remain above noisy tokens", () => {
  const knownProfile = {
    name: "Amelia",
    popularity: 88,
    style: "classic",
    avgYear: 2001,
    regionHints: ["uk", "us"]
  };
  const known = score("Amelia", knownProfile);
  const offensive = score("shithole");
  const nonName = score("backrub");

  assert.ok(known.metrics.leadership > offensive.metrics.leadership);
  assert.ok(known.metrics.leadership > nonName.metrics.leadership);
  assert.ok(known.overall > offensive.overall);
  assert.ok(known.overall > nonName.overall);
});

test("legitimate names that contain profanity substrings are not auto-flagged", () => {
  const legitimate = score("rakshit");
  const offensive = score("shithole");

  assert.ok(legitimate.metrics.leadership > offensive.metrics.leadership);
  assert.ok(legitimate.overall > offensive.overall);
});

test("legitimate names that match profanity tokens are not auto-flagged", () => {
  const legitimate = score("dick");
  const offensive = score("shithole");

  assert.ok(legitimate.metrics.leadership > offensive.metrics.leadership);
  assert.ok(legitimate.overall > offensive.overall);
});
