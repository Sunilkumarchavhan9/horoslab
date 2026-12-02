# HOROS Website Positioning and Page Specification

## Positioning

**Primary identity:** HOROS is a frontier AI research lab.

**One-line description:** HOROS researches spatial intelligence, embodied intelligence and predictive models of physical systems.

**Supporting explanation:** Its programmes address world models, humanoid robotics and aerospace engineering. Shared research infrastructure supports data provenance, model development, experiment orchestration, evaluation, verification and measured deployment.

The homepage should lead with the research questions. Infrastructure is an enabling layer, not a competing company identity.

## Research programme hierarchy

| Programme | Domain | Public status in this repository | What the site may claim |
|---|---|---|---|
| MANIFOLD | Spatial intelligence and world models | Research direction; no dedicated programme folder found | Research direction covering geometry, scene understanding, object relationships and persistent spatial representations |
| IMPULSE | Embodied and robotic intelligence | Research direction; no dedicated programme folder found | Research direction covering task understanding, skill learning, planning and control |
| PROBE-1 | Humanoid robotics and physical interaction | Research dossier, experiment code and evaluation materials present | Research work on action-conditioned dynamics, contact-mode modelling, uncertainty-aware prediction and independent safety boundaries |
| AEROPROBE-1 | Aerospace engineering and aerodynamic prediction | Research specifications and benchmark design present | Research specification for geometric neural operators and aerodynamic field prediction |

Do not describe every programme as a trained or production-ready model. Add a programme status and link to its evidence on each programme page.

## Homepage: /

1. **Hero**
   - Headline: Building intelligence that understands and predicts the physical world.
   - Explain spatial intelligence, embodied intelligence and predictive models of physical systems.
   - Primary action: Explore research.
   - Secondary action: Research artifacts.
2. **Research programmes**
   - MANIFOLD, IMPULSE, PROBE-1 and AEROPROBE-1.
   - Show each programme's domain, focus and maturity status.
3. **Research applications**
   - Spatial intelligence.
   - Humanoid robotics.
   - Aerospace engineering.
   - Scientific machine learning.
   - Keep industrial digital twins and autonomous vehicles as adjacent/future applications until programme-specific evidence exists.
4. **Shared infrastructure**
   - Data and provenance.
   - Model development and adaptation.
   - Experiment orchestration.
   - Evaluation and benchmarks.
   - Model registry and verification.
   - Compute and inference optimization.
5. **Evidence and reproducibility**
   - Link to research dossiers, papers, benchmarks and experiment artifacts.
   - Separate target metrics from measured results.
   - Separate simulation from physical-hardware evaluation.
6. **Collaboration**
   - Invite research conversations and early design partnerships in robotics, spatial intelligence and aerospace.

## Research: /research

- Introduce the lab's research scope.
- List all four programmes and mark their status.
- Link PROBE-1 dossier/experiments and AEROPROBE-1 specifications/benchmarks.
- List publications only when a paper or report is available.
- State research maturity and evaluation limitations near the relevant result.

## Future programme pages

| Route | Purpose |
|---|---|
| /research/manifold | Spatial representation, 3D scene understanding, persistent world models, datasets and evaluation |
| /research/impulse | Robotic task understanding, skill learning, planning/control and cross-embodiment evaluation |
| /research/probe-1 | Contact dynamics, action-conditioned prediction, uncertainty, safe adaptation and benchmark evidence |
| /research/aeroprobe-1 | Geometry-conditioned aerodynamic field prediction, physics constraints, benchmark protocols and validation |

Do not publish an individual programme page until its claims, artifacts, status and next milestones are owned and reviewed.

## Supporting pages

| Route | Purpose |
|---|---|
| /infrastructure | Shared data, training, experiment, evaluation, provenance, compute and deployment systems |
| /applications | Use cases mapped to specific programmes; distinguish current research from adjacent markets |
| /benchmarks | Datasets, splits, baselines, metrics, hardware, evaluation protocols and limitations |
| /publications | Papers, technical reports and reproducible research artifacts |
| /about | Mission, team, research principles and verified affiliations |
| /contact | Research collaboration, design partners and early-access inquiries |

Existing /pricing, /capabilities and developer-console routes may remain available as secondary infrastructure/product surfaces if those services are actively supported. They should not dominate the homepage narrative.

## Navigation

Primary: Research, Applications, Infrastructure, Evidence, About.

Secondary: Capabilities, Documentation, Pricing, GitHub, Contact.

Keep the main use-case navigation focused on spatial intelligence, humanoid robotics, physical prediction, aerospace engineering, scientific ML and research infrastructure. Remove general voice, chat, code-generation and image-generation use cases from the primary research navigation unless they become a deliberate HOROS research or customer focus.

## Evidence and claims policy

Every quantitative public result must include:
- Metric definition and units.
- Dataset and train/validation/test split.
- Baseline and comparison method.
- Hardware and software environment.
- Sample count and run date.
- Whether it was simulation, hardware-in-the-loop or physical hardware.
- Link to a reproducible artifact or paper where possible.

Avoid absolute phrases such as "certified safe", "zero failures", "100% proven", "zero regression" and "production-ready" unless the specific claim has a documented, independently reviewable basis. A safety filter is not a certification. Simulation performance is not physical deployment evidence.

Use these maturity labels consistently:
1. Research direction.
2. Research specification.
3. Implemented baseline.
4. Simulation evaluation.
5. Hardware-in-the-loop evaluation.
6. Physical-hardware evaluation.
7. External validation.
8. Production deployment.

Only move a claim to a later stage when the corresponding evidence exists.

## Existing repo findings to resolve

- The current main navigation had 15 broad use cases; this branch narrows it to six physical-intelligence research domains.
- The previous homepage emphasized a generic intelligence runtime and model-serving story before describing research programmes.
- The previous public research page listed a PROBE-1 paper but did not give visitors a clear map of all four research directions.
- The README describes multiple products, pricing tiers, API endpoints, cache savings, safety outcomes and model capabilities. Audit each quantitative or production claim before repeating it on the website.
- MANIFOLD and IMPULSE have no dedicated research folders in the inspected repository snapshot. Keep them labelled as research directions until their public source material is added.
