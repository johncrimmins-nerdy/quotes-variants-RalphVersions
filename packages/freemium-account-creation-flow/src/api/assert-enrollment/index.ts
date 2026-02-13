import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';

const hasMembership = (students: Student[]) =>
  students?.some((student) =>
    student.enablements?.some((enablement) => enablement.product.short_name === 'active_membership')
  );

const assertEnrollment = (students: Student[], enrollment: Enrollment) => {
  if (!enrollment) throw 'Enrollment missing';
  if (enrollment.price_cents && !hasMembership(students)) throw 'Cannot enroll a purchaseable item';
  if (!enrollment.schedule_summary?.next_class_date) throw 'Cannot enroll when no classes';
  return enrollment;
};

export default assertEnrollment;
