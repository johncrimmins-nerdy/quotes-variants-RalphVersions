import { UseFormReturn } from 'react-hook-form';
import type { CartState } from '../@types/cart-state';
import { CartStep } from '../@types/cart-step';
import type { CatalogItem } from '../@types/catalog-item';

export interface CartContextInterface {
  applyPromoCode: (promoCode: string) => Promise<any>;
  cartState: CartState;
  cartStep: CartStep;
  originalCatalogItem?: CatalogItem;
  removePromoCode: () => void;
  useFormVals: UseFormReturn<CartState>;
}
