const studentName = (student: { first_name?: string; last_name?: string }) =>
  [student.first_name, student.last_name].filter(Boolean).join(' ');

export default studentName;
