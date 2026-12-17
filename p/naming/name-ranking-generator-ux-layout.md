# Name Ranking & Generator — UX Conclusions and ASCII Layouts

## Final UX conclusions

1. The product should use **explicit mode selection** (no hidden behavior based on empty input):
   - **Rank my existing names**
   - **Generate new names for me**
2. Keep outputs simple first, with progressive disclosure:
   - summary rankings first,
   - expandable reasoning and study evidence on demand.
3. Include both:
   - **Local Fit** (primary region context)
   - **Global Portability** (international readiness for future mobility)
4. Keep scientific framing clear:
   - “Population-level associations, not destiny.”
   - confidence badges and uncertainty-aware interpretation.
5. Optimize for expecting parents:
   - outcome weights,
   - side-by-side comparison,
   - shortlist/save flow.
6. Mobile must not hide controls or score columns:
   - forms stack to one column on narrow viewports,
   - result rows collapse into labeled cards instead of horizontal clipping.

---

## Screen variants (ASCII wireframes)

### Variant A — Mode picker (first screen)

```text
+==============================================================================================================+
| NAME IMPACT LAB                                                    [Research-backed] [Association, not destiny] |
+==============================================================================================================+
| What do you want to do?                                                                                      |
|                                                                                                              |
|  (•) Rank my existing names                                                                                  |
|      "I already have candidate names and want evidence-based ranking."                                       |
|                                                                                                              |
|  ( ) Generate new names for me                                                                               |
|      "I want name suggestions based on my desired outcomes."                                                 |
|                                                                                                              |
| Primary Region [ United Kingdom v ]   Cohort [ 2030-2045 v ]   Mobility [ Medium global v ]                |
|                                                                                                              |
|                                                       [Continue]                                             |
+==============================================================================================================+
```

### Variant B — Rank my existing names (input screen)

```text
+==============================================================================================================+
| MODE: RANK MY EXISTING NAMES                                                                                 |
+==============================================================================================================+
| Enter candidate names:                                                                                       |
| [ Amelia ] [ Sofia ] [ Maya ] [ Elena ] [ Nora ] [+ Add name]  [Import CSV/TXT]                            |
|                                                                                                              |
| Outcome priorities (0-5)                                                                                     |
| Hiring fairness ...................... [ 5 ]                                                                 |
| Professional credibility ............. [ 4 ]                                                                 |
| Warmth / likability .................. [ 3 ]                                                                 |
| Leadership signal .................... [ 3 ]                                                                 |
| Distinctive but not extreme .......... [ 4 ]                                                                 |
| Local pronounceability ............... [ 5 ]                                                                 |
| International portability ............ [ 5 ]                                                                 |
|                                                                                                              |
| [Advanced options ▸]  (letter preferences, avoid sounds, etc.)                                               |
|                                                                                                              |
|                                                        [Rank Names]                                          |
+==============================================================================================================+
```

### Variant C — Generate new names (input screen)

```text
+==============================================================================================================+
| MODE: GENERATE NEW NAMES                                                                                     |
+==============================================================================================================+
| Generator setup                                                                                              |
| Child sex (optional): [ Unisex v ]                                                                           |
| Style: [ Modern v ]    Length: [ Medium v ]    Origin preference: [ Any v ]                                 |
| Starts with (optional): [__]   Avoid letters/sounds: [__________]                                            |
| Names to generate: [ 25 v ]                                                                                  |
|                                                                                                              |
| Outcome priorities (0-5)                                                                                     |
| Hiring fairness ...................... [ 5 ]                                                                 |
| Professional credibility ............. [ 4 ]                                                                 |
| Warmth / likability .................. [ 3 ]                                                                 |
| Leadership signal .................... [ 3 ]                                                                 |
| Distinctive but not extreme .......... [ 4 ]                                                                 |
| Local pronounceability ............... [ 5 ]                                                                 |
| International portability ............ [ 5 ]                                                                 |
|                                                                                                              |
|                                                    [Generate & Rank]                                         |
+==============================================================================================================+
```

### Variant D — Results (shared for Rank + Generate)

```text
+==============================================================================================================+
| RESULTS                                                                                                      |
+==============================================================================================================+
| Rank | Name   | Overall | Local Fit | Global Portability | Fairness | Credibility | Warmth | Leadership     |
|------|--------|---------|-----------|--------------------|----------|-------------|--------|----------------|
| 1    | Elena  | 86      | 84        | 89                 | 80 (S)   | 82 (M)      | 86 (M) | 74 (X)         |
| 2    | Nora   | 83      | 82        | 86                 | 78 (S)   | 80 (M)      | 79 (M) | 72 (X)         |
| 3    | Maya   | 81      | 79        | 84                 | 72 (S)   | 75 (M)      | 88 (M) | 69 (X)         |
+--------------------------------------------------------------------------------------------------------------+
| [Compare selected] [Save shortlist]                                                                        |
+==============================================================================================================+

+-------------------------------------------------------------+--------------------------------------------------+
| SELECTED NAME DETAIL                                        | HOW TO READ                                      |
|-------------------------------------------------------------|--------------------------------------------------|
| Elena — strong balance with high portability                | S = Strong evidence                              |
| Why: pronunciation ease + favorable context priors          | M = Moderate evidence                            |
| Confidence: Moderate-Strong                                 | X = Mixed evidence                               |
| [Why this result? ▸] [Supporting studies ▸]                 | Population-level, not destiny                    |
+-------------------------------------------------------------+--------------------------------------------------+
```

### Variant E — Expanded reasoning (optional panel)

```text
+==============================================================================================================+
| WHY THIS RESULT? — ELENA                                                                                     |
+==============================================================================================================+
| Main drivers                                                                                                 |
| - High cross-language pronounceability                                                                       |
| - Low misspelling risk                                                                                       |
| - Strong local hiring-fairness priors in selected region/timeframe                                           |
| - Balanced rarity (distinctive but not extreme)                                                              |
|                                                                                                              |
| Evidence summary                                                                                             |
| - 22 studies used: 12 Strong, 7 Moderate, 3 Mixed                                                            |
| - Effect ranges and uncertainty shown per metric                                                             |
|                                                                                                              |
| Sources                                                                                                      |
| [DOI 1] [DOI 2] [DOI 3] [View full evidence table]                                                          |
+==============================================================================================================+
```

---

## Copy/labeling decisions to keep

- Primary feature name: **Name Ranking & Generator**
- Supporting context line: **Research-backed** + **Association, not destiny**
- User-facing differentiation:
  - local outcomes now,
  - international portability for future mobility.
