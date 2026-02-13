import { CartState } from './cart-state';

export interface StepProps {
  cartState: CartState;
  onContinue: (newState: CartState) => void;
}
