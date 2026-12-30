export type ResearchStatus =
  | "research"
  | "simulation"
  | "prototype"
  | "validation"
  | "released";

export interface ResearchModel {
  id: string;
  slug: string;
  name: string;
  title: string;
  category: string;
  modelType: string;
  accentColor: string;
  centralQuestion: string;
  objective: string;
  summary: string;
  problem: string;
  cardCapabilities: string[];
  inputs: string[];
  outputs: string[];
  capabilities: string[];
  architecture: string[];
  trainingApproach: string[];
  evaluationMetrics: string[];
  applications: string[];
  roadmap: {
    stage: string;
    title: string;
    description: string;
    state: "active" | "planned";
  }[];
  status: ResearchStatus;
  statusLabel: string;
  statusDescription: string;
  completedNotes: string[];
  plannedNotes: string[];
  relatedModels: string[];
}

export const STATUS_META: Record<
  ResearchStatus,
  { label: string; description: string }
> = {
  research: {
    label: "RESEARCH",
    description: "Research direction, problem definition, and evaluation design.",
  },
  simulation: {
    label: "SIMULATION",
    description: "Simulation environments, physics pipelines, and benchmark development.",
  },
  prototype: {
    label: "PROTOTYPE",
    description: "Working internal experimental implementation.",
  },
  validation: {
    label: "VALIDATION",
    description: "Undergoing structured held-out evaluation.",
  },
  released: {
    label: "RELEASED",
    description: "Publicly available and verified.",
  },
};

export const RESEARCH_PRINCIPLES = [
  {
    title: "Dataset Integrity",
    description: "Audited datasets, manifests and provenance.",
    color: "#2563eb",
  },
  {
    title: "Controlled Experiments",
    description: "Reproducible experiments and baselines.",
    color: "#06b6d4",
  },
  {
    title: "Generalisation Testing",
    description: "Held-out environments and unseen conditions.",
    color: "#75bf00",
  },
  {
    title: "Verification",
    description: "Automated checks and research provenance.",
    color: "#8b5cf6",
  },
] as const;

