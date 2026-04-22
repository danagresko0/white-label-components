import { type Meta, type StoryObj } from '@storybook/angular';

import { PhxInput } from './phx-input';

const meta: Meta<PhxInput> = {
  title: 'Example/PhxInput',
  component: PhxInput,
  tags: ['autodocs'],
  argTypes: {},
  args: {  },
};

export default meta;

type Story = StoryObj<PhxInput>;

export const Default: Story = {
  args: {
    label: 'Full Name',
    type: 'text',
    
  },
};

export const Selected: Story = {
  args: {
    label: 'Full Name',
    type: 'text',
  },
};
