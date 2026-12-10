export type BlogCategory = "RESEARCH" | "ENGINEERING" | "BENCHMARKS" | "ANNOUNCEMENTS";

export interface ResearchNoteSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: string;
  metrics?: { label: string; value: string; note?: string }[];
}

export interface ResearchNote {
  slug: string;
  date: string;
  category: BlogCategory;
  readTime: string;
  title: string;
  summary: string;
  tags: string[];
  coverVariant: "benchmarks" | "scaling" | "governance" | "probe1";
  coverTitle: string;
  coverSubtitle?: string;
  showBenchmarks?: boolean;
  externalAction?: { label: string; href: string; internal?: boolean };
  repoRef?: { label: string; url: string };
  sections: ResearchNoteSection[];
}

export interface LabLogEntry {
  id: string;
  date: string;
  tag: string;
  status: "COMPLETED" | "MERGED" | "CALIBRATION_PENDING";
  title: string;
  summary: string;
  metrics?: string[];
  href?: string;
  linkLabel?: string;
}

export interface BenchmarkRow {
  model: string;
  checkpoint: string;
  task: "aggregate" | "compliant_prelift" | "peg_in_hole";
  h1StateMse: string;
  h5StateMse: string;
  h20StateMse: string;
  h1WrenchMse: string;
  macroF1: string;
  frictionR2: string;
  massR2: string;
  oodAuroc: string;
  ece: string;
  calibrationStatus: "UNCALIBRATED_PRETRAINING";
}

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    slug: "hctt256-stage3-benchmarks",
    date: "DEC 10, 2026",
    category: "BENCHMARKS",
    readTime: "3 MIN READ",
    title: "HCTT-256 Stage 3 Benchmarks: Exp 1 vs Exp 2 vs Exp 3A",
    summary:
      "Side-by-side Stage 3 validation results across 100 episodes (2,500 windows), tracking state prediction, contact mode Macro-F1, system identification, and OOD AUROC with full disclosure of regressions and uncalibrated status.",
    tags: ["HCTT-256", "Stage 3 Val", "Benchmarks"],
    coverVariant: "benchmarks",
    coverTitle: "HCTT-256 STAGE 3",
    coverSubtitle: "EXP 1 -> EXP 2 -> EXP 3A BENCHMARKS",
    showBenchmarks: true,
    repoRef: {
      label: "horos-probe-1",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Evaluation Protocol",
        paragraphs: [
          "All three HCTT-256 checkpoints (v1/best.pt at epoch 39, Exp 2 v2_1_resume_01/best.pt at epoch 40, and Exp 3A exp3a_v2/best.pt at epoch 1) are evaluated read-only on the identical allowlisted 100-episode Stage 3 validation partition (50 compliant_prelift, 50 peg_in_hole; 2,500 windows).",
          "Conformal calibration remains UNCALIBRATED_PRETRAINING; calibration, test, and final holdout splits were never accessed.",
        ],
      },
      {
        heading: "2. Key Takeaways (Improvements & Regressions)",
        paragraphs: [
          "Experiment 3A reversed Experiment 2's state-prediction regression (peg_in_hole H20 state MSE dropped from 134.22 to 9.31; compliant_prelift H1 MSE dropped from 0.0662 to 0.0118), recovered aggregate Mass R^2 (-0.1532 -> 0.5486), and reached 0.8918 OOD AUROC on peg_in_hole.",
          "However, Exp 3A early-stopped at epoch 9 with epoch 1 selected as best due to the 3e-4 warmup schedule from v1/best.pt, leaving Contact Macro-F1 (0.7993 vs 0.8331 in v1) and Friction R^2 (0.3029 vs 0.4902 in Exp 2) as targets for Experiment 3B.",
        ],
      },
    ],
  },
  {
    slug: "unit-invariant-state-scaling",
    date: "DEC 10, 2026",
    category: "RESEARCH",
    readTime: "4 MIN READ",
    title: "Unit-Invariant State Scaling in Multi-Task Tactile World Models",
    summary:
      "How naive per-channel inverse-variance normalization caused a 13x state-prediction regression in HCTT-256 Experiment 2, and how bounded relative group scaling restored physical accuracy and improved OOD discrimination.",
    tags: ["HCTT-256", "Loss Scaling", "Unit Invariance"],
    coverVariant: "scaling",
    coverTitle: "UNIT-INVARIANT",
    coverSubtitle: "BOUNDED RELATIVE GROUP SCALING",
    repoRef: {
      label: "horos-probe-1 (Exp 3A)",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. The Regression in Experiment 2",
        paragraphs: [
          "In HCTT-256 Experiment 2 (objective v2.1), we introduced per-channel inverse-variance normalization across heterogeneous physical state channels (millimeters, mm/s, degrees, N, N·m) with a global std floor of 0.001.",
          "While friction identification and FirstContact recall improved, physical state-prediction MSE regressed severely on the 100-episode Stage 3 validation split: peg_in_hole H20 state MSE jumped from 9.60 (v1) to 134.22 (Exp 2), and compliant_prelift H1 state MSE jumped from 0.00485 to 0.06619.",
          "Forensic analysis showed that low-variance and near-static channels received 1 / std^2 weights orders of magnitude larger than high-amplitude kinematic channels, drowning out macroscopic motion gradients.",
        ],
      },
      {
        heading: "2. Bounded Relative Group Scaling (Experiment 3A)",
        paragraphs: [
          "Instead of global absolute std bounds—which break invariance under unit conversions such as mm to m or degrees to radians—Experiment 3A groups channels by physical dimension and computes a training-only robust reference scale using the group median of active channels (std > 0.0):",
        ],
        codeBlock: `reference_std(G) = median(train_std[j] for j in G if train_std[j] > 0.0)
effective_scale[i] = reference_std(G) * clip(train_std[i] / reference_std(G), 0.25, 4.0)`,
      },
      {
        heading: "3. Stage 3 Validation Results (100 Episodes / 2,500 Windows)",
        paragraphs: [
          "Starting from the frozen Experiment 1 checkpoint (v1/best.pt), Experiment 3A reversed the state-prediction regression across both tasks and pushed peg-in-hole OOD AUROC to 0.8918.",
        ],
        metrics: [
          { label: "peg_in_hole H20 State MSE", value: "9.31", note: "vs 134.22 (Exp 2) and 9.60 (v1)" },
          { label: "compliant_prelift H1 State MSE", value: "0.0118", note: "vs 0.0662 (Exp 2) and 0.0049 (v1)" },
          { label: "peg_in_hole OOD AUROC", value: "0.8918", note: "vs 0.8167 (Exp 2) and 0.7559 (v1)" },
          { label: "Aggregate Mass R^2", value: "0.5486", note: "recovered from -0.1532 (Exp 2)" },
        ],
      },
      {
        heading: "4. Honest Limitations & Next Step (Exp 3B)",
        paragraphs: [
          "Experiment 3A triggered early stopping at epoch 9 with epoch 1 selected as best.pt: the 3e-4 peak learning rate with 3-epoch warmup destabilized fine-tuning from v1/best.pt.",
          "As a result, Contact-Mode Macro-F1 (0.7993 vs 0.8331 in v1), aggregate Friction R^2 (0.3029 vs 0.4902 in Exp 2), and ECE (0.1404) regressed. Experiment 3B will isolate the fine-tuning learning-rate schedule before conformal calibration on the held-out calibration split.",
        ],
      },
    ],
  },
  {
    slug: "fail-closed-ml-governance",
    date: "DEC 10, 2026",
    category: "ENGINEERING",
    readTime: "3 MIN READ",
    title: "Fail-Closed Cryptographic Governance for ML Training",
    summary:
      "How HOROS binds frozen configs, parent checkpoints, dataset split manifests, and single-use human approvals with SHA-256 and TOCTOU-safe locking before a single GPU tensor is allocated.",
    tags: ["ML Infra", "Reproducibility", "Safety"],
    coverVariant: "governance",
    coverTitle: "FAIL-CLOSED AUTH",
    coverSubtitle: "SHA-256 CONFIG & CHECKPOINT BINDING",
    repoRef: {
      label: "scoped_training_auth_v2.py",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Why Flag-Based Training Gates Are Not Enough",
        paragraphs: [
          "In multi-experiment robotics pipelines, subtle mismatches—a CLI flag overriding device or output paths, a stale dataset split, or an unverified checkpoint resume—silently invalidate comparisons.",
          "HOROS treats every training run and resume as a cryptographically scoped contract.",
        ],
      },
      {
        heading: "2. What Gets Bound Before Execution",
        paragraphs: [
          "Every scoped authorization artifact binds canonical candidate config SHA-256, resolved runtime config SHA-256, objective SHA-256, parent checkpoint SHA-256, train/val split SHA-256, isolated output/checkpoint directories, and the exact entry point.",
          "In Experiment 3A, when --device cuda mutated cfg.device from 'auto' to 'cuda', the resolved runtime hash changed (042add3b... != a7561aa...) and the trainer failed closed prior to consuming the authorization.",
        ],
        metrics: [
          { label: "Pre-Deserialization Gate", value: "Stage A", note: "Verifies SHA-256 & approval before torch.load()" },
          { label: "Consumption Lock", value: "Atomic", note: "Exclusive lock + TOCTOU re-verification" },
          { label: "Protected Splits", value: "Isolated", note: "calib / test / holdout inaccessible during training" },
        ],
      },
    ],
  },
  {
    slug: "horos-probe-1-release",
    date: "OCT 2026",
    category: "ANNOUNCEMENTS",
    readTime: "5 MIN READ",
    title: "Introducing HOROS PROBE-1: Predictive Tactile Control Barrier Functions",
    summary:
      "Coupling linearized Hunt-Crossley dynamics with an 8-sided predictive Control Barrier Function (p-CBF) and Adaptive Conformal Inference inside a 100 Hz convex QP safety filter for multifingered manipulation.",
    tags: ["PROBE-1", "p-CBF", "Humanoid Hands"],
    coverVariant: "probe1",
    coverTitle: "PROBE-1 v.001",
    coverSubtitle: "PREDICTIVE TACTILE CONTROL BARRIER FUNCTIONS",
    externalAction: {
      label: "Read Full Paper",
      href: "/research/probe-1",
      internal: true,
    },
    repoRef: {
      label: "GitHub Repository",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Overview",
        paragraphs: [
          "Safe manipulation of fragile, dynamic objects fails in vision-only VLA policies due to tactile blindness and slow control rates (5–10 Hz), while reactive reflexes act only after macroscopic slip begins.",
          "HOROS PROBE-1 combines linearized Hunt-Crossley action sensitivity, an 8-sided polyhedral discrete-time predictive Control Barrier Function (p-CBF), and Adaptive Conformal Inference (ACI) inside a 100 Hz convex QP safety filter.",
        ],
        metrics: [
          { label: "Regime D Drops", value: "0.0%", note: "Across 3,200 Isaac Lab + PhysX 5 trials" },
          { label: "QP Solve Latency", value: "0.193 ms", note: "Inside 100 Hz real-time control loop" },
          { label: "ACI Coverage", value: "96.10%", note: "Under coupled nonstationarity" },
          { label: "Control Horizon", value: "30 ms", note: "Predictive slip & crush prevention" },
        ],
      },
    ],
  },
];

