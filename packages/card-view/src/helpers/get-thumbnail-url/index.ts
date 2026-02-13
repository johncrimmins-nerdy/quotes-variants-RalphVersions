// https://github.com/varsitytutors/learning-discovery-ui/blob/master/packages/core/src/utilities/get-thumbnail-url/index.ts
import VTWA_GROUPS from '../../constants/vtwa-groups';

interface GetThumbnailUrlArgs {
  grade?: number;
  variation?: number;
}

const DEFAULT_GRADE = 21; // Maps to GRADE NOT SET

function getThumbnailUrl({ grade = DEFAULT_GRADE, variation = 1 }: GetThumbnailUrlArgs = {}) {
  /**
   * Thumbnail paths are built using the following format:
   * contentcard-general-general-<group>-thumbnail-<variation_number>.jpg
   * e.g.: contentcard-general-general-highschool-thumbnail-08.jpg
   */

  const baseURL = 'https://llt.imgix.net/uxp';
  const group = VTWA_GROUPS.get(grade);
  const n = (((variation - 1) % 20) + 1).toString().padStart(2, '0');
  const path = `contentcard-general-general-${group}-thumbnail-${n}.jpg`;

  return `${baseURL}/${path}?ar=16:9&fit=crop&w=312`;
}

export default getThumbnailUrl;
