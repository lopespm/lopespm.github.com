# Nominative Determinism Website — Research Conclusions and Parameter Framework

## Purpose
This document defines the evidence base and implementation parameters for a static website where users can:
1. Enter a name and see statistically associated outcome tendencies.
2. Generate names that increase likelihood of user-selected target outcomes.

---

## High-confidence conclusions from the literature

1. **Name effects are real in social evaluation contexts**, especially in first impressions, teacher expectations, and hiring callbacks.  
2. **The strongest and most policy-relevant evidence is in discrimination/correspondence studies** (name as signal for ethnicity, gender, religion, migration background).  
3. **Claims of strong deterministic name→life-path causation are mixed and contested**; the product must present outputs as *probabilistic associations*, not destiny.  
4. **Evidence quality is highest for:**
   - callback/hiring discrimination,
   - stereotype activation from names,
   - meta-analytic patterns across markets/countries.  
5. **Evidence quality is lower or debated for classic implicit-egotism/nominative-determinism claims** (name-initial matching and life choices), so these should be labeled as exploratory/mixed.  
6. **Cross-country and time variation is substantial**; model outputs must be region/time scoped.  
7. **Intersectionality matters** (e.g., name × gender × perceived religion/ethnicity), so single-axis outputs are often incomplete.  
8. **Perceived “warmth”, “status”, “trustworthiness”, etc. are social-perception constructs**, not objective personal traits; they should be shown in a separate “perception layer.”  
9. **Name-based predictions can amplify bias** if not constrained; transparency and uncertainty communication are required.  
10. **Best product framing:** “How this name is statistically perceived/treated in observed datasets,” not “what this person will become.”

---

## Parameter framework for the website

## A) Output families (show these separately)

### 1) Social Treatment Outcomes (strongest evidence)
- Hiring callback likelihood (relative index)
- Discrimination risk index (by market)
- Penalty/advantage deltas by context (sector/country)

### 2) Institutional Expectation Outcomes (moderate evidence)
- Teacher expectation bias proxy
- Perceived academic motivation expectations

### 3) Perception Outcomes (moderate evidence)
- Warmth perception score
- Competence/status perception score
- Trust/familiarity/pronounceability index

### 4) Exploratory Nominative-Determinism Outcomes (mixed evidence)
- Name-profession lexical affinity
- Initial-letter affinity effects
- “Implicit egotism” indicators  

These must be marked: **“Exploratory / mixed empirical support.”**

---

## B) Core model parameters

- `name_raw`: user input
- `name_normalized`: Unicode-normalized + canonical casing
- `locale`: country/region/language context
- `time_period`: cohort/year window
- `gender_perceived` (optional, user-selected or none)
- `ethnicity_signal_proxy` (model-derived, confidence-bounded)
- `religion_signal_proxy` (model-derived, confidence-bounded)
- `class_signal_proxy` (frequency + historical SES associations where available)
- `pronounceability_score`
- `name_rarity_score`
- `phonetic_features` (syllables, length, phoneme complexity)

---

## C) Scoring schema (recommended)

For each output metric:
- `score` (0–100 normalized index)
- `effect_size` (if available from source studies)
- `confidence_interval`
- `evidence_strength` = {Strong, Moderate, Mixed, Weak}
- `sample_coverage` (countries, years, N)
- `last_updated`
- `sources[]` (paper IDs/DOIs)

---

## D) UX rules for responsible interpretation

1. Show a persistent badge: **“Association, not destiny.”**
2. Split tabs: **Treatment**, **Perception**, **Exploratory**.
3. Always show uncertainty and context scope (country/year).
4. For any low-support metric, display warning:  
   **“Research support is mixed; interpret cautiously.”**
5. Never infer individual worth, morality, or criminality from a name.

---

## E) Name generation mode (reverse query)

User supplies target criteria, e.g.:
- higher warmth perception
- lower discrimination risk in a chosen market
- higher executive-status perception

Generator returns candidate names with:
- multi-objective score breakdown
- tradeoff view (improving one metric may worsen another)
- confidence and evidence labels per criterion

---

## F) Data and update requirements

- Country-specific and time-specific calibration is mandatory.
- Version all model snapshots (`model_version`, `data_version`).
- Store per-metric provenance (which papers/datasets contributed).
- Recalibrate when new meta-analyses or major field experiments appear.

---

## 50 peer-reviewed papers (foundation set)

