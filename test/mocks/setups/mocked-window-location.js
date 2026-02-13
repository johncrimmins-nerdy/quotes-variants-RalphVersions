export function mockedWindowLocation(windowObject = null) {
  const realLocation = window.location;
  const mockedWindowLocation = windowObject
    ? { ...realLocation, ...windowObject }
    : { ...realLocation, replace: jest.fn() };

  beforeAll(() => {
    delete window.location;
    window.location = mockedWindowLocation;
  });

  afterAll(() => {
    window.location = realLocation;
  });
}

export default mockedWindowLocation;
