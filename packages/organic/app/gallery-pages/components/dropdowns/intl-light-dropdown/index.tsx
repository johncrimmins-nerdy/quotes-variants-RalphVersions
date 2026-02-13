import Dropdowns from '..';
import EN_LOCATION_ID_SUBJECT_SET from '../data/location-subject-relation';

const IntlLightDropdown = ({ localeId, subject }: { localeId: number; subject: string }) => {
  return (
    <Dropdowns
      localeId={localeId}
      locationIdSubjectSet={EN_LOCATION_ID_SUBJECT_SET}
      subject={subject}
    />
  );
};

export default IntlLightDropdown;
