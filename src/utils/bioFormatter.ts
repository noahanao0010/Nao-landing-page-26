export type BioEdition = 'synthesized' | 'draft2' | 'draft1';
export type BioPlatform = 'github' | 'linkedin' | 'portfolio';
export type TaglineChoice = 'beyond' | 'evolve';

export interface BioFormatOptions {
  includeInterestsList: boolean;
  taglineChoice: TaglineChoice;
}

const INTERESTS = [
  'Creative Technology & Digital Innovation',
  'Software Development & Programming',
  'Artificial Intelligence & Emerging Technologies',
  'Digital Art, 3D & Visualisation',
  'UI/UX & Interactive Experiences',
  'AR, Immersive Media & Creative Coding',
  'Human Behaviour & Technology',
  'Technical Research & Prototyping',
  'History, Philosophy & Ancient Knowledge',
];

export function getTaglineText(choice: TaglineChoice): string {
  return choice === 'beyond'
    ? 'Think Beyond. Create Reality.'
    : 'Think. Explore. Build. Evolve.';
}

export function formatBioOutput(
  edition: BioEdition,
  platform: BioPlatform,
  options: BioFormatOptions
): string {
  const tagline = getTaglineText(options.taglineChoice);

  const roleLine =
    edition === 'draft1'
      ? 'Creative Technologist & Independent Researcher'
      : 'Creative Technologist | Digital Artist | Technology Explorer';

  const paragraphsByEdition: Record<BioEdition, string[]> = {
    synthesized: [
      'I am a creative technologist and digital artist working at the intersection of software engineering, artificial intelligence, design, and human behaviour.',
      'Driven by curiosity and research-led experimentation, I study complex systems, visualise abstract concepts, and build working prototypes—from 3D visualisations and AR experiences to human-centred digital tools.',
      'I believe meaningful innovation happens when disciplines converse: connecting modern engineering and interactive craft with psychology, philosophy, and historical knowledge.',
    ],
    draft2: [
      'I am a creative technologist and digital artist interested in the intersection of technology, engineering, art, design and human behaviour.',
      'I enjoy exploring new technologies, researching ideas, experimenting with creative tools, visualising complex concepts and turning them into prototypes and digital experiences.',
      'My interests include software development, artificial intelligence, programming, interactive systems, 3D visualisation, AR, digital art, UI/UX, creative coding, psychology, technical research and historical knowledge.',
      'I approach projects through curiosity and experimentation: understanding a problem, investigating existing solutions, exploring possibilities, designing concepts, building prototypes and continuously improving the outcome.',
      'I am particularly interested in connecting ideas across disciplines and discovering how technology can create new ways to learn, interact, communicate and solve problems.',
    ],
    draft1: [
      'I am a curious technology enthusiast, builder and multidisciplinary learner interested in exploring how technology, creativity, design and human behaviour connect.',
      'My interests span software development, artificial intelligence, programming, digital engineering, visualisation, product design, psychology, research and ancient knowledge.',
      'I enjoy exploring ideas, experimenting with tools, studying existing systems and transforming concepts into prototypes and practical solutions.',
      'My approach is research-driven and experimental: understand the problem, explore possibilities, visualise the solution, build a prototype, test it and keep improving.',
      'I believe meaningful innovation comes from connecting knowledge across disciplines, questioning conventional approaches and having the courage to build something new.',
    ],
  };

  const philosophy =
    edition === 'draft1'
      ? 'I believe meaningful innovation comes from connecting knowledge across disciplines, questioning conventional approaches and having the courage to build something new.'
      : 'I believe creativity and engineering become more powerful when they work together. I value curiosity, independent learning, experimentation, critical thinking and the process of turning ideas into practical outcomes.';

  const paragraphs = paragraphsByEdition[edition];

  if (platform === 'github') {
    const lines: string[] = [
      `# NAO`,
      `**${roleLine}**`,
      '',
      '### About',
      '',
      ...paragraphs.flatMap((p) => [p, '']),
    ];

    if (options.includeInterestsList) {
      lines.push('### Areas of Interest', '');
      INTERESTS.forEach((interest) => lines.push(`- ${interest}`));
      lines.push('');
    }

    lines.push('### Personal Philosophy', '', philosophy, '', `**${tagline}**`);
    return lines.join('\n').trim();
  }

  if (platform === 'linkedin') {
    const lines: string[] = [
      `NAO — ${roleLine}`,
      '',
      ...paragraphs.flatMap((p) => [p, '']),
    ];

    if (options.includeInterestsList) {
      lines.push('Focus Areas:');
      INTERESTS.forEach((interest) => lines.push(`• ${interest}`));
      lines.push('');
    }

    lines.push(philosophy, '', tagline);
    return lines.join('\n').trim();
  }

  // 'portfolio' concise editorial format
  const lines: string[] = [
    `NAO — ${roleLine}`,
    '',
    ...paragraphs.slice(0, 2).flatMap((p) => [p, '']),
    philosophy,
    '',
    tagline,
  ];
  return lines.join('\n').trim();
}
