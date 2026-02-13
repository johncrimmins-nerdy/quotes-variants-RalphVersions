import SimpleFooter from '@nrdy-marketing-engine/footer/src/simple-footer';
import Main from '../../components/main';
import OrganicHeader from '../../components/organic-header';

function DistrictLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      <Main>{children}</Main>
      {/* @ts-ignore-next-line: Async Server Component */}
      <SimpleFooter />
    </>
  );
}

export default DistrictLayout;
