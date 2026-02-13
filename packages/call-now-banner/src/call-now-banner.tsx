import * as styles from './call-now-banner.css';

import { Button } from '@nrdy-marketing-engine/button';
import { PhoneNumber } from '@nrdy-marketing-engine/phone-number';
import { withIntlCode } from '@nrdy-marketing-engine/phone-number/src/format-phone-number';
import clsx from 'clsx';
import Phone from '../../components/svg/phone.svg?svgr';
import GetStartedButton from './get-started-button';

interface CallNowBannerProps {
  children?: React.ReactNode;
  getStartedText?: string;
  phoneNumber?: string;
  sticky?: boolean;
  target?: string;
}

/**
 * A banner that contains the proper phone number for users to contact customer service.
 **/
const CallNowBanner = ({
  phoneNumber = '8888880446',
  getStartedText = 'Get Started',
  target,
  sticky = true,
  children,
}: CallNowBannerProps) => {
  const fixedClasses = sticky ? 'sticky z-[9] top-header-height' : '';

  return (
    <div
      className={clsx(
        'content-center bg-white mx-auto h-[62px] py-4 md:grid w-full justify-center shadow xl:bg-primary',
        fixedClasses
      )}
    >
      <nav className={clsx('button-wrapper gap-2 flex', children && styles.navWithChildren)}>
        {children}
        <Button
          className="ml-2 order-2 focus:outline-0 px-4 py-[0.35rem] hover:bg-primary hover:text-white hover:brightness-100 xl:order-1:py-[0.25rem] xl:hover:shadow-transparent"
          href={`tel:${withIntlCode(phoneNumber)}`}
        >
          <span className="flex items-center text-sm">
            <Phone className="inline-block scale-75 xl:scale-100" />
            <span className="xl:ml-1 xl:text-lg ">
              <span className="mr-1 font-bold xl:font-normal">
                Call now<span className="hidden md:inline">: </span>
              </span>
              <span className="font-normal hidden md:inline">
                <PhoneNumber phoneNumber={phoneNumber.toString()} />
              </span>
            </span>
          </span>
        </Button>
        {getStartedText && (
          <GetStartedButton
            className="border text-[14.4px] order-1 py-[0.35rem] focus:outline-0 focus:brightness-100 focus:text-primary focus:bg-white hover:brightness-100 xl:py-[0.25rem] xl:order-2"
            getStartedText={getStartedText}
            target={target}
          />
        )}
      </nav>
    </div>
  );
};

export default CallNowBanner;
