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
  // ATF v2 - Experts Platform compact fields
  platformScore: string;
  platformScoreLabel: string;
  platformBreakdown: { label: string; score: string; detail: string };
  statusSteps: string[];
  // ATF v2 - Risk Banner fields
  riskBanner: {
    headline: string;
    points: string[];
  };
  // ATF v2 - Phone CTA fields
  phoneCta: {
    headline: string;
    subtext: string;
    phoneNumber: string;
    phoneDisplay: string;
  };
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: "Access The World's Top",
    highlightText: 'SAT Experts & Platform',
    subhead:
      'Get matched with a dedicated SAT specialist who diagnoses gaps, builds a custom study plan, and drives 200+ point improvements.',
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
      name: 'Jake T.',
      scoreBefore: '1180',
      scoreAfter: '1530',
      improvement: '+350',
      achievement: 'Vanderbilt + $45K Scholarship',
    },
    guarantee: 'Score Improvement Guarantee',
    guaranteeDetail: '200+ point improvement or your money back.',
    platformScore: '87%',
    platformScoreLabel: 'Readiness Score',
    platformBreakdown: {
      label: 'Math Section',
      score: '720/800',
      detail: 'Target: 780+',
    },
    statusSteps: [
      'Diagnostic Complete',
      'Study Plan Generated',
      'Matching Expert Tutor...',
    ],
    riskBanner: {
      headline: 'Zero Risk — 100% Satisfaction Guaranteed',
      points: [
        'No-risk trial session — love it or pay nothing',
        'Score improvement guarantee or full refund',
        'Switch tutors anytime, no questions asked',
      ],
    },
    phoneCta: {
      headline: 'Book Your Free Strategy Call',
      subtext:
        'Speak with a learning advisor who will assess your child\'s needs and match them with the perfect SAT tutor.',
      phoneNumber: 'tel:+18009876543',
      phoneDisplay: '(800) 987-6543',
    },
  },
  act: {
    slug: 'act',
    name: 'ACT Prep',
    headline: "Your Child's Perfect",
    highlightText: 'ACT Expert Awaits',
    subhead:
      'Elite ACT specialists who boost scores across all 4 sections. 5+ avg point composite improvement.',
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
      achievement: 'UNC Chapel Hill + Merit Scholarship',
    },
    guarantee: 'Score Improvement Guarantee',
    guaranteeDetail: '5+ point composite improvement or your money back.',
    platformScore: '72%',
    platformScoreLabel: 'Composite Readiness',
    platformBreakdown: {
      label: 'Science Section',
      score: '28/36',
      detail: 'Target: 33+',
    },
    statusSteps: [
      'Diagnostic Complete',
      'Study Plan Generated',
      'Matching Expert Tutor...',
    ],
    riskBanner: {
      headline: 'Zero Risk — 100% Satisfaction Guaranteed',
      points: [
        'No-risk trial session — love it or pay nothing',
        'Score improvement guarantee or full refund',
        'Switch tutors anytime, no questions asked',
      ],
    },
    phoneCta: {
      headline: 'Book Your Free Strategy Call',
      subtext:
        'Speak with a learning advisor who will build a custom ACT improvement plan for your child.',
      phoneNumber: 'tel:+18009876543',
      phoneDisplay: '(800) 987-6543',
    },
  },
  chem: {
    slug: 'chem',
    name: 'Chemistry',
    headline: 'Expert Chemistry Tutors',
    highlightText: 'Who Make It Click',
    subhead:
      'Connect with a chemistry specialist who breaks down complex concepts into clear, confident understanding.',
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
    platformScore: '64%',
    platformScoreLabel: 'Mastery Score',
    platformBreakdown: {
      label: 'Organic Chemistry',
      score: '78/100',
      detail: 'Target: 90+',
    },
    statusSteps: [
      'Assessment Complete',
      'Gap Analysis Generated',
      'Matching Expert Tutor...',
    ],
    riskBanner: {
      headline: 'Zero Risk — 100% Satisfaction Guaranteed',
      points: [
        'No-risk trial session — love it or pay nothing',
        'Grade improvement guarantee or full refund',
        'Switch tutors anytime, no questions asked',
      ],
    },
    phoneCta: {
      headline: 'Book Your Free Strategy Call',
      subtext:
        'Talk to a learning advisor who will match your child with the ideal chemistry tutor.',
      phoneNumber: 'tel:+18009876543',
      phoneDisplay: '(800) 987-6543',
    },
  },
  calc: {
    slug: 'calc',
    name: 'Calculus',
    headline: 'Master Calculus With a',
    highlightText: 'Tutor Who Gets It',
    subhead:
      'Get matched with a calculus expert who makes derivatives, integrals, and theorems finally make sense.',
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
    platformScore: '58%',
    platformScoreLabel: 'Mastery Score',
    platformBreakdown: {
      label: 'Integration',
      score: '65/100',
      detail: 'Target: 85+',
    },
    statusSteps: [
      'Assessment Complete',
      'Gap Analysis Generated',
      'Matching Expert Tutor...',
    ],
    riskBanner: {
      headline: 'Zero Risk — 100% Satisfaction Guaranteed',
      points: [
        'No-risk trial session — love it or pay nothing',
        'Grade improvement guarantee or full refund',
        'Switch tutors anytime, no questions asked',
      ],
    },
    phoneCta: {
      headline: 'Book Your Free Strategy Call',
      subtext:
        'Speak with a learning advisor who will find the perfect calculus tutor for your child.',
      phoneNumber: 'tel:+18009876543',
      phoneDisplay: '(800) 987-6543',
    },
  },
  reading: {
    slug: 'reading',
    name: 'Reading',
    headline: 'Build Reading Skills',
    highlightText: 'That Last a Lifetime',
    subhead:
      'Connect with a reading specialist who builds comprehension, vocabulary, and a genuine love of reading.',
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
    platformScore: '45%',
    platformScoreLabel: 'Reading Level Score',
    platformBreakdown: {
      label: 'Comprehension',
      score: '3.2/5.0',
      detail: 'Target: 5.0+',
    },
    statusSteps: [
      'Assessment Complete',
      'Reading Plan Generated',
      'Matching Reading Specialist...',
    ],
    riskBanner: {
      headline: 'Zero Risk — 100% Satisfaction Guaranteed',
      points: [
        'No-risk trial session — love it or pay nothing',
        'Reading improvement guarantee or full refund',
        'Switch tutors anytime, no questions asked',
      ],
    },
    phoneCta: {
      headline: 'Book Your Free Strategy Call',
      subtext:
        'Talk to a learning advisor who will find the perfect reading specialist for your child.',
      phoneNumber: 'tel:+18009876543',
      phoneDisplay: '(800) 987-6543',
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
