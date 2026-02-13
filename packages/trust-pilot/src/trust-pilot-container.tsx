import { StructuredText } from '@nrdy-marketing-engine/structured-text';
import { TrustPilotContainerProps } from '../@types/schema';
import TrustPilot from './trust-pilot';

/**
 * A component that renders a trustpilot container
 */
const TrustPilotContainer = ({ heading, ...trustPilotProps }: TrustPilotContainerProps) => (
  <>
    <StructuredText className="text-center mb-4" content={heading} />
    <TrustPilot {...trustPilotProps} />
  </>
);

export default TrustPilotContainer;
