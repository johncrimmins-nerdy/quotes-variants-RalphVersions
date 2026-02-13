import { upperFirst } from 'lodash';

const snakeCaseToTitlizedString = (inputString: string) => {
  if (!inputString.includes('_')) return upperFirst(inputString);
  const stringNameParts = inputString.split('_');
  const capitalizedStringNameParts = stringNameParts.map((part) => {
    if (part === 'and' || RegExp('^[^A-Za-z0-9]+$').test(part)) return part;
    return upperFirst(part);
  });
  return capitalizedStringNameParts.join(' ');
};

export default snakeCaseToTitlizedString;
