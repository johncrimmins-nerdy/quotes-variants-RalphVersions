import { fireEvent, render, waitFor } from '@testing-library/react';
import TutorCard from './index';

const testTutor = {
  bio: 'I began tutoring in high school, and have since continued enjoyed helping my peers to see a puzzle in a new light. From four summers as a leadership camp counselor, I have gained confidence working one-on-one with...',
  name: 'Jaemie',
  location: 'Cincinnati',
  education: [
    '<a class="gallery_link" href="/tutors-from-columbia_university_in_the_city_of_new_york">Columbia University in the City of New York</a> - Bachelor in Arts, History',
    '<a class="gallery_link" href="/tutors-from-northwestern_university">Northwestern University</a> - Masters, Elementary Education',
  ],
  tutorBioLink: '#',
  tutorImage:
    'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  currentSubject: 'Science',
  getStartedText: 'Get Started',
  testScores: [
    {
      test_name: 'ACT Composite',
      score: '31',
    },
    {
      test_name: 'ACT English',
      score: '32',
    },
    {
      test_name: 'ACT Reading',
      score: '35',
    },
  ],
  relatedSubjects: [
    {
      link_text: 'Calculus',
      path: '/calculus-tutors',
    },
    {
      link_text: 'Pre-Calculus',
      path: '/pre_calculus-tutors',
    },
    {
      link_text: 'Middle School Math',
      path: '/middle_school_math-tutors',
    },
    {
      link_text: 'Algebra',
      path: '/algebra-tutors',
    },
  ],
  subjectsLength: 122,
};

describe('TutorCard Component', () => {
  it('renders all elements of tutor card', async () => {
    const { getByText } = render(
      <TutorCard
        bio={testTutor.bio}
        currentSubject={testTutor.currentSubject}
        education={testTutor.education}
        location={testTutor.location}
        name={testTutor.name}
        relatedSubjects={testTutor.relatedSubjects}
        testScores={testTutor.testScores}
        tutorBioLink={testTutor.tutorBioLink}
        tutorImage={testTutor.tutorImage}
      />
    );
    expect(getByText('Jaemie')).toBeInTheDocument();
    expect(getByText(testTutor.bio)).toBeInTheDocument();
    expect(getByText('Certified Science tutor in Cincinnati')).toBeInTheDocument();
    expect(getByText('Columbia University in the City of New York')).toBeInTheDocument();
    expect(getByText('Get Started')).toBeInTheDocument();
    expect(getByText('Calculus')).toBeInTheDocument();
    expect(getByText('Pre-Calculus')).toBeInTheDocument();
    expect(getByText('Algebra')).toBeInTheDocument();
  });

  it('scrolls to top when get started button is clicked', async () => {
    window.scrollTo = jest.fn();

    const { getByText } = render(
      <TutorCard
        bio={testTutor.bio}
        currentSubject={testTutor.currentSubject}
        education={testTutor.education}
        location={testTutor.location}
        name={testTutor.name}
        relatedSubjects={testTutor.relatedSubjects}
        testScores={testTutor.testScores}
        tutorBioLink={testTutor.tutorBioLink}
        tutorImage={testTutor.tutorImage}
      />
    );
    fireEvent.click(getByText('Get Started'));
    await waitFor(() => expect(window.scrollTo).toBeCalled());
  });
});
