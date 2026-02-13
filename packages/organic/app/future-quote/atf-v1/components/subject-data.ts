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
  guaranteeBadges: Array<{
    title: string;
    description: string;
  }>;
  formPlaceholders: {
    name: string;
    email: string;
    phone: string;
  };
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: "Find Your Child's Perfect",
    highlightText: 'SAT Tutor Match',
    subhead:
      'Get matched with a top 1% SAT expert. 200+ avg point improvement. Guaranteed results.',
    benefits: [
      'Top 1% Vetted SAT Tutors (1500+ Verified)',
      'Custom Study Plan For Your Goals & Dream Schools',
      'Guaranteed Results — No-Risk Trial',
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
    guaranteeDetail:
      '200+ point improvement or your money back.',
    guaranteeBadges: [
      {
        title: 'Score Improvement Guarantee',
        description:
          'Complete the program and improve your SAT score — or get a full refund. We stand behind every match.',
      },
      {
        title: 'Perfect Tutor Match Guarantee',
        description:
          "Not happy with your tutor? We'll rematch you with someone new — no questions asked.",
      },
    ],
    formPlaceholders: {
      name: "Your child's name",
      email: 'Your email address',
      phone: 'Phone number',
    },
  },
  act: {
    slug: 'act',
    name: 'ACT Prep',
    headline: "Your Child's Perfect",
    highlightText: 'ACT Tutor Awaits',
    subhead:
      'Elite ACT specialists who boost scores across all 4 sections. 5+ avg point improvement.',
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
    guaranteeDetail:
      '5+ point composite improvement or your money back.',
    guaranteeBadges: [
      {
        title: 'Score Improvement Guarantee',
        description:
          'Complete the program and improve your ACT composite — or get a full refund.',
      },
      {
        title: 'Perfect Tutor Match Guarantee',
        description:
          "Not the right fit? We'll rematch you for free — no questions asked.",
      },
    ],
    formPlaceholders: {
      name: "Your child's name",
      email: 'Your email address',
      phone: 'Phone number',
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
    guaranteeDetail:
      'See meaningful grade improvement or your money back.',
    guaranteeBadges: [
      {
        title: 'Grade Improvement Guarantee',
        description:
          'See real grade improvement in Chemistry — or get a full refund. We guarantee progress.',
      },
      {
        title: 'Perfect Tutor Match Guarantee',
        description:
          "Not the right chemistry (pun intended)? We'll rematch you for free.",
      },
    ],
    formPlaceholders: {
      name: "Student's name",
      email: 'Your email address',
      phone: 'Phone number',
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
    guaranteeDetail:
      'See meaningful grade improvement or your money back.',
    guaranteeBadges: [
      {
        title: 'Grade Improvement Guarantee',
        description:
          'See real grade improvement in Calculus — or get a full refund.',
      },
      {
        title: 'Perfect Tutor Match Guarantee',
        description:
          "Tutor not the right fit? We'll rematch you for free — no questions asked.",
      },
    ],
    formPlaceholders: {
      name: "Student's name",
      email: 'Your email address',
      phone: 'Phone number',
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
    guaranteeDetail:
      'See measurable reading improvement or your money back.',
    guaranteeBadges: [
      {
        title: 'Reading Improvement Guarantee',
        description:
          'See measurable reading level improvement — or get a full refund.',
      },
      {
        title: 'Perfect Tutor Match Guarantee',
        description:
          "Not the right fit? We'll find a new reading specialist for free.",
      },
    ],
    formPlaceholders: {
      name: "Your child's name",
      email: 'Your email address',
      phone: 'Phone number',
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
