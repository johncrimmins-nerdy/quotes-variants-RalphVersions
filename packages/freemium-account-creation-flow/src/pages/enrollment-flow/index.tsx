import * as styles from './index.css';

import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import { ClientData } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/client-data';
import { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';
import EnrollmentForm from '../../components/enrollment-form';
import EnrollmentItem from '../../components/enrollment-item';
import GreenAlert from '../../components/green-alert';

interface EnrollmentFlowProps {
  client: ClientData;
  enrollment: Enrollment;
  students: Student[];
  thankyou?: boolean;
}

function EnrollmentFlow({ client, enrollment, students, thankyou }: EnrollmentFlowProps) {
  return (
    <>
      {thankyou && <GreenAlert>Thank you for your purchase.</GreenAlert>}
      <h1 className={styles.heading}>Complete class enrollment</h1>
      <EnrollmentItem enrollment={enrollment} />
      <EnrollmentForm client={client} enrollment={enrollment} students={students} />
    </>
  );
}

export default EnrollmentFlow;
