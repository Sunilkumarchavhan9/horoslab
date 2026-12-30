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
  coverVariant: "benchmarks" | "scaling" | "governance" | "probe1" | "world3d" | "exp3b" | "r580";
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
    slug: "isaac-sim-r580-crash-diagnosis-and-budget-guard",
    date: "DEC 16, 2026",
    category: "ENGINEERING",
    readTime: "4 MIN READ",
    title: "Diagnosing Isaac Sim 5.1.0 Headless RTX Crashes Across Modal and AWS L40S",
    summary:
      "Reproducing the identical librtx.scenedb.plugin.so SIGSEGV on both Modal gVisor (620.70.10) and native AWS Linux (595.112.13), enforcing the R580 driver gate, and wiring a $5 / 75-minute pre-provisioning budget guard.",
    tags: ["Isaac Sim 5.1", "R580 Driver", "Crash Supervision"],
    coverVariant: "r580",
    coverTitle: "R580 RUNTIME GATE",
    coverSubtitle: "CROSS-PROVIDER CRASH DIAGNOSIS & BUDGET GUARD",
    repoRef: {
      label: "horos-probe-1 (Phase 0.4.5–0.4.11)",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Cross-Provider Crash Signature: Ruling Out gVisor as Sole Cause",
        paragraphs: [
          "During Operation A qualification on Modal L40S (4.19.0-gvisor, driver 620.70.10), Isaac Sim 5.1.0 initialized CUDA and Vulkan GPU Foundation before terminating natively inside omni::usd::UsdManager::createHydraEngine -> librtx.scenedb.plugin.so!carbOnPluginStartup+0x3b4de.",
          "Running the identical pinned container on native AWS Linux (NVIDIA Brev g6e.2xlarge, kernel 6.8.0-1073-aws, driver 595.112.13, Vulkan 1.3.204) reproduced the exact same librtx.scenedb.plugin.so SIGSEGV at 11s uptime—establishing that gVisor nvproxy was not the sole cause and isolating the post-R580 driver branch (595.x/620.x) alongside Kit's bypassed verifyDriverVersion flag as the leading hypothesis.",
        ],
        metrics: [
          { label: "Modal L40S (620.70.10)", value: "SIGSEGV (21s)", note: "librtx.scenedb.plugin.so!carbOnPluginStartup+0x3b4de" },
          { label: "Brev AWS L40S (595.112.13)", value: "SIGSEGV (11s)", note: "Native kernel 6.8.0-1073-aws, Vulkan 1.3.204" },
          { label: "Required Driver Gate", value: "580.65.06–580.x", note: "Enforced fail-closed in runtime_preflight.py" },
          { label: "Research-003 Suite", value: "212 / 212", note: "CPU unit, schema, stage-gate, and budget tests" },
        ],
      },
      {
        heading: "2. Fail-Closed R580 Gate, Crash Supervision & $5 / 75-Min Guard",
        paragraphs: [
          "To eliminate unguarded cloud spend before the first live R580 physics-only run, we removed the unconditional --/rtx/verifyDriverVersion/enabled=false bypass, fixed TERM=xterm for isaaclab.sh --install, wired SHA-256 detached-manifest verification into the --physics-only-report stage gate, and implemented StageACBudgetAndDeadlineGuard ($5.00 hard ceiling, 75-minute wall-clock deadline started before brev create, subprocess-tree kill, and idempotent instance deletion).",
        ],
      },
    ],
  },
  {
    slug: "frontier-3d-world-model-transition",
    date: "DEC 12, 2026",
    category: "RESEARCH",
    readTime: "4 MIN READ",
    title: "From 1D Tactile State Vectors to Force-Grounded 3D World Models",
    summary:
      "Auditing 8 frontier 3D world-model papers, verifying Stage 3's missing RGB-D modalities, and building fail-closed Franka Panda, HDF5, and Isaac Lab v2.3.2 preflight infrastructure.",
    tags: ["3D World Model", "Isaac Lab 2.3", "Benchmark v0.1"],
    coverVariant: "world3d",
    coverTitle: "3D BENCHMARK v0.1",
    coverSubtitle: "FORCE-GROUNDED 3D WORLD MODEL TRANSITION",
    repoRef: {
      label: "horos-probe-1 (Research-003)",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Why Move Beyond 1D State Vectors",
        paragraphs: [
          "Targeted physical error analysis of HCTT-256 Experiment 3B showed that 1D state-vector rollouts concentrate errors at contact transitions: compliant_prelift H1 state MSE is 385x higher on mode transitions (0.0887 vs 0.00023), and peg_in_hole Sliding F1 remains 0.2851 due to missing surface-normal and clearance geometry.",
          "An audit of all 1,000 Stage 3 episodes confirmed zero RGB-D images, point clouds, camera matrices, or URDF/mesh geometry exist in the Stage 3 dataset (stage3_episodes_rgbd_compatible = false).",
        ],
      },
      {
        heading: "2. Literature Verification & Benchmark v0.1 Infrastructure",
        paragraphs: [
          "We verified 8 frontier methods and benchmarks (PointWorld, ContactWM, ContactWorld, ParticleFormer, PIN-WM, GWM, RoboWM-Bench, and RoboWorld100) and designed Benchmark v0.1 for contact-rich peg_in_hole with 100 Hz control / 20 Hz observations, dual 320x180 RGB-D cameras, 64x3 tactile arrays, and paired counterfactuals.",
          "Phase 0.2.1–0.3A.2.1 delivered the Apache-2.0 Franka Panda 7-DoF URDF (franka_ros @ ddd2fffd), watertight peg/hole meshes, chunked gzip HDF5 storage separating /observables/ from /privileged_targets/, recursive SplitFirewall, and a fail-closed Isaac Sim 5.1.0 / Isaac Lab v2.3.2 runtime preflight with RT-GPU and Git-root verification.",
        ],
        metrics: [
          { label: "Research-003 CI", value: "35 / 35", note: "CPU unit, mesh, HDF5, SO(3), and preflight tests" },
          { label: "Control / Obs Clock", value: "100 / 20 Hz", note: "5 control sub-actions per observation frame" },
          { label: "Live Isaac Sim", value: "BLOCKED", note: "Requires >=16-24 GiB RT-capable Ubuntu 22.04 host" },
          { label: "ContactWorld", value: "BLOCKED", note: "Pending upstream LICENSE & Linux Isaac Gym env" },
        ],
      },
    ],
  },
  {
    slug: "conservative-fine-tuning-exp3b",
    date: "DEC 11, 2026",
    category: "RESEARCH",
    readTime: "4 MIN READ",
    title: "Conservative Fine-Tuning in Exp 3B: Halving Backbone Drift",
    summary:
      "Lowering peak learning rate from 3e-4 to 5e-5 with 5-epoch warmup eliminated Exp 3A's Epoch 2–4 divergence, halved Transformer backbone drift (14.06% vs 28.82%), and cut H1 wrench MSE by 32%.",
    tags: ["HCTT-256", "Exp 3B", "Fine-Tuning"],
    coverVariant: "exp3b",
    coverTitle: "EXPERIMENT 3B",
    coverSubtitle: "CONSERVATIVE LR & BACKBONE PRESERVATION",
    repoRef: {
      label: "horos-probe-1 (Exp 3B)",
      url: "https://github.com/Sunilkumarchavhan9/horos-probe-1",
    },
    sections: [
      {
        heading: "1. Testing the Exp 3B Hypothesis",
        paragraphs: [
          "Experiment 3A's forensic audit showed that a 3e-4 peak learning rate caused 28.82% Transformer backbone drift and early stopping at Epoch 9 (selecting Epoch 1 as best).",
          "Experiment 3B froze the exact Exp 3A unit-invariant objective (active_std_eps=0.0) and parent checkpoint (v1/best.pt), changing only the schedule to 3e-5 -> 5e-5 -> 5e-6 over 40 epochs with a 5-epoch linear warmup.",
        ],
        metrics: [
          { label: "Best Epoch", value: "Epoch 35", note: "vs Epoch 1 in Exp 3A (val_loss 0.6396 vs 0.9497)" },
          { label: "Backbone Drift vs v1", value: "14.06%", note: "Halved vs Exp 3A's 28.82% drift in 9 epochs" },
          { label: "Agg H1 Wrench MSE", value: "0.0385", note: "-31.5% vs v1 (0.0562) and -35.8% vs Exp 3A (0.0600)" },
          { label: "Agg Contact Macro-F1", value: "0.8480", note: "vs 0.8331 (v1) and 0.7993 (Exp 3A)" },
        ],
      },
      {
        heading: "2. Remaining Regressions (Honest Disposition)",
        paragraphs: [
          "Experiment 3B is classified IMPROVED_OVER_EXP3A_BUT_REGRESSIONS_REMAIN: compliant_prelift state MSE improved over Exp 3A across all horizons (H3: 0.0008 vs 0.0053) but remains above v1 (0.0005), and peg_in_hole Sliding F1 (0.2851 vs 0.4954 in v1) and constant-mass RMSE (0.0613 vs 0.0040) still show regressions.",
          "Output trust and conformal quantiles remain UNCALIBRATED_PRETRAINING; Exp 3B is preserved as our frozen 1D reference baseline as PROBE-1 transitions to 3D world modeling.",
        ],
      },
    ],
  },
  {
    slug: "hctt256-stage3-benchmarks",
    date: "DEC 12, 2026",
    category: "BENCHMARKS",
    readTime: "3 MIN READ",
    title: "HCTT-256 Stage 3 Benchmarks: Exp 1 vs Exp 2 vs Exp 3A vs Exp 3B",
    summary:
      "Side-by-side Stage 3 validation results across 100 episodes (2,500 windows), tracking state prediction, contact mode Macro-F1, system identification, and OOD AUROC with full disclosure of regressions and uncalibrated status.",
    tags: ["HCTT-256", "Stage 3 Val", "Benchmarks"],
    coverVariant: "benchmarks",
    coverTitle: "HCTT-256 STAGE 3",
    coverSubtitle: "EXP 1 -> EXP 2 -> EXP 3A -> EXP 3B BENCHMARKS",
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
    id: "probe1-phase-23ac10-integrated-safety-gate",
    date: "2026-12-29",
    tag: "QUALIFICATION ARCHITECTURE",
    status: "COMPLETED",
    title: "Integrated Safety Gates for Full Episode Qualification",
    summary:
      "We connected every safety threshold directly into the full episode qualification evaluator so no incomplete or unsafe trajectory can ever receive a passing verdict. The evaluator now separates peak contact load from sustained force duration and true time integrated impulse while checking insertion depth alongside radial alignment and downward peg orientation. Altitude error is evaluated per task stage and every proposed threshold remains explicitly held for research owner approval. All five hundred eighty offline regression tests pass without a single failure.",
    metrics: ["580 tests passing", "Zero silent passes", "Stage aware checks"],
    href: "/research/probe-1#qualification-appendix",
    linkLabel: "Read the equations and interactive sandbox",
  },
  {
    id: "probe1-phase-23ac9-threshold-derivation",
    date: "2026-12-29",
    tag: "SAFETY DERIVATION",
    status: "CALIBRATION_PENDING",
    title: "First Principles Safety Threshold Derivation",
    summary:
      "Rather than guessing acceptance numbers before running a full four hundred step manipulation trial we derived three candidate thresholds directly from physical geometry and recorded simulation evidence. The proposed insertion target sits at half the physical hole depth to distinguish true wall guided seating from shallow rim contact. The sustained contact load ceiling reflects the controller limit well above the ninety fifth percentile observed in earlier contact frames while stage aware altitude bounds separate elevated home descent from tight insertion tracking.",
    metrics: ["17.5 mm target depth", "25 N sustained load", "50 mm approach bound"],
    href: "/research/probe-1#qualification-appendix",
    linkLabel: "Explore the live threshold sandbox",
  },
  {
    id: "probe1-phase-23ac7-v21-live-diagnostic",
    date: "2026-12-29",
    tag: "LIVE SIMULATION",
    status: "COMPLETED",
    title: "Two Hundred Step Live Validation of Controller Version Two Point One",
    summary:
      "Running on a dedicated cloud graphics processor in Isaac Sim our revised controller completed all two hundred control steps without a single safety violation or backward retreat. Earlier tests under version two folded the elbow joint straight into its lower hard stop at step one hundred seventy one. Restoring bounded reference integration alongside gentle joint limit repulsion kept the elbow nearly fifteen degrees clear of its mechanical limit while guiding the peg tip smoothly from more than fifteen centimeters away down to less than one millimeter from the hole center.",
    metrics: ["200 of 200 steps", "14.7 deg joint margin", "0.86 mm closest approach"],
    href: "/research/probe-1",
    linkLabel: "Inspect the Probe One paper",
  },
  {
    id: "probe1-phase-23ac4-joint-four-forensics",
    date: "2026-12-29",
    tag: "FORENSIC DIAGNOSTIC",
    status: "COMPLETED",
    title: "Capturing the Exact Joint Four Collapse Under Live Physics",
    summary:
      "When the second generation controller stopped abruptly during lateral approach we added an inline abort snapshot to record the exact mechanical state at failure. Replaying the trajectory confirmed that removing bounded reference tracking during aggressive downward descent allowed gravity lag to fold joint four into its lower stop. Matching the live position against analytical forward kinematics agreed to within ten micrometers giving us complete clarity before designing the next controller.",
    metrics: ["10 um kinematic match", "Exact abort snapshot", "Zero data overwritten"],
  },
  {
    id: "probe1-phase-23w-scene-integrity-repair",
    date: "2026-12-28",
    tag: "SCENE INTEGRITY",
    status: "COMPLETED",
    title: "Repairing Peg Attachment Hole Geometry and Tip Kinematics",
    summary:
      "Early trajectory analysis uncovered three physical modeling defects in the first diagnostic episode. The peg was not rigidly fastened to the gripper hand the physical hole fixture sat nearly fifteen millimeters away from the controller target and the tip sensor reported the top of the peg rather than the insertion end. We integrated an idempotent rigid joint established a single shared source of truth for hole coordinates and verified post motion attachment drift below one hundred nanometers on live simulation.",
    metrics: ["91 nm attachment drift", "0.0 mm hole mismatch", "6 of 6 checks verified"],
  },
  {
    id: "exp001-smoke14-pegtip-jacobian-remediation",
    date: "2026-12-19",
    tag: "KINEMATICS",
    status: "COMPLETED",
    title: "Analytical Peg Tip Jacobian Verified Against Finite Differences",
    summary:
      "Replaying earlier motion logs showed that the wrist frame Jacobian underestimated peg tip speed because it ignored the lever arm between the hand and the insertion tip. Implementing the exact analytical tip Jacobian cut velocity prediction error dramatically across all seven arm joints and agreed with central difference checks under wrist rotations.",
    metrics: ["28x lower velocity error", "All 7 joints verified"],
  },
  {
    id: "exp001-smoke13-live-coarse-hover-reached",
    date: "2026-12-19",
    tag: "EXP-001 · SMOKE-13 LIVE DIAGNOSTIC",
    status: "VERIFIED_LIVE",
    title: "Smoke-13 Reached SAFE_HOVER (159.66 mm -> 4.29 mm) with 0.0 N Collision-Free Safety Gate",
    summary:
      "Authorized 250-step live Modal L40S run phase043-modal-smoke-13 (commit 7107464, fc-01MA58DG6QXHTQG3AZ3GJ2D0T8) eliminated Smoke-12's rapid oscillation and converged monotonically from 159.66 mm to 4.29 mm (entering SAFE_HOVER) with 0.0 N contact and 0 unauthorized insertions, before wrist-to-tip Jacobian lever-arm coupling caused Y drift (-129.8 mm) in frames 31–49.",
    metrics: ["159.66 mm -> 4.29 mm min err", "SAFE_HOVER reached", "0.0 N free-air |F|", "SHA-256 manifest PASS"],
  },
  {
    id: "exp001-smoke13-preflight-and-xy-math-audit",
    date: "2026-12-19",
    tag: "EXP-001 · SMOKE-13 PREFLIGHT & MATH AUDIT",
    status: "VERIFIED_OFFLINE",
    title: "Smoke-13 Preflight Ready: Velocity-Servo Gain Audit & Sustained Settling/Overshoot Metrics",
    summary:
      "Audited _compute_damped_xy_command() as a velocity-servo formulation (kp_xy_vel_s1=7.5 s^-1, kv_xy_damp=0.35) without altering dynamics, and replaced first-entry settling with sustained 0.20s settling (<=4.0 mm) and signed-axis overshoot metrics (nominal 8.60 mm single-pass overshoot, 1.35 s sustained settling to 0.14 mm under 60 ms synthetic lag). Full suite 323 passed, 3 skipped; Smoke-13 dry-run DRY_RUN_ONLY.",
    metrics: ["323/323 Research-003 tests", "1.35s sustained settling", "8.60 mm bounded overshoot", "Ready for Smoke-13"],
  },
  {
    id: "exp001-smoke12-xy-damping-and-safety-gate-remediation",
    date: "2026-12-19",
    tag: "EXP-001 · SMOKE-12 & XY DAMPING REMEDIATION",
    status: "VERIFIED_OFFLINE",
    title: "Smoke-12 Safety Gate Verified Live (0.0 N Collision-Free); Damped XY PD Control & Peg-Tip Velocity Implemented",
    summary:
      "Authorized 250-step live Modal L40S run phase043-modal-smoke-12 (commit 098d8db, fc-01MA572F8QME9SZPYBVQQ6AQ1Z) confirmed the geometry-gated safety controller blocked misaligned descent (0.0 N across 50 frames, 0 insertion-authorized steps) while exposing underdamped XY overshoot (159.66 mm -> 11.90 mm -> 171.45 mm). Implemented rigid-body peg-tip velocity (v_root + cross(omega, r_tip)), velocity-aware damped XY PD control (kp=75 s^-2, kd=10 s^-1), and 0.03 rad _q_ref lag; synthetic 2nd-order plant converges to 0.14 mm with zero overshoot.",
    metrics: ["323/323 Research-003 tests", "0.14 mm synthetic XY err", "0.0 N Smoke-12 safety gate", "Ready for Smoke-13"],
  },
  {
    id: "exp001-smoke11-diagnostic-and-geometry-gate",
    date: "2026-12-18",
    tag: "EXP-001 · SMOKE-11 & GEOMETRY GATING",
    status: "VERIFIED_LIVE",
    title: "Smoke-11 250-Step Diagnostic PASS_APPROACH_AND_CONTACT & Geometry-Gated Peg-Tip Controller",
    summary:
      "Authorized 250-step live run phase043-modal-smoke-11 (fc-01MA52G4C19GWSJWT021XK08BR, $0.0426 settled) verified 0.0 N free-air approach, 24 real peg-wall contact frames (peak 33.05 N), and honest high_contact_jam classification after Z descent outpaced XY alignment (71.46 mm off-center). Implemented configurable --episode-steps, separate insertion/recovery scientific qualification profiles, and strict peg-tip geometry gating (4.0 mm coarse, 8 mm hover, 0.2925 mm fine tolerance).",
    metrics: ["$0.0426 Modal settled cost", "24 real contact frames (33.05 N)", "0.2925 mm fine tolerance", "SHA-256 manifest PASS"],
  },
  {
    id: "exp001-smoke10-live-approach-validation-pass",
    date: "2026-12-18",
    tag: "EXP-001 · SMOKE-10 LIVE VALIDATION",
    status: "VERIFIED_LIVE",
    title: "Smoke-10 Live Modal L40S Validation PASS: Monotonic +X/-Z Approach & 0.0 N Free-Air Contact",
    summary:
      "Authorized live Modal L40S diagnostic run phase043-modal-smoke-10 (commit 286f47b, image im-wL9XuJayzChwRHFFcTmd43) passed all five validation criteria (A–E). End-effector moved monotonically +X (0.3414 m -> 0.4640 m toward +0.500 m) and descended -Z (0.3638 m -> 0.3228 m), reducing radial error from 15.86 cm to 4.49 cm in 0.50 s with |F| = 0.0 N, max|dq| = 1.7210 rad/s, and mode progression [0,0,0,1,1,1,1,1,1,4]. Honest outcome horizon_reached_no_insertion; Pilot-03 (200–250 steps / 2.0–2.5 s) ready for owner authorization.",
    metrics: ["15.86 cm -> 4.49 cm err_xy", "0.0 N free-air |F|", "max|dq| 1.721 rad/s", "SHA-256 manifest PASS"],
  },
  {
    id: "exp001-controller-direction-and-gravity-fix",
    date: "2026-12-18",
    tag: "EXP-001 · CONTROLLER & GRAVITY REMEDIATION",
    status: "VERIFIED_OFFLINE",
    title: "Fixed Franka Approach Direction Distortion Under Joint Acceleration Clipping & Gravity Droop",
    summary:
      "Forensic Jacobian inspection of phase043-modal-smoke-09 verified exact FK agreement (0.0000 m) with Isaac Lab but isolated two causes of negative-X drift (0.337 m -> 0.195 m): per-joint acceleration clipping rotated J @ dq_cmd from -Z descent to +Z, while enabled gravity pulled shoulder joint q[1] by +0.67 rad as q_target chased q_curr. Switched to uniform direction-preserving accel/vel scaling, reference posture integration (_q_ref), and disable_gravity=True.",
    metrics: ["288/288 Research-003 tests", "0.0000m FK verified", "Direction-preserving scaling", "Ready for smoke-10"],
  },
  {
    id: "exp001-insertanything-force-matrix-remediation",
    date: "2026-12-18",
    tag: "EXP-001 · INSERTANYTHING INTEGRATION & SMOKE-09",
    status: "VERIFIED_LIVE",
    title: "Filtered force_matrix_w Peg-Wall Contact Verified on Modal L40S (38 kN Phantom Coupling Eliminated)",
    summary:
      "Integrated InsertAnything's filtered force_matrix_w contact-extraction pattern (BSD 3-Clause) into isaac_live_scene.py and trajectory_collector.py, excluding panda_hand/FixedJoint coupling forces from HoleFixture wall contacts. Live Modal L40S diagnostic episode phase043-modal-smoke-09 confirmed |F| = 0.0 N in free air (down from 37–41 kN), unlocking genuine approach -> alignment -> terminal mode transitions [0,0,0,1,1,1,1,1,1,4] and eliminating false high_contact_jam.",
    metrics: ["284/284 Research-003 tests", "0.0 N free-air |F| verified", "SHA-256 manifest PASS", "Pilot-03 held pending approach IK fix"],
  },
  {
    id: "exp001-pilot02-isolated-subprocesses-and-forensics",
    date: "2026-12-18",
    tag: "EXP-001 · SMOKE-08 & PILOT-02",
    status: "VALIDATED_DIAGNOSTIC",
    title: "12/12 EXP-001 Pilot Episodes Collected via Isolated Subprocesses & Forensic Contact-Sensor Root Cause",
    summary:
      "Implemented causal 5:1 temporal aggregation (100 Hz control subactions to 20 Hz observations) and isolated per-scene_hash simulator subprocesses, collecting 12/12 valid HDF5 episodes (8 train / 2 val / 2 test, SHA-256 verified) in 303s on Modal L40S. Forensic trajectory analysis of pilot-02 isolated why all 12 episodes triggered high_contact_jam: unfiltered net_forces_w reported 37–41 kN peg-hand coupling forces in free air instead of HoleFixture-filtered force_matrix_w, trapping the controller in recovery mode over a 0.50s horizon.",
    metrics: ["12/12 HDF5 episodes VALID", "282/282 Research-003 tests", "100Hz->20Hz causal 5:1", "force_matrix_w root cause isolated"],
  },
  {
    id: "exp001-smoke-collection-hardening",
    date: "2026-12-18",
    tag: "EXP-001 · SMOKE-01 TO SMOKE-04 REMEDIATION",
    status: "VERIFIED_OFFLINE",
    title: "EXP-001 Franka Peg-in-Hole Smoke Collection Lifecycle, PhysX Extraction & Bounded Shutdown",
    summary:
      "Diagnosed four controlled Modal L40S smoke runs (phase043-modal-smoke-01 through -04): fixed AppLauncher-before-imports ordering, moved resolve_body_index() after sim.reset() (_root_physx_view), and isolated a 0.298 ms physx_config_extract failure masked by a 180s simulation_app.close() teardown hang. Hardened _run_op() stderr traceback flushing, nested Isaac Lab v2.3.2 USD/PhysX ground-truth extraction, 15s bounded collection shutdown, and supervisor timeout error preservation.",
    metrics: ["266/266 Research-003 tests", "0.298ms failure isolated", "15s bounded shutdown", "Ready for smoke-05"],
  },
  {
    id: "phase03g-modal-l40s-physics-qualification",
    date: "2026-12-17",
    tag: "PHASE 0.3G · MODAL L40S PHYSICS PASS",
    status: "QUALIFIED",
    title: "Isaac Sim 5.1.0 + Isaac Lab v2.3.2 Passes 8/8 Physics-Only Qualification on Modal L40S",
    summary:
      "Executed controlled physics-only qualification (phase03g-modal-phys-03) on Modal NVIDIA L40S using pinned image im-wL9XuJayzChwRHFFcTmd43 and isaaclab.python.headless.kit (cameras disabled, sim.step(render=False)). Eliminated the RTX Hydra createHydraEngine SIGSEGV and passed all 8 physics checks: GPU identity, CUDA, Vulkan enumeration, Isaac Sim 5.1.0 startup, Isaac Lab 2.3.2 compatibility, Franka scene init, physics stepping, and gravity/contact measurement, with SHA-256 manifest verification.",
    metrics: ["8/8 physics checks PASS", "No RTX Hydra SIGSEGV", "SHA-256 manifest verified", "bounded_simulation_app_shutdown"],
  },
  {
    id: "phase045-0411-r580-gate-and-budget",
    date: "2026-12-16",
    tag: "PHASE 0.4.5–0.4.11 · PR #146–#152",
    status: "MERGED",
    title: "Cross-Provider Isaac Sim 5.1.0 Crash Diagnosis, R580 Driver Gate & $5 / 75-Min Budget Guard",
    summary:
      "Live Operation A on Brev AWS g6e.2xlarge (native kernel 6.8.0-1073-aws, driver 595.112.13, Vulkan 1.3.204) reproduced the exact librtx.scenedb.plugin.so SIGSEGV seen on Modal (620.70.10), ruling out gVisor as the sole cause. Enforced 580.65.06 <= driver < 581.0.0, removed the unconditional verifyDriverVersion bypass, fixed TERM=xterm for isaaclab.sh, wired SHA-256 --physics-only-report stage gating, and implemented StageACBudgetAndDeadlineGuard ($5.00 ceiling, 75-min pre-provisioning deadline, subprocess-tree kill, and idempotent cleanup).",
    metrics: ["212/212 Research-003 tests", "Brev + Modal crash sig matched", "R580 gate enforced", "PENDING_FOUNDER_AUTHORIZATION"],
    href: "/blog/isaac-sim-r580-crash-diagnosis-and-budget-guard",
    linkLabel: "Read R580 Crash & Budget Note",
  },
  {
    id: "phase041-0410-world-model-contract",
    date: "2026-12-15",
    tag: "PHASE 0.4.7–0.4.10 · PR #141–#144",
    status: "MERGED",
    title: "PROBE-1 PyTorch World Model, 34D/37D Data Adapter & Causal Simulator-to-Training Contract",
    summary:
      "Implemented the action-conditioned PyTorch physical world model (probe1_pytorch_world_model.py), HDF5-to-tensor data adapter (probe1_data_adapter.py), and end-to-end simulator-to-training contract verification enforcing monotonic timestamps, causal windowing, explicit action-type separation, availability masks, and hash-gated resume.",
    metrics: ["PR #141–#144 merged", "Isaac Sim -> HDF5 -> Tensor provenance verified", "Zero training started"],
  },
  {
    id: "phase044-046-physics-supervisor-brev",
    date: "2026-12-15",
    tag: "PHASE 0.4.4–0.4.6 · PR #131–#140",
    status: "MERGED",
    title: "Franka Peg-in-Hole Physics Closure, Crash-Safe Supervisor & Brev Native Linux Prep",
    summary:
      "Closed SimulationContext USD stage lifecycle, FixedJoint hand-frame offsets, PhysX mass/friction queries, and differential IK limits (PR #131–#132). Verified Modal L40S CUDA + Vulkan GPU Foundation startup, added out-of-process --supervised crash reporting with detached SHA-256 manifests and --physics-only fail-closed mode (PR #138), and prepared zero-cost Brev native Linux preflight (PR #140).",
    metrics: ["PR #131–#140 merged", "Vulkan 1.3.204 + CUDA verified", "Crash-safe supervisor live"],
  },
  {
    id: "phase041-043-exp01-trajectory-collector",
    date: "2026-12-14",
    tag: "PHASE 0.4.1–0.4.3 · PR #128–#130",
    status: "MERGED",
    title: "Experiment 01 World Model Specification, Dynamics Trainer & 60-Config Trajectory Collector",
    summary:
      "Formalized Experiment 01 protocol and world_model_interface.py (PR #128), implemented dynamics training foundations (PR #129), and built the Franka peg-in-hole episode recorder with 60 distinct physical configurations and configuration-independent train/val/test splits (PR #130).",
    metrics: ["PR #128–#130 merged", "60 distinct physical configs", "Split-independent evaluation"],
  },
  {
    id: "phase03b-03g-sim-infra-and-qual",
    date: "2026-12-13",
    tag: "PHASE 0.3B–0.3G · PR #115–#127",
    status: "MERGED",
    title: "Isaac Sim 5.1.0 Container, Franka InteractiveScene & 11-Point Qualification Runner",
    summary:
      "Built pinned Dockerfile.isaaclab23 (Python 3.11.11, PyTorch 2.7.0+cu128, Isaac Sim 5.1.0, Isaac Lab v2.3.2 @ 37ddf62, franka_ros @ ddd2fffd), Franka Panda peg-in-hole InteractiveSceneCfg with dual 320x180 RGB-D + contact sensors, 5-flag HumanApprovalGate + EULA validation, and the 11-point qualification runner.",
    metrics: ["PR #115–#127 merged", "11-point qual + detached SHA-256"],
  },
  {
    id: "phase03a-runtime-qual",
    date: "2026-12-12",
    tag: "PHASE 0.3A · PR #112–#114",
    status: "MERGED",
    title: "Isaac Lab v2.3.2 / Isaac Sim 5.1.0 Runtime Qualification & Preflight Hardening",
    summary:
      "Implemented fail-closed runtime_preflight.py enforcing Ubuntu 22.04, Python 3.11, glibc >= 2.35, NVIDIA driver >= 580.65.06, >= 32 GiB RAM, RT-capable GPU gate (blocking A100/H100), and git rev-parse --show-toplevel verification, plus full SO(3) & finiteness static scene validation.",
    metrics: ["PR #112–#114 merged", "35/35 Research-003 tests", "Live sim BLOCKED on 6 GB local"],
    href: "/blog/frontier-3d-world-model-transition",
    linkLabel: "Read 3D Transition Note",
  },
  {
    id: "phase021-physical-interfaces",
    date: "2026-12-12",
    tag: "PHASE 0.2.1 · PR #111",
    status: "MERGED",
    title: "Franka Panda 7-DoF Asset, HCTT 15D Adapter, Chunked HDF5 & SplitFirewall",
    summary:
      "Integrated Apache-2.0 Franka Panda URDF (franka_ros @ ddd2fffd), watertight peg/hole meshes, non-privileged HCTT 15D adapter (omega x r + wrench moment-arm), gzip HDF5 storage separating /observables/ from /privileged_targets/, recursive SplitFirewall, and Research-003 CI.",
    metrics: ["PR #111 merged", "Apache-2.0 Panda FK verified", "HDF5 round-trip verified"],
  },
  {
    id: "phase01-02-literature-audit",
    date: "2026-12-12",
    tag: "PHASE 0.1–0.2 · PR #108–#110",
    status: "MERGED",
    title: "3D World-Model Literature Verification, Stage 3 Modality Audit & Benchmark v0.1",
    summary:
      "Verified 8 frontier papers/repos (PointWorld, ContactWM, ContactWorld, ParticleFormer, PIN-WM, GWM, RoboWM-Bench, RoboWorld100), audited Stage 3 episodes (zero RGB-D/point clouds), and specified Benchmark v0.1 peg_in_hole (100 Hz control / 20 Hz obs + paired counterfactuals).",
    metrics: ["8 methods verified", "stage3_rgbd_compatible: false", "ContactWorld formally blocked"],
  },
  {
    id: "exp3b-eval",
    date: "2026-12-12",
    tag: "EXP 3B · STAGE 3 EVAL",
    status: "COMPLETED",
    title: "Experiment 3B Stage 3 Evaluation & Targeted Physical Error Analysis (PR #107)",
    summary:
      "Evaluated exp3b_v1/best.pt (epoch 35): aggregate H1 wrench MSE improved to 0.0385 (-31.5% vs v1), Contact Macro-F1 reached 0.8480, and PIH Friction R^2 rose to 0.1874. Documented remaining prelift state, PIH Sliding F1 (0.2851), and 385x contact-transition error spikes.",
    metrics: ["Agg Wrench MSE: 0.0385", "Macro-F1: 0.8480", "Backbone drift: 14.06%", "IMPROVED_OVER_EXP3A_BUT_REGRESSIONS_REMAIN"],
    href: "/blog/conservative-fine-tuning-exp3b",
    linkLabel: "Read Exp 3B Note",
  },
  {
    id: "exp3b-train",
    date: "2026-12-11",
    tag: "EXP 3B · TRAINING",
    status: "COMPLETED",
    title: "HCTT-256 Experiment 3B Conservative Fine-Tuning Run (40 Epochs, 28m40s)",
    summary:
      "Executed single-use authorized Exp 3B run on RTX 4050 (3e-5 -> 5e-5 -> 5e-6, 5-epoch warmup). Eliminated Exp 3A's Epoch 2–4 divergence and advanced best checkpoint from Epoch 1 to Epoch 35 (internal val_loss 0.639589).",
    metrics: ["PR #106 merged", "40/40 epochs", "Best epoch: 35", "val_loss: 0.6396"],
  },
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
    model: "HCTT-256 Exp 3B (v1)",
    checkpoint: "exp3b_v1/best.pt (ep 35)",
    task: "aggregate",
    h1StateMse: "3.1677",
    h5StateMse: "4.1372",
    h20StateMse: "9.4293",
    h1WrenchMse: "0.0385",
    macroF1: "0.8480",
    frictionR2: "0.4181",
    massR2: "0.4445",
    oodAuroc: "0.6471",
    ece: "0.0770",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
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
    model: "HCTT-256 Exp 3B (v1)",
    checkpoint: "exp3b_v1/best.pt (ep 35)",
    task: "compliant_prelift",
    h1StateMse: "0.0095",
    h5StateMse: "0.0013",
    h20StateMse: "0.0087",
    h1WrenchMse: "0.0062",
    macroF1: "0.7756",
    frictionR2: "0.5604",
    massR2: "0.4513",
    oodAuroc: "0.6176",
    ece: "0.0853",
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
  {
    model: "HCTT-256 Exp 3B (v1)",
    checkpoint: "exp3b_v1/best.pt (ep 35)",
    task: "peg_in_hole",
    h1StateMse: "5.2732",
    h5StateMse: "6.6823",
    h20StateMse: "10.2857",
    h1WrenchMse: "0.0600",
    macroF1: "0.6867",
    frictionR2: "0.1874",
    massR2: "N/A",
    oodAuroc: "0.8565",
    ece: "0.0751",
    calibrationStatus: "UNCALIBRATED_PRETRAINING",
  },
];
