import { VariantResult } from './AbTestBase';

/**
 * Given an object of weighted variants, picks one at random and returns its key
 * @param variants - The object whose keys are variant names, and values are the variant percent and data
 */
export default function pickWeightedRandomVariant(variants: {
  [key: string]: VariantResult;
}): string {
  const keys = Object.keys(variants);
  let randomPercent = Math.random() * 100;
  for (const key of keys) {
    randomPercent -= variants[key].percent;
    if (randomPercent <= 0) return key;
  }
}
