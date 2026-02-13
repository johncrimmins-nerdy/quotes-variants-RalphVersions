import { render } from '@testing-library/react';
import MembershipHeading from '.';

describe('MembershipHeading component', () => {
  test('renders without errors with an empty students array and empty lead', () => {
    const { getByText } = render(<MembershipHeading students={[]} />);

    expect(getByText('We are so excited to work with you.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('renders without errors with an empty students array and lead data', () => {
    const { getByText } = render(
      <MembershipHeading lead={{ first_name: 'Vt' } as any} students={[]} />
    );

    expect(getByText('We are so excited to work with you, Vt.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('renders with a single student', () => {
    const students = [
      { first_name: 'John', subjects: [{ name: 'Lineal Math' }, { name: 'Science' }] },
    ];
    const { getByText } = render(<MembershipHeading students={students as any} />);

    expect(getByText('We are so excited to work with John.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help John in Lineal Math and Science, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('renders with multiple students', () => {
    const students = [
      { first_name: 'John', subjects: [{ name: 'Math' }, { name: 'Science' }] },
      { first_name: 'Alice', subjects: [{ name: 'History' }, { name: 'English' }] },
    ];
    const { getByText } = render(<MembershipHeading students={students as any} />);

    expect(getByText('We are so excited to work with John and Alice.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help John and Alice, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('treats student with "NOT SET" first_name as having no name', () => {
    const students = [{ first_name: 'NOT SET', subjects: [{ name: 'Math' }, { name: 'Science' }] }];
    const { getByText } = render(<MembershipHeading students={students as any} />);

    expect(getByText('We are so excited to work with you.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('treats lead with "NOT SET" first_name as having no name', () => {
    const { getByText } = render(
      <MembershipHeading lead={{ first_name: 'NOT SET' } as any} students={[]} />
    );

    expect(getByText('We are so excited to work with you.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('filters out students with "NOT SET" names from multiple students', () => {
    const students = [
      { first_name: 'John', subjects: [{ name: 'Math' }, { name: 'Science' }] },
      { first_name: 'NOT SET', subjects: [{ name: 'History' }, { name: 'English' }] },
    ];
    const { getByText } = render(<MembershipHeading students={students as any} />);

    expect(getByText('We are so excited to work with John.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help John in Math and Science, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });

  test('filters out all "NOT SET" students and uses lead name if available', () => {
    const students = [
      { first_name: 'NOT SET', subjects: [{ name: 'Math' }] },
      { first_name: 'NOT SET', subjects: [{ name: 'Science' }] },
    ];
    const { getByText } = render(
      <MembershipHeading lead={{ first_name: 'Jane' } as any} students={students as any} />
    );

    expect(getByText('We are so excited to work with you, Jane.')).toBeInTheDocument();
    expect(
      getByText(
        'Please find your personalized program options below. We’re confident we can help, and we’re excited to begin.'
      )
    ).toBeInTheDocument();
  });
});
