import CreateFreemiumAccountForm from '@nrdy-marketing-engine/forms/src/components/freemium-account-form';
import { GraphQLProvider } from '@nrdy-marketing-engine/graphql/src/graphql';
import { UserProvider } from '@nrdy-marketing-engine/server/src/user/context';
import { redirect } from 'next/navigation';
import UserContextFetch from '../../helpers/user-context-fetch';

export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

export default async function Page() {
  const userContext = await new UserContextFetch().userContext;
  if (userContext?.user) return redirect('/my-learning');

  return (
    <GraphQLProvider>
      <UserProvider userContext={userContext}>
        <CreateFreemiumAccountForm />
      </UserProvider>
    </GraphQLProvider>
  );
}
