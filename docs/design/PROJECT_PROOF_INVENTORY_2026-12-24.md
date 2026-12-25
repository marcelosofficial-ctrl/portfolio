# Career Brand Design — Project Proof Inventory

**Date:** 2026-12-24  
**Unit:** 2 — current project proof and cross-surface consistency audit  
**Status:** COMPLETE — source facts reconciled; no public presentation was changed  
**Working repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Production safety:** all work remains isolated from `main`

## 1. Purpose and method

This inventory establishes what the three recruiter-facing surfaces can safely claim:

- portfolio website: source `marcelosofficial-ctrl/portfolio`;
- GitHub profile README: source `marcelosofficial-ctrl/marcelosofficial-ctrl`;
- LinkedIn: public profile URL is known, but no LinkedIn edit or authenticated profile inspection was performed in this unit.

The current public project READMEs, main-branch commit heads, selected case-study/portfolio pages, current public portfolio README, and public GitHub profile README were inspected on 24 December 2026. This is a content/evidence audit, not a visual browser audit and not an external credential/background check.

## 2. Current source revisions inspected

| Source | Current `main` SHA observed | Latest commit subject observed |
|---|---|---|
| Portfolio website | `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95` | Mobile browser-bar page-height stability |
| GitHub profile README repo | `c9ecfddc6065f47c07f4eb0284861491f92bcbb9` | Require MinimalClock structure-check link |
| CrashScope | `224a88d516713eed4185d0a713005a9b18d89bd6` | Link passing portable CI run |
| EasyFlix | `77e9a6dde39b8262d6623b87bd209cc81c36ef11` | Link 219-test Windows run |
| VektorDeck | `5e4a7a94735a648c4c691448d2fe4c1ff546f4bc` | Link public VektorDeck test run |
| Retro Game Vision | `ea486d0f34bad2d67f9d9a95384725cb431db7f5` | Record 21 December public test run |
| MinimalClock | `b8d1715b3d1970d0f489fd643a22e31fa5775a3e` | Re-run public structure check |
| ExactArtifact | `ad7a3597f16e9633b53c4881aa3425547770a5ab` | Link public ExactArtifact test run |
| GapTrace | `ba56c46a30ac7f043f26bb9f8dc1d8e8aabd3ae4` | Link public GapTrace test run |
| ConfigTrace | `9144a9b5a174bad521a669871ed26cb37baed2c6` | Link public ConfigTrace test run |

The GitHub profile README was read from the profile repository's current `main`. The RevDev source repository was not discoverable through the public repository search and a public README fetch for `marcelosofficial-ctrl/RevDev` returned 404. Therefore RevDev is treated as an active project with a public case study, not a publicly inspectable source repository.

## 3. Verified project proof inventory

### Flagship / major systems

| Project | Truthful current status | Strongest defensible evidence | Recruiter presentation |
|---|---|---|---|
| **CrashScope** | Public Windows x64 release 1.2.0; 1.3 remains private/in development, not a public release | 266/266 automated .NET tests and portable smoke check on public manual Windows CI run 50098239609 (17 Dec 2026). Native WPF/WebView2 shell, React/TypeScript dashboard, Event Log + WER evidence, persistent incidents, localhost-only operation, no cloud account/analytics/automatic upload. Main development validation is on Ryzen 5 7500F + Radeon RX 9070 XT; secondary Windows 10 / Intel HD 4000 validation proves compatibility, not full modern Intel telemetry. NVIDIA and newer Intel GPU telemetry remain unvalidated on real hardware. | Strongest technical flagship. Lead with real incident evidence, local-first architecture, 266 tests and release 1.2.0. Label 1.3 as development only. |
| **EasyFlix** | Public Windows release 1.4.0; MIT | 219/219 automated tests on public Windows CI run 50095442710 (17 Dec 2026), 0 build warnings in the release validation, validated installer and portable x64 artifacts with SHA-256, read-only multi-drive indexing, offline/removable-drive resilience, local playback state, deterministic media intake. Public release assets are not code-signed; Windows may show unsigned-app warnings. | Excellent product-completion example: polished UI plus data safety, filesystem boundaries, packaging, automation and release discipline. |
| **VektorDeck** | Public source release 1.0.0; MIT; no packaged installer | Local-first Windows AI workstation manager; GGUF model intelligence, multimodal projector discovery, loopback runtime safety, hardware telemetry, explainable Smart Launch, Protocol-v2 evidence-backed benchmark promotion rules, SQLite, React/TypeScript + FastAPI. Public Linux CI run 44705810995 (20 Nov 2026) passed 63 tests, Ruff checks and frontend build; one dependency warning was not a test failure. | Strong differentiator for local AI + systems engineering. Label accurately as public source release, source only/no installer. |
| **Retro Game Vision & Resale Pipeline** | Field-tested system; public repository is a portfolio-safe core implementation, not the production sourcing stack | Public README describes the live/private system at 750+ canonical items, 1,000+ physical store observations, 1,800+ structured market observations and validated sourcing visits. Public CI run 50706761681 (21 Dec 2026) reports 11 tests passed. The public repo intentionally excludes real store photos, production marketplace adapters, private datasets and production scoring policy; its demo data is synthetic. | High-value differentiator because it shows messy data, CV, provenance, uncertainty, normalized SQLite, compatibility gates and decision systems. Always distinguish private field operation from what the public demo/repo contains. |
| **RevDev** | Active development; acceptance pending; not released | Current portfolio page and profile README describe native .NET 8/WPF developer infrastructure, Dev Relay, guarded execution, persistent project continuity, a five-provider tool hub and failure learning. No public source repository was discoverable in this audit. | Keep as an in-development case study only. No public source/download CTA. Use as a supporting current-work example rather than a release proof point. |

