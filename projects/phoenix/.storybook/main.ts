import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-docs",
    'storybook-dark-mode',
    "@ljcl/storybook-addon-cssprops"
  ],
  "framework": "@storybook/angular"
};
export default config;