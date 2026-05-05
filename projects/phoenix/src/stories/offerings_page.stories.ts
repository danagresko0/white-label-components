import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';

import { OfferingsPage } from './offerings_page.component';
import pageData from './assets/offerings_page.data.json';
import translations from './assets/offerings_page.translations.json';

const meta: Meta<OfferingsPage> = {
  title: 'Example/Pages',
  component: OfferingsPage,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
  args: { onSelect: fn() },
};

export default meta;
type OfferingStory = StoryObj<OfferingsPage>;

export const Offering: OfferingStory = {
    args: {
        offeringsData: pageData.offerings,
        translations: translations.offerings
  }
};