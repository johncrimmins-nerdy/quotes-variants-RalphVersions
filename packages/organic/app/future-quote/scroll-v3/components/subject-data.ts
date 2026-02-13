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
    dreamSchool: string;
    targetScore: string;
    currentScore: string;
    scoreGap: string;
    testTimeline: string;
    scoreBefore: string;
    scoreAfter: string;
    improvement: string;
    achievement: string;
  };
  diagnosticSteps: string[];
  guarantee: string;
  guaranteeDetail: string;
  socialProofItems: string[];
  processSteps: Array<{
    step: number;
    title: string;
    description: string;
    icon: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    quote: string;
    rating: number;
    result: string;
  }>;
  parentFaq: Array<{ question: string; answer: string }>;
}

const subjects: Record<string, SubjectConfig> = {
  sat: {
    slug: 'sat',
    name: 'SAT Prep',
    headline: 'Give Your Child a',
    highlightText: 'Top 1% SAT Expert',
    subhead:
      'Get matched with a dedicated SAT specialist who diagnoses gaps, builds a custom study plan, and tracks every step of your child\'s score improvement journey.',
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
      name: 'Emma T.',
      dreamSchool: 'UT Austin',
      targetScore: '1450',
      currentScore: '1210',
      scoreGap: '240 pts',
      testTimeline: '4 Months Away',
      scoreBefore: '1180',
      scoreAfter: '1530',
      improvement: '+350',
      achievement: 'Vanderbilt + $45K Scholarship',
    },
    diagnosticSteps: [
      'Calculating baseline score',
      'Determining strengths & weaknesses',
      'Confirming target score',
      'Identifying improvement opportunities',
      'Perfect Tutor matched',
      'Customizing SAT Prep Plan',
    ],
    guarantee: 'Perfect Tutor Match Guarantee',
    guaranteeDetail:
      "We guarantee you'll love your tutor match. If not, we'll find a better fit — free of charge. Your child deserves the right expert.",
    socialProofItems: [
      '200+ Avg Point Gain',
      '12,000+ Families Served',
      '20 Years Experience',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Free Diagnostic Assessment',
        description:
          'Your child takes a comprehensive diagnostic that pinpoints exact strengths and weaknesses across every SAT section.',
        icon: 'clipboard',
      },
      {
        step: 2,
        title: 'Expert Tutor Match',
        description:
          'Our algorithm matches your child with a top 1% SAT expert whose teaching style aligns with their learning needs.',
        icon: 'users',
      },
      {
        step: 3,
        title: 'Custom Study Plan',
        description:
          'Your tutor builds a personalized prep plan targeting the highest-impact areas for maximum score improvement.',
        icon: 'target',
      },
      {
        step: 4,
        title: 'Track & Celebrate Progress',
        description:
          'Weekly practice tests and progress reports keep you informed. Watch scores climb with every session.',
        icon: 'trending-up',
      },
    ],
    testimonials: [
      {
        name: 'Margaret K.',
        role: 'Parent of SAT Student',
        quote:
          "Our son went from a 1180 to a 1530 in just 3 months. The diagnostic assessment was eye-opening — it showed us exactly where he needed help. His tutor Sarah was incredible.",
        rating: 5,
        result: '+350 points',
      },
      {
        name: 'David & Lisa R.',
        role: 'Parents of SAT Student',
        quote:
          "We tried self-study apps for months with no improvement. Within 6 weeks of tutoring, our daughter's scores started climbing. The weekly progress reports gave us peace of mind.",
        rating: 5,
        result: '+280 points',
      },
      {
        name: 'Jennifer W.',
        role: 'Parent of SAT Student',
        quote:
          "The tutor match was perfect on the first try. Our daughter actually looked forward to her SAT prep sessions. She got into her dream school with a full scholarship.",
        rating: 5,
        result: 'Dream school admission',
      },
      {
        name: 'Robert T.',
        role: 'Parent of SAT Student',
        quote:
          "Worth every penny. The personalized approach made all the difference. Our son's confidence grew along with his scores. The parent dashboard kept us in the loop.",
        rating: 5,
        result: '+310 points',
      },
    ],
    parentFaq: [
      {
        question: 'How do I know this will actually work for my child?',
        answer:
          "We start with a free diagnostic assessment that identifies your child's exact strengths and gaps. Based on 12,000+ families served, students who complete our program see an average 200+ point improvement. Plus, our score improvement guarantee means you only pay for results.",
      },
      {
        question: "What if my child doesn't connect with their tutor?",
        answer:
          "We offer a free tutor switch at any time — no questions asked. Our matching algorithm has a 94% first-match success rate, but we know chemistry matters. If it's not the right fit, we'll find someone better immediately.",
      },
      {
        question: 'How much does SAT tutoring cost, and is it worth the investment?',
        answer:
          "Our families report an average $45,000 in scholarship earnings — far exceeding the cost of tutoring. We offer flexible plans starting from weekly sessions. Request a free quote to get pricing tailored to your child's goals and timeline.",
      },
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
      'Section-by-Section Diagnostic Analysis',
      'Proven Timing Strategies for Every Section',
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
      name: 'Olivia P.',
      dreamSchool: 'UNC Chapel Hill',
      targetScore: '31',
      currentScore: '24',
      scoreGap: '7 pts',
      testTimeline: '3 Months Away',
      scoreBefore: '24',
      scoreAfter: '32',
      improvement: '+8',
      achievement: 'UNC Chapel Hill + Merit Scholarship',
    },
    diagnosticSteps: [
      'Calculating composite baseline',
      'Analyzing section-by-section performance',
      'Setting target composite score',
      'Identifying timing weaknesses',
      'Perfect Tutor matched',
      'Building ACT strategy plan',
    ],
    guarantee: 'Perfect Tutor Match Guarantee',
    guaranteeDetail:
      "We guarantee you'll love your tutor match. Free switch anytime. Your child deserves the right ACT expert.",
    socialProofItems: [
      '5+ Avg Composite Gain',
      '8,000+ Families Served',
      '20 Years Experience',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Full-Length ACT Diagnostic',
        description:
          'A complete practice ACT reveals section-by-section strengths and weaknesses — English, Math, Reading, and Science.',
        icon: 'clipboard',
      },
      {
        step: 2,
        title: 'Expert Tutor Match',
        description:
          'We pair your child with a tutor who scored 32+ and specializes in their weakest sections.',
        icon: 'users',
      },
      {
        step: 3,
        title: 'Section-Specific Strategy',
        description:
          'Your tutor creates targeted strategies for each section — timing tricks, content mastery, and score-maximizing techniques.',
        icon: 'target',
      },
      {
        step: 4,
        title: 'Practice & Progress Tracking',
        description:
          'Regular full-length practice ACTs show composite and section-level improvement over time.',
        icon: 'trending-up',
      },
    ],
    testimonials: [
      {
        name: 'Sandra M.',
        role: 'Parent of ACT Student',
        quote:
          "Our daughter jumped from a 24 to a 32 composite. The section-by-section approach made all the difference — she finally cracked the Science section.",
        rating: 5,
        result: '+8 composite',
      },
      {
        name: 'Michael & Karen D.',
        role: 'Parents of ACT Student',
        quote:
          "The timing strategies alone were worth it. Our son went from running out of time on every Reading passage to finishing with minutes to spare.",
        rating: 5,
        result: '+6 composite',
      },
      {
        name: 'Patricia L.',
        role: 'Parent of ACT Student',
        quote:
          "We were skeptical about online tutoring, but the results speak for themselves. Our son's confidence soared along with his scores.",
        rating: 5,
        result: 'Merit scholarship',
      },
      {
        name: 'Thomas B.',
        role: 'Parent of ACT Student',
        quote:
          "The tutor identified weaknesses in our daughter's English section that we never would have caught. She improved 9 points in English alone.",
        rating: 5,
        result: '+7 composite',
      },
    ],
    parentFaq: [
      {
        question: 'How do I know this will actually work for my child?',
        answer:
          "We start with a full-length diagnostic ACT that pinpoints exactly where your child can gain the most points. Our students average a 5+ point composite improvement. The score improvement guarantee protects your investment.",
      },
      {
        question: "What if my child doesn't connect with their tutor?",
        answer:
          "Free tutor switch anytime. Our matching algorithm considers teaching style, personality, and section expertise. 94% of families love their first match.",
      },
      {
        question: 'How much does ACT tutoring cost, and is it worth the investment?',
        answer:
          "ACT score improvements directly translate to scholarship dollars — our families average $38,000 in scholarship earnings. Flexible plans available. Get a free quote tailored to your child's timeline.",
      },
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
      'Concept-First Approach to Problem Solving',
      'AP, Honors & General Chemistry Coverage',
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
      dreamSchool: 'UC Berkeley',
      targetScore: 'A-',
      currentScore: 'C+',
      scoreGap: '2 Letter Grades',
      testTimeline: 'This Semester',
      scoreBefore: 'C+',
      scoreAfter: 'A-',
      improvement: '+2 Grades',
      achievement: 'AP Chemistry Score: 5',
    },
    diagnosticSteps: [
      'Assessing current understanding',
      'Identifying concept gaps',
      'Reviewing coursework requirements',
      'Mapping improvement path',
      'Perfect Tutor matched',
      'Building Chemistry study plan',
    ],
    guarantee: 'Perfect Tutor Match Guarantee',
    guaranteeDetail:
      "We guarantee you'll love your tutor match. Free switch anytime. The right chemistry tutor makes all the difference.",
    socialProofItems: [
      '1.5+ Avg GPA Improvement',
      '5,000+ Students Helped',
      '95% Satisfaction Rate',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Concept Gap Assessment',
        description:
          'We identify exactly which chemistry concepts your child is struggling with — from stoichiometry to thermodynamics.',
        icon: 'clipboard',
      },
      {
        step: 2,
        title: 'Expert Tutor Match',
        description:
          'Your child gets paired with a PhD-level chemistry expert who specializes in their course level (AP, Honors, or General).',
        icon: 'users',
      },
      {
        step: 3,
        title: 'Concept-First Learning',
        description:
          'Tutors build genuine understanding before problem-solving. No more memorizing formulas without knowing why.',
        icon: 'target',
      },
      {
        step: 4,
        title: 'Grade Tracking & Confidence',
        description:
          'Watch quiz and test grades climb as concepts click into place. Regular progress updates keep you informed.',
        icon: 'trending-up',
      },
    ],
    testimonials: [
      {
        name: 'Linda H.',
        role: 'Parent of Chemistry Student',
        quote:
          "Our son went from a D in chemistry to a B+ in one semester. His tutor made molecular orbital theory actually make sense. He even started helping his classmates.",
        rating: 5,
        result: '+2.5 GPA improvement',
      },
      {
        name: 'James & Maria S.',
        role: 'Parents of AP Chem Student',
        quote:
          "Our daughter was ready to drop AP Chemistry. After 8 weeks with her tutor, she scored a 5 on the AP exam. The concept-first approach changed everything.",
        rating: 5,
        result: 'AP Score: 5',
      },
      {
        name: 'Susan W.',
        role: 'Parent of Chemistry Student',
        quote:
          "The tutor identified that our son was struggling with the math side of chemistry, not the concepts. Targeted help made all the difference.",
        rating: 5,
        result: 'C- to A-',
      },
      {
        name: 'Dr. Kevin P.',
        role: 'Parent of Honors Chem Student',
        quote:
          "As a scientist myself, I was impressed by the quality of tutoring. They didn't just help with homework — they built real understanding.",
        rating: 5,
        result: '+1.8 GPA improvement',
      },
    ],
    parentFaq: [
      {
        question: 'How do I know this will actually work for my child?',
        answer:
          "Chemistry struggles usually stem from specific concept gaps, not lack of effort. Our tutors identify exactly where the confusion starts and rebuild understanding from there. Students average a 1.5+ GPA improvement.",
      },
      {
        question: "What if my child doesn't connect with their tutor?",
        answer:
          "Free tutor switch anytime. Chemistry is about trust — your child needs to feel comfortable asking 'why?' We'll find the right fit.",
      },
      {
        question: 'How much does Chemistry tutoring cost, and is it worth the investment?',
        answer:
          "A strong chemistry grade opens doors to STEM programs and scholarships. Our flexible plans fit most budgets. Get a free quote to see pricing for your child's needs.",
      },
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
      'Step-by-Step Problem Solving Approach',
      'AP Calculus AB, BC & College-Level Coverage',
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
      dreamSchool: 'Georgia Tech',
      targetScore: 'B+',
      currentScore: 'D+',
      scoreGap: '3 Letter Grades',
      testTimeline: 'This Semester',
      scoreBefore: 'D+',
      scoreAfter: 'B+',
      improvement: '+3 Grades',
      achievement: 'AP Calculus BC Score: 5',
    },
    diagnosticSteps: [
      'Evaluating current math level',
      'Testing prerequisite foundations',
      'Identifying concept gaps',
      'Setting improvement targets',
      'Perfect Tutor matched',
      'Building Calculus study plan',
    ],
    guarantee: 'Perfect Tutor Match Guarantee',
    guaranteeDetail:
      "We guarantee you'll love your tutor match. Free switch anytime. The right math tutor changes everything.",
    socialProofItems: [
      '1.5+ Avg GPA Improvement',
      '6,000+ Students Helped',
      '95% Satisfaction Rate',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Foundation Assessment',
        description:
          "We test your child's prerequisite math skills and identify exactly where calculus concepts start breaking down.",
        icon: 'clipboard',
      },
      {
        step: 2,
        title: 'Expert Tutor Match',
        description:
          'Your child gets paired with a math expert who specializes in their course level — AP AB, BC, or college calculus.',
        icon: 'users',
      },
      {
        step: 3,
        title: 'Step-by-Step Mastery',
        description:
          'Tutors walk through problems step by step, building intuition for derivatives, integrals, and theorems.',
        icon: 'target',
      },
      {
        step: 4,
        title: 'Confidence & Grade Growth',
        description:
          'Watch test scores and confidence climb together. Regular progress updates keep you in the loop.',
        icon: 'trending-up',
      },
    ],
    testimonials: [
      {
        name: 'Carol M.',
        role: 'Parent of Calculus Student',
        quote:
          "Our son was failing AP Calc BC and wanted to drop the class. His tutor rebuilt his foundation in 3 weeks and he ended with a B+. We're so grateful.",
        rating: 5,
        result: 'D+ to B+',
      },
      {
        name: 'Richard & Anne P.',
        role: 'Parents of AP Calc Student',
        quote:
          "The step-by-step approach was exactly what our daughter needed. She went from dreading math homework to doing extra problems for fun.",
        rating: 5,
        result: 'AP Score: 5',
      },
      {
        name: 'Diane L.',
        role: 'Parent of Calculus Student',
        quote:
          "The tutor figured out that our son's real gap was in pre-calc concepts. Once those were solid, calculus clicked immediately.",
        rating: 5,
        result: '+2 GPA improvement',
      },
      {
        name: 'Steve K.',
        role: 'Parent of AP Calc Student',
        quote:
          "Best educational investment we've made. Our daughter not only passed AP Calc but discovered she loves math. She's now pursuing engineering.",
        rating: 5,
        result: 'Engineering major',
      },
    ],
    parentFaq: [
      {
        question: 'How do I know this will actually work for my child?',
        answer:
          "Calculus struggles almost always trace back to specific foundation gaps. Our tutors find and fix those gaps first, then build forward. Students average a 1.5+ GPA improvement, and our guarantee protects your investment.",
      },
      {
        question: "What if my child doesn't connect with their tutor?",
        answer:
          "Free tutor switch anytime. Math confidence depends on the student-tutor relationship. We'll keep matching until it clicks.",
      },
      {
        question: 'How much does Calculus tutoring cost, and is it worth the investment?',
        answer:
          "Strong calculus grades open doors to competitive STEM programs. Our families see the investment pay off in college admissions and confidence. Get a free quote tailored to your timeline.",
      },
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
      'Engaging, Interest-Based Reading Materials',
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
      dreamSchool: 'Grade Level',
      targetScore: '5th Grade',
      currentScore: '3rd Grade',
      scoreGap: '2 Grade Levels',
      testTimeline: 'This School Year',
      scoreBefore: '3rd Grade',
      scoreAfter: '5th Grade',
      improvement: '+2 Levels',
      achievement: 'Reading Level: Above Grade',
    },
    diagnosticSteps: [
      'Assessing current reading level',
      'Evaluating comprehension skills',
      'Testing vocabulary & fluency',
      'Identifying learning preferences',
      'Perfect Tutor matched',
      'Creating personalized reading plan',
    ],
    guarantee: 'Perfect Tutor Match Guarantee',
    guaranteeDetail:
      "We guarantee you'll love your tutor match. Free switch anytime. The right reading specialist transforms a child's relationship with books.",
    socialProofItems: [
      '2+ Grade Level Improvement',
      '4,000+ Students Helped',
      '95% Satisfaction Rate',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Reading Level Assessment',
        description:
          "A comprehensive assessment determines your child's exact reading level, fluency, comprehension, and vocabulary strengths.",
        icon: 'clipboard',
      },
      {
        step: 2,
        title: 'Specialist Match',
        description:
          "We pair your child with a certified reading specialist who matches their age, interests, and specific reading challenges.",
        icon: 'users',
      },
      {
        step: 3,
        title: 'Interest-Based Learning',
        description:
          "Tutors select materials your child actually wants to read. Engagement drives improvement faster than any other approach.",
        icon: 'target',
      },
      {
        step: 4,
        title: 'Measurable Growth',
        description:
          'Regular assessments show grade-level progress. Watch your child grow from reluctant reader to confident one.',
        icon: 'trending-up',
      },
    ],
    testimonials: [
      {
        name: 'Amanda G.',
        role: 'Parent of Reading Student',
        quote:
          "Our daughter was 2 grade levels behind in reading and hated it. After 4 months with her tutor, she's reading above grade level and picks up books on her own now.",
        rating: 5,
        result: '+2.5 grade levels',
      },
      {
        name: 'Brian & Michelle T.',
        role: 'Parents of Reading Student',
        quote:
          "The interest-based approach was brilliant. The tutor found books about animals — our son's passion — and suddenly reading wasn't a chore anymore.",
        rating: 5,
        result: '+2 grade levels',
      },
      {
        name: 'Catherine R.',
        role: 'Parent of Reading Student',
        quote:
          "We spent years trying apps and programs. Nothing worked until we found the right tutor. The personal connection made all the difference for our son.",
        rating: 5,
        result: 'At grade level',
      },
      {
        name: 'Daniel K.',
        role: 'Parent of Reading Student',
        quote:
          "The weekly progress reports showed us exactly how our daughter was improving. Watching her reading level climb was so rewarding. She's a different kid now.",
        rating: 5,
        result: '+3 grade levels',
      },
    ],
    parentFaq: [
      {
        question: 'How do I know this will actually work for my child?',
        answer:
          "Reading improvement requires the right specialist with the right approach. Our diagnostic assessment identifies exactly where your child needs support. Students average a 2+ grade level improvement. Our guarantee means you only pay for results.",
      },
      {
        question: "What if my child doesn't connect with their tutor?",
        answer:
          "Free tutor switch anytime. Reading is deeply personal — the right tutor can turn a reluctant reader into an eager one. We'll keep matching until your child is excited about sessions.",
      },
      {
        question: 'How much does Reading tutoring cost, and is it worth the investment?',
        answer:
          "Reading skills compound — improvement in reading accelerates progress in every other subject. Our flexible plans work with most budgets. Get a free quote to see options for your child.",
      },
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
