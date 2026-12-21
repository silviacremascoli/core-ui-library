import type { Decorator, Meta, StoryObj } from '@storybook/html';
import { imageTemplate, initImageLightbox } from '../../../twig/Image';
import '../../../components/Image/Image.css';
import '../../../components/Icon/Icon.css';

export interface ImageArgs {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  srcSet?: string;
  sizes?: string;
  decoding?: 'async' | 'sync' | 'auto';
  lightbox?: boolean;
  lightboxSrc?: string;
  lightboxIconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  className?: string;
}

const meta: Meta<ImageArgs> = {
  title: 'Components/Display/Image',
  tags: ['autodocs'],
  render: (args) => imageTemplate(args),
  decorators: [
    // The html renderer expects a string from render(), so the lightbox
    // behavior is wired after Storybook inserts the markup, mirroring what a
    // framework-free consumer does: initImageLightbox() makes lightbox
    // triggers open the overlay (and wires Escape/backdrop/close).
    (story: Parameters<Decorator<ImageArgs>>[0], context: Parameters<Decorator<ImageArgs>>[1]) => {
      requestAnimationFrame(() => {
        const root = context?.canvasElement ?? document;
        initImageLightbox(root instanceof HTMLElement ? root : document);
      });
      return story();
    },
  ],
  argTypes: {
    src: { control: 'text', description: 'Image source URL (required)' },
    alt: { control: 'text', description: 'Alternative text (required): describes the image for screen readers and displays while loading' },
    width: { control: 'text', description: 'Intrinsic width (rendered as the width attribute); with height it reserves space and prevents layout shift' },
    height: { control: 'text', description: 'Intrinsic height (rendered as the height attribute); when both dimensions are set, pair with `fit` to control cropping' },
    fit: { control: 'select', options: ['cover', 'contain', 'fill', 'none', 'scale-down'], description: 'How the image content fits its box (object-fit): cover (default, crops to fill), contain (letterboxes), fill (stretches), none, scale-down' },
    radius: { control: 'select', options: ['none', 'sm', 'md', 'lg', 'full'], description: 'Corner radius: none, sm, md (default), lg, or full (circle/pill)' },
    loading: { control: 'select', options: ['lazy', 'eager'], description: 'Native loading strategy: lazy (default) defers offscreen images; use eager for above-the-fold hero images' },
    fetchPriority: { control: 'select', options: ['high', 'low', 'auto'], description: 'Fetch priority hint (fetchpriority attribute): high for above-the-fold LCP hero images, low for offscreen images, auto (default) lets the browser decide' },
    srcSet: { control: 'text', description: 'Candidate URLs with width descriptors (srcset attribute), e.g. "/img/photo-480.webp 480w, /img/photo-960.webp 960w"' },
    sizes: { control: 'text', description: 'Sizes hint for srcset (sizes attribute), e.g. "(min-width: 992px) 45vw, 100vw"' },
    decoding: { control: 'select', options: ['async', 'sync', 'auto'], description: 'Decoding hint (decoding attribute), default async — decode off the main thread; sync only when the image must decode before paint' },
    lightbox: { control: 'boolean', description: 'Enable the lightbox: the image becomes a button that opens a full-screen preview (role="dialog", Escape/backdrop/close-button dismiss, focus restored on close)' },
    lightboxSrc: { control: 'text', description: 'Full-size image shown in the lightbox overlay; defaults to src — pass a higher-resolution file than the thumbnail' },
    lightboxIconSize: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'], description: 'Size of the lightbox close icon (Icon component size), default xl' },
    className: { control: 'text', description: 'Additional CSS class name(s), e.g. utility classes like cui-image--full-width' },
  },
  args: {
    src: 'https://picsum.photos/seed/cui-sample/800/600',
    alt: 'Sample landscape photograph',
    fit: 'cover',
    radius: 'md',
    loading: 'lazy',
    decoding: 'async',
    lightboxIconSize: 'xl',
  },
};

export default meta;

