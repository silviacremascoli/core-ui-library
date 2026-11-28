import type { Meta, StoryObj } from '@storybook/html';
import { selectTemplate } from '../../../twig/Select';
import '../../../components/Select/Select.css';
import {
  testSelectAriaLabelFallback,
  testSelectDisabled,
  testSelectErrorState,
  testSelectKeyboardFocus,
  testSelectLabelAssociation,
  testSelectPreselected,
  testSelectRequired,
} from './Select.interactions';

export interface SelectArgs {
  options?: Array<{ value: string; label: string; disabled?: boolean }>;
  value?: string;
  label?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  placeholder?: string;
  id?: string;
  name?: string;
  required?: boolean;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'outlined' | 'bordered';
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
}

const meta: Meta<SelectArgs> = {
  title: 'Components/Select',
  tags: ['autodocs'],
  render: (args) => selectTemplate(args),
  argTypes: {
    options: {
      control: 'object',
      description: 'Array of options with value, label, and optional disabled properties'
    },
    value: { control: 'text', description: 'Currently selected value (preselects the matching option)' },
    label: { control: 'text', description: 'Label rendered as an associated <label for>; when omitted, use ariaLabel' },
    ariaLabel: { control: 'text', description: 'Accessible name (aria-label) used when no label is rendered' },
    ariaDescribedBy: { control: 'text', description: 'Id of a hint element, referenced via aria-describedby (merged with the error message id)' },
    placeholder: { control: 'text', description: 'Placeholder shown as a disabled, hidden option' },
    id: { control: 'text', description: 'Element id for label association; auto-generated when omitted' },
    name: { control: 'text', description: 'Name attribute for form submission' },
    required: { control: 'boolean', description: 'Marks the select as required and renders a visual asterisk' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Select size: small, medium (default), or large' },
    variant: { control: 'select', options: ['default', 'outlined', 'bordered'], description: 'Visual variant: default, outlined, or bordered' },
    disabled: { control: 'boolean', description: 'Disables the select (not focusable, not submitted)' },
    error: { control: 'boolean', description: 'Shows the error state (danger border, focus ring, aria-invalid)' },
    errorMessage: { control: 'text', description: 'Error message announced via role="alert" and referenced by aria-describedby' },
  },
  args: {
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
      { value: 'disabled-option', label: 'Disabled Option', disabled: true },
    ],
    value: '',
    label: 'Select an option',
    placeholder: 'Choose one...',
    name: 'select-example',
    required: false,
    size: 'medium',
    variant: 'default',
    disabled: false,
    error: false,
    errorMessage: '',
    className: 'm-md',
  },
};

export default meta;

type Story = StoryObj<SelectArgs>;

export const Default: Story = {
  args: { label: 'Default Select' },
  play: async ({ canvasElement, step }) => {
    await step('Label association and decorative arrow', () => testSelectLabelAssociation(canvasElement));
    await step('Keyboard focus ring', () => testSelectKeyboardFocus(canvasElement));
  },
  parameters: {
    docs: {
      description: {
        story: 'Renders a native `<select>` with a custom arrow, an associated `<label>`, sizes and visual variants. Keyboard accessible by default with a theme focus ring.',
      },
    },
  },
};
export const Small: Story = { args: { size: 'small', label: 'Small Select' } };
export const Large: Story = { args: { size: 'large', label: 'Large Select' } };
export const Outlined: Story = { args: { variant: 'outlined', label: 'Outlined Select' } };
export const Bordered: Story = { args: { variant: 'bordered', label: 'Bordered Select' } };
export const Disabled: Story = {
  args: { disabled: true, label: 'Disabled Select' },
  play: ({ canvasElement }) => testSelectDisabled(canvasElement),
};
export const Required: Story = {
  args: { required: true, label: 'Required Select' },
  play: ({ canvasElement }) => testSelectRequired(canvasElement),
  parameters: {
    docs: {
      description: {
        story: 'Adds the `required` attribute and a visual asterisk (aria-hidden) next to the label.',
      },
    },
  },
};
export const WithError: Story = {
  args: { error: true, errorMessage: 'Please select a valid option', label: 'Select with Error' },
  play: ({ canvasElement }) => testSelectErrorState(canvasElement),
  parameters: {
    docs: {
      description: {
        story: 'Error state: danger border and focus ring, `aria-invalid="true"`, and the message rendered with `role="alert"` and referenced via `aria-describedby` so screen readers announce it.',
      },
    },
  },
};
export const WithoutLabel: Story = {
  args: { label: '', ariaLabel: 'No label select', placeholder: 'No label select' },
  play: ({ canvasElement }) => testSelectAriaLabelFallback(canvasElement),
  parameters: {
    docs: {
      description: {
        story: 'When no visible label is rendered, pass `ariaLabel` so the select still has an accessible name.',
      },
    },
  },
};
export const PreSelected: Story = {
  args: { value: 'option2', label: 'Pre-selected Option' },
  play: ({ canvasElement }) => testSelectPreselected(canvasElement),
};
