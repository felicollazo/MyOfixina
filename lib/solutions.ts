export interface SolutionStep {
  stepNumber: number;
  title: string;
  description?: string;
  instructions: string[];
  shortcut?: string;
  commandSnippet?: string;
  callout?: {
    type: "tip" | "warning" | "danger";
    title: string;
    content: string;
  };
}

export interface RelatedSolutionItem {
  slug: string;
  title: string;
  categoryLabel: string;
  description: string;
}

export interface TechnicalSource {
  name: string;
  note?: string;
}

export interface Solution {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: "usb" | "sd" | "disco" | "recuperacion";
  categoryLabel: string;
  categoryHref: string;
  difficulty: "Fácil" | "Media" | "Avanzada";
  estimatedTime: string;
  testedOn: string;
  updatedAt: string;
  briefContext: string;
  quickAnswer: {
    whatHappens: string;
    whatToDo: string;
    note?: string;
  };
  initialWarning?: {
    type: "tip" | "warning" | "danger";
    title: string;
    content: string;
  };
  steps: SolutionStep[];
  finalVerification: {
    title: string;
    description: string;
    checklist?: string[];
  };
  relatedSolutions: RelatedSolutionItem[];
  sources: TechnicalSource[];
  isDraft?: boolean;
}

/**
 * Catálogo de soluciones y guías técnicas de MyOfixina.
 */
export const SOLUTIONS_REGISTRY: Record<string, Solution> = {};

export function getSolutionBySlug(slug: string): Solution | undefined {
  return SOLUTIONS_REGISTRY[slug];
}

export function getAllSolutionSlugs(): string[] {
  return Object.keys(SOLUTIONS_REGISTRY);
}
