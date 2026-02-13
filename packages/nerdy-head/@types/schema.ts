export interface MetadataProps {
  alternates?: { href: string; hrefLang: string }[];
  appleiTunesApp?: boolean;
  canonical?: string;
  contentVersion?: string;
  description: string;
  indexable: boolean;
  lang?: string;
  nspSlug?: string;
  nspSlugType?: string;
  openGraph?: { image?: string; type?: string };
  title: string;
}