### Focused shipped tools

| Project | Truthful current status | Strongest defensible evidence | Recruiter presentation |
|---|---|---|---|
| **ConfigTrace** | Public release 1.0.1 | Rust configuration change tracer: deterministic SHA-256 snapshots, semantic JSON/INI/CFG/property diffs, privacy-aware redaction and event-driven JSONL journal. Public Linux CI run 50684750705 (20 Dec 2026): 17 tests passed. It is also an optional, process-isolated CrashScope evidence provider, disabled by default in the described integration. | Feature as a focused systems/reliability tool and as a credible cross-project integration proof. |
| **ExactArtifact** | Public release 1.0.0 | C#/.NET SHA-256 integrity utility with native GUI and automation-friendly CLI; deterministic directory manifests and precise mismatch reporting. Public Linux CI run 50684755754 (20 Dec 2026): 22 tests passed. | Strong evidence of release integrity, reproducibility, path safety and useful developer tooling. |
| **GapTrace** | Public release 1.0.0 | Go network micro-outage recorder for DNS/TCP/HTTP reachability with CSV evidence and recovery-window analysis. Public Linux CI run 50684753854 (20 Dec 2026): package tests and `go vet` passed. README does not publish one aggregate test count; do not invent one. | Good concise example of a small, finished, focused systems tool. |
| **MinimalClock** | Public release 1.0.0 | Native Rainmeter desktop clock plus dependency-free browser version; public Windows structure validation on 21 Dec 2026 checked three Rainmeter files (not a numbered unit-test suite). Benchmark on one Windows 11 / Ryzen 5 7500F machine: seconds-hidden overhead +0.0057 percentage points CPU; seconds-on +0.0258 points. | Small-project craft example: interface detail, dependency restraint, measured overhead and packaging. |

## 4. Important metric and claim boundaries

### CrashScope measurements must retain their scenario labels

The current CrashScope README presents a frozen 1.0 integrated gate at **0.2327% average Agent CPU** and **91.36 MB average / 94.41 MB peak working set**. The Software/QA résumé currently presents a separate 1.1 ConfigTrace-off integrated measurement of **0.2365% average Agent CPU**, **91.71 MB average / 94.58 MB peak working set**, and **34.76 MB average private memory**. These are different named validation contexts, not interchangeable headline metrics. Do not merge them into one generic “measured overhead” claim. Any selected metric should retain its version/configuration, measurement context and source link.

The current README's sampler-only baselines (about 0.0577% / 0.0578%) are also different from the integrated product gate. They should not be substituted for the integrated figure.

### Hardware coverage is scoped

- Main end-to-end telemetry validation: Ryzen 5 7500F + Radeon RX 9070 XT.
- Secondary machine: Windows 10 + Intel Core i5-3210M / Intel HD Graphics 4000; validates install/runtime compatibility, not full current Intel telemetry.
- NVIDIA GeForce and newer Intel/Arc telemetry remain not real-hardware validated according to the README.
- Never state “all GPUs supported” or imply complete vendor coverage.

### Public Retro repository vs private production system

The field-tested counts describe the real/private system. The public source is intentionally sanitized and contains a synthetic demo slice, not the production database, real photos, marketplace source adapters or private scoring policy. Keep this distinction close to any mention of 750+ / 1,000+ / 1,800+ figures.

### RevDev maturity

The live portfolio and GitHub profile mark RevDev active/in development. Do not use “released”, “production-ready”, “public repository”, or downloadable wording. The current source repo could not be located publicly in this audit.

### CI terminology

- CrashScope: 266 tests passed plus portable smoke check.
- EasyFlix: 219 tests passed; separate zero-warning/release build claims are supported by the README.
- VektorDeck: 63 tests passed; Ruff and frontend build also passed.
- Retro Game Vision: 11 tests passed on the public run cited by the profile.
- ConfigTrace: 17 tests passed.
- ExactArtifact: 22 tests passed.
- GapTrace: package tests and `go vet` passed; no aggregate count in current README.
- MinimalClock: the referenced check is a structure validation, not a numbered unit-test suite.

Do not turn these separate validation methods into a single “all tests” figure.

## 5. Cross-surface audit: what is coherent already

