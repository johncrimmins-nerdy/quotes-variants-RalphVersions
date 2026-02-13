'use client';

import * as styles from './index.css';

import Button from '@blueshift-ui/core/dist/components/button';
import CircularProgress from '@blueshift-ui/core/dist/components/circular-progress';
import Select from '@blueshift-ui/inputs/dist/components/select';
import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import { logError } from '@nrdy-marketing-engine/error-handling';
import { ClientData } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/client-data';
import { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';
import makeEnrollment from '@nrdy-marketing-engine/freemium-account-creation-flow/src/api/make-enrollment';
import ThemeProvider from '@nrdy-marketing-engine/theming/src/theme-provider';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import useSWRMutation from 'swr/mutation';
import studentName from '../../helpers/student-name';

interface EnrollmentFormProps {
  client: ClientData;
  enrollment: Enrollment;
  students: Student[];
}

const makeEnrollmentArgs = ({
  studentId,
  students,
  ...args
}: EnrollmentFormProps & { studentId: string }) => ({
  ...args,
  student: students.find((student) => student.id === studentId),
});

function EnrollmentForm({ client, enrollment, students }: EnrollmentFormProps) {
  const [studentId, setStudentId] = useState(students[0].id);
  const router = useRouter();

  const onSuccess = useCallback(() => router.replace('/my-learning'), [router]);
  const onError = useCallback((err: Error) => logError(err, { rethrowAs: err }), []);
  const { error, isMutating, trigger } = useSWRMutation(
    { client, enrollment, studentId, students },
    (args) => makeEnrollment(makeEnrollmentArgs(args)),
    { onError, onSuccess, throwOnError: false }
  );

  return (
    <ThemeProvider>
      {students.length > 1 && (
        <Select
          label="Student"
          onChange={(event) => setStudentId(event.target.value)}
          options={students.map((student) => ({
            label: studentName(student),
            value: student.id,
          }))}
          sx={{ marginY: '1.5rem' }}
          value={studentId}
        />
      )}
      {error && (
        <div className={styles.error}>
          An unexpected error occurred while enrolling your student.
        </div>
      )}
      <Button
        color="secondary"
        disabled={isMutating}
        fullWidth
        onClick={isMutating ? undefined : trigger}
        sx={{ marginTop: 'auto' }}
        variant="contained"
      >
        {isMutating ? <CircularProgress size={24} sx={{ color: 'inherit' }} /> : 'Enroll now'}
      </Button>
    </ThemeProvider>
  );
}

export default EnrollmentForm;
