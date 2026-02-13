const intlPrefixes = ['/ca/', '/gb/'];

function buildHomeItem(intlPrefixValue: string | undefined) {
  return {
    label: 'Home',
    url: intlPrefixValue ? intlPrefixValue.slice(0, -1) : '/',
  };
}

function buildSubjectItem(
  tutorGallery: any,
  subject: string,
  intlLightLocale?: string,
  intlPrefixValue?: string
) {
  let label = intlLightLocale
    ? `${tutorGallery.subject_display_name}`
    : `${tutorGallery.subject_display_name} Tutors`;

  if (intlLightLocale) {
    return { label: label, url: `/${subject}-tutors` };
  }

  return { label: label };
}

function buildBreadcrumbsArray(
  currentPath: string,
  tutorGallery: any,
  subject: string,
  intlLightLocale?: string,
  plainTextCity?: string
) {
  let breadCrumbsArray = [];

  if (!currentPath) {
    return breadCrumbsArray;
  }

  const intlPrefixValue = intlPrefixes.find((prefix) => currentPath.startsWith(prefix));

  const homeItem = buildHomeItem(intlPrefixValue);
  breadCrumbsArray.push(homeItem);
  breadCrumbsArray.push(buildSubjectItem(tutorGallery, subject, intlLightLocale, intlPrefixValue));

  if (intlLightLocale && plainTextCity) {
    breadCrumbsArray.push({
      label: `${plainTextCity} ${tutorGallery.subject_display_name} Tutors`,
    });
  }

  return breadCrumbsArray;
}

export { buildBreadcrumbsArray };
