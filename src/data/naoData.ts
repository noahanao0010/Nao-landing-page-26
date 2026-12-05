export type ExplorationCategory =
  | 'All'
  | '3D & AR'
  | 'AI & Systems'
  | 'Creative Coding'
  | 'Research & History';

export interface ExplorationItem {
  id: string;
  title: string;
  category: Exclude<ExplorationCategory, 'All'>;
  year: string;
  medium: string;
  summary: string;
  description: string;
  disciplines: string[];
  outcome: string;
  image?: string;
  featured?: boolean;
}

export interface ProcessStage {
  index: string;
  title: string;
  summary: string;
  detail: string;
  artifact: string;
}

export interface InterestDomain {
  id: string;
  number: string;
  title: string;
  intersection: string;
  notes: string;
  methods: string[];
}

export const HERO_STUDIO_IMAGE = '/src/assets/images/hero_nao_studio_1796508022604.jpg';

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'spatial-light-architecture',
    title: 'Spatial Geometry & AR Projection Study',
    category: '3D & AR',
    year: '2026',
    medium: 'WebXR · Spatial Mesh · Volumetric Light',
    summary:
      'Translating architectural light planes into real-time augmented geometry anchored to physical exhibition rooms.',
    description:
      'An interactive spatial prototype exploring how planar light vectors behave inside concrete architectural volumes. Built to examine depth perception, spatial orientation, and calm human-environment interaction without visual noise.',
    disciplines: ['3D Visualisation', 'AR & Immersive Media', 'Spatial UI'],
    outcome: 'Interactive WebGL & AR spatial alignment study tested across gallery proportions.',
    image: '/src/assets/images/work_spatial_ar_1796508022338.jpg',
    featured: true,
  },
  {
    id: 'topographic-flow-studies',
    title: 'Algorithmic Contour & Particle Print Series',
    category: 'Creative Coding',
    year: '2026',
    medium: 'Procedural Shaders · Vector Plotter',
    summary:
      'Bridging computational terrain fields with archival cotton-paper ink plotting in charcoal and cobalt.',
    description:
      'Generated from custom harmonic noise fields and particle advection rules, then translated from screen-space mathematics into physical pen-plotted editions. Investigates where deterministic algorithms meet organic paper texture.',
    disciplines: ['Creative Coding', 'Digital Art', 'Visualisation'],
    outcome: 'Series of deterministic vector plots and live browser canvas instruments.',
    image: '/src/assets/images/work_generative_code_1796508022395.jpg',
  },
  {
    id: 'tactile-learning-instrument',
    title: 'Tactile Rotary Interface for Cognitive Recall',
    category: 'AI & Systems',
    year: '2025',
    medium: 'Physical Computing · Embedded AI · Hardware UI',
    summary:
      'A distraction-free anodized rotary instrument pairing optical glass with adaptive spaced-repetition prompts.',
    description:
      'Designed around human behavioural psychology and calm attention ergonomics. Instead of endless notification feeds, a weighted aluminum dial lets learners scrub through conceptual models and inspect AI-synthesized synthesis notes.',
    disciplines: ['Human Behaviour', 'UI/UX Design', 'Artificial Intelligence'],
    outcome: 'Functional hardware/software prototype demonstrating low-friction study flows.',
    image: '/src/assets/images/work_human_ai_1796508023637.jpg',
  },
  {
    id: 'celestial-geometry-atlas',
    title: 'Astrolabe & Classical Computation Atlas',
    category: 'Research & History',
    year: '2025',
    medium: 'Historical Research · Stereographic Projection',
    summary:
      'Mapping ancient astronomical instruments onto modern interactive coordinate shaders and spherical trigonometry.',
    description:
      'A multidisciplinary research notebook investigating how pre-digital brass instruments encoded complex spherical projections into physical, handheld computing plates—and what modern interface designers can learn from their tactile clarity.',
    disciplines: ['History & Ancient Knowledge', 'Technical Research', 'Visualisation'],
    outcome: 'Interactive projection reference and annotated historical engineering archive.',
    image: '/src/assets/images/work_ancient_systems_1796508023185.jpg',
  },
  {
    id: 'human-system-patterns',
    title: 'Cognitive Friction & Interface Rhythm Notes',
    category: 'AI & Systems',
    year: '2025',
    medium: 'Systems Architecture · Behavioural Synthesis',
    summary:
      'A typographic field manual documenting how pacing, spatial hierarchy, and feedback loops shape human trust in software.',
    description:
      'Synthesizes literature from cognitive psychology, product engineering, and architectural wayfinding into practical prototyping patterns for AI-assisted tools.',
    disciplines: ['Human Behaviour', 'Software Development', 'Technical Research'],
    outcome: 'Living design system principles applied across interactive prototypes.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Understand the Problem',
    summary: 'Frame the human, technical, and conceptual tension before writing a single line of code.',
    detail:
      'Every exploration begins by questioning assumptions—examining user behaviour, edge cases, and the underlying why behind a challenge.',
    artifact: 'Problem framing & behavioural notes',
  },
  {
    index: '02',
    title: 'Investigate & Research',
    summary: 'Study existing systems, technical papers, and historical precedents across disciplines.',
    detail:
      'Drawing from software engineering, psychology, design history, and ancient knowledge systems to uncover non-obvious patterns.',
    artifact: 'Cross-disciplinary research brief',
  },
  {
    index: '03',
    title: 'Explore Possibilities',
    summary: 'Diverge across tools, media, and interaction metaphors without premature narrowing.',
    detail:
      'Testing how AI, 3D graphics, spatial computing, or minimal typography can reframe an abstract concept into a tangible direction.',
    artifact: 'Divergent concept matrix',
  },
  {
    index: '04',
    title: 'Visualise the Concept',
    summary: 'Translate complex systems into clear diagrams, spatial scenes, and interactive sketches.',
    detail:
      'Visualisation acts as a thinking tool—making invisible data flows, geometry, and mental models legible at a glance.',
    artifact: 'Interactive wireframes & visual studies',
  },
  {
    index: '05',
    title: 'Build a Prototype',
    summary: 'Assemble functional, testable digital experiences in code, shaders, and interactive UI.',
    detail:
      'Moving rapidly from static sketches to living prototypes where motion, latency, and tactile feel can be experienced directly.',
    artifact: 'Working interactive build',
  },
  {
    index: '06',
    title: 'Test & Evolve',
    summary: 'Observe real interactions, critique honestly, and refine the outcome continuously.',
    detail:
      'Treating every shipped artifact as a learning instrument—measuring clarity, responsiveness, and human resonance to guide the next iteration.',
    artifact: 'Refined iteration & synthesis notes',
  },
];

