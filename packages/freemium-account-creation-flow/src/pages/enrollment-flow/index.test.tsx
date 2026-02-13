import { render, screen } from '@testing-library/react';
import EnrollmentFlow from '.';
import * as fixtures from '../../../fixtures';

jest.mock('../../components/enrollment-item', () => 'vt-enrollment-item');
jest.mock('../../components/enrollment-form', () => 'vt-enrollment-form');

describe('EnrollmentFlow', () => {
  it('should render successfully', () => {
    const students = fixtures.students;
    const enrollment = fixtures.enrollment;

    render(<EnrollmentFlow client={null} enrollment={enrollment} students={students} thankyou />);
    expect(document.querySelector('vt-enrollment-item')).toBeInTheDocument();
    expect(document.querySelector('vt-enrollment-form')).toBeInTheDocument();
    expect(screen.getByText('Complete class enrollment')).toBeInTheDocument();
    expect(screen.getByText('Thank you for your purchase.')).toBeInTheDocument();
  });
});