export const LAB_LOG_ENTRIES: LabLogEntry[] = [
  {
    id: "exp3a-run",
    date: "2026-12-10",
    tag: "EXP 3A · TRAINING + EVAL",
    status: "COMPLETED",
    title: "HCTT-256 Experiment 3A completed on RTX 4050 (6m15s, early-stopped epoch 9)",
    summary:
      "Unit-invariant state scaling (active_std_eps=0.0) eliminated Exp 2's state MSE blowup (peg_in_hole H20 134.22 -> 9.31) and raised peg_in_hole OOD AUROC to 0.8918. Epoch 1 selected as best due to 3e-4 warmup schedule; Macro-F1 (0.7993) and Friction R^2 (0.3029) flagged for Exp 3B.",
    metrics: ["val_loss: 0.9497", "PIH H20 MSE: 9.31", "PIH OOD AUROC: 0.8918", "UNCALIBRATED"],
    href: "/blog/unit-invariant-state-scaling",
    linkLabel: "Read Exp 3A Note",
  },
  {
    id: "exp3a-auth-v02",
    date: "2026-12-10",
    tag: "INFRA · PR #103",
    status: "MERGED",
    title: "Scoped Authorization v02 & CUDA Parent-Initialized Preflight",
    summary:
      "Bound AUTH-HCTT256-STAGE3-EXP3A-UNIT-SCALING-02 to normalization schema v1.4, verified v1/best.pt SHA-256 and 700/100 Stage 3 splits on CUDA prior to launch.",
    metrics: ["PR #103 merged", "56/56 targeted tests"],
    href: "/blog/fail-closed-ml-governance",
    linkLabel: "Read Infra Note",
  },
  {
    id: "exp3a-corrective",
    date: "2026-12-10",
    tag: "CORRECTIVE · PR #102",
    status: "MERGED",
    title: "Sub-nanoscale active-channel unit invariance & mandatory parent checkpoint check",
    summary:
      "Replaced absolute 1e-9 active-channel threshold with exact-zero static policy (std > 0.0) and enforced non-null SHA-256-verified initialize_from before authorization consumption.",
    metrics: ["PR #102 merged", "alpha=0.001 invariance verified"],
  },
  {
    id: "exp2-forensic",
    date: "2026-12-09",
    tag: "EXP 2 · FORENSIC AUDIT",
    status: "COMPLETED",
    title: "Identified root cause of Experiment 2 state-prediction regression",
    summary:
      "Traced 13x state MSE regression to 1 / std^2 scaling with min_channel_std=0.001 in HCTTMultiObjectiveLossV2, while documenting gains in Friction R^2 (0.4902) and FirstContact F1 (0.6711).",
    metrics: ["PIH Friction R^2: 0.3117", "FirstContact F1: 0.6711"],
  },
];

