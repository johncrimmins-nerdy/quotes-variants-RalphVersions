import { Control, UseFormStateProps, UseFormStateReturn } from 'react-hook-form';

interface LearnerPanel<T> extends UseFormStateProps<T> {
  control: Control<T>;
  formState: UseFormStateReturn<T>;
  loading: boolean;
  onSubmit?: () => void;
}

export default LearnerPanel;
