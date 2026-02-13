import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import { ClientData } from '../@types/client-data';
import { Enrollment } from '../@types/enrollment';

export const students: Student[] = [
  {
    enablements: [{ product: { short_name: 'active_membership' } }],
    enrolled: false,
    first_name: 'Test',
    grade_list_id: 1,
    id: '1',
    last_name: 'Student',
    student_user_id: '1',
    user_id: '1',
    uuid: '1',
  },
];

export const clientData: ClientData = {
  email: 'client@example.com',
  first_name: 'Test',
  id: 1,
  last_name: 'Client',
  phone_numbers: [],
  purchase_types: [],
  sales_group_list: [],
  students: [
    {
      first_name: 'Test',
      last_name: 'Student',
      uuid: '1',
    } as any,
    {
      first_name: 'Second',
      last_name: 'Student',
      uuid: '2',
    } as any,
  ],
  user_id: null,
  user_uid: null,
  uuid: '1',
};

export const enrollment: Enrollment = {
  commodity_type: 'enrollment',
  content: {
    images: {
      product: {
        path: 'https://example.com/image.png',
        responsive_paths: {
          '1x': 'https://example.com/image.png',
          '2x': 'https://example.com/image.png',
        },
      },
    },
  },
  description: 'Test description',
  duration_seconds: 0,
  entitlements: [],
  grade_range: 'K-2',
  id: '1',
  item_type: 'enrollment',
  item_type_id: '1',
  links: {},
  list_price: { amount: 0, currency_code: 'USD', formatted: '' },
  name: 'Test Enrollment',
  price_cents: 0,
  schedule_summary: {
    next_class_date: '2030-01-01',
  },
  subject_id: 1,
  subscription: null,
};
