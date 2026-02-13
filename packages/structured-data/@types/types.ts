import {
  BreadcrumbList,
  EducationalAudience,
  FAQPage,
  ItemList,
  MathSolver,
  Service,
} from 'schema-dts';

export type StructuredDataProps =
  | BreadcrumbList
  | FAQPage
  | ItemList
  | Service
  | EducationalAudience
  | MathSolver;
