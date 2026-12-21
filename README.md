<div align="center">

# Siddhant Damre

![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2800&pause=850&color=0969DA&center=true&vCenter=true&width=900&lines=AI%2FML+builder+for+uncertainty-aware+systems;Metacognitive+agents%2C+benchmarks%2C+RAG%2C+and+applied+ML;Turning+research+ideas+into+clickable+product+surfaces)

**I build AI systems that know when to answer, abstain, escalate, retrieve, or recover, and I measure where they fail quietly.**

[![Portfolio Guide](https://img.shields.io/badge/Portfolio_Guide-start_here-0969DA?style=for-the-badge&logo=github)](https://github.com/Siddhantdamre/Siddhantdamre/blob/main/PORTFOLIO.md)
[![Claims checked](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/claims.yml/badge.svg)](https://github.com/Siddhantdamre/Siddhantdamre/actions/workflows/claims.yml)
[![Focus](https://img.shields.io/badge/Focus-AI%2FML_%2B_product_engineering-8250DF?style=for-the-badge)](https://github.com/Siddhantdamre?tab=repositories)

</div>

---

## Results

Each row is one finding from one repo. The number, its method and how to reproduce it are in that repo's README. Several are negative results about my own designs, reported as such.

<!-- results:begin (generated from claims.json by scripts/claims.mjs; do not edit by hand) -->

### Evaluation that catches what accuracy hides

| Project | Finding | Try it |
| --- | --- | --- |
| [Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup) | On a 40-task commit / abstain / escalate benchmark, the top model's 75% ties a rule that never looks at the evidence, and it picks the same action as that rule on all 40 tasks. Balanced accuracy exposes it. | [demo](https://siddhantdamre.github.io/When-the-Model-Says-Holup/) |
| [MetaCog-Triage](https://github.com/Siddhantdamre/MetaCog-Triage) | A calibration report card separating "never bluffs" from "is calibrated". Qwen2.5-1.5B scores 35 points higher on standard tasks than on controls, so its accuracy leans on surface vocabulary. | [repo](https://github.com/Siddhantdamre/MetaCog-Triage) |
| [lunarland](https://github.com/Siddhantdamre/lunarland) | All 10 DQN seeds print "solved"; only 6 of 10 saved checkpoints average 200 on fresh episodes, and 12.7% of episodes hover until timeout instead of landing. | [repo](https://github.com/Siddhantdamre/lunarland) |
| [Net.AI](https://github.com/Siddhantdamre/Net.AI) | The repo's own per-packet features catch 0% of port scans, exfiltration and DNS tunnels at 764 false alarms an hour. Per-host features with a per-feature tail detector catch 90–100%. | [demo](https://siddhantdamre.github.io/Net.AI/) |
| [sketchAI](https://github.com/Siddhantdamre/sketchAI) | The original spell-correction step rewrote 32 of 144 appearance words (goatee→gate, hijab→hiram) and dropped a descriptor from 14 of 24 witness descriptions. Replaced with a compiler that keeps the witness's uncertainty. | [demo](https://siddhantdamre.github.io/sketchAI/) |

### Safety and privacy claims, tested rather than asserted

| Project | Finding | Try it |
| --- | --- | --- |
| [DP-SGD audit](https://github.com/Siddhantdamre/AI_scalable_data_privacy) | An empirical privacy audit refutes a DP-SGD that claims ε = 2 but has a noise-units bug (true ε ≈ 62): it proves ε ≥ 2.91 from 1,000 training runs. The accountant matches Google's dp_accounting to 1e-12. | [repo](https://github.com/Siddhantdamre/AI_scalable_data_privacy) |
| [SAAMC](https://github.com/Siddhantdamre/SAAMC) | A negative result on my own design: the affect-gated safety kernel leaves 85.5% of shifted-map episodes in lava versus 85.6% with no kernel. The same kernel always on cuts it to 11.1%. | [demo](https://siddhantdamre.github.io/SAAMC/) |
| [DhvaniShield](https://github.com/Siddhantdamre/dhvanishield) | A scam guard with no "safe" verdict. On 29 real Indian investment-scam cases, a payee check at the first payment keeps 51–94% of the money versus 0.1% for a warning at the withdrawal-fee stage; it flags 0 of 4,827 real legitimate SMS. | [repo](https://github.com/Siddhantdamre/dhvanishield) |
| [GreenClause](https://github.com/Siddhantdamre/GreenClause) | "Cite a clause or stay silent" failed on near-miss questions. A third verdict (PARTIAL) cut confident wrong answers on held-out questions from 12/25 to 1/25. | [repo](https://github.com/Siddhantdamre/GreenClause) |
| [Kathakaar](https://github.com/Siddhantdamre/Kathakaar) | A claim linter that is attacked by its own mutation benchmark: single-fact mutants caught went from 8/25 to 25/25, with the remaining weakness (paraphrase is held for review) stated. | [demo](https://siddhantdamre.github.io/Kathakaar/linter.html) |

### Applied ML on real data

| Project | Finding | Try it |
| --- | --- | --- |
| [Water.DRIE](https://github.com/Siddhantdamre/Water.DRIE) | Reservoir dry-up probabilities on 12 California reservoirs, 2010–2026: Brier skill 0.49 at 30 days. Before Lake Oroville's 2021 powerplant shutdown, it warned 62 days ahead on the 90-day question. | [demo](https://siddhantdamre.github.io/Water.DRIE/) |
| [clearWattson](https://github.com/Siddhantdamre/clearWattson) | Water-quality alerts on a real German waterworks record (GECCO 2018): physical sensor checks cut false "water" alerts to 0.48 a week from 1.44 for a CANARY-style detector, with none during maintenance. | [demo](https://siddhantdamre.github.io/clearWattson/) |
| [Healing Stones](https://github.com/Siddhantdamre/GSoC-2026-HumanAI-Healing-Stones) | 3D fragment registration benchmark: ICP never succeeds from 135° or more; point-pair features stay between 78% and 100% at every starting angle, for about 20× the time. Runs in the browser. | [demo](https://siddhantdamre.github.io/GSoC-2026-HumanAI-Healing-Stones/) |
| [accelerated_framework](https://github.com/Siddhantdamre/accelerated_framework) | Replaced Grad-CAM (meaningless on a dense model) with an exact ReLU-region attribution, error 1.3e-14. Found the API's preprocessing dropped accuracy to 2 of 90 on dark-ink uploads. | [demo](https://siddhantdamre.github.io/accelerated_framework/) |

<!-- results:end -->

<sub>**How this table stays true.** It is generated from [`claims.json`](claims.json). For every row, that file lists strings that must appear verbatim in the source repo's README on `main`. A [scheduled workflow](.github/workflows/claims.yml) fetches those READMEs and fails if any number on this page no longer matches the repo it came from, or if a link here is dead.</sub>

## Portfolio Map

| Area | Projects |
| --- | --- |
| Metacognition and evaluation | [Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup), [MetaCog-Triage](https://github.com/Siddhantdamre/MetaCog-Triage), [DEIC](https://github.com/Siddhantdamre/Wait-a-minute...who-are-you), [SAAMC](https://github.com/Siddhantdamre/SAAMC), [lunarland](https://github.com/Siddhantdamre/lunarland) |
| Safety, privacy, grounding | [DhvaniShield](https://github.com/Siddhantdamre/dhvanishield), [DP-SGD audit](https://github.com/Siddhantdamre/AI_scalable_data_privacy), [GreenClause](https://github.com/Siddhantdamre/GreenClause), [Kathakaar](https://github.com/Siddhantdamre/Kathakaar), [sketchAI](https://github.com/Siddhantdamre/sketchAI) |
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
