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
  // V2-specific fields
  platformScore: string;
  platformScoreLabel: string;
  platformBreakdown: { label: string; score: string; detail: string };
  statusSteps: string[];
  differentiator: {
    pillars: Array<{ title: string; description: string }>;
  };
  comparison: {
    varsity: Record<string, string>;
    competitors: Array<{
      name: string;
      values: Record<string, string>;
    }>;
  };
  results: Array<{
    name: string;
    before: string;
    after: string;
    gain: string;
    school: string;
  }>;
  valueFaq: Array<{ question: string; answer: string }>;
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: "Access To The World's",
    highlightText: 'Top SAT Experts & Platform',
    subhead:
      'Get matched with a dedicated SAT specialist who diagnoses gaps, builds a custom study plan, and uses our powerful platform to track every step of your child\'s score improvement journey.',
    benefits: [
      'Top 1% Vetted SAT-Scoring Tutors (1500+ Verified)',
      'AI-Powered Diagnostic & Personalized Study Plan',
      'Weekly Progress Reports & Parent Dashboard',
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
    platformScore: '1410',
    platformScoreLabel: 'Current Score',
    platformBreakdown: { label: 'Reading & Writing', score: '710', detail: '48/54 questions' },
    statusSteps: ['Calculating current baseline...', 'Confirming goal score and exam date...', 'Finalizing your study plan...'],
    differentiator: {
      pillars: [
        { title: '1:1 Expert Connection', description: 'Your child gets a dedicated SAT specialist — not a random tutor from a marketplace. Real accountability, real relationship, real results.' },
        { title: 'Diagnostic-Driven Prep', description: 'We pinpoint exactly where your child loses points and build a custom plan targeting those gaps. No wasted time on what they already know.' },
        { title: 'Science-Backed Methods', description: 'Our approach uses spaced repetition, active recall, and deliberate practice — the same techniques proven by cognitive science to maximize learning.' },
      ],
    },
    comparison: {
      varsity: {
        format: '1:1 Expert Tutoring',
        accountability: 'Weekly check-ins + parent reports',
        personalization: 'Fully custom diagnostic plan',
        guarantee: '200+ point guarantee',
        investment: 'From $60/hr',
        avgImprovement: '200+ points',
      },
      competitors: [
        {
          name: 'Kaplan',
          values: { format: 'Group classes', accountability: 'Self-paced', personalization: 'Standard curriculum', guarantee: 'Score increase or free repeat', investment: 'From $999', avgImprovement: '~100 points' },
        },
        {
          name: 'Princeton Review',
          values: { format: 'Group + some 1:1', accountability: 'Scheduled classes', personalization: 'Tiered packages', guarantee: 'Score improvement', investment: 'From $1,299', avgImprovement: '~120 points' },
        },
        {
          name: 'Self-Study',
          values: { format: 'Books / Apps', accountability: 'None', personalization: 'Generic', guarantee: 'None', investment: 'From $30', avgImprovement: '~40 points' },
        },
      ],
    },
    results: [
      { name: 'Jake T.', before: '1180', after: '1530', gain: '+350', school: 'Vanderbilt' },
      { name: 'Aisha R.', before: '1220', after: '1490', gain: '+270', school: 'UCLA' },
      { name: 'Marcus W.', before: '1100', after: '1420', gain: '+320', school: 'Georgia Tech' },
      { name: 'Priya S.', before: '1280', after: '1550', gain: '+270', school: 'Duke' },
      { name: 'Tyler K.', before: '1150', after: '1480', gain: '+330', school: 'Michigan' },
      { name: 'Emma L.', before: '1300', after: '1560', gain: '+260', school: 'Stanford' },
    ],
    valueFaq: [
      {
        question: 'How do I know this will actually work for SAT prep?',
        answer: 'Our average student improves 200+ points. Unlike self-study (73% quit rate) or group classes, 1:1 expert tutoring provides the accountability and personalization proven to drive real score gains. We back it with a money-back guarantee.',
      },
      {
        question: 'We already tried Khan Academy / prep books...',
        answer: 'Self-study works for some, but 73% of students quit before seeing real improvement. The difference is accountability and expert diagnosis — our tutors identify exactly which question types your child misses and why, then build targeted practice around those gaps.',
      },
      {
        question: 'Is this really worth the investment for SAT tutoring?',
        answer: 'Every 100 SAT points can be worth $10,000-$20,000/year in merit aid. A 200+ point improvement could mean $40K-$80K in scholarships over 4 years. Our tutoring typically pays for itself 10x-20x over.',
      },
      {
        question: 'My child already has a tutor who isn\'t getting results...',
        answer: 'Not all tutoring is equal. Our tutors score in the top 1% (1500+), use diagnostic data to target weak areas, and are held accountable for your child\'s progress with regular score benchmarks. If they\'re not the right fit, we switch for free.',
      },
      {
        question: 'What if my child doesn\'t improve on the SAT?',
        answer: 'We guarantee a 200+ point improvement or your money back. Period. We\'ve helped 12,000+ families and maintain a 94% parent satisfaction rate because our system works.',
      },
      {
        question: 'How quickly will we see SAT score improvement?',
        answer: 'Most students see measurable improvement within 6-8 weeks. We start with a diagnostic, match within 72 hours, and your child could be in their first session this week. Intensive schedules available for upcoming test dates.',
      },
    ],
  },
  act: {
    slug: 'act',
    name: 'ACT Prep',
    headline: "Your Child's Perfect",
    highlightText: 'ACT Tutor & Platform',
    subhead:
      'Get matched with an elite ACT specialist who diagnoses weaknesses across all 4 sections and uses our tracking platform to accelerate improvement.',
    benefits: [
      'Top 1% ACT-Scoring Tutors (32+ Verified)',
      'All 4 Sections: English, Math, Reading & Science',
      'Real-Time Progress Tracking & Parent Updates',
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
        answer: 'Every tutor must score 32+ on the ACT, demonstrate mastery across all 4 sections, and pass our teaching evaluation. Only top performers make it through our selection process.',
      },
      {
        question: 'What does a typical ACT tutoring session look like?',
        answer: 'Sessions focus on your child\'s weakest sections identified through full-length diagnostic tests. Tutors teach proven timing strategies and content mastery for English, Math, Reading, and Science.',
      },
      {
        question: 'How do you match my child with the right ACT tutor?',
        answer: 'We analyze diagnostic scores across all 4 sections, learning style preferences, and target schools to find the best match. Free tutor switching if needed.',
      },
      {
        question: "What if the tutor isn't a good fit?",
        answer: 'Switch tutors at any time for free. We want every student to have the best possible ACT prep experience.',
      },
      {
        question: 'How do you track progress in ACT prep?',
        answer: 'Regular full-length practice ACTs with detailed section analysis. You\'ll see composite and section-level progress tracked over time.',
      },
      {
        question: 'What do other parents say about ACT tutoring?',
        answer: 'Families report an average 5+ point composite improvement. Most students see measurable progress within the first 3-4 sessions.',
      },
    ],
    tutorShowcase: [
      { name: 'James L.', credential: 'Northwestern • Chicago MBA', school: 'Northwestern', stat: '35 ACT', students: '94', avgGain: '+6' },
      { name: 'Anna S.', credential: 'Duke • M.Ed', school: 'Duke', stat: '34 ACT', students: '112', avgGain: '+5' },
      { name: 'Robert T.', credential: 'UVA • Michigan PhD', school: 'UVA', stat: '36 ACT', students: '78', avgGain: '+7' },
      { name: 'Lisa W.', credential: 'Vanderbilt • Emory MA', school: 'Vanderbilt', stat: '35 ACT', students: '105', avgGain: '+5' },
    ],
    platformScore: '28',
    platformScoreLabel: 'Current Composite',
    platformBreakdown: { label: 'Math Section', score: '26', detail: '42/60 questions' },
    statusSteps: ['Analyzing section scores...', 'Identifying timing gaps...', 'Building your study plan...'],
    differentiator: {
      pillars: [
        { title: '1:1 Expert Connection', description: 'A dedicated ACT specialist who knows every section, every timing trick, and every content trap. Real mentorship, not generic advice.' },
        { title: 'Section-by-Section Diagnosis', description: 'We break down performance across English, Math, Reading, and Science to find exactly where your child loses points — then target those areas.' },
        { title: 'Proven Timing Strategies', description: 'The ACT is as much about speed as knowledge. Our tutors teach section-specific pacing strategies that turn time pressure into a competitive advantage.' },
      ],
    },
    comparison: {
      varsity: {
        format: '1:1 Expert Tutoring',
        accountability: 'Weekly check-ins + parent reports',
        personalization: 'Fully custom diagnostic plan',
        guarantee: '5+ point guarantee',
        investment: 'From $60/hr',
        avgImprovement: '5+ points',
      },
      competitors: [
        { name: 'Kaplan', values: { format: 'Group classes', accountability: 'Self-paced', personalization: 'Standard curriculum', guarantee: 'Score increase or repeat', investment: 'From $999', avgImprovement: '~2 points' } },
        { name: 'Princeton Review', values: { format: 'Group + some 1:1', accountability: 'Scheduled classes', personalization: 'Tiered packages', guarantee: 'Score improvement', investment: 'From $1,299', avgImprovement: '~3 points' } },
        { name: 'Self-Study', values: { format: 'Books / Apps', accountability: 'None', personalization: 'Generic', guarantee: 'None', investment: 'From $30', avgImprovement: '~1 point' } },
      ],
    },
    results: [
      { name: 'Maya P.', before: '24', after: '32', gain: '+8', school: 'UNC Chapel Hill' },
      { name: 'Chris D.', before: '26', after: '33', gain: '+7', school: 'Michigan' },
      { name: 'Sarah K.', before: '22', after: '29', gain: '+7', school: 'Ohio State' },
      { name: 'Ethan J.', before: '27', after: '34', gain: '+7', school: 'Vanderbilt' },
      { name: 'Olivia M.', before: '25', after: '31', gain: '+6', school: 'Wisconsin' },
      { name: 'Noah R.', before: '23', after: '30', gain: '+7', school: 'Indiana' },
    ],
    valueFaq: [
      { question: 'How do I know this will actually work for ACT prep?', answer: 'Our average student improves 5+ composite points. That\'s the difference between a good school and a great school. We back it with a money-back guarantee because we\'re confident in our results.' },
      { question: 'We already tried ACT prep classes...', answer: 'Group classes can\'t diagnose individual weaknesses. Our tutors identify exactly which question types and sections cost your child points, then build targeted practice. That\'s why we get 5+ point gains vs. 1-2 from classes.' },
      { question: 'Is this really worth the investment for ACT tutoring?', answer: 'Each ACT composite point can unlock thousands in scholarship money. A 5+ point improvement often translates to $20K-$40K in merit aid over 4 years — far exceeding the tutoring investment.' },
      { question: 'My child struggles with the Science section specifically...', answer: 'The ACT Science section is really about data interpretation, not science knowledge. Our tutors specialize in teaching the specific reading and analysis strategies that turn this tricky section into a scoring opportunity.' },
      { question: 'What if my child doesn\'t improve on the ACT?', answer: 'We guarantee a 5+ point composite improvement or your money back. We\'ve helped 8,000+ families achieve their ACT goals.' },
      { question: 'How quickly will we see ACT score improvement?', answer: 'Most students see measurable improvement within 4-6 weeks. We match within 72 hours and can set up intensive schedules for upcoming test dates.' },
    ],
  },
  chem: {
    slug: 'chem',
    name: 'Chemistry',
    headline: 'Expert Chemistry Tutors',
    highlightText: 'With a Powerful Platform',
    subhead:
      'Connect with a chemistry specialist who uses our diagnostic platform to identify knowledge gaps and build understanding from the ground up.',
    benefits: [
      'Vetted Chemistry Experts With Advanced Degrees',
      'Diagnostic Assessments & Personalized Lesson Plans',
      'Progress Tracking & Parent Reports',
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
      { question: 'How are Chemistry tutors selected and vetted?', answer: 'Our chemistry tutors hold advanced degrees in Chemistry or related fields, have scored 5 on the AP Chemistry exam, and demonstrate exceptional teaching ability through our evaluation process.' },
      { question: 'What does a typical Chemistry tutoring session look like?', answer: 'Sessions are tailored to your child\'s current coursework. Tutors work through problem sets, lab concepts, and exam prep, focusing on building genuine understanding rather than memorization.' },
      { question: 'How do you match my child with the right Chemistry tutor?', answer: 'We consider your child\'s course level (AP, Honors, or General), learning style, specific areas of difficulty, and schedule to find the perfect tutor match.' },
      { question: "What if the tutor isn't a good fit?", answer: 'Free tutor switch at any time. Chemistry concepts build on each other, so having the right tutor who explains things in a way your child understands is critical.' },
      { question: 'How do you track progress in Chemistry?', answer: 'We monitor quiz and test grades, homework completion, and conceptual understanding. You\'ll receive regular updates on your child\'s progress and areas still needing attention.' },
      { question: 'What do other parents say about Chemistry tutoring?', answer: 'Students average a 1.5+ GPA improvement in Chemistry. Parents frequently report their child going from dreading chemistry to actually enjoying the subject.' },
    ],
    tutorShowcase: [
      { name: 'Dr. Rachel K.', credential: 'Caltech • MIT PhD', school: 'Caltech', stat: '5 AP Chem', students: '67', avgGain: '+1.8 GPA' },
      { name: 'Kevin M.', credential: 'UC Berkeley • PhD', school: 'Berkeley', stat: '5 AP Chem', students: '89', avgGain: '+1.5 GPA' },
      { name: 'Dr. Priya S.', credential: 'Stanford • Research', school: 'Stanford', stat: '5 AP Chem', students: '54', avgGain: '+1.7 GPA' },
      { name: 'Andrew H.', credential: 'Georgia Tech • M.S.', school: 'GA Tech', stat: '5 AP Chem', students: '73', avgGain: '+1.4 GPA' },
    ],
    platformScore: 'C+',
    platformScoreLabel: 'Current Grade',
    platformBreakdown: { label: 'Stoichiometry', score: '62%', detail: '15/24 problems correct' },
    statusSteps: ['Assessing concept mastery...', 'Identifying knowledge gaps...', 'Building your lesson plan...'],
    differentiator: {
      pillars: [
        { title: '1:1 Expert Connection', description: 'A dedicated chemistry specialist who adapts explanations to your child\'s learning style. Not a lecture — a conversation that builds real understanding.' },
        { title: 'Concept-by-Concept Diagnosis', description: 'We identify exactly which chemistry concepts are shaky — whether it\'s moles, equilibrium, or thermodynamics — and build understanding from the ground up.' },
        { title: 'Visual & Hands-On Methods', description: 'Chemistry is visual. Our tutors use molecular models, reaction diagrams, and real-world examples to make abstract concepts tangible and memorable.' },
      ],
    },
    comparison: {
      varsity: {
        format: '1:1 Expert Tutoring',
        accountability: 'Weekly check-ins + parent reports',
        personalization: 'Diagnostic-driven lesson plans',
        guarantee: 'Grade improvement guarantee',
        investment: 'From $50/hr',
        avgImprovement: '1.5+ GPA',
      },
      competitors: [
        { name: 'Chegg Tutors', values: { format: 'On-demand sessions', accountability: 'None', personalization: 'Varies by tutor', guarantee: 'None', investment: 'From $30/hr', avgImprovement: 'Varies' } },
        { name: 'Tutoring Center', values: { format: 'Small group', accountability: 'Scheduled', personalization: 'Limited', guarantee: 'None', investment: 'From $40/hr', avgImprovement: '~0.5 GPA' } },
        { name: 'YouTube / Self-Study', values: { format: 'Videos', accountability: 'None', personalization: 'None', guarantee: 'None', investment: 'Free', avgImprovement: 'Minimal' } },
      ],
    },
    results: [
      { name: 'Sophia L.', before: 'C+', after: 'A-', gain: '+2 Grades', school: 'AP Chem: 5' },
      { name: 'Daniel H.', before: 'D', after: 'B+', gain: '+3 Grades', school: 'AP Chem: 4' },
      { name: 'Ashley M.', before: 'C-', after: 'B+', gain: '+2 Grades', school: 'Honors Chem' },
      { name: 'Jason P.', before: 'C', after: 'A', gain: '+2 Grades', school: 'AP Chem: 5' },
      { name: 'Maria G.', before: 'D+', after: 'B', gain: '+2 Grades', school: 'General Chem' },
      { name: 'Kevin L.', before: 'C+', after: 'A-', gain: '+2 Grades', school: 'AP Chem: 4' },
    ],
    valueFaq: [
      { question: 'How do I know this will actually work for Chemistry?', answer: 'Our students average a 1.5+ GPA improvement. The key is 1:1 diagnosis — we identify exactly which concepts are shaky and rebuild understanding from the foundation. Group classes can\'t do that.' },
      { question: 'My child says the teacher doesn\'t explain well...', answer: 'That\'s exactly why 1:1 tutoring works. Our chemistry experts adapt their explanations to your child\'s learning style — visual, hands-on, or step-by-step. What clicks for one student may not click for another.' },
      { question: 'Is this really worth the investment for Chemistry tutoring?', answer: 'Strong chemistry grades unlock pre-med, engineering, and STEM career paths. A poor grade in chemistry can close doors. Our tutoring often means the difference between a C and an A — and that matters for college applications.' },
      { question: 'My child is falling behind in AP Chemistry...', answer: 'AP Chemistry moves fast. Our tutors identify where your child fell off track, fill in the gaps, and get them caught up. Many students go from struggling to scoring a 4 or 5 on the AP exam.' },
      { question: 'What if my child doesn\'t improve in Chemistry?', answer: 'We guarantee grade improvement or your money back. We\'ve helped 5,000+ students achieve their chemistry goals.' },
      { question: 'How quickly will we see Chemistry grade improvement?', answer: 'Most students see improvement on their next quiz or test (within 1-2 weeks). Sustained GPA improvement typically shows within 4-6 weeks of consistent tutoring.' },
    ],
  },
  calc: {
    slug: 'calc',
    name: 'Calculus',
    headline: 'Master Calculus With Expert',
    highlightText: 'Tutors & Our Platform',
    subhead:
      'Get matched with a calculus expert who uses diagnostic tools to identify weak spots and build step-by-step understanding of derivatives, integrals, and beyond.',
    benefits: [
      'Expert Math Tutors With Engineering & Math Degrees',
      'Diagnostic Assessments for AB, BC & College Calc',
      'Progress Tracking & Parent Reports',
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
      { question: 'How are Calculus tutors selected and vetted?', answer: 'Every calculus tutor holds a degree in Mathematics, Engineering, or a related field, has scored 5 on AP Calculus, and passes our rigorous teaching evaluation.' },
      { question: 'What does a typical Calculus tutoring session look like?', answer: 'Sessions focus on your child\'s current topics — whether it\'s limits, derivatives, integrals, or series. Tutors work through problems step-by-step and build conceptual understanding.' },
      { question: 'How do you match my child with the right Calculus tutor?', answer: 'We match based on course level (AB vs BC), specific topics of difficulty, learning style, and schedule. If the match isn\'t right, we\'ll switch for free.' },
      { question: "What if the tutor isn't a good fit?", answer: 'Switch tutors at any time for free. Math builds on itself, so finding a tutor who matches your child\'s learning style is essential.' },
      { question: 'How do you track progress in Calculus?', answer: 'We track test and quiz grades, problem-solving accuracy, and AP exam readiness. Regular progress reports keep you informed on exactly where your child stands.' },
      { question: 'What do other parents say about Calculus tutoring?', answer: 'Students average a 1.5+ GPA improvement. Many parents report their child going from failing to thriving in calculus within a few weeks of starting.' },
    ],
    tutorShowcase: [
      { name: 'Prof. Alex T.', credential: 'Princeton • MIT MS', school: 'Princeton', stat: '5 AP Calc', students: '91', avgGain: '+1.6 GPA' },
      { name: 'Maria G.', credential: 'Stanford • PhD Math', school: 'Stanford', stat: '5 AP Calc', students: '76', avgGain: '+1.5 GPA' },
      { name: 'Dr. Chen W.', credential: 'MIT • Carnegie Mellon', school: 'MIT', stat: '5 AP Calc', students: '103', avgGain: '+1.7 GPA' },
      { name: 'Jordan B.', credential: 'Georgia Tech • M.S.', school: 'GA Tech', stat: '5 AP Calc', students: '68', avgGain: '+1.4 GPA' },
    ],
    platformScore: 'D+',
    platformScoreLabel: 'Current Grade',
    platformBreakdown: { label: 'Integration', score: '45%', detail: '9/20 problems correct' },
    statusSteps: ['Diagnosing concept gaps...', 'Mapping prerequisite skills...', 'Creating your study plan...'],
    differentiator: {
      pillars: [
        { title: '1:1 Expert Connection', description: 'A dedicated calculus specialist who breaks down complex concepts step-by-step. Not a lecture hall — a personalized learning relationship.' },
        { title: 'Prerequisite-First Approach', description: 'Calculus struggles often stem from gaps in algebra or precalculus. We identify and fix foundation issues before tackling advanced topics.' },
        { title: 'Problem-Solving Mastery', description: 'Our tutors don\'t just show solutions — they teach your child how to approach any calculus problem with confidence using proven frameworks.' },
      ],
    },
    comparison: {
      varsity: {
        format: '1:1 Expert Tutoring',
        accountability: 'Weekly check-ins + parent reports',
        personalization: 'Diagnostic-driven lesson plans',
        guarantee: 'Grade improvement guarantee',
        investment: 'From $50/hr',
        avgImprovement: '1.5+ GPA',
      },
      competitors: [
        { name: 'Chegg Tutors', values: { format: 'On-demand sessions', accountability: 'None', personalization: 'Varies by tutor', guarantee: 'None', investment: 'From $30/hr', avgImprovement: 'Varies' } },
        { name: 'Tutoring Center', values: { format: 'Small group', accountability: 'Scheduled', personalization: 'Limited', guarantee: 'None', investment: 'From $40/hr', avgImprovement: '~0.5 GPA' } },
        { name: 'YouTube / Self-Study', values: { format: 'Videos', accountability: 'None', personalization: 'None', guarantee: 'None', investment: 'Free', avgImprovement: 'Minimal' } },
      ],
    },
    results: [
      { name: 'Ryan M.', before: 'D+', after: 'B+', gain: '+3 Grades', school: 'AP Calc BC: 5' },
      { name: 'Jessica T.', before: 'C-', after: 'A-', gain: '+2 Grades', school: 'AP Calc AB: 5' },
      { name: 'David L.', before: 'F', after: 'B', gain: '+4 Grades', school: 'Calc I' },
      { name: 'Amanda K.', before: 'C', after: 'A', gain: '+2 Grades', school: 'AP Calc BC: 4' },
      { name: 'Brian S.', before: 'D', after: 'B+', gain: '+3 Grades', school: 'Calc II' },
      { name: 'Nicole P.', before: 'C+', after: 'A-', gain: '+2 Grades', school: 'AP Calc AB: 5' },
    ],
    valueFaq: [
      { question: 'How do I know this will actually work for Calculus?', answer: 'Our students average a 1.5+ GPA improvement. Calculus builds on itself, so identifying and fixing gaps early prevents the snowball effect. Our diagnostic approach catches issues before they compound.' },
      { question: 'My child has always struggled with math...', answer: 'Calculus struggles usually stem from gaps in algebra or precalculus, not a lack of ability. Our tutors start by diagnosing prerequisite weaknesses, then rebuild confidence from the ground up.' },
      { question: 'Is this really worth the investment for Calculus tutoring?', answer: 'Calculus is the gateway to engineering, CS, business, and STEM careers. A strong calculus grade keeps doors open. Plus, AP Calculus credit can save $3,000-$5,000 in college tuition.' },
      { question: 'My child needs help with a specific topic (integrals, series, etc.)...', answer: 'Our tutors specialize in all calculus topics — limits, derivatives, integrals, series, differential equations. We can target exactly what your child needs without wasting time on what they already know.' },
      { question: 'What if my child doesn\'t improve in Calculus?', answer: 'We guarantee grade improvement or your money back. We\'ve helped 6,000+ students go from struggling to succeeding in calculus.' },
      { question: 'How quickly will we see Calculus grade improvement?', answer: 'Most students see improvement on their next test (within 1-3 weeks). Sustained GPA improvement typically shows within 4-6 weeks of consistent sessions.' },
    ],
  },
  reading: {
    slug: 'reading',
    name: 'Reading',
    headline: 'Build Reading Skills With',
    highlightText: 'Expert Tutors & Tools',
    subhead:
      'Connect with a reading specialist who uses diagnostic assessments to identify skill gaps and build comprehension, vocabulary, and confidence that powers success in every subject.',
    benefits: [
      'Certified Reading Specialists & ELA Experts',
      'Diagnostic Reading Level Assessments',
      'Progress Tracking & Parent Reports',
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
      { question: 'How are Reading tutors selected and vetted?', answer: 'All reading tutors hold education degrees with specializations in literacy or ELA. Many are certified reading specialists with years of classroom and 1:1 teaching experience.' },
      { question: 'What does a typical Reading tutoring session look like?', answer: 'Sessions blend guided reading, vocabulary building, comprehension exercises, and discussion. Tutors select materials matched to your child\'s interests and reading level to keep engagement high.' },
      { question: 'How do you match my child with the right Reading tutor?', answer: 'We assess reading level, specific challenges (fluency, comprehension, vocabulary), learning preferences, and interests to find the right specialist for your child.' },
      { question: "What if the tutor isn't a good fit?", answer: 'Switch tutors for free at any time. Reading is personal — the right tutor can turn a reluctant reader into an eager one.' },
      { question: 'How do you track progress in Reading?', answer: 'We use grade-level assessments, fluency checks, and comprehension benchmarks. You\'ll receive regular progress updates showing measurable reading level improvements.' },
      { question: 'What do other parents say about Reading tutoring?', answer: 'Students average a 2+ grade level improvement in reading. Parents report their children not only reading better, but actually choosing to read for fun.' },
    ],
    tutorShowcase: [
      { name: 'Ms. Jennifer A.', credential: 'Columbia • M.Ed Reading', school: 'Columbia', stat: 'Certified', students: '142', avgGain: '+2.1 Levels' },
      { name: 'Sarah P.', credential: 'UVA • Literacy Ed', school: 'UVA', stat: 'Certified', students: '118', avgGain: '+1.9 Levels' },
      { name: 'Dr. Michelle L.', credential: 'NYU • PhD Education', school: 'NYU', stat: 'Certified', students: '96', avgGain: '+2.3 Levels' },
      { name: 'Karen W.', credential: 'Vanderbilt • M.Ed', school: 'Vanderbilt', stat: 'Certified', students: '87', avgGain: '+1.8 Levels' },
    ],
    platformScore: '3rd Grade',
    platformScoreLabel: 'Current Level',
    platformBreakdown: { label: 'Comprehension', score: '58%', detail: '7/12 passages understood' },
    statusSteps: ['Assessing reading level...', 'Analyzing comprehension patterns...', 'Creating your reading plan...'],
    differentiator: {
      pillars: [
        { title: '1:1 Expert Connection', description: 'A certified reading specialist who adapts materials and methods to your child\'s unique learning style and interests. Reading becomes a conversation, not a chore.' },
        { title: 'Multi-Skill Diagnosis', description: 'We assess fluency, comprehension, vocabulary, and analysis skills separately to build a complete picture of your child\'s reading profile and target specific needs.' },
        { title: 'Interest-Driven Materials', description: 'Your child reads about topics they care about — sports, science fiction, history, animals. Engagement drives progress. Our tutors curate materials that make reading feel rewarding.' },
      ],
    },
    comparison: {
      varsity: {
        format: '1:1 Expert Tutoring',
        accountability: 'Weekly check-ins + parent reports',
        personalization: 'Diagnostic-driven lesson plans',
        guarantee: 'Reading improvement guarantee',
        investment: 'From $45/hr',
        avgImprovement: '2+ grade levels',
      },
      competitors: [
        { name: 'Kumon Reading', values: { format: 'Worksheet-based', accountability: 'Center visits', personalization: 'Level-based', guarantee: 'None', investment: 'From $150/mo', avgImprovement: '~0.5 levels' } },
        { name: 'Tutoring Center', values: { format: 'Small group', accountability: 'Scheduled', personalization: 'Limited', guarantee: 'None', investment: 'From $40/hr', avgImprovement: '~0.5 levels' } },
        { name: 'Reading Apps', values: { format: 'Self-paced digital', accountability: 'None', personalization: 'Algorithmic', guarantee: 'None', investment: 'From $10/mo', avgImprovement: 'Minimal' } },
      ],
    },
    results: [
      { name: 'Emma K.', before: '3rd Grade', after: '5th Grade', gain: '+2 Levels', school: 'Above Grade Level' },
      { name: 'Liam J.', before: '2nd Grade', after: '4th Grade', gain: '+2 Levels', school: 'At Grade Level' },
      { name: 'Ava W.', before: '4th Grade', after: '7th Grade', gain: '+3 Levels', school: 'Advanced' },
      { name: 'Mason R.', before: '1st Grade', after: '3rd Grade', gain: '+2 Levels', school: 'At Grade Level' },
      { name: 'Sophia T.', before: '3rd Grade', after: '6th Grade', gain: '+3 Levels', school: 'Advanced' },
      { name: 'Lucas B.', before: '2nd Grade', after: '5th Grade', gain: '+3 Levels', school: 'Above Grade Level' },
    ],
    valueFaq: [
      { question: 'How do I know this will actually work for Reading?', answer: 'Our students average a 2+ grade level improvement. The key is diagnostic assessment — we identify whether the challenge is fluency, comprehension, vocabulary, or analysis, then build targeted skills.' },
      { question: 'My child doesn\'t like reading / says it\'s boring...', answer: 'That usually means they haven\'t found the right material. Our tutors match reading content to your child\'s interests — gaming, sports, animals, fantasy. When kids read about what they care about, engagement skyrockets.' },
      { question: 'Is this really worth the investment for Reading tutoring?', answer: 'Strong reading skills predict success across ALL subjects — science, history, even math word problems. Reading is the foundational skill that powers everything else in school and beyond.' },
      { question: 'My child is several grade levels behind in reading...', answer: 'That\'s exactly who we help most. Our reading specialists are experts in accelerating progress for below-level readers. Many students gain 2-3 grade levels within a few months of consistent tutoring.' },
      { question: 'What if my child doesn\'t improve in Reading?', answer: 'We guarantee measurable reading improvement or your money back. We\'ve helped 4,000+ students become confident, capable readers.' },
      { question: 'How quickly will we see Reading improvement?', answer: 'Many parents notice improved confidence and engagement within the first 2 weeks. Measurable reading level improvement typically shows within 6-8 weeks of consistent sessions.' },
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
