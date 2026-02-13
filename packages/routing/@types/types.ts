export interface PathPrefixProps {
  countryCode: string;
  intlPrefix: string;
  lang: string;
}

export interface PathProps extends PathPrefixProps {
  basePath: string;
  path: string;
}

export interface Route {
  /** A regex to satisfy for the current route, you can define groups and reference them in other properties. */
  match: RegExp;
  /** The NSP model if it is different from the default `nme_page`. */
  nspModel?: string;
  /** The NSP slug which should be fetched for the given route. For dynamic paths, define regex groups in the `match` property and use `$1`, `$2`, etc. */
  nspSlug?: string;
  /** The optional path to rewrite to. For dynamic paths, define regex groups in the `match` property and use `$1`, `$2`, etc. */
  rewrite?: string;
}
