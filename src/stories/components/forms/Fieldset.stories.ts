import type { Meta, StoryObj } from '@storybook/html';
import { fieldsetTemplate } from '../../../twig/Fieldset';
import { labelTemplate } from '../../../twig/Label';
import { inputTemplate } from '../../../twig/Input';
import { radioGroupTemplate } from '../../../twig/Radio';
import { checkboxTemplate } from '../../../twig/Checkbox';
import '../../../components/Fieldset/Fieldset.css';
import '../../../components/Label/Label.css';
import '../../../components/Input/Input.css';
import '../../../components/Radio/Radio.css';
import '../../../components/Checkbox/Checkbox.css';

export interface FieldsetArgs {
  legend?: string;
  content?: string;
  className?: string;
}

function exampleControls(): string {
  const field = (label: string, id: string, placeholder: string, type: 'text' | 'email' = 'text'): string =>
    `<div class="cui-mb-8">${[
      labelTemplate({ content: label, htmlFor: id, className: 'cui-label--block cui-label--margin-bottom-xs' }),
      inputTemplate({ id, placeholder, type, fullWidth: true }),
    ].join('')}</div>`;

  return [
    field('Name', 'name', 'e.g. Ada Lovelace'),
    field('Email', 'email', 'e.g. ada@example.com', 'email'),
    `<div class="cui-mb-8">${radioGroupTemplate({
      label: 'Preferred contact',
      name: 'contact',
      options: [
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
      ],
    })}</div>`,
    `<div class="cui-mt-16">${checkboxTemplate({ id: 'newsletter', name: 'newsletter', label: 'Subscribe to the newsletter' })}</div>`,
  ].join('');
}

const meta: Meta<FieldsetArgs> = {
  title: 'Components/Forms/Fieldset',
  tags: ['autodocs'],
  render: (args) => fieldsetTemplate({ ...args, content: exampleControls() }),
  argTypes: {
    legend: { control: 'text', description: 'Group label rendered as <legend> — the accessible name of the group, announced by screen readers' },
    className: { control: 'text', description: 'Additional CSS classes appended to cui-fieldset. To test visibly, use a utility whose property .cui-fieldset does not set (e.g. cui-shadow-lg, cui-w-fit) — the component reset wins border/margin/padding ties in Storybook' },
  },
  args: {
    legend: 'Personal details',
    className: '',
  },
};

export default meta;

type Story = StoryObj<FieldsetArgs>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A fieldset grouping related controls under a shared legend. The content is opaque, so any library components can be composed inside — here Input, RadioGroup and Checkbox. The legend is the correct semantic way to name a group of controls: screen readers announce it as the group name, and the legend is styled identically to Label.',
      },
    },
  },
};

export const WithoutLegend: Story = {
  args: { legend: '' },
  parameters: {
    docs: {
      description: {
        story: 'When `legend` is empty, no `<legend>` is rendered. Prefer providing a legend whenever the group needs an accessible name.',
      },
    },
  },
};