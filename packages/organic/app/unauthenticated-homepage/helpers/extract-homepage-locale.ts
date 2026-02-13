function extractHomepageLocale(path: string = '') {
  const regex = /\/?(ca\/fr|ca|gb)(\/|$)/;

  const match = path.match(regex);

  return match ? match[1] : '';
}

export default extractHomepageLocale;
