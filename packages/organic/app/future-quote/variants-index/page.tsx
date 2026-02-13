export default function VariantsIndexPage() {
  const scrollVariants = ['scroll-v1', 'scroll-v2', 'scroll-v3'] as const;
  const atfVariants = ['atf-v1', 'atf-v2', 'atf-v3'] as const;
  const subjects = ['sat', 'act', 'chem', 'calc', 'reading'] as const;

  const containerStyle: React.CSSProperties = {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#1a1a1a',
  };

  const headingStyle: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: 700,
    marginBottom: '8px',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: '16px',
    color: '#666',
    marginBottom: '40px',
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: '22px',
    fontWeight: 600,
    marginBottom: '16px',
    paddingBottom: '8px',
    borderBottom: '2px solid #e5e5e5',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    marginBottom: '48px',
  };

  const cardStyle: React.CSSProperties = {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: '#fafafa',
  };

  const variantNameStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 600,
    marginBottom: '12px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  };

  const linkListStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '6px',
  };

  const linkStyle: React.CSSProperties = {
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '15px',
    padding: '6px 10px',
    borderRadius: '4px',
    display: 'block',
    backgroundColor: '#fff',
    border: '1px solid #e8e8e8',
  };

  function renderVariantGroup(variants: readonly string[], groupLabel: string) {
    return (
      <section>
        <h2 style={sectionTitleStyle}>{groupLabel}</h2>
        <div style={gridStyle}>
          {variants.map((variant) => (
            <div key={variant} style={cardStyle}>
              <h3 style={variantNameStyle}>{variant}</h3>
              <ul style={linkListStyle}>
                {subjects.map((subject) => (
                  <li key={subject}>
                    <a
                      href={`/future-quote/${variant}/${subject}`}
                      style={linkStyle}
                    >
                      {subject.toUpperCase()}
                      <span style={{ color: '#999', fontSize: '13px', marginLeft: '8px' }}>
                        /future-quote/{variant}/{subject}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Quotes Landing Page Variants</h1>
      <p style={subtitleStyle}>
        6 variants across 5 subjects &mdash; 30 pages total
      </p>
      {renderVariantGroup(scrollVariants, 'Scroll Variants (Full-page scroll experience)')}
      {renderVariantGroup(atfVariants, 'ATF Variants (Above-the-fold focused)')}
    </div>
  );
}
