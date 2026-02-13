type SubjectToLocalIds = Record<string, string[]>;

export const EN_CA_SUBJECT_TO_LOCATION_IDS: SubjectToLocalIds = {
  ['1-7,10-13,15-68']: [
    'accounting',
    'act',
    'algebra',
    'biology',
    'business',
    'c_sharp',
    'calculus',
    'cfa',
    'chemistry',
    'computer_science',
    'economics',
    'engineering',
    'esl_ell',
    'essay_writing',
    'finance',
    'french',
    'ged',
    'geometry',
    'grammar_and_mechanics',
    'gre',
    'gre',
    'greek',
    'ib',
    'ib_mathematics',
    'ielts',
    'intermediate_algebra',
    'italian',
    'japanese',
    'java',
    'korean',
    'linear_algebra',
    'lsat',
    'macroeconomics',
    'mandarin_chinese',
    'math',
    'mba',
    'mcat',
    'microeconomics',
    'microsoft_excel',
    'philosophy',
    'physics',
    'reading',
    'sat',
    'science',
    'spanish',
    'sql',
    'ssat',
    'statistics',
    'toefl',
    'trigonometry',
  ],
  ['1-7,10-13,15-58']: [
    'biochemistry',
    'coding',
    'languages',
    'organic_chemistry',
    'psychology',
    'python',
    'test_prep',
  ],
};

export const GB_SUBJECT_TO_LOCATION_IDS: SubjectToLocalIds = {
  ['1-7,10-13,15-68']: [
    'a_level',
    'a_level_business',
    'a_level_chemistry',
    'a_level_digital',
    'a_level_economics',
    'a_level_eng_lang',
    'a_level_eng_lit',
    'a_level_engineering',
    'a_level_french',
    'a_level_geography',
    'a_level_history',
    'a_level_latin',
    'a_level_law',
    'a_level_maths',
    'a_level_philosophy',
    'a_level_spanish',
    'a_level_statistics',
    'accounting',
    'algebra',
    'biology',
    'business',
    'c_sharp',
    'calculus',
    'chemistry',
    'computer_science',
    'economics',
    'engineering',
    'esl_ell',
    'essay_writing',
    'finance',
    'french',
    'gcse',
    'gcse_biology',
    'gcse_combined_science',
    'gcse_eng_lang',
    'gcse_eng_lit',
    'gcse_french',
    'gcse_math',
    'gcse_physics',
    'gcse_spanish',
    'geometry',
    'german',
    'grammar_and_mechanics',
    'greek',
    'ib_mathematics',
    'italian',
    'japanese',
    'java',
    'korean',
    'linear_algebra',
    'macroeconomics',
    'mandarin_chinese',
    'math',
    'microeconomics',
    'microsoft_excel',
    'physics',
    'reading',
    'science',
    'spanish',
    'sql',
    'statistics',
    'trigonometry',
  ],
  ['1-7,10-13,15-58']: [
    'a_level_biology',
    'a_level_comp_sci',
    'biochemistry',
    'coding',
    'languages',
    'organic_chemistry',
    'python',
  ],
};

export const EN_SUBJECT_TO_LOCATION_IDS: SubjectToLocalIds = {
  ['1-7,10-13,15-58']: [
    'act_english',
    'act_math',
    'act_reading',
    'act_science',
    'act_writing',
    'anatomy',
    'college_essays',
    'elementary_math',
    'english',
    'essay_editing',
    'graduate_test_prep',
    'grammar_and_mechanics',
    'hspt',
    'isee',
    'languages',
    'latin',
    'microbiology',
    'organic_chemistry',
    'phonics',
    'physical_chemistry',
    'physiology',
    'plan',
    'pre_calculus',
    'psat',
    'reading',
    'sat_math',
    'sat_writing',
    'ssat',
    'test_prep',
    'writing',
  ],
  ['1-7,10-13,15-68']: [
    'act',
    'algebra',
    'biology',
    'calculus',
    'chemistry',
    'french',
    'geometry',
    'german',
    'gmat',
    'gre',
    'lsat',
    'mandarin_chinese',
    'math',
    'mcat',
    'physics',
    'sat',
    'science',
    'spanish',
    'statistics',
    'trigonometry',
  ],
  ['2, 4, 5, 21']: ['staar'],
  ['3,28,29']: ['isat'],
  ['6,7,34']: ['aims'],
  ['10']: ['shsat', 'tachs'],
};

const rangeStringToList = (rangeStr) => {
  return rangeStr.split(',').reduce((acc, part) => {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number);
      for (let i = start; i <= end; i++) {
        acc.push(i);
      }
    } else {
      acc.push(Number(part));
    }
    return acc;
  }, []);
};

export const createLocationIdSubjectString = (locationId: number, subjectName: string) =>
  `${locationId}-${subjectName}`;

const generateLocationIdSubjectSet = (subjectToLocationIds: SubjectToLocalIds) => {
  return Object.entries(subjectToLocationIds).reduce(
    (setAccum, [locationIdRangesString, subjectShortNameArray]) => {
      const idsArray = rangeStringToList(locationIdRangesString);
      idsArray.forEach((locationId) => {
        subjectShortNameArray.forEach((subjectShortName) => {
          setAccum.add(createLocationIdSubjectString(locationId, subjectShortName));
        });
      });
      return setAccum;
    },
    new Set<string>()
  );
};

const EN_LOCATION_ID_SUBJECT_SET = generateLocationIdSubjectSet(EN_SUBJECT_TO_LOCATION_IDS);

export default EN_LOCATION_ID_SUBJECT_SET;
