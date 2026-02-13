/* Parts of this config are extracted out to make it easier to digest, and to share
   configuration with other packages. We need to use `require` rather than `import/export`. */

const { colors } = require('./src/colors');
const { screens } = require('./src/screens');
const { fontFamily } = require('./src/fonts');
const { rotate } = require('./src/rotations');
const { spacing } = require('./src/spacing');
const { typography } = require('./src/typography');
const { boxShadow } = require('./src/box-shadows');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    '../**/src/**/*.{js,ts,jsx,tsx}',
    '../**/pages/**/*.{js,ts,jsx,tsx}',
    '../**/app/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors,
      gridTemplateColumns: {
        // TODO: obsolete as we should retire GridLayout component in favour of .container-* classes
        mobile: 'repeat(4, minmax(0, 1fr))',
        md: 'repeat(8, minmax(0, 1fr))',
        lg: 'repeat(8, minmax(0, 1fr))',
        xl: 'repeat(12, minmax(0, 1fr))',
        '2xl': 'repeat(12, 92px)',
      },
      rotate,
      spacing,
      typography,
      boxShadow,
    },
    fontFamily,
    screens,
    container: {
      // TODO: obsolete in favour of custom .container-* classes in global.css
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '1.5rem',
        xl: '1.5rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
