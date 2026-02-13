interface ElasticSearchResultImage {
  options: any;
  path: string;
  properties: any;
  responsive_paths: {
    '1x': string;
    '2x': string;
  };
}

interface ElasticSearchResultSource {
  _id: string;
  _index: string;
  business_units: string[];
  child_items: {
    available_quantity: number;
    capacity: number;
    days_of_week: string[];
    duration_seconds: number;
    end_date: string;
    end_times: string[];
    id: string;
    in_stock: boolean;
    instructor_name: string;
    name: string;
    start_date: string;
    start_times: string[];
  }[];
  class_duration: string;
  class_size: string[];
  days_of_week: string[];
  description: string;
  description_formatted: string;
  details_page: string;
  e_commerce: boolean;
  grade_full_range: string;
  grade_ranges: string[];
  grades: string[];
  images?: {
    hero?: ElasticSearchResultImage;
    hero_mobile?: ElasticSearchResultImage;
    product?: ElasticSearchResultImage;
  };
  in_stock: number;
  instructor_names: string[];
  name: string;
  next_class_date: string;
  next_start_date: string;
  parent_group: string[];
  parent_tags: string[];
  price_cents: number;
  price_formatted: string;
  product_type: string;
  related_subjects: string[];
  sales_info_nugget: string;
  session_count: number;
  session_length_minutes: number;
  session_per_week: number;
  slug: string;
  start_dates: string[];
  start_times: string[];
  subjects: string[];
  title: string;
  title_formatted: string;
  week_count: number;
}

interface ElasticSearchResult {
  aggregations: any;
  hits: {
    hits: {
      _id: string;
      _index: string;
      _score: number;
      _source: ElasticSearchResultSource;
      _type: string;
    }[];
    max_score: number;
    total: {
      relation: string;
      value: number;
    };
  };
  timed_out: boolean;
  took: number;
  total: number;
}

export type ItemSearchResultItem = Omit<ElasticSearchResultSource, '_id' | '_item'> & {
  catalog_type: string;
  id: string;
};

interface ItemSearchResult {
  rawInfo: {
    meta: {
      page: {
        current: number;
        filters: any[];
        size: number;
        total_pages: number;
        total_results: number;
      };
    };
  };
  rawResults: ItemSearchResultItem[];
}

export type { ElasticSearchResult, ElasticSearchResultSource, ItemSearchResult };
