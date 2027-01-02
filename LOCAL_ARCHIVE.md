# Local archive log

Projects removed from my laptop after their work was confirmed to be on GitHub.
Nothing listed here was lost: each repository holds every commit, and the restore
command brings it back.

**Rule before removing a folder:** no commits missing from GitHub, no uncommitted
or untracked files, no stashes, and no data kept only on the laptop. Folders go to
the Recycle Bin, not straight to permanent deletion.

## Removed 2027-01-02

| Project | Branch on the laptop | Last commit | Size freed | Restore |
|---|---|---|---|---|
| [GreenClause](https://github.com/Siddhantdamre/GreenClause) | upgrade/2026-12-23 | 2026-12-24 | 815 MB | `git clone https://github.com/Siddhantdamre/GreenClause` |
| [MIT_open_Courseware](https://github.com/Siddhantdamre/MIT_open_Courseware) | main | 2026-05-14 | 67 MB | `git clone https://github.com/Siddhantdamre/MIT_open_Courseware` |
| [think_digital_web](https://github.com/Siddhantdamre/think_digital_web) | main | 2026-12-26 | 20 MB | `git clone https://github.com/Siddhantdamre/think_digital_web` |
| [futball_predict](https://github.com/Siddhantdamre/futball_predict) | main | 2026-12-26 | 11 MB | `git clone https://github.com/Siddhantdamre/futball_predict` |
| [Battle-](https://github.com/Siddhantdamre/Battle-) | upgrade/2026-12-26 | 2026-12-26 | <1 MB | `git clone https://github.com/Siddhantdamre/Battle-` |
| [MBA_research_event](https://github.com/Siddhantdamre/MBA_research_event) | upgrade/2026-12-26 | 2026-12-26 | <1 MB | `git clone https://github.com/Siddhantdamre/MBA_research_event` |
| [Sid-s_terminal](https://github.com/Siddhantdamre/Sid-s_terminal) | upgrade/2026-12-22 | 2026-12-22 | 1 MB | `git clone https://github.com/Siddhantdamre/Sid-s_terminal` |
| [When-the-Model-Says-Holup](https://github.com/Siddhantdamre/When-the-Model-Says-Holup) | upgrade/2026-12-23 | 2026-12-23 | 1 MB | `git clone https://github.com/Siddhantdamre/When-the-Model-Says-Holup` |
| [linkedin_cl](https://github.com/Siddhantdamre/linkedin_cl) | main | 2026-05-14 | <1 MB | `git clone https://github.com/Siddhantdamre/linkedin_cl` |
| [major_league_baseball_stats_predict](https://github.com/Siddhantdamre/major_league_baseball_stats_predict) | main | 2026-12-26 | <1 MB | `git clone https://github.com/Siddhantdamre/major_league_baseball_stats_predict` |

An upgrade branch named above was checked to be on GitHub as well; after cloning,
`git switch <branch>` returns to it. Dependencies (`node_modules`, Python
environments) are not stored anywhere: each README says how to install them.

## Still on the laptop, and why (2027-01-02)

- **Experiments running:** LLm, MetaCog-Triage, approval-blast-radius, transformers-fix (the LLm runs load it).
- **Open pull request:** abstentionbench-pr (facebookresearch/AbstentionBench#18).
- **Data kept only locally** (code is on GitHub; data folders are not): Net.AI, threat_dat, AppleO, Water.DRIE, HealthCare, Cons.trukt, AI_scalable_data_privacy, clearWattson, dhvanishield.
- **Commits not yet on GitHub:** proof-reuse-lab (no repository yet), plus unpushed upgrade branches in several projects.
- **Client data:** ndr-rescue stays local as well as on GitHub.
