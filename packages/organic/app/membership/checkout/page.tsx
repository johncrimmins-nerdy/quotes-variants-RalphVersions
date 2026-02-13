import Cart from '@nrdy-marketing-engine/cart/src/cart';
import CartProvider from '@nrdy-marketing-engine/cart/src/cart-context';
import { UserProvider } from '@nrdy-marketing-engine/server/src/user/context';
import ThemeProvider from '@nrdy-marketing-engine/theming/src/theme-provider';
import { Metadata } from 'next';

export const metadata: Metadata = {
  description: 'Varsity Tutors Checkout',
  openGraph: {
    images: [
      'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
    ],
  },
  robots: 'noindex, nofollow',
  title: 'Checkout',
};

export default function CheckoutPage() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <Cart />
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
