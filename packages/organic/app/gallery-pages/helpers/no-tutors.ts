import { TutorGalleryResult } from '../../types/tutor-gallery-result';

const noTutors = (tutorGallery: TutorGalleryResult) =>
  !tutorGallery?.tutor_ids_total || tutorGallery.tutor_ids_total === 0;

export default noTutors;
