import LinearProgress from '@blueshift-ui/core/dist/components/linear-progress';
import * as styles from './index.css';

const ProgressBar = ({ currentStep = 0, steps = 0 }: { currentStep?: number; steps?: number }) => {
  const progress = (currentStep / steps) * 100;
  return (
    <div className={styles.progressContainer}>
      <LinearProgress
        aria-label={`Progress bar of the form: ${currentStep} of ${steps} steps completed`}
        className={styles.progressBar}
        id="progress-bar"
        value={progress}
        variant="determinate"
      />
      <div aria-labelledby="progress-bar" className={styles.progressText}>
        {currentStep} of {steps}
      </div>
    </div>
  );
};

export default ProgressBar;