- Core identity is recognizably the same person: MARCELO/LAB, practical software, systems, automation, local AI and evidence-first engineering.
- Website, GitHub and résumé consistently link to the same portfolio, Software/QA résumé and LinkedIn destination.
- The site and GitHub profile accurately distinguish CrashScope 1.2.0 released / 1.3 development, EasyFlix 1.4 released, VektorDeck 1.0 public source release, and RevDev active.
- The visual language already carries across: graphite surfaces, restrained lime, authored SVG signal artwork, product screenshots and compact evidence labels.
- The current homepage already offers direct paths to selected work, About, Software/QA résumé and Contact. There is no evidence-based reason to rebuild its information architecture wholesale.
- The About page provides a coherent bridge from electrical/trade work and operations into software, rather than presenting the career path as unrelated roles.
- Public contact remains LinkedIn + portfolio contact page; no personal email is exposed.

## 6. Highest-value presentation issues to address later

These are recommendations for later isolated design units, not changes made in Unit 2.

1. **Reduce duplicate evidence on GitHub profile.** The README has a “SEE IT RUNNING” project table, a “SYSTEM STATUS” table and a “FEATURED BUILDS” section. CrashScope and EasyFlix proof is repeated in multiple sections (including repeated test counts and CI links). This makes the profile long and dilutes the strongest proof. Keep the authored artwork, but consolidate the visual project table and detailed proof so each major project has one primary evidence block.
2. **Use a stable project hierarchy across all surfaces.** Recommended order for a hiring-focused first impression: CrashScope (released technical flagship), EasyFlix (released product-completion proof), VektorDeck (local-AI differentiator), Retro Game Vision (field-tested data/CV differentiator), then RevDev (active development). Focused tools follow in a compact section. The website's existing carousel can retain its own editorial pacing; the same project hierarchy need not force identical card order.
3. **Align role targeting.** The website and Software/QA résumé use “Software Engineering · QA · Technical Systems”; the GitHub profile currently says “remote software engineering, QA / automation or technical support roles.” For the primary identity, use one consistent line such as “Software Engineering · QA / Automation · Technical Systems.” Technical Support can remain a secondary career path represented by its own résumé, not one of the same-weight primary headline targets.
4. **Make the first screen more job-oriented without adding noise.** Recruiters should quickly understand the role direction, see two or three real project proofs, and reach the résumé. Do not add a skills wall, badge grid, visitor counter, or more decorations.
5. **Keep maturity visible.** Public release, public source release, field-tested/private production, and active/private development are different categories. Make those distinctions readable, not buried in paragraphs.
6. **Prepare LinkedIn as a coordinated profile refresh.** Use the existing identity and same role line. The banner should reinforce MARCELO/LAB without a generic “tech” background. The headline, About, Featured links, and top Experience narrative should point to the strongest proof. LinkedIn has not been edited or directly authenticated in this unit.
7. **Do not change the live website before visual QA.** Next website work should begin with desktop/mobile screenshots and a critique of the current homepage, About, résumé and Contact flows. Keep the existing Astro/CSS architecture and modify only specific, evidenced defects or recruiter-conversion friction.

## 7. Current recommended message hierarchy

Primary positioning (existing site line retained):

> I turn real-world friction into software that earns trust.

Primary hiring direction:

> Software Engineering · QA / Automation · Technical Systems

Supporting explanation:

> I build practical software around real problems—then validate it with tests, diagnostics and evidence from real use.

Proof hierarchy:
1. **Released Windows products:** CrashScope 1.2.0 and EasyFlix 1.4.0.
2. **Local AI systems:** VektorDeck 1.0.0 public source release.
3. **Field-tested evidence/data system:** Retro Game Vision.
4. **Active development:** RevDev.
5. **Focused shipped tools:** ConfigTrace, ExactArtifact, GapTrace and MinimalClock.

The wording above is a working hierarchy proposal, not approved replacement copy.

## 8. LinkedIn facts and boundaries

Known public profile URL:

https://www.linkedin.com/in/marcelo-ellwanger-10657a435/

No LinkedIn account was accessed, no profile section was changed, and no connection/message was sent. The profile URL and identity consistency were obtained from the existing site and GitHub README. Future Unit 6 can prepare the banner and copy in local/portfolio files for the owner to review and apply.

## 9. Unit 2 decision and next unit

**Unit 2 is COMPLETE.** The project proof baseline is now recorded. It establishes factual content to use for design and prevents status/metric inflation.

No production code, homepage content, résumé copy, GitHub profile README, LinkedIn content, project README, image asset or repository visibility was changed. The only work was this inventory and the corresponding continuity update on the isolated portfolio design branch.

**Next: Unit 3 — visual audit of the existing website.** Inspect the live/current design at mobile, tablet, desktop and wide desktop sizes if an authenticated browser/screenshot environment is available. Prioritize the current home, About, Software/QA résumé and Contact paths. Identify the smallest set of real issues; do not redesign the site by default. If reliable screenshots cannot be produced in this environment, record that limitation and continue with a source-based structural critique without claiming browser QA.
