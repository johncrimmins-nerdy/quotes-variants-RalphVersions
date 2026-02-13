// disable auto-story
import { SimpleFooter } from '@nrdy-marketing-engine/footer';
import StepperNavbar from '@nrdy-marketing-engine/navbar/src/stepper-navbar';
import NerdyHead from '@nrdy-marketing-engine/nerdy-head/src/nerdy-head';
import Theme from '@nrdy-marketing-engine/theming/src/theme';
import clsx from 'clsx';
import { LayoutProps } from '../@types/schema';
import { SetVerticalHeightScript } from './layout';

interface StepperLayoutProps extends LayoutProps {
  activeStep: number;
  totalSteps: number;
}

const StepperLayout = (props: StepperLayoutProps) => {
  const mainClasses = clsx('flex-1 bg-[#f9f8f7]', props.mainClassName);
  const { children, metadata, path, theme, totalSteps, activeStep } = props;

  return (
    <>
      <NerdyHead metadata={metadata} />
      <SetVerticalHeightScript />
      <Theme className="flex flex-col min-h-screen" theme={theme}>
        <StepperNavbar activeStep={activeStep} totalSteps={totalSteps} />

        <main className={mainClasses}>{children}</main>

        <SimpleFooter />
      </Theme>
      <div id="drawer" />
    </>
  );
};

export default StepperLayout;
