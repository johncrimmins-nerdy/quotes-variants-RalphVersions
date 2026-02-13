'use client';

import Button from '@blueshift-ui/core/dist/components/button';
import Select from '@blueshift-ui/inputs/dist/components/select';
import Typography from '@blueshift-ui/theme/src/components/typography';
import { Box, Link } from '@mui/material';
import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import useCheckoutCompletionRouting from '@nrdy-marketing-engine/cart/src/hooks/use-checkout-completion-routing';
import Alert from '@nrdy-marketing-engine/feedback/src/alert';
import ControlledTextField from '@nrdy-marketing-engine/inputs/src/controlled-text-field';
import {
  firstNameRules,
  gradeRules,
  lastNameRules,
} from '@nrdy-marketing-engine/inputs/src/input-validation-rules';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { useUpdateStepper } from '@nrdy-marketing-engine/stepper';
import React, { ChangeEvent } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StudentBody } from '../@types/student-body';
import StyledLearnerForm from './elements/learner-form';
import Subtitle from './elements/subtitle';
import Title from './elements/title';
import { GRADE_OPTIONS } from './grades';

interface WelcomeFirstLearnerFormProps {
  thankYouAlert?: boolean;
}

const defaultValues: StudentBody = {
  email: '',
  enable_login: true,
  first_name: '',
  grade_list_id: '',
  last_name: '',
};

function WelcomeFirstLearnerForm({ thankYouAlert }: WelcomeFirstLearnerFormProps) {
  useUpdateStepper(3, 2);

  // Data handling
  const { clientID } = useUserContext();
  const { enableRoutingEffects } = useCheckoutCompletionRouting();

  // Form data
  const { control, resetField, formState, handleSubmit } = useForm<StudentBody>({
    defaultValues,
    mode: 'onTouched',
  });

  // User feedback
  const [isErrorFeedbackShown, setIsErrorFeedbackShown] = React.useState(false);

  async function onSubmit(data: StudentBody) {
    if (!clientID) {
      setIsErrorFeedbackShown(true);
      console.error('No client_id found');
      return;
    }

    await apiFetch(`/vtwa/v5/clients/${clientID}/students`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .catch((err) => {
        setIsErrorFeedbackShown(true);
        console.error(err);
      })
      .finally(enableRoutingEffects);
  }

  return (
    <>
      <Box marginBottom={'0.5rem'}>
        {thankYouAlert && <Alert severity="success">Thank you for your purchase</Alert>}
      </Box>
      <Title marginBottom=".5rem" variant="h1">
        Welcome to Varsity Tutors
      </Title>
      <Subtitle fontSize="1.5rem" variant="h2">
        With your membership you can add your entire household.
      </Subtitle>
      <Typography
        fontSize="20px"
        fontWeight={500}
        marginBottom="1rem"
        marginTop="1.5rem"
        variant="body1"
      >
        Add additional learners
      </Typography>
      <StyledLearnerForm onSubmit={handleSubmit(onSubmit)}>
        <ControlledTextField
          clearable
          control={control}
          controllerProps={{ rules: firstNameRules }}
          defaultValue={formState.defaultValues.first_name || ''}
          error={Boolean(formState.errors.first_name?.message)}
          fullWidth
          helperText={<>{formState.errors.first_name?.message}</>}
          label="First Name"
          name="first_name"
          onClear={() => resetField('first_name')}
          sx={{ marginBottom: '1rem' }}
        />
        <ControlledTextField
          clearable
          control={control}
          controllerProps={{ rules: lastNameRules }}
          defaultValue={formState.defaultValues.last_name || ''}
          error={Boolean(formState.errors.last_name?.message)}
          fullWidth
          helperText={<>{formState.errors.last_name?.message}</>}
          label="Last Name"
          name="last_name"
          onClear={() => resetField('last_name')}
          sx={{ marginBottom: '1rem' }}
        />
        <Controller
          control={control}
          defaultValue={''}
          name="grade_list_id"
          render={({ field: { ref: _omit, ...field } }) => (
            <Select
              error={Boolean(formState.errors.grade_list_id?.message)}
              helperText={formState.errors.grade_list_id?.message}
              label={'Grade'}
              options={GRADE_OPTIONS}
              sx={{ marginBottom: '1.25rem' }}
              {...field}
              onChange={(e) => field.onChange(e as ChangeEvent)}
            />
          )}
          rules={gradeRules}
        />
        {/* Error Feedback */}
        {isErrorFeedbackShown && (
          <Typography variant="body2">
            <b>An error has occured during the student creation.</b>
          </Typography>
        )}

        <Button sx={{ marginTop: 'auto' }} type="submit" variant="contained">
          Add Learner
        </Button>
        <Box display="flex" justifyContent="center" marginTop="1.5rem">
          <Link fontSize="14px" onClick={enableRoutingEffects}>
            {"I'm the only learner for now"}
          </Link>
        </Box>
      </StyledLearnerForm>
    </>
  );
}

export default WelcomeFirstLearnerForm;
