// Image Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

import type { IconSize } from '../Icon/Icon.types';

export type ImageFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
export type ImageRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';
export type ImageLoading = 'lazy' | 'eager';
export type ImageFetchPriority = 'high' | 'low' | 'auto';
export type ImageDecoding = 'async' | 'sync' | 'auto';

export interface ImageProps {
  /** Image source URL (required) */
  src: string;

  /** Alternative text (required): describes the image for screen readers and shows while loading */
  alt: string;

  /** Intrinsic width in px, rendered as the width attribute; with height it reserves space and prevents layout shift */
  width?: number | string;

  /** Intrinsic height in px, rendered as the height attribute; when both width and height are set, pair with `fit` to control cropping */
  height?: number | string;

  /** How the image content fits its box (object-fit) */
  fit?: ImageFit;

  /** Corner radius of the image */
  radius?: ImageRadius;

  /** Native loading strategy: lazy (default, offscreen images load on scroll) or eager (load immediately, for hero/LCP images) */
  loading?: ImageLoading;

  /** Fetch priority hint (rendered as the fetchpriority attribute): 'high' for above-the-fold LCP hero images, 'low' for offscreen images, 'auto' (default) lets the browser decide */
  fetchPriority?: ImageFetchPriority;

  /** Candidate image URLs with width descriptors (rendered as the srcset attribute), e.g. '/img/photo-480.webp 480w, /img/photo-960.webp 960w' — generate the variants at build time */
  srcSet?: string;

  /** Sizes hint telling the browser which candidate to pick (rendered as the sizes attribute); pair with srcSet, e.g. '(min-width: 992px) 45vw, 100vw' */
  sizes?: string;

  /** Decoding hint (rendered as the decoding attribute), default 'async' — lets the browser decode off the main thread; use 'sync' only when the image must be decoded before paint */
  decoding?: ImageDecoding;

  /** Enable the lightbox: the image becomes a button that opens a full-screen preview overlay (Escape, backdrop click and the close button dismiss it; focus is restored on close) */
  lightbox?: boolean;

  /** Full-size image shown in the lightbox overlay; defaults to `src` — pass a higher-resolution file than the thumbnail */
  lightboxSrc?: string;

  /** Size of the lightbox close icon (Icon component size), default 'xl' */
  lightboxIconSize?: IconSize;

  /** Additional CSS class name(s) */
  className?: string;
}

export interface ImageArgs {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fit?: ImageFit;
  radius?: ImageRadius;
  loading?: ImageLoading;
  fetchPriority?: ImageFetchPriority;
  srcSet?: string;
  sizes?: string;
  decoding?: ImageDecoding;
  lightbox?: boolean;
  lightboxSrc?: string;
  lightboxIconSize?: IconSize;
  className?: string;
}
