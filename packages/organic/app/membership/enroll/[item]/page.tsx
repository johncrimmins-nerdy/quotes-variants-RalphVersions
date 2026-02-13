import assertEnrollment from '@nrdy-marketing-engine/freemium-account-creation-flow/src/api/assert-enrollment';
import fetchEnrollment from '@nrdy-marketing-engine/freemium-account-creation-flow/src/api/fetch-enrollment';
import EnrollmentFlow from '@nrdy-marketing-engine/freemium-account-creation-flow/src/pages/enrollment-flow';
import UserContextFetch from '@nrdy-marketing-engine/organic/app/helpers/user-context-fetch';
import { redirect } from 'next/navigation';

export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

interface PageProps {
  params: { item: string };
  searchParams: { thankyou?: string };
}

const handleError = (item: string, ex: Error) => {
  console.error(ex);
  redirect(`/membership/signup?redirect_to=/membership/enroll/${item}`);
};

async function Page({ params: { item }, searchParams: { thankyou } }: PageProps) {
  const context = new UserContextFetch();
  const students = await context.students.catch(handleError.bind(this, item));
  const enrollment = await fetchEnrollment(item, context.token)
    .then(assertEnrollment.bind(this, students))
    .catch(handleError.bind(this, item));
  const client = await context.clientData;

  return (
    <EnrollmentFlow
      client={client}
      enrollment={enrollment}
      students={students}
      thankyou={Boolean(thankyou)}
    />
  );
}

export default Page;
