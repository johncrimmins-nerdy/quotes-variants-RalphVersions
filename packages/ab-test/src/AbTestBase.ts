export type VariantMetaData = {
  _modelApiKey?: string;
  slug?: string;
};

export type ConditionType =
  | 'contains'
  | 'ncontains'
  | 'eq'
  | 'neq'
  | 'in'
  | 'nin'
  | 'regex'
  | 'presence'
  | 'blank';

export interface VariantResult {
  data: VariantMetaData;
  name?: string;
  percent: number;
}

export type FeatureFlagParams = Record<string, Partial<Record<ConditionType, string>>>[];

export interface AbTestParams {
  controlName?: string;
  enabledDesktop?: boolean;
  enabledMobile?: boolean;
  featureFlagParams?: FeatureFlagParams;
  fourWayTest?: boolean;
  threeWayTest?: boolean;
  title: string;
  variant?: VariantMetaData;
  variant2?: VariantMetaData;
  variant2Name?: string;
  variant2Percent?: number;
  variant3?: VariantMetaData;
  variant3Name?: string;
  variant3Percent?: number;
  variant4?: VariantMetaData;
  variant4Name?: string;
  variantName?: string;
  variantPercent?: number;
}

const generateVariantEntries = (
  args: any,
  controlPercent: number,
  numberOfVariants: number = 4
) => {
  const variantEntries = [[args.controlName || 'control', { data: {}, percent: controlPercent }]];

  Array.from({ length: numberOfVariants }, (_, i) => i).forEach((i) => {
    const variantIndex = i === 0 ? '' : i + 1;
    variantEntries.push([
      args[`variant${variantIndex}Name`] || `variant${variantIndex}`,
      {
        data: args[`variant${variantIndex}`] || {},
        percent: args[`variant${variantIndex}Percent`] || 50,
      },
    ]);
  });

  return Object.fromEntries(variantEntries.slice(0, numberOfVariants));
};

export default class AbTest {
  title: string;
  enabledMobile: boolean;
  enabledDesktop: boolean;
  featureFlagParams: FeatureFlagParams;
  controlName: string;
  variants: { [key: string]: VariantResult };
  cookieName: string;

  constructor(args: AbTestParams) {
    if (!args.title) throw new Error('title is required');

    this.title = args.title;
    this.enabledMobile = Boolean(args.enabledMobile);
    this.enabledDesktop = Boolean(args.enabledDesktop);
    this.featureFlagParams = args.featureFlagParams || [];
    this.controlName = args.controlName;
    const variants = args.fourWayTest ? 4 : args.threeWayTest ? 3 : 2;
    const controlPercent =
      100 -
      (args.variantPercent || 50) -
      (variants > 2 ? args.variant2Percent || 50 : 0) -
      (variants > 3 ? args.variant3Percent || 50 : 0);
    this.variants = generateVariantEntries(args, controlPercent, variants);
    this.cookieName = `abtest-${this.title}`;
  }
}
