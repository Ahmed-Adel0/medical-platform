export const WORK_CATEGORY_KEYS = [
  'whitening',
  'orthodontics',
  'implants',
  'cosmetic',
  'gums',
  'fillings',
] as const;

export type WorkCategoryKey = (typeof WORK_CATEGORY_KEYS)[number];

// Keep WORK_CATEGORIES as alias for backward compat
export const WORK_CATEGORIES = WORK_CATEGORY_KEYS;
export type WorkCategory = WorkCategoryKey;

export type WorkType = 'single' | 'before_after';

export interface Work {
  id: string;
  title: string;
  description: string | null;
  category: WorkCategoryKey;
  type: WorkType;
  image_url: string | null;
  before_url: string | null;
  after_url: string | null;
  sort_order: number;
  is_featured: boolean;
  created_at: string;
}

export interface CreateWorkPayload {
  title: string;
  description?: string;
  category: WorkCategoryKey;
  type: WorkType;
  image_url?: string;
  before_url?: string;
  after_url?: string;
  sort_order?: number;
  is_featured?: boolean;
}
