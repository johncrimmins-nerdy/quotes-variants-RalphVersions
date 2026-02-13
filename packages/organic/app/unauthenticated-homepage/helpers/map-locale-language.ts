function mapLocaleLanguage(locale: string) {
  return { ca: 'en_CA', 'ca/fr': 'fr_CA', gb: 'en_GB' }[locale] || '';
}

export default mapLocaleLanguage;
