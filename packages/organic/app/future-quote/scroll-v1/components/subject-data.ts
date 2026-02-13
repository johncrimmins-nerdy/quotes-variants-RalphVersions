export interface SubjectConfig {
  slug: string;
  name: string;
  headline: string;
  highlightText: string;
  subhead: string;
  benefits: string[];
  ctaText: string;
  stats: {
    improvement: string;
    improvementLabel: string;
    families: string;
    familiesLabel: string;
    qualification: string;
    qualificationLabel: string;
    extra: string;
    extraLabel: string;
  };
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
  faq: Array<{ question: string; answer: string }>;
  tutorShowcase: Array<{
    name: string;
    credential: string;
    school: string;
    stat: string;
    students: string;
    avgGain: string;
  }>;
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: "Instant Access To The World's",
    highlightText: 'Top SAT Experts',
    subhead:
      'Get a dedicated SAT specialist who diagnoses your child\'s exact gaps, builds a custom study plan, and delivers the accountability that self-study can\'t match.',
    benefits: [
      'Top 1% Vetted SAT-Scoring Tutors (1500+ Verified)',
      "Customized For Your Child's Goals, Dream Schools & Schedule",
      'Guaranteed Perfect Match, No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    stats: {
      improvement: '200+',
      improvementLabel: 'Avg Point Improvement',
      families: '12K+',
      familiesLabel: 'Families Helped',
      qualification: '1500+',
      qualificationLabel: 'Min Tutor SAT Score',
      extra: '$4.2M+',
      extraLabel: 'In Scholarships Won',
    },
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
      '200+ point improvement or your money back. We stand behind every tutor match with a no-risk guarantee.',
    faq: [
      {
        question: 'How are SAT tutors selected and vetted?',
        answer:
          'Every tutor must score in the top 1% on the SAT (1500+), hold a degree from a top-20 university, and pass our rigorous interview and teaching demonstration. Only 3% of applicants make it through.',
      },
      {
        question: 'What does a typical SAT tutoring session look like?',
        answer:
          'Sessions are 60 minutes, focused on your child\'s specific weak areas identified through diagnostic testing. Tutors use real College Board practice materials and adapt their approach based on ongoing performance data.',
      },
      {
        question: 'How do you match my child with the right SAT tutor?',
        answer:
          'We analyze your child\'s diagnostic scores, learning style, target schools, and schedule to find the ideal tutor. If the match isn\'t perfect, we\'ll switch tutors at no cost.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer:
          'No problem. We offer a free tutor switch at any time. Most families love their first match, but we want to make sure your child has the best possible experience.',
      },
      {
        question: 'How do you track progress in SAT prep?',
        answer:
          'Students take regular practice tests scored on the official scale. You\'ll receive progress reports showing section-by-section improvement, predicted score ranges, and tutor recommendations.',
      },
      {
        question: 'What do other parents say about SAT tutoring?',
        answer:
          'Our families report an average 200+ point improvement. 94% of parents say the investment was "absolutely worth it." Check our 11,500+ reviews with an average 4.9/5 rating.',
      },
    ],
    tutorShowcase: [
      { name: 'Sarah M.', credential: 'MIT • Stanford MBA', school: 'MIT', stat: '1590 SAT', students: '127', avgGain: '+210' },
      { name: 'David K.', credential: 'Harvard • M.Ed', school: 'Harvard', stat: '1580 SAT', students: '98', avgGain: '+195' },
      { name: 'Emily R.', credential: 'Yale • Princeton PhD', school: 'Yale', stat: '1570 SAT', students: '156', avgGain: '+225' },
      { name: 'Michael C.', credential: 'Stanford • Duke MBA', school: 'Stanford', stat: '1560 SAT', students: '83', avgGain: '+205' },
    ],
  },
  act: {
    slug: 'act',
    name: 'ACT Prep',
    headline: "Your Child's Perfect",
    highlightText: 'ACT Tutor Is One Click Away',
    subhead:
      'Get matched with an elite ACT specialist who knows exactly how to boost scores across all 4 sections with proven strategies.',
    benefits: [
      'Top 1% ACT-Scoring Tutors (32+ Verified)',
      'All 4 Sections: English, Math, Reading & Science',
      'Guaranteed Score Improvement, No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    stats: {
      improvement: '5+',
      improvementLabel: 'Avg Point Improvement',
      families: '8K+',
      familiesLabel: 'Families Helped',
      qualification: '32+',
      qualificationLabel: 'Min Tutor ACT Score',
      extra: '$3.1M+',
      extraLabel: 'In Scholarships Won',
    },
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
      '5+ point composite improvement or your money back. We guarantee results for every student.',
    faq: [
      {
        question: 'How are ACT tutors selected and vetted?',
        answer:
          'Every tutor must score 32+ on the ACT, demonstrate mastery across all 4 sections, and pass our teaching evaluation. Only top performers make it through our selection process.',
      },
      {
        question: 'What does a typical ACT tutoring session look like?',
        answer:
          'Sessions focus on your child\'s weakest sections identified through full-length diagnostic tests. Tutors teach proven timing strategies and content mastery for English, Math, Reading, and Science.',
      },
      {
        question: 'How do you match my child with the right ACT tutor?',
        answer:
          'We analyze diagnostic scores across all 4 sections, learning style preferences, and target schools to find the best match. Free tutor switching if needed.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer:
          'Switch tutors at any time for free. We want every student to have the best possible ACT prep experience.',
      },
      {
        question: 'How do you track progress in ACT prep?',
        answer:
          'Regular full-length practice ACTs with detailed section analysis. You\'ll see composite and section-level progress tracked over time.',
      },
      {
        question: 'What do other parents say about ACT tutoring?',
        answer:
          'Families report an average 5+ point composite improvement. Most students see measurable progress within the first 3-4 sessions.',
      },
    ],
    tutorShowcase: [
      { name: 'James L.', credential: 'Northwestern • Chicago MBA', school: 'Northwestern', stat: '35 ACT', students: '94', avgGain: '+6' },
      { name: 'Anna S.', credential: 'Duke • M.Ed', school: 'Duke', stat: '34 ACT', students: '112', avgGain: '+5' },
      { name: 'Robert T.', credential: 'UVA • Michigan PhD', school: 'UVA', stat: '36 ACT', students: '78', avgGain: '+7' },
      { name: 'Lisa W.', credential: 'Vanderbilt • Emory MA', school: 'Vanderbilt', stat: '35 ACT', students: '105', avgGain: '+5' },
    ],
  },
  chem: {
    slug: 'chem',
    name: 'Chemistry',
    headline: 'Expert Chemistry Tutors',
    highlightText: 'Who Make It Click',
    subhead:
      'Connect with a chemistry specialist who breaks down complex concepts into clear, understandable steps and builds real confidence.',
    benefits: [
      'Vetted Chemistry Experts With Advanced Degrees',
      'AP Chemistry, Honors & General Chemistry Coverage',
      'Grade Improvement Guarantee, No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    stats: {
      improvement: '1.5+',
      improvementLabel: 'Avg GPA Improvement',
      families: '5K+',
      familiesLabel: 'Students Helped',
      qualification: '4/5',
      qualificationLabel: 'Avg AP Score',
      extra: '95%',
      extraLabel: 'Satisfaction Rate',
    },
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
      'See meaningful grade improvement or your money back. We guarantee your child will make progress.',
    faq: [
      {
        question: 'How are Chemistry tutors selected and vetted?',
        answer:
          'Our chemistry tutors hold advanced degrees in Chemistry or related fields, have scored 5 on the AP Chemistry exam, and demonstrate exceptional teaching ability through our evaluation process.',
      },
      {
        question: 'What does a typical Chemistry tutoring session look like?',
        answer:
          'Sessions are tailored to your child\'s current coursework. Tutors work through problem sets, lab concepts, and exam prep, focusing on building genuine understanding rather than memorization.',
      },
      {
        question: 'How do you match my child with the right Chemistry tutor?',
        answer:
          'We consider your child\'s course level (AP, Honors, or General), learning style, specific areas of difficulty, and schedule to find the perfect tutor match.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer:
          'Free tutor switch at any time. Chemistry concepts build on each other, so having the right tutor who explains things in a way your child understands is critical.',
      },
      {
        question: 'How do you track progress in Chemistry?',
        answer:
          'We monitor quiz and test grades, homework completion, and conceptual understanding. You\'ll receive regular updates on your child\'s progress and areas still needing attention.',
      },
      {
        question: 'What do other parents say about Chemistry tutoring?',
        answer:
          'Students average a 1.5+ GPA improvement in Chemistry. Parents frequently report their child going from dreading chemistry to actually enjoying the subject.',
      },
    ],
    tutorShowcase: [
      { name: 'Dr. Rachel K.', credential: 'Caltech • MIT PhD', school: 'Caltech', stat: '5 AP Chem', students: '67', avgGain: '+1.8 GPA' },
      { name: 'Kevin M.', credential: 'UC Berkeley • PhD', school: 'Berkeley', stat: '5 AP Chem', students: '89', avgGain: '+1.5 GPA' },
      { name: 'Dr. Priya S.', credential: 'Stanford • Research', school: 'Stanford', stat: '5 AP Chem', students: '54', avgGain: '+1.7 GPA' },
      { name: 'Andrew H.', credential: 'Georgia Tech • M.S.', school: 'GA Tech', stat: '5 AP Chem', students: '73', avgGain: '+1.4 GPA' },
    ],
  },
  calc: {
    slug: 'calc',
    name: 'Calculus',
    headline: 'Master Calculus With a',
    highlightText: 'Tutor Who Gets It',
    subhead:
      'Get matched with a calculus expert who makes derivatives, integrals, and theorems finally make sense — and builds lasting math confidence.',
    benefits: [
      'Expert Math Tutors With Engineering & Math Degrees',
      'AP Calculus AB, BC & College-Level Coverage',
      'Grade Improvement Guarantee, No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    stats: {
      improvement: '1.5+',
      improvementLabel: 'Avg GPA Improvement',
      families: '6K+',
      familiesLabel: 'Students Helped',
      qualification: '4/5',
      qualificationLabel: 'Avg AP Score',
      extra: '95%',
      extraLabel: 'Satisfaction Rate',
    },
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
      'See meaningful grade improvement or your money back. Calculus confidence is within reach.',
    faq: [
      {
        question: 'How are Calculus tutors selected and vetted?',
        answer:
          'Every calculus tutor holds a degree in Mathematics, Engineering, or a related field, has scored 5 on AP Calculus, and passes our rigorous teaching evaluation.',
      },
      {
        question: 'What does a typical Calculus tutoring session look like?',
        answer:
          'Sessions focus on your child\'s current topics — whether it\'s limits, derivatives, integrals, or series. Tutors work through problems step-by-step and build conceptual understanding.',
      },
      {
        question: 'How do you match my child with the right Calculus tutor?',
        answer:
          'We match based on course level (AB vs BC), specific topics of difficulty, learning style, and schedule. If the match isn\'t right, we\'ll switch for free.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer:
          'Switch tutors at any time for free. Math builds on itself, so finding a tutor who matches your child\'s learning style is essential.',
      },
      {
        question: 'How do you track progress in Calculus?',
        answer:
          'We track test and quiz grades, problem-solving accuracy, and AP exam readiness. Regular progress reports keep you informed on exactly where your child stands.',
      },
      {
        question: 'What do other parents say about Calculus tutoring?',
        answer:
          'Students average a 1.5+ GPA improvement. Many parents report their child going from failing to thriving in calculus within a few weeks of starting.',
      },
    ],
    tutorShowcase: [
      { name: 'Prof. Alex T.', credential: 'Princeton • MIT MS', school: 'Princeton', stat: '5 AP Calc', students: '91', avgGain: '+1.6 GPA' },
      { name: 'Maria G.', credential: 'Stanford • PhD Math', school: 'Stanford', stat: '5 AP Calc', students: '76', avgGain: '+1.5 GPA' },
      { name: 'Dr. Chen W.', credential: 'MIT • Carnegie Mellon', school: 'MIT', stat: '5 AP Calc', students: '103', avgGain: '+1.7 GPA' },
      { name: 'Jordan B.', credential: 'Georgia Tech • M.S.', school: 'GA Tech', stat: '5 AP Calc', students: '68', avgGain: '+1.4 GPA' },
    ],
  },
  reading: {
    slug: 'reading',
    name: 'Reading',
    headline: 'Build Reading Skills',
    highlightText: 'That Last a Lifetime',
    subhead:
      'Connect with a reading specialist who builds comprehension, vocabulary, and a genuine love of reading — skills that power success in every subject.',
    benefits: [
      'Certified Reading Specialists & ELA Experts',
      'Comprehension, Vocabulary & Critical Analysis',
      'Reading Improvement Guarantee, No-Risk Trial',
    ],
    ctaText: 'Get Your Free Quote',
    stats: {
      improvement: '2+',
      improvementLabel: 'Grade Level Improvement',
      families: '4K+',
      familiesLabel: 'Students Helped',
      qualification: '100%',
      qualificationLabel: 'Certified Specialists',
      extra: '95%',
      extraLabel: 'Satisfaction Rate',
    },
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
      'See measurable reading improvement or your money back. Every child can become a confident reader.',
    faq: [
      {
        question: 'How are Reading tutors selected and vetted?',
        answer:
          'All reading tutors hold education degrees with specializations in literacy or ELA. Many are certified reading specialists with years of classroom and 1:1 teaching experience.',
      },
      {
        question: 'What does a typical Reading tutoring session look like?',
        answer:
          'Sessions blend guided reading, vocabulary building, comprehension exercises, and discussion. Tutors select materials matched to your child\'s interests and reading level to keep engagement high.',
      },
      {
        question: 'How do you match my child with the right Reading tutor?',
        answer:
          'We assess reading level, specific challenges (fluency, comprehension, vocabulary), learning preferences, and interests to find the right specialist for your child.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer:
          'Switch tutors for free at any time. Reading is personal — the right tutor can turn a reluctant reader into an eager one.',
      },
      {
        question: 'How do you track progress in Reading?',
        answer:
          'We use grade-level assessments, fluency checks, and comprehension benchmarks. You\'ll receive regular progress updates showing measurable reading level improvements.',
      },
      {
        question: 'What do other parents say about Reading tutoring?',
        answer:
          'Students average a 2+ grade level improvement in reading. Parents report their children not only reading better, but actually choosing to read for fun.',
      },
    ],
    tutorShowcase: [
      { name: 'Ms. Jennifer A.', credential: 'Columbia • M.Ed Reading', school: 'Columbia', stat: 'Certified', students: '142', avgGain: '+2.1 Levels' },
      { name: 'Sarah P.', credential: 'UVA • Literacy Ed', school: 'UVA', stat: 'Certified', students: '118', avgGain: '+1.9 Levels' },
      { name: 'Dr. Michelle L.', credential: 'NYU • PhD Education', school: 'NYU', stat: 'Certified', students: '96', avgGain: '+2.3 Levels' },
      { name: 'Karen W.', credential: 'Vanderbilt • M.Ed', school: 'Vanderbilt', stat: 'Certified', students: '87', avgGain: '+1.8 Levels' },
    ],
  },
};

export function getSubjectConfig(slug: string): SubjectConfig | undefined {
  return subjects[slug];
}

export function getAllSubjectSlugs(): string[] {
  return Object.keys(subjects);
}

export default subjects;
