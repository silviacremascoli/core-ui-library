import type { Meta, StoryObj } from '@storybook/html';
import { textareaTemplate } from '../../../twig/Textarea';
import '../../../components/Textarea/Textarea.css';
import {
  testTextareaCounter,
  testTextareaErrorState,
  testTextareaKeyboardFocus,
  testTextareaLabelAssociation,
  testTextareaRequired,
} from './Textarea.interactions';

export interface TextareaArgs {
  value?: string;
  label?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  placeholder?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'outlined' | 'bordered';
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  rows?: number;
  cols?: number;
  readOnly?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  maxLength?: number;
  minLength?: number;
  className?: string;
}

const meta: Meta<TextareaArgs> = {
  title: 'Components/Textarea',
  tags: ['autodocs'],
  render: (args) => textareaTemplate(args),
  argTypes: {
    value: { control: 'text', description: 'Textarea content' },
    label: { control: 'text', description: 'Label rendered as an associated <label for>; when omitted, use ariaLabel' },
    ariaLabel: { control: 'text', description: 'Accessible name (aria-label) used when no label is rendered' },
    ariaDescribedBy: { control: 'text', description: 'Id of a hint element, referenced via aria-describedby (merged with the error message id)' },
    placeholder: { control: 'text', description: 'Placeholder text shown while the textarea is empty' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Textarea size: small, medium (default), or large' },
    variant: { control: 'select', options: ['default', 'outlined', 'bordered'], description: 'Visual variant: default, outlined, or bordered' },
    disabled: { control: 'boolean', description: 'Disables the textarea (not focusable, not submitted)' },
    error: { control: 'boolean', description: 'Shows the error state (danger border, focus ring, aria-invalid)' },
    errorMessage: { control: 'text', description: 'Error message announced via role="alert" and referenced by aria-describedby' },
    rows: { control: 'number', description: 'Number of visible rows' },
    cols: { control: 'number', description: 'Number of visible columns' },
    readOnly: { control: 'boolean', description: 'Read-only: focusable but not editable' },
    required: { control: 'boolean', description: 'Marks the textarea as required and renders a visual asterisk' },
    id: { control: 'text', description: 'Element id for label association; auto-generated when omitted' },
    name: { control: 'text', description: 'Name attribute for form submission' },
    maxLength: { control: 'number', description: 'Maximum character count; renders an aria-live character counter' },
    minLength: { control: 'number', description: 'Minimum character count' },
  },
  args: {
    value: '',
    label: 'Textarea Label',
    placeholder: 'Enter your text here...',
    size: 'medium',
    variant: 'default',
    disabled: false,
    error: false,
    errorMessage: '',
    rows: 4,
    readOnly: false,
    required: false,
    name: 'textarea-example',
    className: 'm-md',
  },
};

export default meta;

type Story = StoryObj<TextareaArgs>;

export const Default: Story = {
  args: { label: 'Default Textarea' },
  play: async ({ canvasElement, step }) => {
    await step('Label association', () => testTextareaLabelAssociation(canvasElement));
    await step('Keyboard focus ring', () => testTextareaKeyboardFocus(canvasElement));
  },
  parameters: {
    docs: {
      description: {
        story: 'Multi-line text input with an associated `<label>`, sizes, variants, and a theme focus ring for keyboard users.',
      },
    },
  },
};
export const Small: Story = { args: { label: 'Small Textarea', size: 'small' } };
export const Large: Story = { args: { label: 'Large Textarea', size: 'large' } };
export const Outlined: Story = { args: { label: 'Outlined Textarea', variant: 'outlined' } };
export const Bordered: Story = { args: { label: 'Bordered Textarea', variant: 'bordered' } };
export const WithValue: Story = { args: { label: 'With Value', value: 'This textarea has pre-filled content.' } };
export const Placeholder: Story = { args: { label: 'With Placeholder', placeholder: 'Type something...' } };
export const Disabled: Story = { args: { label: 'Disabled Textarea', disabled: true, value: 'Disabled content' } };
export const ReadOnly: Story = { args: { label: 'Read-only Textarea', readOnly: true, value: 'Read-only content' } };
export const Required: Story = {
  args: { label: 'Required Textarea', required: true },
  play: ({ canvasElement }) => testTextareaRequired(canvasElement),
};
export const WithError: Story = {
  args: { label: 'Textarea with Error', error: true, errorMessage: 'This field is required' },
  play: ({ canvasElement }) => testTextareaErrorState(canvasElement),
  parameters: {
    docs: {
      description: {
        story: 'Error state: danger border and focus ring, `aria-invalid="true"`, and the message rendered with `role="alert"` and referenced via `aria-describedby` so screen readers announce it.',
      },
    },
  },
};
export const WithMaxLength: Story = {
  args: { label: 'Max Length (50)', maxLength: 50, value: 'Count me!' },
  play: ({ canvasElement }) => testTextareaCounter(canvasElement),
  parameters: {
    docs: {
      description: {
        story: 'With `maxLength`, a character counter is rendered as a polite live region (`role="status" aria-live="polite"`) so screen reader users hear the count without it being announced on every keystroke.',
      },
    },
  },
};