export const AREAS_OF_INTEREST: InterestDomain[] = [
  {
    id: 'creative-tech',
    number: '01',
    title: 'Creative Technology & Digital Innovation',
    intersection: 'Where experimental engineering meets expressive cultural form.',
    notes:
      'Exploring unconventional combinations of sensors, web APIs, and computational media to build experiences that feel both useful and evocative.',
    methods: ['Rapid Prototyping', 'Experimental Web', 'Media Systems'],
  },
  {
    id: 'software-dev',
    number: '02',
    title: 'Software Development & Programming',
    intersection: 'Clean architecture, modular systems, and resilient engineering.',
    notes:
      'Writing maintainable TypeScript, Python, and graphics code focused on clarity, performance, and practical problem-solving.',
    methods: ['Full-Stack Architecture', 'Type Systems', 'Tooling'],
  },
  {
    id: 'ai-emerging',
    number: '03',
    title: 'Artificial Intelligence & Emerging Technologies',
    intersection: 'Augmenting human curiosity rather than replacing human judgment.',
    notes:
      'Investigating applied AI workflows, multimodal interfaces, and transparent human-in-the-loop systems.',
    methods: ['Applied ML', 'Agentic Workflows', 'Multimodal UX'],
  },
  {
    id: 'digital-art-3d',
    number: '04',
    title: 'Digital Art, 3D & Visualisation',
    intersection: 'Turning abstract models and mathematics into spatial clarity.',
    notes:
      'Crafting real-time 3D scenes, procedural textures, and scientific or artistic visualisations that reward close inspection.',
    methods: ['WebGL & Shaders', 'Spatial Composition', 'Generative Print'],
  },
  {
    id: 'ui-ux',
    number: '05',
    title: 'UI/UX & Interactive Experiences',
    intersection: 'Interfaces shaped around human perception, rhythm, and craft.',
    notes:
      'Designing calm, high-legibility workspaces and editorial interfaces where typography, motion, and function work as one.',
    methods: ['Interaction Design', 'Design Systems', 'Motion Choreography'],
  },
  {
    id: 'ar-creative-coding',
    number: '06',
    title: 'AR, Immersive Media & Creative Coding',
    intersection: 'Blending physical space with responsive algorithmic layers.',
    notes:
      'Experimenting with spatial anchors, procedural geometry, and real-time canvas systems that respond fluidly to human movement.',
    methods: ['Spatial Computing', 'Canvas / GLSL', 'Interactive Installations'],
  },
  {
    id: 'human-behaviour',
    number: '07',
    title: 'Human Behaviour & Technology',
    intersection: 'Understanding attention, curiosity, learning, and cognitive load.',
    notes:
      'Studying psychology to design tools that respect human agency, support deep thinking, and encourage creative exploration.',
    methods: ['Cognitive Ergonomics', 'Behavioural Research', 'Learning Systems'],
  },
  {
    id: 'technical-research',
    number: '08',
    title: 'Technical Research & Prototyping',
    intersection: 'Structured investigation from first principles to working proof.',
    notes:
      'Dissecting existing systems, documenting trade-offs, and validating hypotheses through compact, reproducible prototypes.',
    methods: ['Systems Analysis', 'Proof of Concept', 'Empirical Testing'],
  },
  {
    id: 'history-philosophy',
    number: '09',
    title: 'History, Philosophy & Ancient Knowledge',
    intersection: 'Long-horizon perspective on human tools, geometry, and meaning.',
    notes:
      'Connecting classical instrumentation, philosophical inquiry, and historical engineering wisdom to contemporary digital design.',
    methods: ['Historical Synthesis', 'Epistemology', 'Classical Geometry'],
  },
];

export const DISCIPLINE_FILTERS: ExplorationCategory[] = [
  'All',
  '3D & AR',
  'AI & Systems',
  'Creative Coding',
  'Research & History',
];
