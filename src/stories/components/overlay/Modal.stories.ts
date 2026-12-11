import type { Decorator, Meta, StoryObj } from '@storybook/html';
import { modalTemplate } from '../../../twig/Modal';
import { buttonTemplate } from '../../../twig/Button';
import { initModal } from '../../../components/Modal/Modal.behavior';
import '../../../components/Modal/Modal.css';
import '../../../components/Button/Button.css';

export interface ModalArgs {
  content?: string;
  isOpen?: boolean;
  title?: string;
  titleId?: string;
  ariaLabel?: string;
  size?: 'small' | 'medium' | 'large' | 'full';
  position?: 'center' | 'top' | 'bottom';
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
  overlayClassName?: string;
}

const meta: Meta<ModalArgs> = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  render: (args, context) =>
    modalTemplate({
      ...args,
      isOpen: true,
      // In docs view several stories render on one page; a fixed overlay per
      // story would stack over the content and initModal() would scroll-lock
      // the body, making the docs page unscrollable. Docs therefore render
      // the overlay as a static embedded preview.
      overlayClassName: [args.overlayClassName, context.viewMode === 'docs' ? 'cui-modal-overlay--static' : '']
        .filter(Boolean)
        .join(' '),
    }),
  decorators: [
    // The html renderer expects a string from render(), so the behavior is
    // wired after Storybook inserts the markup: on the next frame the
    // freshly rendered overlay gets the same initModal() treatment a
    // framework-free consumer applies (close button, Escape, outside click,
    // focus management, Tab containment).
    (story: Parameters<Decorator<ModalArgs>>[0], context: Parameters<Decorator<ModalArgs>>[1]) => {
      if (context.viewMode === 'docs') {
        // Docs view: embed the overlay in a fixed-height preview container.
        // No initModal() here — it would scroll-lock the docs page and steal
        // focus for every story at once; the interactive behavior is
        // demonstrated in the story canvas.
        return `<div style="position: relative; height: 360px; overflow: hidden; border-radius: 12px;">${story() as string}</div>`;
      }
      requestAnimationFrame(() => {
        // Reset any scroll lock left behind by a previously rendered story.
        document.body.style.overflow = '';
        const root = context?.canvasElement ?? document;
        const overlay = root.querySelector<HTMLElement>('.cui-modal-overlay');
        // The closing options are part of the story's args (the Twig template
        // is static markup), so forward them to the behavior wiring.
        if (overlay?.parentElement) {
          initModal(overlay.parentElement, {
            closeOnOutsideClick: context.args?.closeOnOutsideClick ?? true,
            closeOnEscape: context.args?.closeOnEscape ?? true,
          });
        }
      });
      return story();
    },
  ],
  argTypes: {
    content: { control: 'text', description: 'Modal body content (markup is rendered raw; React/Vue use slots/children instead)' },
    isOpen: { control: 'boolean', description: 'Whether the modal is visible (forced to true in the stories for preview)' },
    title: { control: 'text', description: 'Modal title, rendered in the header and used as the dialog\'s accessible name via aria-labelledby' },
    titleId: { control: 'text', description: 'Id for the title element (aria-labelledby); pass a stable value for SSR, e.g. "my-modal-title"' },
    ariaLabel: { control: 'text', description: 'Accessible name (aria-label) used when no title is rendered' },
    size: { control: 'select', options: ['small', 'medium', 'large', 'full'], description: 'Modal width preset: small, medium (default), large, or full' },
    position: { control: 'select', options: ['center', 'top', 'bottom'], description: 'Vertical position of the modal: center (default), top, or bottom' },
    closeOnOutsideClick: { control: 'boolean', description: 'Close the modal when the overlay is clicked (outside the dialog)' },
    closeOnEscape: { control: 'boolean', description: 'Close the modal when Escape is pressed — keep enabled so keyboard users always have a way out' },
    showCloseButton: { control: 'boolean', description: 'Show the close (X) button in the modal header (aria-label="Close modal")' },
    className: { control: 'text', description: 'Additional CSS class name(s) for the dialog element' },
    overlayClassName: { control: 'text', description: 'Additional CSS class name(s) for the overlay element' },
  },
  args: {
    isOpen: true,
    title: 'Modal Title',
    content: 'This is the modal content. You can put any content here, including forms, text, images, etc.',
    size: 'medium',
    position: 'center',
    closeOnOutsideClick: true,
    closeOnEscape: true,
    showCloseButton: true,
    className: '',
    overlayClassName: '',
  },
};

