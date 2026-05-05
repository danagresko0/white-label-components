import { type Meta, type StoryObj } from '@storybook/angular';

import { PhxOffering } from './phx-offering';

const meta: Meta<PhxOffering> = {
  title: 'Example/PhxOffering',
  component: PhxOffering,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    title: 'Individual Brokerage',
    subtitle: 'Taxable investment account',
    required: false,
    selected: false,
    icon: 'person',
    select: () => console.log('Offering selected')
  },
};

export default meta;

type Story = StoryObj<PhxOffering>;

export const Default: Story = {
  args: {
    title: 'Individual Brokerage',
    subtitle: 'Taxable investment account',
    required: true,
    selected: false,
    icon: 'star',
    select: () => console.log('Offering selected'),
  },
};

export const Selected: Story = {
  args: {
    title: 'Roth IRA',
    subtitle: 'Retirement account with tax-free growth',
    required: false,
    selected: true,
    icon: 'person'
  },
};
