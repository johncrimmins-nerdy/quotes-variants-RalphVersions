import type { CatalogItem } from '@nrdy-marketing-engine/cart/@types/catalog-item';

export interface Enrollment extends CatalogItem {
  content?: {
    images?: {
      product?: {
        path: string;
        responsive_paths?: {
          '1x': string;
          '2x': string;
        };
      };
    };
  };
  grade_range?: string;
  schedule_summary?: {
    next_class_date: string;
  };
}
