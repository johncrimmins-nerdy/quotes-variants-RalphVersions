import { Meta, StoryObj } from '@storybook/react';
import AmexIcon from '../../payment-forms/src/amex.svg?svgr';
import CreditCardForm from '../../payment-forms/src/credit-card-form';
import MasterCardIcon from '../../payment-forms/src/master-card.svg?svgr';
import PaypalIcon from '../../payment-forms/src/paypal.svg?svgr';
import VisaIcon from '../../payment-forms/src/visa.svg?svgr';
import RadioDropdown, { RadioDropdownItemProps } from './index';

export default { component: RadioDropdown, title: 'Radio Dropdown' } as Meta;

const testItemsCreditCard = [
  {
    label: 'Credit card',
    content: <CreditCardForm />,
    icons: [<AmexIcon alt="Amex" />, <VisaIcon alt="Visa" />, <MasterCardIcon alt="MasterCard" />],
  },
  {
    icons: [<PaypalIcon />],
  },
] as RadioDropdownItemProps[];

const testItemsIcons = [
  {
    label: 'Multiple icons',
    content: <div>Content 1</div>,
    icons: [<AmexIcon alt="Amex" />, <VisaIcon alt="Visa" />, <MasterCardIcon alt="MasterCard" />],
  },
  {
    icons: [<PaypalIcon />],
  },
] as RadioDropdownItemProps[];

const testItemsNoIcons = [
  {
    label: 'Label 1',
    content: <div>Content 2</div>,
  },
  {
    label: 'Label 2',
    content: <div>Content 2</div>,
  },
  {
    label: 'Label 3',
    content: <div>Content 3</div>,
  },
] as RadioDropdownItemProps[];

export const Default: StoryObj<typeof RadioDropdown> = {
  args: {
    items: testItemsNoIcons,
  },
};

export const Icons: StoryObj<typeof RadioDropdown> = {
  args: {
    items: testItemsIcons,
  },
};

export const CreditCardFormTest: StoryObj<typeof RadioDropdown> = {
  args: {
    items: testItemsCreditCard,
  },
};
