import { applicationConfig, componentWrapperDecorator, moduleMetadata, type Preview } from '@storybook/angular';

import { IonicModule } from '@ionic/angular';
import { CUSTOM_ELEMENTS_SCHEMA, importProvidersFrom } from '@angular/core';
import { provideIonicAngular } from '@ionic/angular/standalone';

import * as allIcons from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import customIcons from '../src/stories/assets/icons.json';
import { CssPropsBlock } from "@ljcl/storybook-addon-cssprops";

addIcons({ ...allIcons, ...customIcons });

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    cssprops: {
      "pds-color-surface": {
        control: "color",
        description: "Background color",
      },
      "pds-color-primary": {
        control: "color",
        description: "Primary Brand Color",
      },
      "pds-color-secondary": {
        control: "color",
        description: "Secondary Brand Color",
      },
      "pds-button-primary-default": {
        control: "color",
        description: "Primary Button Color",
      },
      presetColors: []
    }
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
      light: 'light-theme',
      dark: 'dark-theme',
    },
    defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
    applicationConfig({
      providers: [provideIonicAngular()],
    }),
    componentWrapperDecorator((story) => `<ion-app id="lib-phoenix">${story}</ion-app>`),
    moduleMetadata({
        schemas: [CUSTOM_ELEMENTS_SCHEMA, IonicModule.forRoot()],
    }),
    
  ]
};

export default preview;