import { render, screen } from '@testing-library/react';

jest.mock(
  '@nrdy-marketing-engine/call-now-footer-banner/src/call-now-footer-banner',
  () => 'vt-call-now-footer-banner'
);

jest.mock('@nrdy-marketing-engine/footer/src/simple-footer', () => 'vt-simple-footer');
jest.mock('../components/main', () => 'vt-main');
jest.mock('../components/organic-header', () => 'vt-organic-header');

const mockMetaPixelLoader = jest.fn((_props: { pixelId: string }) => (
  <div data-testid="meta-pixel-loader" />
));
jest.mock('@nrdy-marketing-engine/tracking/src/MetaPixelLoader', () => ({
  MetaPixelLoader: (props: { pixelId: string }) => mockMetaPixelLoader(props),
}));

describe('Layout', () => {
  const originalEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetModules();
  });

  afterEach(() => {
    if (originalEnv) {
      process.env.NEXT_PUBLIC_META_PIXEL_ID = originalEnv;
    } else {
      delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    }
  });

  it('should render', async () => {
    // Arrange
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const { default: Layout } = await import('./layout');

    // Act
    render(<Layout>children</Layout>);

    // Assert
    expect(document.querySelector('vt-call-now-footer-banner')).toBeInTheDocument();
    expect(document.querySelector('vt-simple-footer')).toBeInTheDocument();
    expect(document.querySelector('vt-main')).toBeInTheDocument();
    expect(document.querySelector('vt-organic-header')).toBeInTheDocument();
    expect(screen.getByText('children')).toBeInTheDocument();
  });

  it('should render MetaPixelLoader when NEXT_PUBLIC_META_PIXEL_ID is set', async () => {
    // Arrange
    process.env.NEXT_PUBLIC_META_PIXEL_ID = 'test-pixel-id';
    const { default: Layout } = await import('./layout');

    // Act
    render(<Layout>children</Layout>);

    // Assert
    expect(mockMetaPixelLoader).toHaveBeenCalledWith({ pixelId: 'test-pixel-id' });
  });

  it('should not render MetaPixelLoader when NEXT_PUBLIC_META_PIXEL_ID is not set', async () => {
    // Arrange
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const { default: Layout } = await import('./layout');

    // Act
    render(<Layout>children</Layout>);

    // Assert
    expect(mockMetaPixelLoader).not.toHaveBeenCalled();
  });
});
