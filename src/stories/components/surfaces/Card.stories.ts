import type { Decorator, Meta, StoryObj } from '@storybook/html';
import { cardTemplate } from '../../../twig/Card';
import { initCardKeyboard } from '../../../components/Card/Card.behavior';
import '../../../components/Card/Card.css';
import '../../../components/Typography/Typography.css';

export interface CardArgs {
  content?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'elevated' | 'tinted';
  padding?: 'none' | 'small' | 'medium' | 'large';
  interactive?: boolean;
  className?: string;
}

const meta: Meta<CardArgs> = {
  title: 'Components/Surfaces/Card',
  tags: ['autodocs'],
  render: (args) => cardTemplate(args),
  decorators: [
    // The html renderer expects a string from render(), so the behavior is
    // wired after Storybook inserts the markup, mirroring what a
    // framework-free consumer does: initCardKeyboard() makes interactive
    // cards operable with Enter/Space, and a small demo click handler makes
    // the activation visible in the canvas.
    (story: Parameters<Decorator<CardArgs>>[0], context: Parameters<Decorator<CardArgs>>[1]) => {
      requestAnimationFrame(() => {
        const root = context?.canvasElement ?? document;
        // The canvas element persists across re-renders; only register the
        // delegated keyboard listener once per canvas to avoid duplicates.
        if (root instanceof HTMLElement && !root.dataset.cuiCardKeyboard) {
          root.dataset.cuiCardKeyboard = 'true';
          initCardKeyboard(root);
        }
        root.querySelectorAll<HTMLElement>('.cui-card--interactive').forEach((card) => {
          if (card.dataset.cuiClickDemo) return;
          card.dataset.cuiClickDemo = 'true';
          card.addEventListener('click', () => {
            let feedback = root.querySelector<HTMLElement>('.card-story__feedback');
            if (!feedback) {
              feedback = document.createElement('p');
              feedback.className = 'card-story__feedback cui-typography cui-typography--body2';
              feedback.setAttribute('role', 'status');
              feedback.style.marginTop = 'var(--cui-spacing-8)';
              card.after(feedback);
            }
            feedback.textContent = 'This is a feedback message.';
            window.clearTimeout(Number(card.dataset.cuiFeedbackTimer || 0));
            card.dataset.cuiFeedbackTimer = String(window.setTimeout(() => {
              feedback!.textContent = '';
            }, 2000));
          });
        });
      });
      return story();
    },
  ],
  argTypes: {
    content: { control: 'text', description: 'Card content (markup is rendered raw; React/Vue use slots/children instead)' },
    size: { control: 'select', options: ['small', 'medium', 'large'], description: 'Card size: small, medium (default), or large' },
    variant: { control: 'select', options: ['default', 'elevated', 'tinted'], description: 'Visual variant: default (bordered, quiet grouping), elevated (shadow, stands out) or tinted (borderless, secondary background)' },
    padding: { control: 'select', options: ['none', 'small', 'medium', 'large'], description: 'Inner padding: none, small, medium (default), or large — overrides the size-based padding' },
    interactive: { control: 'boolean', description: 'Adds hover/focus states, pointer cursor, role="button" and tabindex="0" for clickable cards (keyboard-operable: Enter/Space)' },
    className: { control: 'text', description: 'Additional CSS class name(s), e.g. utility classes like m-md' },
  },
  args: {
    content: 'Card content goes here',
    size: 'medium',
    variant: 'default',
    interactive: false,
    className: 'm-md',
  },
};

export default meta;

type Story = StoryObj<CardArgs>;

export const Default: Story = {
  args: { content: 'This is a default card component.' },
  parameters: {
    docs: {
      description: {
        story:
          'A plain, bordered content surface — every card has a border by default. Use cards to group related content; keep the `default` variant for quiet grouping and reserve `elevated` for surfaces that must stand out. Use the `cui-card--no-border` utility class to opt out of the border entirely.',
      },
    },
  },
};
export const Elevated: Story = {
  args: { variant: 'elevated', content: 'This is an elevated card with shadow.' },
  parameters: {
    docs: {
      description: { story: 'Shadow elevation for surfaces that must stand out from the page (dialogs, highlights, primary panels).' },
    },
  },
};
export const Tinted: Story = {
  args: { variant: 'tinted', content: 'This is a tinted card: borderless, on the secondary background color.' },
  parameters: {
    docs: {
      description: { story: 'The `tinted` variant removes the border and paints the card with the secondary background color (`--cui-color-background-secondary`). Use it for quiet, self-evident grouping — e.g. callouts or sections on a page where a border or shadow would add unnecessary weight. For a borderless card that keeps the page background instead, combine the `cui-card--no-border` utility with your own background. Note: in the midnight theme the tinted card uses the theme\'s lighter blue (#353a59, --cui-color-secondary-active) with white text (#fefefe, --cui-color-text) instead — the default secondary background there is darker than the page, so the tint would read as a hole; the pair meets WCAG AA contrast at 10.95:1. Switch the theme in the toolbar to compare.' },
    },
  },
};
export const Small: Story = {
  args: { size: 'small', content: 'Small card' },
  parameters: {
    docs: {
      description: {
        story: 'The `small` size reduces padding for compact contexts such as dense lists, side panels or nested summaries. Content determines the height; the size only controls padding.',
      },
    },
  },
};
export const Large: Story = {
  args: { size: 'large', content: 'Large card with more padding' },
  parameters: {
    docs: {
      description: {
        story: 'The `large` size adds generous padding for feature panels, hero sections or standalone content blocks that need room to breathe. Prefer `padding` overrides over combining sizes with extra utility spacing.',
      },
    },
  },
};
export const Interactive: Story = {
  args: { interactive: true, content: 'Click me! This card is interactive.' },
  parameters: {
    docs: {
      description: {
        story:
          'An interactive card renders with `role="button"` and `tabindex="0"`, so it is reachable and operable with the keyboard: Enter and Space trigger the `onClick` action. The React and Vue adapters handle the keys internally; Twig consumers call `initCardKeyboard()` once after rendering. In this story, activating the card by click, Enter or Space shows a short confirmation message. Only use `interactive` when the whole card performs one action; for cards with multiple controls, keep it non-interactive so nested buttons keep their native semantics.',
      },
    },
  },
};
export const NoPadding: Story = {
  args: { padding: 'none', content: 'Card with no padding' },
  parameters: {
    docs: {
      description: { story: 'Use `padding="none"` when the content brings its own spacing (e.g. an image or an inner Grid).' },
    },
  },
};
export const CustomPadding: Story = {
  args: { padding: 'large', content: 'Card with custom large padding' },
  parameters: {
    docs: {
      description: { story: 'The `padding` prop overrides the size-based default when a specific spacing is required.' },
    },
  },
};