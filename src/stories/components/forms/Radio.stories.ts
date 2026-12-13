import type { Meta, StoryObj } from '@storybook/html';
import { radioTemplate, radioGroupTemplate } from '../../../twig/Radio';
import '../../../components/Radio/Radio.css';

export interface RadioArgs {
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
  ariaDescribedBy?: string;
  className?: string;
}

export interface RadioGroupArgs {
  options?: Array<{ value: string; label: string; disabled?: boolean }>;
  label?: string;
  value?: string;
  name?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'accent' | 'filled';
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const meta: Meta<RadioArgs> = {
  title: 'Components/Forms/Radio',
  tags: ['autodocs'],
  render: (args) => radioTemplate(args),
  argTypes: {
    label: { control: 'text', description: 'Radio button label' },
    checked: { control: 'boolean', description: 'Whether radio is checked' },
    disabled: { control: 'boolean', description: 'Disables this radio option' },
    error: { control: 'boolean', description: 'Shows the error state (danger border, dot and focus ring)' },
    errorMessage: { control: 'text', description: 'Error message shown when `error` is true (rendered with role="alert", linked via aria-describedby)' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Radio size: small, medium (default), or large' },
    variant: { control: 'select', options: ['default', 'accent', 'filled'], description: 'Visual variant: default (neutral border, control background), accent (primary border, transparent) or filled (primary border, theme secondary tint; midnight uses its lighter blue)' },
    value: { control: 'text', description: 'Value submitted when this radio is selected' },
    required: { control: 'boolean', description: 'Marks the radio as required for form submission' },
  },
  args: {
    label: 'Radio Label',
    checked: false,
    disabled: false,
    error: false,
    errorMessage: '',
    size: 'medium',
    variant: 'default',
    name: 'radio-example',
    value: 'option1',
    required: false,
  },
};

export default meta;
type Story = StoryObj<RadioArgs>;

export const Default: Story = {
  args: { label: 'Default Radio' },
  parameters: {
    docs: {
      description: {
        story: 'Unchecked radio with the theme\'s control background and border. The native input is visually hidden but stays in the accessibility tree: the label is clickable, screen readers announce the state, and the theme focus ring shows on keyboard focus.',
      },
    },
  },
};

export const Checked: Story = {
  args: { label: 'Checked Radio', checked: true },
  parameters: {
    docs: {
      description: {
        story: 'Checked state: the dot is the theme\'s primary color, sized at half the circle so it scales with the size prop.',
      },
    },
  },
};

export const Disabled: Story = {
  args: { label: 'Disabled Radio', disabled: true },
  parameters: {
    docs: {
      description: {
        story: 'Disabled radios are dimmed, not focusable, and excluded from form submission.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: { label: 'Disabled & Checked', disabled: true, checked: true },
  parameters: {
    docs: {
      description: {
        story: 'A pre-selected, locked choice — e.g. a system-set default that cannot be changed in this context. The dot keeps the theme\'s primary color in every theme, so the locked selection stays recognizable despite the dimmed opacity.',
      },
    },
  },
};

export const Error: Story = {
  args: { label: 'Error State', error: true, errorMessage: 'Please choose one option.' },
  parameters: {
    docs: {
      description: {
        story: 'Error state, matching the Checkbox/Select/Textarea/Input pattern: danger styling and `aria-invalid="true"` on the input, plus an error message rendered with `role="alert"` and linked to the input via `aria-describedby` (`errorMessage`), so screen readers announce it. The message is only rendered when `error` is true and `errorMessage` is set.',
      },
    },
  },
};

export const Small: Story = {
  args: { label: 'Small Radio', size: 'small' },
  parameters: {
    docs: {
      description: {
        story: 'Small size (16px circle).',
      },
    },
  },
};

export const Large: Story = {
  args: { label: 'Large Radio', size: 'large' },
  parameters: {
    docs: {
      description: {
        story: 'Large size (24px circle).',
      },
    },
  },
};

export const Accent: Story = {
  args: { label: 'Accent', variant: 'accent' },
  parameters: {
    docs: {
      description: {
        story: 'Accent variant: transparent background with the theme\'s primary border color, distinct from the default variant (neutral border, control background fill) on any surface. Matching the Checkbox accent variant.',
      },
    },
  },
};

export const Filled: Story = {
  args: { label: 'Filled', variant: 'filled' },
  parameters: {
    docs: {
      description: {
        story: 'Filled variant: the whole circle is tinted with the theme\'s secondary color (the midnight theme uses its lighter blue because the secondary is nearly identical to the dark control background). The checked state still overrides the fill with the primary color.',
      },
    },
  },
};

// Radio Group stories
const groupMeta: Meta<RadioGroupArgs> = {
  title: 'Components/Forms/Radio/RadioGroup',
  tags: ['autodocs'],
  render: (args) => radioGroupTemplate(args),
  argTypes: {
    label: { control: 'text', description: 'Accessible name for the group (rendered as a visible label, referenced via aria-labelledby)' },
    value: { control: 'text', description: 'Currently selected value' },
    name: { control: 'text', description: 'Name for radio group: groups the native inputs, drives arrow-key navigation and form submission' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Size applied to every radio in the group' },
    variant: { control: 'select', options: ['default', 'accent', 'filled'], description: 'Variant applied to every radio in the group' },
    disabled: { control: 'boolean', description: 'Disable all radios in group' },
    error: { control: 'boolean', description: 'Shows the error state on all radios in the group' },
    errorMessage: { control: 'text', description: 'Group error message shown when `error` is true (rendered with role="alert", linked to every radio via aria-describedby)' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'], description: 'Layout direction of the radio group: horizontal or vertical (default)' },
  },
  args: {
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3', disabled: true },
    ],
    label: 'Choose an option',
    value: 'option1',
    name: 'radio-group-example',
    size: 'medium',
    variant: 'default',
    disabled: false,
    error: false,
    errorMessage: '',
    orientation: 'vertical',
  },
};

type GroupStory = StoryObj<RadioGroupArgs>;

export const GroupDefault: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, value: 'option1' },
  parameters: {
    docs: {
      description: {
        story: 'A radio group with an accessible name: the container has `role="radiogroup"`, the visible label is referenced via `aria-labelledby`, and every input shares the same `name`, which makes arrow keys move between options and Tab jump into the group — all native behavior, no JavaScript required.',
      },
    },
  },
};

export const GroupHorizontal: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, orientation: 'horizontal', value: 'option2' },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal layout. Keep the visual order and the reading order aligned: arrow keys follow DOM order, which matches the visual order here.',
      },
    },
  },
};

export const GroupDisabled: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, disabled: true, value: 'option3' },
  parameters: {
    docs: {
      description: {
        story: 'Group-level `disabled` disables every option; a single option can also be disabled individually via its entry in `options` (like Option 3 in the default story).',
      },
    },
  },
};

export const GroupError: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, error: true, errorMessage: 'Please select one option to continue.', value: 'option1' },
  parameters: {
    docs: {
      description: {
        story: 'Group error state: the message is rendered once with `role="alert"` and linked to every radio via `aria-describedby`, so screen reader users hear it when focusing any option without the message being repeated per radio.',
      },
    },
  },
};

export const GroupSmall: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, size: 'small', value: 'option2' },
  parameters: {
    docs: {
      description: {
        story: 'Small size applied to every radio in the group.',
      },
    },
  },
};

export const GroupLarge: StoryObj<RadioGroupArgs> = {
  ...groupMeta,
  args: { ...groupMeta.args, size: 'large', value: 'option2' },
  parameters: {
    docs: {
      description: {
        story: 'Large size applied to every radio in the group.',
      },
    },
  },
};