export default meta;

type Story = StoryObj<ModalArgs>;

export const Default: Story = {
  args: { title: 'Default Modal', content: 'This is a default modal with medium size.' },
  parameters: {
    docs: {
      description: {
        story:
          'A dialog surface with proper semantics: the container renders `role="dialog"` and `aria-modal="true"`, the title is associated via `aria-labelledby` (SSR-safe id), focus is placed on the dialog itself on open — no visible ring for pointer users — and is restored to the triggering element on close; Tab is contained inside the dialog, so keyboard users reach the close button first. Closing on Escape and outside click is on by default; the page behind the dialog is scroll-locked. This preview wires `initModal()`, so the close button, Escape and the overlay genuinely close the dialog — the same behavior React and Vue adapters have built in; Twig consumers call `initModal()` once after rendering (see `@silviacremascoli/core-ui/twig`).',
      },
    },
  },
};
export const Small: Story = {
  args: { size: 'small', title: 'Small Modal', content: 'Small modal with less space.' },
  parameters: {
    docs: {
      description: { story: 'For short confirmations and single questions; larger content belongs in medium or large so text lines do not become too narrow.' },
    },
  },
};
export const Large: Story = {
  args: { size: 'large', title: 'Large Modal', content: 'Large modal with more space for content.' },
  parameters: {
    docs: {
      description: { story: 'For forms and multi-step content; with very long content prefer a dedicated page over an oversized dialog.' },
    },
  },
};
export const TopPosition: Story = {
  args: { position: 'top', title: 'Top Modal', content: 'Modal positioned at the top of the screen.' },
  parameters: {
    docs: {
      description: { story: 'Top placement keeps long content reachable without scrolling the dialog (the page scrolls behind, the dialog stays anchored).' },
    },
  },
};
export const BottomPosition: Story = {
  args: { position: 'bottom', title: 'Bottom Modal', content: 'Modal positioned at the bottom of the screen.' },
  parameters: {
    docs: {
      description: { story: 'Bottom placement suits mobile-style action sheets and short, thumb-reachable choices.' },
    },
  },
};
export const NoCloseButton: Story = {
  args: {
    showCloseButton: false,
    title: 'No Close Button',
    content:
      'Modal without a close button. Provide an explicit close action inside the body, like these Button components:<br><br>' +
      buttonTemplate({
        label: 'Cancel',
        variant: 'outline',
        className: 'cui-mr-8',
        attributes: { 'data-cui-modal-close': '' },
      }) +
      ' ' +
      buttonTemplate({
        label: 'Confirm',
        variant: 'primary',
        attributes: { 'data-cui-modal-close': '' },
      }),
  },
  parameters: {
    docs: {
      description: {
        story:
          'With `showCloseButton: false` the header button is not rendered. A dialog must always be dismissable, so this story provides close actions in the body: two Button components marked with `data-cui-modal-close`, which `initModal()` wires to close the dialog (React/Vue consumers use the `onClose` prop instead). Both buttons work in this preview — try them, Escape and clicking the overlay.',
      },
    },
  },
};
export const NoOutsideClick: Story = {
  args: { closeOnOutsideClick: false, title: 'Persistent Modal', content: 'This modal cannot be closed by clicking outside.' },
  parameters: {
    docs: {
      description: {
        story:
          'Use for confirmations that must not be dismissed accidentally — clicking the overlay leaves this dialog open in the preview, while Escape still closes it. Keep `closeOnEscape` enabled so keyboard users always have a way out — an undismissable dialog is an accessibility failure.',
      },
    },
  },
};
export const Full: Story = {
  args: { size: 'full', title: 'Full Size Modal', content: 'Full size modal that takes up most of the screen width.' },
  parameters: {
    docs: {
      description: { story: 'Near-fullscreen dialogs for immersive tasks; on small viewports the dialog already spans the width, so reserve `full` for cases where a page-like surface is genuinely needed.' },
    },
  },
};