import { Meta } from '@storybook/react';
import TutorCard from '.';

export default {
  title: 'Tutor Card',
  component: TutorCard,
} as Meta;

const testTutor = {
  bio: 'I began tutoring in high school, and have since continued enjoyed helping my peers to see a puzzle in a new light. From four summers as a leadership camp counselor, I have gained confidence working one-on-one with tutors.',
  name: 'Jaemie',
  location: 'Cincinnati',
  degrees: [
    '<a class="gallery_link" href="/tutors-from-columbia_university_in_the_city_of_new_york">Columbia University in the City of New York</a> - Bachelor in Arts, History',
    '<a class="gallery_link" href="/tutors-from-northwestern_university">Northwestern University</a> - Masters, Elementary Education',
  ],
  tutorBioLink: '#',
  bottomButtonLink: '#',
  tutorImage:
    'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
};

export const Default = () => (
  <div style={{ padding: '10px', backgroundColor: '#eee' }}>
    <TutorCard
      bio={testTutor.bio}
      education={testTutor.degrees}
      location={testTutor.location}
      name={testTutor.name}
      tutorBioLink={testTutor.tutorBioLink}
      tutorImage={testTutor.tutorImage}
    />
  </div>
);
