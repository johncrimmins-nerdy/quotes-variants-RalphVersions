import studentName from '.';

describe('studentName', () => {
  it('should return the student name', () => {
    expect(studentName({ first_name: 'John', last_name: 'Doe' })).toEqual('John Doe');
  });

  it('excludes missing parts', () => {
    expect(studentName({ first_name: 'John' })).toEqual('John');
    expect(studentName({})).toEqual('');
  });
});
