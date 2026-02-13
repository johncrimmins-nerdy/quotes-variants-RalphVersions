import assertEnrollment from '.';
import * as fixtures from '../../../fixtures';

describe('assertEnrollment', () => {
  describe('throws an error when', () => {
    it('is missing', () => {
      expect(() => assertEnrollment([], null)).toThrow('Enrollment missing');
    });

    it('is purchaseable and user has no membership', () => {
      expect(() => assertEnrollment([], { ...fixtures.enrollment, price_cents: 100 })).toThrow(
        'Cannot enroll a purchaseable item'
      );
    });

    it('has no available classes', () => {
      expect(() =>
        assertEnrollment([], { ...fixtures.enrollment, schedule_summary: null })
      ).toThrow('Cannot enroll when no classes');
    });
  });

  describe('returns the enrollment when', () => {
    it('asserts', () => {
      expect(assertEnrollment([], fixtures.enrollment)).toEqual(fixtures.enrollment);
    });

    it('is purchaseable but user has a membership', () => {
      const students = [
        {
          ...fixtures.students[0],
          enablements: [{ product: { short_name: 'active_membership' } }],
        },
      ];
      expect(assertEnrollment(students, { ...fixtures.enrollment, price_cents: 100 })).toEqual({
        ...fixtures.enrollment,
        price_cents: 100,
      });
    });
  });
});
