import * as styles from './index.css';

import { Lead, LeadStudent } from '@nrdy-marketing-engine/cart/@types/me';
import { capitalize } from '@s-libs/micro-dash';

type MembershipHeadingProps = {
  lead?: Lead;
  students: LeadStudent[];
};
const customJoin = (values: string[]) => values.join(', ').replace(/,([^,]*)$/, ' and$1');

const isValidName = (name?: string) => name && name !== 'NOT SET';

const filterStudentsWithValidNames = (students: LeadStudent[]) =>
  students.filter((student) => isValidName(student.first_name));

const getNames = (students: LeadStudent[]) =>
  students.map((student) => capitalize(student.first_name));

const getSubjects = (student: LeadStudent) => student.subjects.map((subject) => subject.name);

const makeStudentsLabel = (students: LeadStudent[], lead?: Lead) => {
  /**
   * The following schema is to explain the different used for {entity} like:
   * {you | you, [lead_name] | [...student_name]}
   * e.g
   * 1.'We are so excited to work with you.
   * 2.'We are so excited to work with you lead_name.
   * 3.'We are so excited to work with ...student_name.
   * Where
   * a. ...student_name could be      = Student 1 | Student1 and Student 2  | Student1, Student2 and Student 3  | ...
   */
  const sentence = 'We are so excited to work with {entity}.';
  let entity = 'you';
  const validStudents = filterStudentsWithValidNames(students);
  if (lead && isValidName(lead.first_name) && !validStudents.length)
    entity = `you, ${capitalize(lead.first_name)}`;
  if (validStudents.length) entity = customJoin(getNames(validStudents));
  return sentence.replace('{entity}', entity);
};

const makeStudentsSubject = (students: LeadStudent[]) => {
  /**
   * The following schema is to explain the different used for {entity} like:
   * {, | [student_name] in [...student_subjects], | [...student_name],}
   * e.g
   * 1.Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.
   * 2.Please find your personalized program options below. We’re confident we can help student_name in ...student_subjects, and we’re excited to begin.
   * 3.Please find your personalized program options below. We’re confident we can help ...student_name, and we’re excited to begin.
   * Where
   * a. ...student_name could be      = Student 1 | Student1 and Student 2  | Student1, Student2 and Student 3  | ...
   * b. ...student_subjects could be  = Subject 1 | Subject and Subject 2   | Subject, Subject and Subject 3    | ...
   */
  const sentence =
    'Please find your personalized program options below. We’re confident we can help{entity} and we’re excited to begin.';
  let entity = ',';
  const validStudents = filterStudentsWithValidNames(students);
  if (validStudents.length > 1) entity = ` ${customJoin(getNames(validStudents))},`;
  if (validStudents.length === 1) {
    const student = validStudents[0];
    entity = ` ${capitalize(student.first_name)} in ${customJoin(getSubjects(student))},`;
  }
  return sentence.replace('{entity}', entity);
};

const MembershipHeading = ({ students, lead }: MembershipHeadingProps) => {
  return (
    <>
      <h2 className={styles.heading}>{makeStudentsLabel(students, lead)}</h2>
      <p className={styles.body}>{makeStudentsSubject(students)}</p>
    </>
  );
};

export default MembershipHeading;
