import type { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';

import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import itemBuilder from '@nrdy-marketing-engine/cart/src/api/payment/item-builder';
import { CURRENCY_CODE_MAP } from '@nrdy-marketing-engine/cart/src/constants/currency-code-map';
import { ClientData } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/client-data';
import studentName from '../../helpers/student-name';

interface MakeEnrollmentArgs {
  client: ClientData;
  enrollment: Enrollment;
  student: Student;
}

function getPlatform() {
  const isMobileApp = /TutoringTools/gi.test(window.navigator.userAgent);
  return isMobileApp ? 'mobile_app' : 'browser';
}

interface MakeEnrollmentFetchArgs {
  client?: ClientData;
  enrollment: Enrollment;
  student: Student;
}

const makeStudentEnrollment = ({ enrollment, student }: MakeEnrollmentFetchArgs) =>
  apiFetch('/v1/purchases?skip_payment=true', {
    body: JSON.stringify({
      customer_id: student.client?.uuid,
      customer_type: 'client',
      items: [
        {
          duration_seconds: enrollment.duration_seconds,
          item_id: enrollment.id,
        },
      ],
      payment: {},
      student: {
        id: student.uuid,
      },
    }),
    method: 'POST',
  });

const makeClientEnrollment = ({ client, enrollment, student }: MakeEnrollmentFetchArgs) =>
  apiFetch(`/v1/clients/${client.uuid}/purchases?enroll_student=true`, {
    body: JSON.stringify({
      customer_id: String(client.uuid),
      customer_type: 'client',
      items: [
        itemBuilder({
          catalogItem: enrollment,
          currencyCode: CURRENCY_CODE_MAP['US'],
          email: student.email || client.email,
          name: studentName(student) || studentName(client),
          price: enrollment.price_cents,
          studentId: String(student.uuid),
        }),
      ],
      ok_for_dialer_tou: true,
      payment: {
        amount_cents: enrollment.price_cents,
        billing_address: {
          address_1: client.address?.address1,
          address_2: client.address?.address2,
          city: client.address?.city,
          country_code2: client.jurisdiction?.location?.country_code2,
          email: client.email,
          first_name: client.first_name,
          last_name: client.last_name,
          phone: client.phone_numbers[0]?.value,
          state: client.address?.state,
          zip_code: client.address?.zip,
        },
        number_of_payments: 1,
      },
      phone: client.phone_numbers[0]?.value,
      platform: getPlatform(),
      student: {
        email: student.email || client.email,
        id: String(student.uuid),
        name: studentName(student) || studentName(client),
      },
    }),
    method: 'POST',
  });

/**
 * Server action that enrols the client or student in a class
 */
export default async function makeEnrollment({ client, enrollment, student }: MakeEnrollmentArgs) {
  if (student?.client) return makeStudentEnrollment({ enrollment, student });
  return makeClientEnrollment({ client, enrollment, student });
}