export const HCTT_STAGE3_BENCHMARKS: BenchmarkRow[] = [
  {
    model: "HCTT-256 v1",
    checkpoint: "v1/best.pt (ep 39)",
    task: "aggregate",
    h1StateMse: "3.2360",
    h5StateMse: "4.1189",
    h20StateMse: "8.8002",
    h1WrenchMse: "0.0562",
    macroF1: "0.8331",
    frictionR2: "0.3331",
    massR2: "0.5749",
    oodAuroc: "0.6667",
    ece: "0.1042",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 2 (v2.1)",
    checkpoint: "v2_1_resume_01/best.pt (ep 40)",
    task: "aggregate",
    h1StateMse: "25.7408",
    h5StateMse: "40.3137",
    h20StateMse: "123.0482",
    h1WrenchMse: "0.0550",
    macroF1: "0.8182",
    frictionR2: "0.4902",
    massR2: "-0.1532",
    oodAuroc: "0.6458",
    ece: "0.0681",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 3A (v2)",
    checkpoint: "exp3a_v2/best.pt (ep 1)",
    task: "aggregate",
    h1StateMse: "3.5589",
    h5StateMse: "5.2023",
    h20StateMse: "8.5339",
    h1WrenchMse: "0.0600",
    macroF1: "0.7993",
    frictionR2: "0.3029",
    massR2: "0.5486",
    oodAuroc: "0.6624",
    ece: "0.1404",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 v1",
    checkpoint: "v1/best.pt (ep 39)",
    task: "compliant_prelift",
    h1StateMse: "0.0049",
    h5StateMse: "0.0009",
    h20StateMse: "0.0054",
    h1WrenchMse: "0.0078",
    macroF1: "0.7745",
    frictionR2: "0.4797",
    massR2: "0.4447",
    oodAuroc: "0.5747",
    ece: "0.0808",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 2 (v2.1)",
    checkpoint: "v2_1_resume_01/best.pt (ep 40)",
    task: "compliant_prelift",
    h1StateMse: "0.0662",
    h5StateMse: "0.0305",
    h20StateMse: "0.1579",
    h1WrenchMse: "0.0054",
    macroF1: "0.7773",
    frictionR2: "0.5959",
    massR2: "0.4471",
    oodAuroc: "0.6985",
    ece: "0.0528",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 3A (v2)",
    checkpoint: "exp3a_v2/best.pt (ep 1)",
    task: "compliant_prelift",
    h1StateMse: "0.0118",
    h5StateMse: "0.0061",
    h20StateMse: "0.0103",
    h1WrenchMse: "0.0181",
    macroF1: "0.7593",
    frictionR2: "0.4528",
    massR2: "0.4382",
    oodAuroc: "0.6231",
    ece: "0.1224",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 v1",
    checkpoint: "v1/best.pt (ep 39)",
    task: "peg_in_hole",
    h1StateMse: "5.3901",
    h5StateMse: "6.6531",
    h20StateMse: "9.5998",
    h1WrenchMse: "0.0884",
    macroF1: "0.6649",
    frictionR2: "0.0893",
    massR2: "N/A",
    oodAuroc: "0.7559",
    ece: "0.1162",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 2 (v2.1)",
    checkpoint: "v2_1_resume_01/best.pt (ep 40)",
    task: "peg_in_hole",
    h1StateMse: "42.8573",
    h5StateMse: "65.1034",
    h20StateMse: "134.2201",
    h1WrenchMse: "0.0881",
    macroF1: "0.6281",
    frictionR2: "0.3117",
    massR2: "N/A",
    oodAuroc: "0.8167",
    ece: "0.0759",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
  {
    model: "HCTT-256 Exp 3A (v2)",
    checkpoint: "exp3a_v2/best.pt (ep 1)",
    task: "peg_in_hole",
    h1StateMse: "5.9236",
    h5StateMse: "8.4000",
    h20StateMse: "9.3088",
    h1WrenchMse: "0.0879",
    macroF1: "0.6149",
    frictionR2: "0.0521",
    massR2: "N/A",
    oodAuroc: "0.8918",
    ece: "0.1499",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
];
