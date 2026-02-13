/** Extends a component's props to include props necessary for dynamic rendering. */
export type NspComponentProps<T = {}> = T & {
  [key: string]: any;
  __typename?: string;
  _modelApiKey?: string;
};

/** A stricter extension of NspComponentProps that expects the component to define theme. */
export type NspContainerProps<T = {}> = NspComponentProps<T> & { theme: ThemeProps };
