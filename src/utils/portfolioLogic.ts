import type { ExplorationCategory, ExplorationItem } from '../data/naoData';

export type GenerativeMode = 'contours' | 'lattice' | 'swarm';

export interface CollaborateFormInput {
  name: string;
  email: string;
  focus: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CollaborateFormInput, string>>;
}

export interface FieldCurve {
  points: Array<{ x: number; y: number }>;
  accent: boolean;
}

export function filterExplorations(
  items: ExplorationItem[],
  category: ExplorationCategory,
  searchQuery: string
): ExplorationItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      item.title,
      item.category,
      item.medium,
      item.summary,
      item.description,
      ...item.disciplines,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function validateCollaborateForm(input: CollaborateFormInput): ValidationResult {
  const errors: Partial<Record<keyof CollaborateFormInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.focus.trim()) {
    errors.focus = 'Please select an area of collaboration.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeGenerativeField(
  mode: GenerativeMode,
  density: number,
  frequency: number,
  phase: number,
  width: number,
  height: number,
  pointerOffset: { x: number; y: number } = { x: 0, y: 0 }
): FieldCurve[] {
  const clampedDensity = Math.max(6, Math.min(36, Math.round(density)));
  const clampedFreq = Math.max(0.5, Math.min(4, frequency));
  const curves: FieldCurve[] = [];

  if (mode === 'contours') {
    const steps = 42;
    for (let row = 0; row < clampedDensity; row++) {
      const ratio = row / Math.max(1, clampedDensity - 1);
      const baseY = height * (0.12 + ratio * 0.76);
      const points: Array<{ x: number; y: number }> = [];

      for (let step = 0; step <= steps; step++) {
        const t = step / steps;
        const x = t * width;
        const waveA = Math.sin(t * Math.PI * 2 * clampedFreq + phase + row * 0.28) * (16 + ratio * 8);
        const waveB =
          Math.cos(t * Math.PI * 3.5 * clampedFreq - phase * 0.7 + row * 0.15) * 9;
        const pointerDist = Math.hypot(t - (0.5 + pointerOffset.x * 0.4), ratio - (0.5 + pointerOffset.y * 0.4));
        const pointerPull = Math.exp(-pointerDist * 4.2) * 26 * Math.sin(phase + row * 0.3);

        points.push({
          x,
          y: baseY + waveA + waveB + pointerPull,
        });
      }

      curves.push({
        points,
        accent: row % 5 === 2,
      });
    }
    return curves;
  }

  if (mode === 'lattice') {
    const cols = clampedDensity;
    const rows = Math.max(6, Math.round(clampedDensity * 0.65));
    for (let r = 0; r < rows; r++) {
      const points: Array<{ x: number; y: number }> = [];
      const ry = r / Math.max(1, rows - 1);
      for (let c = 0; c < cols; c++) {
        const cx = c / Math.max(1, cols - 1);
        const warpX =
          Math.sin(ry * Math.PI * clampedFreq + phase + cx * 2) * 14 +
          pointerOffset.x * 18 * (1 - Math.abs(cx - 0.5));
        const warpY =
          Math.cos(cx * Math.PI * clampedFreq - phase + ry * 2) * 14 +
          pointerOffset.y * 18 * (1 - Math.abs(ry - 0.5));
        points.push({
          x: width * (0.1 + cx * 0.8) + warpX,
          y: height * (0.12 + ry * 0.76) + warpY,
        });
      }
      curves.push({
        points,
        accent: r % 4 === 1,
      });
    }
    return curves;
  }

  // 'swarm' orbital particle trajectories
  const orbitCount = clampedDensity;
  const segments = 28;
  const centerX = width * 0.5 + pointerOffset.x * width * 0.14;
  const centerY = height * 0.5 + pointerOffset.y * height * 0.14;
  const maxRadius = Math.min(width, height) * 0.41;

  for (let i = 0; i < orbitCount; i++) {
    const tOrbit = (i + 1) / orbitCount;
    const radius = maxRadius * (0.16 + tOrbit * 0.84);
    const points: Array<{ x: number; y: number }> = [];
    const startAngle = phase * (i % 2 === 0 ? 1 : -0.8) + i * 0.45;
    const arcSpan = Math.PI * (0.75 + (i % 4) * 0.25);

    for (let s = 0; s <= segments; s++) {
      const st = s / segments;
      const angle = startAngle + st * arcSpan;
      const harmonic = 1 + 0.08 * Math.sin(angle * clampedFreq * 2 + phase);
      points.push({
        x: centerX + Math.cos(angle) * radius * harmonic,
        y: centerY + Math.sin(angle) * radius * 0.72 * harmonic,
      });
    }

    curves.push({
      points,
      accent: i % 4 === 0,
    });
  }

  return curves;
}
