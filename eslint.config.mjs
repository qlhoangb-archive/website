import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      '@next/next/no-img-element': 'off',
      'react/no-unescaped-entities': 'off',
      'import/no-anonymous-default-export': 'off',
      // Storage hydration in mount effects is intentional in this project
      'react-hooks/set-state-in-effect': 'off',
    },
  },
]);

export default eslintConfig;
