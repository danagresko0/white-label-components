import { type Meta, type StoryObj } from '@storybook/angular';

import { PhxProgressHeader } from './phx-progress-header';

const meta: Meta<PhxProgressHeader> = {
  title: 'Example/PhxProgressHeader',
  component: PhxProgressHeader,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    title: 'Explore Accounts',
    subtitle: 'Lorem ipsum dolor sit amet consectetur',
    progress: 0.5
  },
};

export default meta;

type Story = StoryObj<PhxProgressHeader>;

export const Default: Story = {
  args: {
    title: 'Explore Accounts',
    subtitle: 'Lorem ipsum dolor sit amet consectetur',
    subText: '(* Required fields)',
    progress: 0.25
  },
};

export const Selected: Story = {
  args: {
    title: 'Full Name',
    subtitle: 'Usually, what appears on your ID.',
    progress: 0.75
  },
};
