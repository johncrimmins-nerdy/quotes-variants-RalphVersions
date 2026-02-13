import { NspComponentProps } from '../@types/schema';

/** Returns true if the given props can be used as an NspComponent, making it type-safe. */
export default function isNspComponent<T extends NspComponentProps>(props: any): props is T {
  return typeof props === 'object' && ('_modelApiKey' in props || '__typename' in props);
}
