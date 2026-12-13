import type { Decorator, Meta, StoryObj } from '@storybook/html';
import { checkboxTemplate } from '../../../twig/Checkbox';
import { buttonTemplate } from '../../../twig/Button';
import '../../../components/Checkbox/Checkbox.css';
import '../../../components/Button/Button.css';

export interface CheckboxArgs {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'accent' | 'filled';
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  indeterminate?: boolean;
  className?: string;
}

const meta: Meta<CheckboxArgs> = {
  title: 'Components/Forms/Checkbox',
  tags: ['autodocs'],
  render: (args) => checkboxTemplate(args),
  argTypes: {
    label: { control: 'text', description: 'Checkbox label text; it wraps the input, so clicking the label toggles the checkbox' },
    checked: { control: 'boolean', description: 'Whether the checkbox is checked (React: controlled `checked`; Vue: `v-model` via `modelValue`)' },
    disabled: { control: 'boolean', description: 'Disables the checkbox (not focusable, not submitted)' },
    error: { control: 'boolean', description: 'Shows the error state (danger styling and aria-invalid="true")' },
    errorMessage: { control: 'text', description: 'Error message shown when `error` is true — rendered with role="alert" and linked to the input via aria-describedby, like Select/Textarea/Input' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Checkbox size: small, medium (default), or large' },
    variant: { control: 'select', options: ['default', 'accent', 'filled'], description: 'Visual variant: default (neutral border, control background), accent (primary border, transparent) or filled (primary border, theme secondary tint)' },
    id: { control: 'text', description: 'Input id; auto-generated (SSR-safe) when omitted — pass a stable value for deterministic markup in Twig' },
    name: { control: 'text', description: 'Name attribute for form submission (group checkboxes share a name)' },
    value: { control: 'text', description: 'Form value for submission' },
    required: { control: 'boolean', description: 'Marks the checkbox as required for form submission' },
    indeterminate: { control: 'boolean', description: 'Indeterminate state, exposed as aria-checked="mixed" (for "select some of many" parents)' },
    className: { control: 'text', description: 'Additional CSS class name(s) on the wrapper' },
  },
  args: {
    label: 'Checkbox Label',
    checked: false,
    disabled: false,
    error: false,
    size: 'medium',
    variant: 'default',
    name: 'checkbox-example',
    value: 'on',
    required: false,
    indeterminate: false,
    className: 'm-md',
  },
};

export default meta;

type Story = StoryObj<CheckboxArgs>;

export const Default: Story = {
  args: { label: 'Default Checkbox' },
  parameters: {
    docs: {
      description: {
        story:
          'A native `<input type="checkbox">` with a custom visual box. The label wraps the input, so clicking the label toggles the checkbox and screen readers announce the pair correctly; the id is SSR-safe (auto-generated with `useId()` when omitted).',
      },
    },
  },
};
export const Checked: Story = {
  args: { label: 'Checked', checked: true },
  parameters: {
    docs: {
      description: {
        story:
          'The checked state. In React pass the controlled `checked` prop together with `onChange`; in Vue bind `v-model` (the component emits `update:modelValue`). The state is announced by the native input, and the visual box and check mark are `aria-hidden` decoration.',
      },
    },
  },
};
export const Disabled: Story = {
  args: { label: 'Disabled', disabled: true },
  parameters: {
    docs: {
      description: { story: 'Disabled checkboxes are not focusable and not submitted; keep the label visible (do not hide disabled options) so users understand why they cannot interact.' },
    },
  },
};
export const DisabledChecked: Story = {
  args: { label: 'Disabled & Checked', disabled: true, checked: true },
  parameters: {
    docs: {
      description: { story: 'A pre-selected, locked choice — e.g. a mandatory consent that cannot be revoked in this context.' },
    },
  },
};
export const Error: Story = {
  args: { label: 'Error State', error: true, errorMessage: 'Please accept the terms to continue.' },
  parameters: {
    docs: {
      description: {
        story:
          'Error state, matching the Select/Textarea/Input pattern: danger styling and `aria-invalid="true"` on the input, plus an error message rendered with `role="alert"` and linked to the input via `aria-describedby` (`errorMessage`), so screen readers announce it. The message is only rendered when `error` is true and `errorMessage` is set; pass `ariaDescribedBy` (Twig) to reference additional external descriptions.',
      },
    },
  },
};
export const Small: Story = {
  args: { label: 'Small', size: 'small' },
  parameters: {
    docs: {
      description: {
        story:
          'The `small` size (16px box) for compact contexts such as dense settings lists, table rows or filter panels. Only the box scales; the label keeps the body font size.',
      },
    },
  },
};
export const Large: Story = {
  args: { label: 'Large', size: 'large' },
  parameters: {
    docs: {
      description: {
        story:
          'The `large` size (24px box) for prominent single decisions such as consents or terms acceptance, and for touch targets on small screens. Only the box scales; the label keeps the body font size.',
      },
    },
  },
};
export const Accent: Story = {
  args: { label: 'Accent', variant: 'accent', className: '' },
  // The preview background equals --cui-color-background, on which a
  // transparent box would be hard to judge against the default (solid)
  // box — so the story renders it on a tinted surface, its intended context.
  render: (args) =>
    `<div style="display: inline-block; padding: 16px; background-color: var(--cui-color-background-secondary);">${checkboxTemplate(args)}</div>`,
  parameters: {
    docs: {
      description: {
        story:
          'The accent variant has a transparent box with the theme\'s primary border color, so it is distinct from the default variant (neutral border, control background fill) on any surface. Shown here on a tinted surface (`--cui-color-background-secondary`): the surface color shows through the box, whereas the default variant would paint it solid. Use it when the box should feel lighter while staying clearly visible, e.g. on colored or tinted surfaces.',
      },
    },
  },
};
export const Filled: Story = {
  args: { label: 'Filled', variant: 'filled' },
  parameters: {
    docs: {
      description: { story: 'Visual variants only — the `filled` variant tints the whole box with the theme\'s secondary color (golden amber in the amber theme), `accent` (primary border) is transparent and `default` uses the control background; the checked state always overrides the fill with the primary color. The checked state is always announced via the native input, never by color or fill alone.' },
    },
  },
};
export const Indeterminate: Story = {
  args: { label: 'Indeterminate', indeterminate: true },
  // The Twig template can only set aria-checked="mixed"; the visual dash is
  // driven by the CSS :indeterminate pseudo-class, which requires the input's
  // DOM indeterminate property — exactly what the React/Vue adapters set via
  // an effect and what this story sets after rendering.
  decorators: [
    (story: Parameters<Decorator>[0], context: Parameters<Decorator>[1]) => {
      requestAnimationFrame(() => {
        const root = context?.canvasElement ?? document;
        const input = root.querySelector<HTMLInputElement>('input[type="checkbox"]');
        if (input) {
          input.indeterminate = true;
        }
      });
      return story();
    },
  ],
  parameters: {
    docs: {
      description: {
        story:
          'The indeterminate state is exposed to assistive technology as `aria-checked="mixed"` — use it for "select some of many" parent checkboxes. Toggling from indeterminate checks the box. The dash mark is styled via the `:indeterminate` pseudo-class, which the React and Vue adapters set through the input\'s DOM property; Twig consumers must set `input.indeterminate = true` in their own scripts (as this preview does), because `aria-checked` alone does not activate it.',
      },
    },
  },
};
export const Required: Story = {
  args: { label: 'Required', required: true },
  // The `required` attribute has no visual marker by design; the story wraps
  // the checkbox in a form with a submit button so the native validation the
  // prop enables can actually be experienced.
  render: (args) =>
    `<form style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">${checkboxTemplate(
      args,
    )}${buttonTemplate({ label: 'Submit', type: 'submit' })}</form>`,
  parameters: {
    docs: {
      description: {
        story:
          'Adds the `required` attribute for native form validation. Deliberately there is no visual marker (no automatic asterisk): the prop only enables the browser\'s validation. Press "Submit" without checking the box to see the native validation message. Provide a visible, non-placeholder explanation of what is required in addition to any asterisk convention you add yourself.',
      },
    },
  },
};