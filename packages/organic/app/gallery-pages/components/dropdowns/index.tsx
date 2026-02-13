import { useMemo } from 'react';

import * as sharedStyles from '../../shared.css';
import * as styles from './index.css';

import { createLocationIdSubjectString } from './data/location-subject-relation';
import DropdownMenu from './dropdown-menu';
import useDropdownMenus from './hooks/use-dropdown-menus';

export default function Dropdowns({
  hasLocaleSubmenu,
  localeId,
  locationIdSubjectSet,
  subject,
}: {
  hasLocaleSubmenu?: boolean;
  localeId?: number;
  locationIdSubjectSet?: Set<string>;
  subject: string;
}) {
  const isIntlLight = localeId !== undefined && locationIdSubjectSet !== undefined;

  const navActionItemFilter = useMemo(() => {
    if (isIntlLight) {
      return (subjectShortName) =>
        subjectShortName !== subject &&
        locationIdSubjectSet.has(createLocationIdSubjectString(localeId, subjectShortName));
    } else {
      return (subjectShortName) => subjectShortName !== subject;
    }
  }, [subject, localeId, locationIdSubjectSet, isIntlLight]);

  const { locationMenuItems, subjectMenuItems } = useDropdownMenus({
    navActionItemFilter,
    subject,
  });

  return (
    <div className={sharedStyles.graySection}>
      <div className="container-xl mt-6 mb-2">
        <div className={styles.menuBox} id="tutor-dropdowns">
          <DropdownMenu items={subjectMenuItems.items} title={subjectMenuItems.title} />
          {!isIntlLight && hasLocaleSubmenu && (
            <DropdownMenu items={locationMenuItems.items} title={locationMenuItems.title} />
          )}
        </div>
      </div>
    </div>
  );
}
