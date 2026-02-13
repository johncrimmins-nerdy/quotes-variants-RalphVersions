/** @type {import('tailwindcss/types/config').ThemeConfig} */
module.exports.typography = {
  DEFAULT: {
    css: {
      '--tw-prose-body': 'var(--text-color)',
      '--tw-prose-bold': 'var(--text-color)',
      '--tw-prose-headings': 'var(--text-color)',
      '--tw-prose-links': 'var(--link-color)',
      h1: {
        fontSize: '3rem',
        fontWeight: '700',
        lineHeight: '3.5rem',
        marginBottom: '1rem',
      },
      h2: {
        fontSize: '2.5rem',
        fontWeight: '700',
        lineHeight: '3rem',
        marginBottom: '1rem',
      },
      h3: {
        fontSize: '2rem',
        fontWeight: '700',
        lineHeight: '2.5rem',
        marginBottom: '1rem',
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: '500',
        lineHeight: '2rem',
        marginBottom: '1rem',
      },
      hr: {
        borderTop: '5px solid skyblue',
        margin: '1.25rem auto',
        width: '162px',
      },
      'hr ~ h2': {
        marginTop: 0,
      },
      p: {
        fontSize: '1rem',
        fontWeight: '400',
        lineHeight: '1.5rem',
        marginBottom: '1rem',
      },
    },
  },
};
