import * as styles from './page.css';

import getContractsAuthHandler from '@nrdy-marketing-engine/cart/src/api/user/contracts/get-contracts-auth-handler';
import getRequestPath from '@nrdy-marketing-engine/organic/app/helpers/get-request-path';
import ThemeProvider from '@nrdy-marketing-engine/theming/src/theme-provider';
import { redirect } from 'next/navigation';
import ContractHeader from '../../components/contract-header';
import Title from '../../components/title';

export default async function Page() {
  const path = getRequestPath();
  const params = path.split('/');
  const clientUuid = params[2];
  const contractUuid = params[3];
  if (!clientUuid || !contractUuid) return redirect('/');

  const contracts = await getContractsAuthHandler({ clientUuid });

  const contract = contracts?.find((c) => c.uuid === contractUuid);
  if (!contracts || !contract) return redirect('/');

  return (
    <ThemeProvider>
      <div className="all-initial">
        <div className={styles.bodyStyles}>
          <ContractHeader padding={'2rem'} textAlign={'center'} variant="h1">
            Varsity Tutors LLC
          </ContractHeader>
          <Title padding={'2rem'} textAlign={'center'} variant="h1">
            {contract?.title}
          </Title>
          <div className={'contract_body'}>
            <div dangerouslySetInnerHTML={{ __html: contract?.body }} />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