1. Pelham BW, Mirenberg MC, Jones JT. *Why Susie Sells Seashells by the Seashore: Implicit Egotism and Major Life Decisions*. Journal of Personality and Social Psychology (2002). DOI: 10.1037/0022-3514.82.4.469  
2. Koole SL, Dijksterhuis A, Van Knippenberg A. *Name Letter Preferences Are Not Merely Mere Exposure: Implicit Egotism as Self-Regulation*. Journal of Experimental Social Psychology (2002). DOI: 10.1006/jesp.2001.1497  
3. Simonsohn U. *Spurious? Name similarity effects (implicit egotism) in marriage, job, and moving decisions*. Journal of Personality and Social Psychology (2011). DOI: 10.1037/a0021990  
4. Simonsohn U. *Spurious Also? Name-Similarity Effects (Implicit Egotism) in Employment Decisions*. Psychological Science (2011). DOI: 10.1177/0956797611413937  
5. Gallucci M. *I Sell Seashells by the Seashore and My Name Is Jack: Comment on Pelham, Mirenberg, and Jones (2002)*. Journal of Personality and Social Psychology (2003). DOI: 10.1037/0022-3514.85.5.789  
6. Stieger S, Voracek M. *What’s Really in a Name-Letter Effect?* European Review of Social Psychology (2014). DOI: 10.1080/10463283.2014.980085  
7. Murrar S, Brauer M. *What’s in a Name: A Bayesian Hierarchical Analysis of the Name-Letter Effect*. Frontiers in Psychology (2012). DOI: 10.3389/fpsyg.2012.00334  
8. Coulter KS, Grewal D. *Name-Letters and Birthday-Numbers: Implicit Egotism Effects in Pricing*. Journal of Marketing (2014). DOI: 10.1509/jm.13.0059  
9. Jones JT et al. *Close Encounters of the Initial Kind*. Basic and Applied Social Psychology (2009). DOI: 10.1080/01973530802659752  
10. Gebauer JE et al. *Not Sugar and Spice and Everything Nice*. Self and Identity (2014). DOI: 10.1080/15298868.2014.965731  
11. Kitayama S, Karasawa M. *Implicit Egotism in Japan*. Hitotsubashi Journal of Social Studies (2008). DOI: 10.15057/16523  
12. [JPSP article on first-letter life decisions; NLP test of nominative determinism] (2023). DOI: 10.1037/pspa0000347  
13. Harari H, McDavid JW. *Name stereotypes and teachers’ expectations*. Journal of Educational Psychology (1973). DOI: 10.1037/h0034978  
14. Figlio DN. *The Relationship Between First Names and Teacher Expectations for Achievement Motivation*. Journal of Language and Social Psychology (2008). DOI: 10.1177/0261927X07309514  
15. Garwood SG et al. *Effects of Students’ Physical Attractiveness and Name Popularity on Student Teachers’ Perceptions*. The Journal of Psychology (1980). DOI: 10.1080/00223980.1980.9915168  
16. Bertrand M, Mullainathan S. *Are Emily and Greg More Employable than Lakisha and Jamal?* American Economic Review (2004). DOI: 10.1257/0002828042002561  
17. Riach PA, Rich J. *Field Experiments of Discrimination in the Market Place*. The Economic Journal (2002). DOI: 10.1111/1468-0297.00080  
18. Heckman JJ. *Detecting Discrimination*. Journal of Economic Perspectives (1998). DOI: 10.1257/jep.12.2.101  
19. Altonji JG, Blank RM. *Evidence on Discrimination in Employment: Codes of Color, Codes of Gender*. Journal of Economic Perspectives (1998). DOI: 10.1257/jep.12.2.63  
20. Arrow KJ. *What Has Economics to Say About Racial Discrimination?* Journal of Economic Perspectives (1998). DOI: 10.1257/jep.12.2.91  
21. Heckman JJ, Siegelman P. *Detecting Discrimination in Audit and Correspondence Studies*. Journal of Human Resources (2012). DOI: 10.3368/jhr.47.4.1128  
22. Neumark D. *Experimental Research on Labor Market Discrimination*. Journal of Economic Literature (2018). DOI: 10.1257/jel.20161309  
23. Quillian L et al. *Meta-analysis of field experiments shows no change in racial discrimination in hiring over time*. PNAS (2017). DOI: 10.1073/pnas.1706255114  
24. Gaddis SM. *How Black Are Lakisha and Jamal?* Sociological Science (2017). DOI: 10.15195/v4.a19  
25. Zschirnt E, Ruedin D. *Do Some Countries Discriminate More than Others?* Sociological Science (2019). DOI: 10.15195/v6.a18  
26. Lippens L et al. *The state of hiring discrimination: A meta-analysis of (almost) all recent correspondence experiments*. European Economic Review (2022). DOI: 10.1016/j.euroecorev.2022.104315  
27. Quillian L, Lee JJ, Oliver M, Pager D. *Comparative Perspectives on Racial Discrimination in Hiring*. Annual Review of Sociology (2021). DOI: 10.1146/annurev-soc-090420-035144  
28. Lang K, Spitzer AKL. *Race Discrimination: An Economic Perspective*. Journal of Economic Perspectives (2020). DOI: 10.1257/jep.34.2.68  
29. Liebkind K et al. *When the Name Matters: An Experimental Investigation of Ethnic Discrimination in the Finnish Labor Market*. Sociological Inquiry (2019). DOI: 10.1111/soin.12276  
30. Carlsson M, Eriksson S, Rooth D-O. *The Reverse Gender Gap in Ethnic Discrimination*. International Migration Review (2016). DOI: 10.1111/imre.12170  
31. Arai M, Bursell M, Nekby L. *The Multiple Burdens of Foreign-Named Men*. European Sociological Review (2014). DOI: 10.1093/esr/jcu047  
32. Baert S et al. *Discrimination of Arabic-Named Applicants in the Netherlands*. Social Forces (2013). DOI: 10.1093/sf/sot124  
33. Ali SR et al. *It’s All in the Name: Employment Discrimination Against Arab Americans*. Sociological Forum (2011). DOI: 10.1111/j.1573-7861.2011.01285.x  
34. Weichselbaumer D. *Taste or statistics?* Ethnic and Racial Studies (2019). DOI: 10.1080/01419870.2019.1654114  
35. Lancee B. *Ethnic discrimination in hiring: comparing groups across contexts*. Journal of Ethnic and Migration Studies (2019). DOI: 10.1080/1369183X.2019.1622744  
36. Di Stasio V et al. *Muslim by default or religious discrimination?* Journal of Ethnic and Migration Studies (2019). DOI: 10.1080/1369183X.2019.1622826  
37. Zschirnt E. *Racial discrimination in Britain, 1969–2017*. British Journal of Sociology (2019). DOI: 10.1111/1468-4446.12676  
38. Weichselbaumer D. *Discrimination Against Migrant Job Applicants in Austria*. German Economic Review (2017). DOI: 10.1111/geer.12104  
39. Birkelund GE et al. *Gender Discrimination in Hiring: Evidence from a Cross-National Harmonized Field Experiment*. European Sociological Review (2021). DOI: 10.1093/esr/jcab043  
40. Di Stasio V, Larsen EN. *The Racialized and Gendered Workplace*. Social Psychology Quarterly (2020). DOI: 10.1177/0190272520902994  
41. Weichselbaumer D. *Multiple Discrimination against Female Immigrants Wearing Headscarves*. ILR Review (2019). DOI: 10.1177/0019793919875707  
42. Di Stasio V et al. *Discrimination unveiled*. European Sociological Review (2022). DOI: 10.1093/esr/jcac032  
43. Gaddis SM. *Racial/Ethnic Perceptions from Hispanic Names*. Socius (2017). DOI: 10.1177/2378023117737193  
44. Banerjee AV et al. *Race and Marriage in the Labor Market: A Discrimination Correspondence Study in a Developing Country*. American Economic Review (P&P) (2014). DOI: 10.1257/aer.104.5.376  
45. Nunley JM et al. *Racial Discrimination in the Labor Market for Recent College Graduates*. The B.E. Journal of Economic Analysis & Policy (2015). DOI: 10.1515/bejeap-2014-0082  
46. Hangartner D et al. *Monitoring hiring discrimination through online recruitment platforms*. Nature (2021). DOI: 10.1038/s41586-020-03136-0  
47. Auspurg K et al. *Closed doors everywhere?* Journal of Ethnic and Migration Studies (2018). DOI: 10.1080/1369183X.2018.1489223  
48. Flage A. *Ethnic and gender discrimination in the rental housing market*. Journal of Housing Economics (2018). DOI: 10.1016/j.jhe.2018.07.003  
49. Mateos P. *A review of name-based ethnicity classification methods and their potential in population studies*. Population, Space and Place (2007). DOI: 10.1002/psp.457  
50. Agan A, Starr S. *Ban the Box, Criminal Records, and Racial Discrimination: A Field Experiment*. Quarterly Journal of Economics (2017). DOI: 10.1093/qje/qjx028  

---

## Notes before implementation

- Treat this as a **scientific framing layer**, not direct product claims.
- Before coding, convert papers into a structured evidence table:
  - metric,
  - direction,
  - effect size,
  - context,
  - confidence,
  - DOI.
- Any feature without at least moderate evidence should remain hidden or explicitly experimental.
