export type InternalLink = {
  label: string;
  link: string;
};

export type InternalLinkBlock = {
  internalLinks: InternalLink[] | LinkBlockLink[];
  title: string;
};

export interface LinkBlockLink {
  text: string;
  url: string;
}

export interface LinkPack {
  related_tutoring_subject_links: InternalLink[];
  related_tutoring_subject_title: string;
}

export interface LinkBlockList {
  international_ls_tutoring_links: LinkBlockLink[];
  international_ls_tutoring_title: string;
  lo_tutoring_links: LinkBlockLink[];
  lo_tutoring_title: string;
  ls_tutoring_links: LinkBlockLink[];
  ls_tutoring_title: string;
  subject_links: LinkBlockLink[];
  subject_title: string;
}

export type LinkList = Partial<LinkBlockList> & Partial<LinkPack>;
