module.exports = {
  extends: 'stylelint-config-recommended',
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['extends', 'tailwind', 'layer'],
      },
    ],
    'block-no-empty': null,
    'unit-allowed-list': ['em', 'rem', 'ch', 'px', 'fr', 'vh', 'vw', 'deg', '%', 'ms', 's'],
  },
};
