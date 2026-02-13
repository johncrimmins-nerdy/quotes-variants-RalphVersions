'use client';

import * as styles from '../styles.css';

import AccountFormValues from '@nrdy-marketing-engine/forms/@types/account-form-values';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CreateLearnerPanel } from '../create-learner-panel';
import useCreateLearner from './hooks/use-create-learner';

function CreateLearnerForm() {
  const [loading, setLoading] = useState(false);
  const { trigger: createLearner } = useCreateLearner();
  const { control, handleSubmit, formState } = useForm<AccountFormValues>({
    defaultValues: {
      first_name: '',
      grade_list_id: '',
      last_name: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = async (submitData) => {
    setLoading(true);

    createLearner(submitData)
      .then(() => {
        window.location.replace('/my-learning');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();

        handleSubmit(onSubmit)();
      }}
    >
      <CreateLearnerPanel control={control} formState={formState} loading={loading} />
    </form>
  );
}

export default CreateLearnerForm;
