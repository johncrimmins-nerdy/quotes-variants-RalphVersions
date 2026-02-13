export type SubjectGroup = [string, Record<string, string>];

export const EN_SUBJECT_GROUPS: SubjectGroup[] = [
  [
    'Math',
    {
      algebra: 'Algebra',
      calculus: 'Calculus',
      elementary_math: 'Elementary Math',
      geometry: 'Geometry',
      pre_calculus: 'Pre-Calculus',
      statistics: 'Statistics',
      trigonometry: 'Trigonometry',
    },
  ],
  [
    'Test Prep',
    {
      act: 'ACT',
      act_english: 'ACT English',
      act_math: 'ACT Math',
      act_reading: 'ACT Reading',
      act_science: 'ACT Science',
      act_writing: 'ACT Writing',
      aims: 'AIMS',
      plan: 'ASPIRE',
      // eslint-disable-next-line sort-keys
      hspt: 'HSPT',
      isat: 'ISAT',
      isee: 'ISEE',
      psat: 'PSAT',
      sat: 'SAT',
      sat_math: 'SAT Math',
      sat_writing: 'SAT Writing and Language',
      shsat: 'SHSAT',
      ssat: 'SSAT',
      staar: 'STAAR',
      tachs: 'TACHS',
    },
  ],
  [
    'Graduate Test Prep',
    {
      gmat: 'GMAT',
      gre: 'GRE',
      lsat: 'LSAT',
      mcat: 'MCAT',
    },
  ],
  [
    'Science',
    {
      anatomy: 'Anatomy',
      biology: 'Biology',
      chemistry: 'Chemistry',
      microbiology: 'Microbiology',
      organic_chemistry: 'Organic Chemistry',
      physical_chemistry: 'Physical Chemistry',
      physics: 'Physics',
      physiology: 'Physiology',
    },
  ],
  [
    'English',
    {
      college_essays: 'College Essays',
      grammar_and_mechanics: 'English Grammar and Syntax',
      // eslint-disable-next-line sort-keys
      essay_editing: 'Essay Editing',
      phonics: 'Phonics',
      reading: 'Reading',
      writing: 'Writing',
    },
  ],
  [
    'Languages',
    {
      french: 'French',
      german: 'German',
      latin: 'Latin',
      mandarin_chinese: 'Mandarin Chinese',
      spanish: 'Spanish',
    },
  ],
];
