<div align="center">

# Siddhant Damre

![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2800&pause=850&color=0969DA&center=true&vCenter=true&width=900&lines=AI%2FML+builder+for+uncertainty-aware+systems;Metacognitive+agents%2C+benchmarks%2C+RAG%2C+and+applied+ML;Turning+research+ideas+into+clickable+product+surfaces)

**I build AI systems that know when to answer, abstain, escalate, retrieve, or recover, and I measure where they fail quietly.**

[![Portfolio Guide](https://img.shields.io/badge/Portfolio_Guide-start_here-0969DA?style=for-the-badge&logo=github)](https://github.com/Siddhantdamre/Siddhantdamre/blob/main/PORTFOLIO.md)
[![Claims checked](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/claims.yml/badge.svg)](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/claims.yml)
[![Every project verified daily](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/verify.yml/badge.svg)](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/verify.yml)
[![Focus](https://img.shields.io/badge/Focus-AI%2FML_%2B_product_engineering-8250DF?style=for-the-badge)](https://github.com/Siddhantdamre?tab=repositories)

</div>

---

## Results

Each row is one finding from one repo. The number, its method and how to reproduce it are in that repo's README. Several are negative results about my own designs, reported as such. Every row is re-checked daily against its source: see [Live status](#live-status-every-project-re-checked-daily) and the [Prediction ledger](#prediction-ledger) below.

<!-- results:begin (generated from claims.json by scripts/claims.mjs; do not edit by hand) -->

### Evaluation that catches what accuracy hides

| Project | Finding | Try it |
| --- | --- | --- |
| [Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup) | On a 40-task commit / abstain / escalate benchmark, the best of four small models scores 75%, the same as a rule that never weighs the evidence. A 7B model does use ABSTAIN correctly: 38 of 40, and 39 of 40 after I removed prompt labels that gave the answer away. | [demo](https://siddhantdamre.github.io/When-the-Model-Says-Holup/) |
| [MetaCog-Triage](https://github.com/Siddhantdamre/MetaCog-Triage) | Tests whether a model knows when to act, wait or ask for help. Qwen2.5 7B scores 97% on version 2, but on version 3, which removes the shortcuts, it is at chance (26% and 34%, chance 33%) and never asks for help. | [repo](https://github.com/Siddhantdamre/MetaCog-Triage) |
| [lunarland](https://github.com/Siddhantdamre/lunarland) | All 10 DQN seeds print "solved"; only 6 of 10 saved checkpoints average 200 on fresh episodes, and 12.7% of episodes hover until timeout instead of landing. | [repo](https://github.com/Siddhantdamre/lunarland) |
| [Net.AI](https://github.com/Siddhantdamre/Net.AI) | On real botnet traffic (CTU-13, held-out captures), three behavioural signs found 23 of 25 infected machines at about 4 false alarms a day. Six predictions were published before the second test; three were wrong, and the write-up says why. | [demo](https://siddhantdamre.github.io/Net.AI/) |
| [sketchAI](https://github.com/Siddhantdamre/sketchAI) | The original spell-correction step rewrote 32 of 144 appearance words (goatee→gate, hijab→hiram) and dropped a descriptor from 14 of 24 witness descriptions. Replaced with a compiler that keeps the witness's uncertainty. | [demo](https://siddhantdamre.github.io/sketchAI/) |
| [threat_dat](https://github.com/Siddhantdamre/threat_dat) | On real CSE-CIC-IDS2018 traffic, a random forest that catches 99.6-100% of five attack families on the usual shuffled split catches a median 2.4% of a family it has not seen. Seven predictions were published first; three held. It also found 7 of 8 published day files cut off at Excel's row limit. | [demo](https://siddhantdamre.github.io/threat_dat/) |

### Safety and privacy claims, tested rather than asserted

| Project | Finding | Try it |
| --- | --- | --- |
| [Leakcheck](https://github.com/Siddhantdamre/AI_scalable_data_privacy) | Private training that promises ε = 2 per visit gives a patient with 10 visits a true ε of 25.1, and an attack proves the promise broken. The fix in this repo keeps every visit and gives every patient the promised ε. It beat deleting visits in all 20 settings tested, by 0.009 to 0.106 AUC. Paper, code and an Opacus example included. | [demo](https://siddhantdamre.github.io/AI_scalable_data_privacy/) |
| [SAAMC](https://github.com/Siddhantdamre/SAAMC) | A negative result on my own design: the affect-gated safety kernel leaves 85.5% of shifted-map episodes in lava versus 85.6% with no kernel. The same kernel always on cuts it to 11.1%. | [demo](https://siddhantdamre.github.io/SAAMC/) |
| [DhvaniShield](https://github.com/Siddhantdamre/dhvanishield) | A scam guard with no "safe" verdict. On 29 real Indian investment-scam cases, a payee check at the first payment keeps 51–94% of the money versus 0.1% for a warning at the withdrawal-fee stage; it flags 0 of 4,827 real legitimate SMS. | [repo](https://github.com/Siddhantdamre/dhvanishield) |
| [GreenClause](https://github.com/Siddhantdamre/GreenClause) | "Cite a clause or stay silent" failed on near-miss questions. A third verdict (PARTIAL) cut confident wrong answers on held-out questions from 12/25 to 1/25. | [demo](https://siddhantdamre.github.io/GreenClause/) |
| [Kathakaar](https://github.com/Siddhantdamre/Kathakaar) | A claim linter that is attacked by its own mutation benchmark: single-fact mutants caught went from 8/25 to 25/25, with the remaining weakness (paraphrase is held for review) stated. | [demo](https://siddhantdamre.github.io/Kathakaar/linter.html) |

### Applied ML on real data

| Project | Finding | Try it |
| --- | --- | --- |
| [Cons.trukt](https://github.com/Siddhantdamre/Cons.trukt) | OSHA switched injury codes in 2024 and 113 of 116 shared event codes changed meaning. A browser autocoder trained on the new codes gets 79.5% on the newest 6 months of 107,683 real reports (a local 7B LLM: 42%), and auto-codes 53.5% of reports at 95.6% accuracy. | [demo](https://siddhantdamre.github.io/Cons.trukt/coder.html) |
| [AppleO](https://github.com/Siddhantdamre/AppleO) | Pre-registered lab-to-field test: a PlantVillage leaf model scores 98.6% in the lab and 49.1% on 273 photos from real settings, calling 72 of 91 healthy leaves "scab". Corner pixels alone give 87% in the lab. Re-standardising on unlabelled field photos lifts it to 65.2% with zero labels. | [demo](https://siddhantdamre.github.io/AppleO/field/) |
| [HealthCare](https://github.com/Siddhantdamre/HealthCare) | Reads India's IDSP weekly outbreak PDFs automatically: 3,397 outbreaks from 80 reports. The public PDF appears a median 52 days after the week ends, one gap lasted 202 days, and 28 outbreaks carry a disease label their own lab result contradicts. | [repo](https://github.com/Siddhantdamre/HealthCare) |
| [Water.DRIE](https://github.com/Siddhantdamre/Water.DRIE) | Reservoir dry-up probabilities on 12 California reservoirs, tested on 2010–2026 with mountain snow surveys: Brier skill 0.50 at 30 days, beating boosted trees at 30 and 180 days. Before Lake Oroville's 2021 powerplant shutdown it warned 73 days ahead on the 90-day question. A planner turns the risk into the daily saving that prevents it. | [demo](https://siddhantdamre.github.io/Water.DRIE/planner.html) |
| [clearWattson](https://github.com/Siddhantdamre/clearWattson) | Water-quality alerts on a real German waterworks record (GECCO 2018): physical sensor checks cut false "water" alerts to 0.48 a week from 1.44 for a CANARY-style detector, with none during maintenance. | [demo](https://siddhantdamre.github.io/clearWattson/) |
| [Healing Stones](https://github.com/Siddhantdamre/GSoC-2026-HumanAI-Healing-Stones) | 3D fragment registration benchmark: ICP never succeeds from 135° or more; point-pair features stay between 78% and 100% at every starting angle, for about 20× the time. Runs in the browser. | [demo](https://siddhantdamre.github.io/GSoC-2026-HumanAI-Healing-Stones/) |
| [accelerated_framework](https://github.com/Siddhantdamre/accelerated_framework) | Replaced Grad-CAM (meaningless on a dense model) with an exact ReLU-region attribution, error 1.3e-14. Found the API's preprocessing dropped accuracy to 2 of 90 on dark-ink uploads. | [demo](https://siddhantdamre.github.io/accelerated_framework/) |

<!-- results:end -->

## Live status: every project re-checked daily

A robot re-runs these checks every morning and commits the result here. If a demo breaks, a test fails or a published number drifts from what this page says, the row turns red.

<!-- status:begin (generated by scripts/verify.mjs; do not edit by hand) -->

Checked automatically on **2026-12-24** by [`scripts/verify.mjs`](scripts/verify.mjs): for every project, the quoted numbers are still in its README, the demo loads, CI on main is green, and the numbers in the data files its demo publishes still match. 18 of 18 projects pass every check.

| Project | README evidence | Demo | CI on main | Published numbers re-checked |
| --- | :-: | :-: | --- | --- |
| [Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [MetaCog-Triage](https://github.com/Siddhantdamre/MetaCog-Triage) | ✅ | ➖ | ✅ 1 workflow passing | ➖ |
| [lunarland](https://github.com/Siddhantdamre/lunarland) | ✅ | ➖ | ✅ 1 workflow passing | ➖ |
| [Net.AI](https://github.com/Siddhantdamre/Net.AI) | ✅ | ✅ | ✅ 2 workflows passing | ✅ second test: machines found by three signs (of 22): 21 |
| [sketchAI](https://github.com/Siddhantdamre/sketchAI) | ✅ | ✅ | ✅ 3 workflows passing | ➖ |
| [threat_dat](https://github.com/Siddhantdamre/threat_dat) | ✅ | ✅ | ✅ 5 workflows passing | ✅ unseen attack family: random forest median recall (%): 2.4 |
| [Leakcheck](https://github.com/Siddhantdamre/AI_scalable_data_privacy) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [SAAMC](https://github.com/Siddhantdamre/SAAMC) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [DhvaniShield](https://github.com/Siddhantdamre/dhvanishield) | ✅ | ➖ | ✅ 1 workflow passing | ➖ |
| [GreenClause](https://github.com/Siddhantdamre/GreenClause) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [Kathakaar](https://github.com/Siddhantdamre/Kathakaar) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [Cons.trukt](https://github.com/Siddhantdamre/Cons.trukt) | ✅ | ✅ | ✅ 2 workflows passing | ✅ event group accuracy, newest 6 months: 0.795<br>✅ local 7B LLM on the same task: 0.42 |
| [AppleO](https://github.com/Siddhantdamre/AppleO) | ✅ | ✅ | ✅ 3 workflows passing | ✅ lab model on all field photos: 0.491<br>✅ same model, re-standardised on unlabelled field photos: 0.652<br>✅ corner pixels only, lab photos (balanced): 0.873 |
| [HealthCare](https://github.com/Siddhantdamre/HealthCare) | ✅ | ➖ | ✅ 2 workflows passing | ➖ |
| [Water.DRIE](https://github.com/Siddhantdamre/Water.DRIE) | ✅ | ✅ | ✅ 2 workflows passing | ✅ 30-day Brier score, 2010–2026: 0.011<br>✅ Oroville 2021: days of warning, 90-day question: 73 |
| [clearWattson](https://github.com/Siddhantdamre/clearWattson) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [Healing Stones](https://github.com/Siddhantdamre/GSoC-2026-HumanAI-Healing-Stones) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |
| [accelerated_framework](https://github.com/Siddhantdamre/accelerated_framework) | ✅ | ✅ | ✅ 2 workflows passing | ➖ |

<!-- status:end -->

## Prediction ledger

Before some tests I published what I expected to happen. This is every such prediction, right or wrong.

<!-- ledger:begin (generated by scripts/verify.mjs; do not edit by hand) -->

8 of 11 predictions right across 2 pre-registered tests. Where I stated a confidence (6 predictions), my average confidence was 64% and 50% came true: Brier score 0.250, lower is better: no better than saying 50% every time. I was overconfident, and the write-ups say where.

**[AppleO](https://github.com/Siddhantdamre/AppleO/blob/main/field/PREREGISTRATION.md): Lab-to-field leaf disease (PlantVillage → PlantDoc).** Predictions committed in `025cd888` before the result. 

| Prediction | Confidence | Outcome | |
| --- | :-: | --- | :-: |
| Lab model on held-out lab photos: at least 97% | – | 98.6% | right |
| Lab model on PlantDoc test photos: 40% to 60% | – | 48.3% | right |
| Field-only model on PlantDoc test: 65% to 80% | – | 69.0% | right |
| Adding lab photos to field photos: 0 to 5 points better | – | +3.4 points | right |
| Familiarity score separates lab from field photos, AUROC above 0.95 | – | 0.978 | right |

_A browser/Node preprocessing bug was found and fixed after the first run; the deviation and first-run numbers are recorded in the same file._

**[Net.AI](https://github.com/Siddhantdamre/Net.AI/blob/main/docs/SECOND_TEST.md): Botnet detection, second CTU-13 test (4 unseen captures).** Predictions committed in `70bbcce` before the result. 

| Prediction | Confidence | Outcome | |
| --- | :-: | --- | :-: |
| Simple rules finds more infected machines than three signs | 65% | 11 vs 21 | **wrong** |
| Three signs finds at least 8 of 10 bots in scenario 9 | 75% | 10 | right |
| Three signs finds at most 3 of 10 bots in scenario 10 | 65% | 10 | **wrong** |
| No predicted detector finds the scenario 3 machine | 55% | none did | right |
| Three signs names 3 to 9 clean machines a day | 70% | 3.2 | right |
| Grouping alarms cuts clean cases by at least 25% | 55% | no reduction | **wrong** |

<!-- ledger:end -->

<sub>**How this table stays true.** It is generated from [`claims.json`](claims.json). For every row, that file lists strings that must appear verbatim in the source repo's README on `main`. A [scheduled workflow](.github/workflows/claims.yml) fetches those READMEs and fails if any number on this page no longer matches the repo it came from, or if a link here is dead.</sub>

## Portfolio Map

| Area | Projects |
| --- | --- |
| Metacognition and evaluation | [Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup), [MetaCog-Triage](https://github.com/Siddhantdamre/MetaCog-Triage), [DEIC](https://github.com/Siddhantdamre/Wait-a-minute...who-are-you), [SAAMC](https://github.com/Siddhantdamre/SAAMC), [lunarland](https://github.com/Siddhantdamre/lunarland) |
| Safety, privacy, grounding | [DhvaniShield](https://github.com/Siddhantdamre/dhvanishield), [Leakcheck](https://github.com/Siddhantdamre/AI_scalable_data_privacy), [GreenClause](https://github.com/Siddhantdamre/GreenClause), [Kathakaar](https://github.com/Siddhantdamre/Kathakaar), [sketchAI](https://github.com/Siddhantdamre/sketchAI) |
| ML and data systems | [Water.DRIE](https://github.com/Siddhantdamre/Water.DRIE), [clearWattson](https://github.com/Siddhantdamre/clearWattson), [Net.AI](https://github.com/Siddhantdamre/Net.AI), [Healing Stones](https://github.com/Siddhantdamre/GSoC-2026-HumanAI-Healing-Stones), [accelerated_framework](https://github.com/Siddhantdamre/accelerated_framework), [threat_dat](https://github.com/Siddhantdamre/threat_dat) |
| Product engineering | [Cons.trukt](https://github.com/Siddhantdamre/Cons.trukt), [AppleO](https://github.com/Siddhantdamre/AppleO), [sonish-v2](https://github.com/Siddhantdamre/sonish-v2), [Sid-s_terminal](https://github.com/Siddhantdamre/Sid-s_terminal) |

## Working Stack

`Python` `PyTorch` `FastAPI` `Jupyter` `React` `TypeScript` `JavaScript` `Node.js` `Express` `MongoDB` `OCR` `RAG` `Computer Vision` `Reinforcement Learning` `Cybersecurity`

## GitHub Snapshot

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Siddhantdamre&show_icons=true&hide_title=true&rank_icon=github&theme=transparent&hide_border=true" alt="Siddhant Damre GitHub stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Siddhantdamre&layout=compact&theme=transparent&hide_border=true" alt="Top languages" />
</p>

## Open To

AI/ML internships, research engineering, applied LLM evaluation, agent systems, public-interest AI, and product engineering roles where prototypes need to become real tools.
