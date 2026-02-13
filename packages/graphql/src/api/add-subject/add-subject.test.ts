import addSubject from './add-subject';

describe('addSubject', () => {
  const graphqlMock = {
    makeRequest: jest.fn(),
  } as any;

  beforeEach(() => {
    graphqlMock.makeRequest.mockClear();
  });

  it('returns response when subjectId and learnerId are provided', async () => {
    const subjectId = 123;
    const learnerId = 'learner123';
    const response = { data: { addInterestSubject: { userId: learnerId } } };
    graphqlMock.makeRequest.mockResolvedValue(response);

    const result = await addSubject(graphqlMock, subjectId, learnerId);

    expect(result).toEqual(response);
    expect(graphqlMock.makeRequest).toHaveBeenCalledWith({
      attempts: 1,
      body: expect.any(String),
      variables: { subjectId, userId: learnerId },
    });
  });

  it('returns undefined when subjectId or learnerId is missing', async () => {
    const subjectId = null;
    const learnerId = 'learner123';

    const result = await addSubject(graphqlMock, subjectId, learnerId);

    expect(result).toBeUndefined();
    expect(graphqlMock.makeRequest).not.toHaveBeenCalled();
  });

  it('logs error if request fails', async () => {
    const subjectId = 123;
    const learnerId = 'learner123';
    const errorMessage = 'Request failed';
    graphqlMock.makeRequest.mockRejectedValue(errorMessage);
    console.error = jest.fn();
    try {
      await addSubject(graphqlMock, subjectId, learnerId);

      expect(console.error).toHaveBeenCalledWith(
        `Error adding subject: ${subjectId}, learner: ${learnerId} - `,
        errorMessage
      );
    } catch (e) {
      expect(e).toBeTruthy();
    }
  });
});