export const RESEARCH_MODELS: ResearchModel[] = [
  {
    id: "MANIFOLD-001",
    slug: "manifold-001",
    name: "MANIFOLD",
    title: "Interactive 3D World Model",
    category: "Spatial Intelligence",
    modelType: "Multimodal Spatial World Model",
    accentColor: "#2563eb",
    centralQuestion:
      "Can we construct persistent, spatially consistent and explorable 3D worlds?",
    objective:
      "Develop a model that can reconstruct, generate, understand, and maintain explorable 3D environments from visual and textual inputs.",
    summary:
      "Build persistent and explorable 3D worlds from visual and textual information. Reconstruct environments, understand spatial relationships, and generate consistent viewpoints.",
    problem:
      "Most conventional visual generation systems produce individual images or short visual sequences without preserving consistent geometry across viewpoints, persistent spatial relationships, accurate object positioning, or a stable representation that downstream agents can interact with. MANIFOLD investigates persistent spatial representations that bridge reconstruction and exploration.",
    cardCapabilities: [
      "Persistent 3D scenes",
      "Camera viewpoint control",
      "Structured 3D exports",
    ],
    inputs: [
      "Text descriptions",
      "Single images",
      "Multiple overlapping images",
      "Panoramic images",
      "Video sequences",
      "Existing 3D scene layouts",
    ],
    outputs: [
      "3D meshes",
      "Point clouds",
      "Gaussian splats",
      "Object and scene metadata",
      "Camera and coordinate information",
      "Optional collision and simulation metadata (target)",
    ],
    capabilities: [
      "Multimodal world reconstruction from text, images, panoramas, video, or coarse layouts (target)",
      "Persistent 3D environments preserving scene geometry, object locations, and coordinate consistency (target)",
      "Novel viewpoint generation with custom camera paths and scene inspection (target)",
      "Interactive scene editing including adding, removing, moving, or expanding components while preserving surrounding geometry (target)",
      "Structured 3D outputs compatible with downstream visualization and simulation tools (target)",
      "World-to-simulation interoperability for robotics, digital twins, and synthetic data generation (long-term target)",
    ],
    architecture: [
      "Input ingestion and preprocessing",
      "Visual and spatial feature extraction",
      "Multi-view geometric understanding",
      "3D scene reconstruction",
      "Persistent world representation",
      "Scene generation and completion",
      "Camera and viewpoint control",
      "Scene editing and expansion",
      "3D rendering and export",
      "Evaluation and consistency testing",
    ],
    trainingApproach: [
      "Proposed multi-view geometric consistency objectives across paired and sparse viewpoints",
      "Proposed spatial representation learning separating static structure from editable scene components",
      "Controlled reconstruction-to-generation comparisons on held-out environments",
      "No trained public checkpoint or final dataset mixture is claimed at this stage",
    ],
    evaluationMetrics: [
      "Geometric reconstruction accuracy",
      "Multi-view consistency",
      "Novel-view synthesis quality",
      "Spatial relationship accuracy",
      "Object placement consistency",
      "Scene persistence across viewpoints",
      "Camera trajectory consistency",
      "Reconstruction completeness",
      "Output geometry quality",
      "Export compatibility with external 3D engines",
    ],
    applications: [
      "Robotics and embodied intelligence",
      "Simulation environment generation",
      "Autonomous navigation",
      "Digital twins",
      "3D reconstruction",
      "Spatial computing",
      "Virtual environments",
      "Synthetic data generation",
    ],
    roadmap: [
      {
        stage: "Stage 1",
        title: "Spatial Reconstruction",
        description:
          "Reconstruct basic 3D scenes from image and multi-view inputs.",
        state: "active",
      },
      {
        stage: "Stage 2",
        title: "Persistent World Representation",
        description:
          "Maintain scene geometry, object identity, and spatial consistency.",
        state: "planned",
      },
      {
        stage: "Stage 3",
        title: "Interactive World Generation",
        description:
          "Enable scene generation, viewpoint exploration, and local editing.",
        state: "planned",
      },
      {
        stage: "Stage 4",
        title: "Controllable World Models",
        description:
          "Develop advanced camera control, scene expansion, and structured exports.",
        state: "planned",
      },
      {
        stage: "Stage 5",
        title: "Simulation Integration",
        description:
          "Investigate interoperability with robotics and physical simulation environments.",
        state: "planned",
      },
    ],
    status: "research",
    statusLabel: "RESEARCH",
    statusDescription:
      "Active research direction focused on problem definition, architecture design, and evaluation methodology. Capabilities listed below are development targets rather than a released model.",
    completedNotes: [
      "Program scope, research question, and evaluation criteria defined.",
      "Distinct program boundary established from robotics and aerospace tracks.",
    ],
    plannedNotes: [
      "Implement multi-view reconstruction baseline and geometric consistency checks.",
      "Validate export pipelines for point clouds, Gaussian splats, and meshes.",
      "Publish verified benchmark scores once held-out evaluation runs complete.",
    ],
    relatedModels: ["impulse-001", "probe-1-001"],
  },
  {
    id: "IMPULSE-001",
    slug: "impulse-001",
    name: "IMPULSE",
    title: "Large Robot Intelligence",
    category: "Robotics Intelligence",
    modelType: "Generalist Embodied Intelligence Model",
    accentColor: "#06b6d4",
    centralQuestion:
      "Can robots understand, plan and execute complex physical tasks?",
    objective:
      "Develop a real-time intelligence system that enables humanoid and general-purpose robots to understand environments, plan actions, and execute physical tasks.",
    summary:
      "A generalist intelligence system for humanoid and general-purpose robots. Connect perception, reasoning, planning, and physical action to complete complex real-world tasks.",
    problem:
      "Robots are typically built around narrow tasks and static workflows. Real-world work environments are dynamic: objects move, obstacles appear, contact conditions shift, and individual actions can fail. A generalist robot intelligence must connect multimodal perception, task planning, physical action, and recovery without bypassing low-level safety controllers.",
    cardCapabilities: [
      "Perception to action",
      "Multi-step task planning",
      "Adaptive execution",
    ],
    inputs: [
      "RGB images",
      "Depth information",
      "Robot joint states",
      "Proprioceptive measurements",
      "Contact and force information",
      "Natural-language instructions",
      "Historical observation sequences",
    ],
    outputs: [
      "Structured task decompositions and action plans (target)",
      "Skill selection and execution parameters (target)",
      "Robot-adapter action commands gated by low-level safety controllers (target)",
      "Execution status, error flags, and replanning requests (target)",
    ],
    capabilities: [
      "Multimodal perception combining vision, depth, proprioception, contact signals, and language (target)",
      "Task understanding for picking, moving, workspace organization, tool use, and multi-step work-cell tasks (target)",
      "Long-horizon task planning with dependency tracking and online replanning (target)",
      "Physical action intelligence including grasping, bimanual coordination, navigation, and contact-aware interaction (target)",
      "Adaptive execution to recognize failed actions and recover using live feedback (target)",
      "Cross-task and cross-environment generalization across supported robotic platforms (target)",
    ],
    architecture: [
      "Multimodal perception encoder",
      "Robot state representation",
      "Scene and object understanding",
      "Task and language interpretation",
      "World-state modelling",
      "Long-horizon task planner",
      "Skill and action policy",
      "Robot-specific action adapter",
      "Low-level controller interface",
      "Safety and execution monitor",
      "Feedback and recovery system",
    ],
    trainingApproach: [
      "Proposed research data sources include robot demonstrations, simulation trajectories, teleoperation data, and recovery episodes",
      "Proposed training directions include imitation learning, behaviour cloning, reinforcement learning, and multimodal representation learning",
      "Robot-specific control interfaces remain separated from the general intelligence model",
      "These are proposed research directions rather than claims about a released training run",
    ],
    evaluationMetrics: [
      "Task completion rate",
      "Action prediction accuracy",
      "Manipulation success rate",
      "Grasp stability",
      "Task execution time",
      "Recovery success rate",
      "Generalisation across environments",
      "Generalisation across tasks",
      "Safety constraint violations",
      "Human intervention frequency",
    ],
    applications: [
      "Humanoid robotics",
      "Industrial automation",
      "General-purpose robots",
      "Work-cell automation",
      "Object manipulation",
      "Warehouse operations",
      "Tool-assisted physical tasks",
      "Autonomous physical workflows",
    ],
    roadmap: [
      {
        stage: "Stage 1",
        title: "Perception and Task Understanding",
        description:
          "Develop a reliable representation of robot observations, objects, and task instructions.",
        state: "active",
      },
      {
        stage: "Stage 2",
        title: "Task Planning",
        description:
          "Investigate multi-step task decomposition and action planning.",
        state: "planned",
      },
      {
        stage: "Stage 3",
        title: "Embodied Action Learning",
        description: "Train and evaluate reusable robotic skills.",
        state: "planned",
      },
      {
        stage: "Stage 4",
        title: "Adaptive Robot Intelligence",
        description:
          "Investigate feedback-driven execution and action recovery.",
        state: "planned",
      },
      {
        stage: "Stage 5",
        title: "Generalisation",
        description:
          "Evaluate performance across different tasks, environments, and supported robotic platforms.",
        state: "planned",
      },
    ],
    status: "research",
    statusLabel: "RESEARCH",
    statusDescription:
      "Research direction defining a modular generalist robot intelligence architecture. It is not a live or publicly deployed robot model.",
    completedNotes: [
      "Conceptual architecture defined with strict separation from low-level safety controllers.",
      "Distinct program scope preserved separate from the specialized PROBE-1 humanoid prediction track.",
    ],
    plannedNotes: [
      "Establish baseline perception-to-action evaluation tasks.",
      "Benchmark planning and recovery under dynamic environment shifts.",
      "Attach verified evaluation artifacts as experiments complete.",
    ],
    relatedModels: ["manifold-001", "probe-1-001"],
  },
  {
    id: "PROBE-1-001",
    slug: "probe-1-001",
    name: "PROBE-1",
    title: "Humanoid Training & Prediction",
    category: "Robotics Intelligence",
    modelType: "Humanoid Physical Intelligence and Prediction Model",
    accentColor: "#75bf00",
    centralQuestion:
      "Can humanoid robots predict physical failures and recover from them?",
    objective:
      "Develop predictive capabilities for humanoid robots to understand physical interactions, anticipate failures, predict future states, and improve task execution and recovery.",
    summary:
      "A humanoid robotics research program focused on physical perception, contact dynamics, future-state prediction, failure detection, and recovery intelligence.",
    problem:
      "Humanoid robots operate under uncertain physical interactions where unexpected object movement, unstable grasps, inaccurate state estimation, or unanticipated contact can cause task failure. Reactive control alone cannot anticipate consequences ahead of time. PROBE-1 investigates whether predictive world models and failure awareness improve stability and recovery.",
    cardCapabilities: [
      "Future-state prediction",
      "Failure & mistake detection",
      "Contact-aware recovery",
    ],
    inputs: [
      "Visual observations",
      "Robot joint states",
      "Proprioception",
      "Contact sensor observations",
      "Force and interaction signals",
      "Object and environment states",
    ],
    outputs: [
      "Predicted next robot state and future object position (target)",
      "Expected contact conditions and action outcomes (target)",
      "Failure risk predictions and mistake classifications (target)",
      "Recovery action recommendations for replanning and stabilization (target)",
    ],
    capabilities: [
      "Physical perception integrating vision, joint states, proprioception, and contact forces",
      "Contact dynamics modeling across robot, objects, hands, and work surfaces",
      "Future-state prediction for robot states, object poses, and interaction outcomes (target)",
      "Failure prediction before task execution breaks down (target)",
      "Mistake detection comparing predicted outcomes against observed transitions (target)",
      "Recovery intelligence for trajectory adjustment and returning to valid task states (target)",
    ],
    architecture: [
      "Simulation environment and task generation",
      "Physical observation collection",
      "Proprioception and contact-state encoding",
      "Robot state estimation",
      "Physical world-state representation",
      "Future-state prediction model",
      "Action outcome prediction",
      "Failure prediction and classification",
      "Error detection",
      "Recovery policy",
      "Benchmark and evaluation pipeline",
    ],
    trainingApproach: [
      "Generate controlled robot task episodes under varied initial conditions and configurations",
      "Record observations, joint states, contact telemetry, actions, and resulting transitions",
      "Include controlled unsuccessful task attempts and unexpected physical interactions",
      "Train predictive models to anticipate future states, action outcomes, and failures (planned)",
      "Evaluate recovery strategies against suitable baseline controllers (planned)",
    ],
    evaluationMetrics: [
      "Future-state prediction error",
      "Action outcome prediction accuracy",
      "Failure detection precision",
      "Failure detection recall",
      "Failure detection lead time",
      "Recovery success rate",
      "Task completion rate",
      "Contact stability",
      "Trajectory deviation",
      "Performance under changed simulation conditions",
    ],
    applications: [
      "Humanoid robot training",
      "Physical interaction prediction",
      "Contact-aware manipulation",
      "Failure-aware robotic control",
      "Autonomous task execution",
      "Simulation-based policy development",
      "Robot recovery systems",
      "Robotics benchmark research",
    ],
    roadmap: [
      {
        stage: "Phase 0",
        title: "Failure Prediction and Recovery",
        description:
          "Establish the benchmark and simulation workflow for studying failed physical interactions, prediction, and recovery.",
        state: "active",
      },
      {
        stage: "Phase 1",
        title: "Physical State Prediction",
        description:
          "Develop predictive representations for robot states and interaction outcomes.",
        state: "planned",
      },
      {
        stage: "Phase 2",
        title: "Contact-Aware Intelligence",
        description:
          "Improve prediction and understanding of physical contact dynamics.",
        state: "planned",
      },
      {
        stage: "Phase 3",
        title: "Recovery Learning",
        description:
          "Train and evaluate recovery strategies against controlled failures.",
        state: "planned",
      },
      {
        stage: "Phase 4",
        title: "Generalisation",
        description:
          "Evaluate predictive and recovery capabilities across different tasks and simulation conditions.",
        state: "planned",
      },
    ],
    status: "simulation",
    statusLabel: "SIMULATION",
    statusDescription:
      "Internal simulation and engineering infrastructure using Isaac Sim 5.1.0 and Isaac Lab v2.3.2 with automated regression checks and safety-gate specifications. Full model training and public benchmarks remain in progress.",
    completedNotes: [
      "Pinned simulation stack established (Isaac Sim 5.1.0 and Isaac Lab v2.3.2).",
      "Deterministic initial-state contract, scene-integrity verification, and controller diagnostics completed in simulation.",
      "Automated regression testing and integrated safety-gate evaluator implemented offline.",
    ],
    plannedNotes: [
      "Approve safety thresholds and complete full 400-step qualification episodes.",
      "Collect verified failure-and-recovery episodes for predictive model training.",
      "Publish held-out prediction and recovery benchmarks once trained.",
    ],
    relatedModels: ["impulse-001", "manifold-001"],
  },
  {
    id: "AEROPROBE-1-001",
    slug: "aeroprobe-1-001",
    name: "AEROPROBE-1",
    title: "Aerospace Flow Simulation",
    category: "Aerospace Intelligence",
    modelType: "Aerodynamic Prediction Model",
    accentColor: "#ec4899",
    centralQuestion:
      "Can aerodynamic models generalise across unseen aircraft geometries?",
    objective:
      "Develop a model that predicts aerodynamic behaviour and generalises across aircraft geometries and operating conditions.",
    summary:
      "Develop predictive models for aircraft aerodynamics. Study airflow, pressure distributions, and aerodynamic behaviour while investigating generalisation across aircraft geometries and operating conditions.",
    problem:
      "Traditional computational fluid dynamics workflows are expensive when exploring new aircraft designs and flight envelopes. A useful learned surrogate must not only fit familiar training conditions, it must also generalize reliably to unseen aircraft geometries and operating conditions while flagging out-of-distribution inputs.",
    cardCapabilities: [
      "Airflow field prediction",
      "Surface pressure estimation",
      "Cross-geometry generalisation",
    ],
    inputs: [
      "CAD geometry",
      "Surface meshes",
      "3D geometry representations",
      "Mach number and Reynolds number",
      "Angle of attack and sideslip angle",
      "Altitude and atmospheric conditions",
    ],
    outputs: [
      "Velocity fields and flow direction (target)",
      "Surface pressure distribution (target)",
      "Flow separation indicators (target)",
      "Lift, drag, and moment coefficients (target)",
      "Prediction uncertainty estimates (target)",
    ],
    capabilities: [
      "Aircraft geometry understanding across CAD and surface mesh representations (target)",
      "Aerodynamic operating-condition encoding across Mach, Reynolds, angle of attack, and altitude (target)",
      "Airflow prediction covering velocity fields, flow direction, and separation (target)",
      "Surface pressure-field prediction under specified flight conditions (target)",
      "Integrated aerodynamic performance estimation for lift, drag, and moment coefficients (target)",
      "Cross-geometry generalization and out-of-distribution uncertainty estimation (target)",
    ],
    architecture: [
      "Geometry ingestion and preprocessing",
      "Surface mesh representation",
      "Operating-condition encoding",
      "CFD and simulation data ingestion",
      "Aerodynamic feature extraction",
      "Learned flow-field prediction",
      "Pressure-field prediction",
      "Aerodynamic coefficient estimation",
      "Uncertainty estimation",
      "Generalisation evaluation",
      "Visualisation and comparison tools",
    ],
    trainingApproach: [
      "Proposed research data sources include CFD-generated flow fields, aircraft geometry datasets, and surface pressure data",
      "Proposed approaches include supervised surrogate modeling, geometry-aware learning, and physics-informed objectives",
      "Strict cross-geometry evaluation splits to test unseen aircraft configurations",
      "Kept separate from robotics and spatial intelligence datasets, architectures, and benchmarks",
    ],
    evaluationMetrics: [
      "Pressure-field prediction error",
      "Velocity-field prediction error",
      "Lift coefficient error",
      "Drag coefficient error",
      "Moment coefficient error",
      "Performance across operating conditions",
      "Generalisation to unseen geometries",
      "Computational inference cost",
      "Uncertainty calibration",
      "Comparison against CFD reference results",
    ],
    applications: [
      "Aerodynamic research",
      "Aircraft design exploration",
      "Flow-field estimation",
      "Pressure distribution analysis",
      "Simulation acceleration",
      "Design-space exploration",
      "Aerospace engineering research",
    ],
    roadmap: [
      {
        stage: "Phase 0",
        title: "Aerodynamic Prediction Generalisation",
        description:
          "Define the research problem, datasets, operating conditions, and evaluation methodology for generalising aerodynamic predictions.",
        state: "active",
      },
      {
        stage: "Phase 1",
        title: "Geometry and Condition Representation",
        description:
          "Establish consistent input representations for aircraft geometry and operating conditions.",
        state: "planned",
      },
      {
        stage: "Phase 2",
        title: "Flow and Pressure Prediction",
        description:
          "Develop and evaluate learned aerodynamic prediction models.",
        state: "planned",
      },
      {
        stage: "Phase 3",
        title: "Cross-Geometry Generalisation",
        description:
          "Evaluate performance on unseen aircraft configurations and operating conditions.",
        state: "planned",
      },
      {
        stage: "Phase 4",
        title: "Simulation Surrogate Development",
        description:
          "Investigate reliable surrogate workflows for accelerating selected aerodynamic analysis tasks.",
        state: "planned",
      },
    ],
    status: "research",
    statusLabel: "RESEARCH",
    statusDescription:
      "Separate aerospace research program defining datasets, geometry representations, and cross-geometry generalisation tests. No trained surrogate checkpoint is claimed yet.",
    completedNotes: [
      "Research question, evaluation metrics, and program separation defined.",
      "Geometry and operating-condition scope established for cross-geometry testing.",
    ],
    plannedNotes: [
      "Build verified CFD reference datasets and surface mesh pipelines.",
      "Evaluate flow and pressure surrogates on held-out aircraft geometries.",
      "Add uncertainty calibration checks against reference solver outputs.",
    ],
    relatedModels: ["manifold-001"],
  },
];

export function getResearchModelBySlug(slug: string): ResearchModel | undefined {
  return RESEARCH_MODELS.find((m) => m.slug === slug);
}
