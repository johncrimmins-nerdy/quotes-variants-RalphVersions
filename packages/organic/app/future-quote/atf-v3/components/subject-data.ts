export interface SubjectConfig {
  slug: string;
  name: string;
  headline: string;
  highlightText: string;
  subhead: string;
  benefits: string[];
  ctaText: string;
  tutor: {
    name: string;
    credential: string;
    school: string;
    stat: string;
    statLabel: string;
  };
  student: {
    name: string;
    scoreBefore: string;
    scoreAfter: string;
    improvement: string;
    achievement: string;
  };
  guarantee: string;
  guaranteeDetail: string;
  // ATF v3 - Diagnostic Match compact fields
  diagnosticScore: string;
  diagnosticLabel: string;
  diagnosticSteps: { text: string; status: 'complete' | 'active' | 'matched' }[];
  // ATF v3 - College Logos compact
  collegeLogosLabel: string;
  // ATF v3 - Quick Quote CTA fields
  quickQuoteCta: {
    headline: string;
    subtext: string;
    buttonText: string;
    urgencyText: string;
  };
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: 'Your Perfect',
    highlightText: 'SAT Tutor Match',
    subhead:
      'AI-powered diagnostic finds your gaps. We match you with a top 1% SAT expert who closes them.',
    benefits: [
      'Top 1% Vetted SAT Tutors (1500+ Verified)',
      'AI-Powered Diagnostic & Custom Study Plan',
      'Guaranteed 200+ Point Improvement',
    ],
    ctaText: 'Get Your Free Quote',
    tutor: {
      name: 'Sarah M.',
      credential: 'Top 1% SAT Expert',
      school: 'MIT • Stanford MBA',
      stat: '1590',
      statLabel: 'SAT Score',
    },
    student: {
      name: 'Emma T.',
      scoreBefore: '1210',
      scoreAfter: '1450',
      improvement: '+240',
      achievement: 'Dream School: UT Austin',
    },
    guarantee: 'Score Improvement Guarantee',
    guaranteeDetail: '200+ point improvement or your money back.',
    diagnosticScore: '1210',
    diagnosticLabel: 'Current Score',
    diagnosticSteps: [
      { text: 'Baseline calculated', status: 'complete' },
      { text: 'Strengths identified', status: 'complete' },
      { text: 'Target confirmed', status: 'complete' },
      { text: 'Tutor matched', status: 'matched' },
      { text: 'Building study plan...', status: 'active' },
    ],
    collegeLogosLabel: 'Our students have been accepted to',
    quickQuoteCta: {
      headline: 'Get Your Quote in 60 Seconds',
      subtext: 'Join 11,500+ families who improved SAT scores by 200+ points',
      buttonText: 'Get My Free SAT Quote',
      urgencyText: 'Limited spots — Spring tutors filling fast',
    },
  },
  act: {
    slug: 'act',
    name: 'ACT Prep',
    headline: "Your Child's",
    highlightText: 'ACT Expert Match',
    subhead:
      'Diagnostic assessment pinpoints weaknesses across all 4 sections. Your matched tutor delivers 5+ point gains.',
    benefits: [
      'Top 1% ACT Tutors (32+ Verified Score)',
      'All 4 Sections: English, Math, Reading & Science',
      'Guaranteed Score Improvement — No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    tutor: {
      name: 'James L.',
      credential: 'Top 1% ACT Expert',
      school: 'Northwestern • Chicago MBA',
      stat: '35',
      statLabel: 'ACT Score',
    },
    student: {
      name: 'Maya P.',
      scoreBefore: '24',
      scoreAfter: '32',
      improvement: '+8',
      achievement: 'UNC Chapel Hill',
    },
    guarantee: 'Score Improvement Guarantee',
    guaranteeDetail: '5+ point composite improvement or your money back.',
    diagnosticScore: '24',
    diagnosticLabel: 'Composite Score',
    diagnosticSteps: [
      { text: 'Baseline calculated', status: 'complete' },
      { text: 'Section gaps identified', status: 'complete' },
      { text: 'Target confirmed', status: 'complete' },
      { text: 'Tutor matched', status: 'matched' },
      { text: 'Building prep plan...', status: 'active' },
    ],
    collegeLogosLabel: 'Our students have been accepted to',
    quickQuoteCta: {
      headline: 'Get Your Quote in 60 Seconds',
      subtext: 'Join 8,200+ families who improved ACT scores by 5+ points',
      buttonText: 'Get My Free ACT Quote',
      urgencyText: 'Limited spots — Spring tutors filling fast',
    },
  },
  chem: {
    slug: 'chem',
    name: 'Chemistry',
    headline: 'Your Expert',
    highlightText: 'Chemistry Tutor',
    subhead:
      'Diagnostic assessment finds your gaps in reactions, stoichiometry, and more. Your tutor makes it click.',
    benefits: [
      'Vetted Chemistry Experts With Advanced Degrees',
      'AP, Honors & General Chemistry Coverage',
      'Grade Improvement Guarantee — No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    tutor: {
      name: 'Dr. Rachel K.',
      credential: 'Chemistry Expert',
      school: 'Caltech • MIT PhD',
      stat: '5',
      statLabel: 'AP Chem Score',
    },
    student: {
      name: 'Sophia L.',
      scoreBefore: 'C+',
      scoreAfter: 'A-',
      improvement: '+2 Grades',
      achievement: 'AP Chemistry Score: 5',
    },
    guarantee: 'Grade Improvement Guarantee',
    guaranteeDetail: 'See meaningful grade improvement or your money back.',
    diagnosticScore: 'C+',
    diagnosticLabel: 'Current Grade',
    diagnosticSteps: [
      { text: 'Knowledge assessed', status: 'complete' },
      { text: 'Gap areas identified', status: 'complete' },
      { text: 'Goals confirmed', status: 'complete' },
      { text: 'Tutor matched', status: 'matched' },
      { text: 'Building study plan...', status: 'active' },
    ],
    collegeLogosLabel: 'Our tutors come from top programs at',
    quickQuoteCta: {
      headline: 'Get Your Quote in 60 Seconds',
      subtext: 'Join 5,400+ families who went from struggling to straight A\'s',
      buttonText: 'Get My Free Chemistry Quote',
      urgencyText: 'Limited spots — Midterm prep tutors in demand',
    },
  },
  calc: {
    slug: 'calc',
    name: 'Calculus',
    headline: 'Your Perfect',
    highlightText: 'Calculus Tutor',
    subhead:
      'Diagnostic finds your gaps in derivatives, integrals, and theorems. Your expert tutor makes it all make sense.',
    benefits: [
      'Expert Math Tutors With Engineering & Math Degrees',
      'AP Calculus AB, BC & College-Level Coverage',
      'Grade Improvement Guarantee — No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    tutor: {
      name: 'Prof. Alex T.',
      credential: 'Calculus Expert',
      school: 'Princeton • MIT MS',
      stat: '5',
      statLabel: 'AP Calc Score',
    },
    student: {
      name: 'Ryan M.',
      scoreBefore: 'D+',
      scoreAfter: 'B+',
      improvement: '+3 Grades',
      achievement: 'AP Calculus BC Score: 5',
    },
    guarantee: 'Grade Improvement Guarantee',
    guaranteeDetail: 'See meaningful grade improvement or your money back.',
    diagnosticScore: 'D+',
    diagnosticLabel: 'Current Grade',
    diagnosticSteps: [
      { text: 'Assessment complete', status: 'complete' },
      { text: 'Weak areas identified', status: 'complete' },
      { text: 'Goals confirmed', status: 'complete' },
      { text: 'Tutor matched', status: 'matched' },
      { text: 'Building study plan...', status: 'active' },
    ],
    collegeLogosLabel: 'Our tutors come from top programs at',
    quickQuoteCta: {
      headline: 'Get Your Quote in 60 Seconds',
      subtext: 'Join 4,800+ families who turned D\'s into A\'s in calculus',
      buttonText: 'Get My Free Calculus Quote',
      urgencyText: 'Limited spots — Final exam tutors in demand',
    },
  },
  reading: {
    slug: 'reading',
    name: 'Reading',
    headline: 'Your Expert',
    highlightText: 'Reading Specialist',
    subhead:
      'Assessment identifies reading level gaps. Your specialist builds comprehension and a love of reading.',
    benefits: [
      'Certified Reading Specialists & ELA Experts',
      'Comprehension, Vocabulary & Critical Analysis',
      'Reading Improvement Guarantee — No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    tutor: {
      name: 'Ms. Jennifer A.',
      credential: 'Reading Specialist',
      school: 'Columbia • M.Ed Reading',
      stat: 'Certified',
      statLabel: 'Reading Specialist',
    },
    student: {
      name: 'Emma K.',
      scoreBefore: '3rd Grade',
      scoreAfter: '5th Grade',
      improvement: '+2 Levels',
      achievement: 'Reading Level: Above Grade',
    },
    guarantee: 'Reading Improvement Guarantee',
    guaranteeDetail: 'See measurable reading improvement or your money back.',
    diagnosticScore: '3.2',
    diagnosticLabel: 'Reading Level',
    diagnosticSteps: [
      { text: 'Reading level assessed', status: 'complete' },
      { text: 'Skill gaps identified', status: 'complete' },
      { text: 'Goals confirmed', status: 'complete' },
      { text: 'Specialist matched', status: 'matched' },
      { text: 'Building reading plan...', status: 'active' },
    ],
    collegeLogosLabel: 'Trusted by families nationwide at schools like',
    quickQuoteCta: {
      headline: 'Get Your Quote in 60 Seconds',
      subtext: 'Join 6,100+ families who boosted reading levels by 2+ grades',
      buttonText: 'Get My Free Reading Quote',
      urgencyText: 'Limited spots — Reading specialists in high demand',
    },
  },
};

export function getSubjectConfig(slug: string): SubjectConfig | undefined {
  return subjects[slug];
}

export function getAllSubjectSlugs(): string[] {
  return Object.keys(subjects);
}

export default subjects;