type Story = StoryObj<ImageArgs>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story:
          'A responsive image with sensible defaults: `fit="cover"`, `radius="md"` and `loading="lazy"`. The image never overflows its container (`max-width: 100%`) and shows a neutral placeholder tone while loading. `alt` is always required — decorative images should use an empty `alt=""` so screen readers skip them.',
      },
    },
  },
};
export const CroppedToBox: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-crop/800/600',
    alt: 'Landscape photo cropped into a wide banner box',
    width: 480,
    height: 240,
    fit: 'cover',
    radius: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Set `width` and `height` to reserve a fixed box (prevents layout shift while loading) and use `fit` to control how the content fills it. `cover` crops the overflow — ideal for uniform thumbnail grids where every tile must have the same dimensions.',
      },
    },
  },
};
export const Contain: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-contain/800/600',
    alt: 'Photo shown in full inside a fixed box with letterboxing',
    width: 480,
    height: 240,
    fit: 'contain',
  },
  parameters: {
    docs: {
      description: {
        story: '`fit="contain"` scales the whole image down to fit the box, letterboxing instead of cropping — use it when the entire image must stay visible (logos, diagrams, screenshots).',
      },
    },
  },
};
export const Avatar: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-avatar/200/200',
    alt: 'Portrait photo of a person',
    width: 96,
    height: 96,
    fit: 'cover',
    radius: 'full',
  },
  parameters: {
    docs: {
      description: {
        story: 'A square box with `radius="full"` renders a circular avatar; `fit="cover"` keeps the face centered instead of stretching it.',
      },
    },
  },
};
export const HeroEager: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-hero/1200/500',
    alt: 'Wide hero banner for a landing page',
    width: 640,
    height: 267,
    fit: 'cover',
    radius: 'none',
    loading: 'eager',
    fetchPriority: 'high',
    className: 'cui-image--full-width',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Above-the-fold images should use `loading="eager"` plus `fetchPriority="high"` so the browser prioritizes them for LCP. `cui-image--full-width` stretches the image to its container while `fit="cover"` keeps the crop clean.',
      },
    },
  },
};
export const Responsive: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-responsive/480/320',
    srcSet:
      'https://picsum.photos/seed/cui-responsive/480/320 480w, https://picsum.photos/seed/cui-responsive/960/640 960w, https://picsum.photos/seed/cui-responsive/1920/1280 1920w',
    sizes: '(min-width: 992px) 45vw, 100vw',
    alt: 'Landscape photo served in three widths, picked by the browser',
    width: 480,
    height: 320,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass `srcSet` (candidate URLs with width descriptors) and `sizes` (which slot the image occupies) to serve responsive variants — the browser picks the smallest adequate candidate. Include a 2x candidate (here `1920w` for a `960w` slot) so retina screens do not upscale. The component does not generate the files: build the variants with your bundler and hand the URLs over. `src` stays as the fallback. `decoding="async"` (the default) keeps decoding off the main thread.',
      },
    },
  },
};
export const Lightbox: Story = {
  args: {
    src: 'https://picsum.photos/seed/cui-lightbox/640/420',
    alt: 'Landscape photo shown as a small thumbnail',
    width: 320,
    height: 210,
    fit: 'cover',
    radius: 'lg',
    lightbox: true,
    lightboxSrc: 'https://picsum.photos/seed/cui-lightbox/1600/1050',
  },
  parameters: {
    docs: {
      description: {
        story:
          'With `lightbox`, the thumbnail becomes a real `<button>` (keyboard-operable) that opens a full-screen `role="dialog"` preview of the full-size image. The dialog is labelled with the image `alt`, focus moves to its close button on open (so keyboard users see focus inside the lightbox immediately) and is restored to the trigger on close, Tab is contained, and Escape, backdrop click or the close button dismiss it while the page scroll is locked. Use `lightboxSrc` to serve a higher-resolution file in the overlay than the thumbnail. The React and Vue adapters handle all of this internally; Twig consumers call `initImageLightbox()` once after rendering (this story wires it automatically). The close button uses the `Icon` component (`xmark`); in React/Vue the icon registry loads lazily, so call `loadIconRegistry()` at your app entry if you want the icon rendered synchronously on first open.',
      },
    },
  },
};
