import { useDomTracking } from '@nrdy-marketing-engine/tracking';
import clsx from 'clsx';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InputFieldData, InputStateProps } from '../../@types/input-field-data';
import CheckmarkIcon from '../checkmark';
import { getCountryCodesFromSlug } from './country-config';
import InputLabel from './input-label';
import InputValidation from './input-validation';

import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import * as styles from './phone-number-input-extended.css';

interface PhoneNumberInputProps extends InputStateProps, InputFieldData {
  type: 'phone_number';
}

/**
 * A component for rendering an input to collect the user's phone number, using the
 * `react-international-phone` component plugin.
 *
 * This component is loaded dynamically from `PhoneNumberInput` in order not to
 * impact the startup time of the app.
 */
function PhoneNumberInputExtended({
  type,
  name,
  text,
  required,
  validationErrors,
  value,
  onInput,
  onNext,
  autoFocus,
  loading,
}: PhoneNumberInputProps) {
  /* State to check if the value was passed as a prop */
  const [showIconBecauseOfValue, setShowIconBecauseOfValue] = useState(false);

  const { slug } = useParams();

  const { defaultCountry, listCountryCodes } = useMemo(() => {
    return getCountryCodesFromSlug(slug);
  }, [slug]);

  useEffect(() => {
    /* If the value is set on the first render and there are no validation errors, 
    it means that I was previously set and validated, 
    then show the checkmark icon. */
    setShowIconBecauseOfValue(Boolean(value));
  }, []);

  // If the user presses Enter, attempt to move to the next input
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        onNext();
      }
    },
    [onNext]
  );

  const blurTrackable = useDomTracking('blur');
  // Override the text content for tracking, otherwise it captures all the country names
  const clickTrackable = useDomTracking('click', { textContent: text || 'Phone Number *' });

  /* Show the greenmark icon if
  - the input is loading and there are no validation errors, it means that the input was validated
  - the value was passed as a prop, it means that it was validated before */
  const showIcon = (loading && !validationErrors?.length) || showIconBecauseOfValue;

  /* Hide the country selector if the list of countries to pass to the phone component is less than 2 */
  const hideCountrySelector = listCountryCodes?.length < 2;

  // TODO: The property names should come from NSP, at the moment only phone_number comes from it
  const onChange = (phone: string, { country }) => {
    onInput({
      phone_number: phone,
      country_code: country?.iso2?.toUpperCase(),
    });
  };

  return (
    <div className="flex flex-col md:block">
      <InputLabel
        className="flex flex-col-reverse"
        name={name}
        ref={clickTrackable}
        required={required}
        text={text || 'Phone Number'}
        type={type}
      >
        <div className="flex flex-row">
          <PhoneInput
            autoFocus={autoFocus}
            className={clsx(styles.phoneComponent, hideCountrySelector && 'hide-country-selector')}
            countries={listCountryCodes}
            defaultCountry={defaultCountry}
            disableDialCodeAndPrefix={hideCountrySelector}
            inputClassName="border-none"
            inputProps={{
              id: `${type}_input_${name || type}`,
              className: `${styles.phoneInput}`,
              name: name || type,
              onKeyDown: handleKeyDown,
            }}
            name={name || type}
            onChange={onChange}
            ref={blurTrackable}
            value={(value || '') as string}
          />
          <CheckmarkIcon showIcon={showIcon} />
        </div>
      </InputLabel>
      <InputValidation validationErrors={validationErrors} />
    </div>
  );
}

export default PhoneNumberInputExtended;
