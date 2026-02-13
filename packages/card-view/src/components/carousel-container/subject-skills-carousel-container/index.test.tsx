import {
  LearnLabSubjectResult,
  SubjectSkill,
} from '@nrdy-marketing-engine/card-view/src/types/carousel-container';
import { render, screen } from '@testing-library/react';
import SubjectSkillsCarouselContainer from '.';

describe('SubjectSkillsCarouselContainer', () => {
  const skills: SubjectSkill[] = [
    {
      id: '1',
      name: 'Test Skill',
      skills: [
        { id: '2', name: 'Subskill 1' },
        { id: '2', name: 'Subskill 2' },
      ],
    },
  ];

  const subject: LearnLabSubjectResult = {
    aliases: [],
    grades: [],
    id: '2',
    subject_name: 'Test Subject',
  };

  it('renders a course carousel', () => {
    render(<SubjectSkillsCarouselContainer skills={skills} subject={subject} />);
    expect(screen.getAllByText('Test Subject').length).toBe(2); // title and first card
  });

  it('renders with custom links', () => {
    render(
      <SubjectSkillsCarouselContainer
        atoms={['title']}
        href="/item/%id%"
        skills={skills}
        subject={subject}
      />
    );
    expect(screen.getByRole('link', { name: /Test Skill/ })).toHaveAttribute('href', '/item/1');
  });

  it('renders skills total as an eyebrow', () => {
    render(
      <SubjectSkillsCarouselContainer
        atoms={['title', 'total_skills']}
        skills={skills}
        subject={subject}
      />
    );
    expect(screen.getByText('2 skills')).toBeInTheDocument();
    expect(screen.getByText('Test Skill')).toBeInTheDocument();
  });

  it('renders 3 skeleton carousel cards while waiting', () => {
    const { container } = render(<SubjectSkillsCarouselContainer skills={null} subject={null} />);
    expect(container.querySelectorAll('.swiper-slide')).toHaveLength(3);
  });
});
