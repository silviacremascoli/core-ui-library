import renderImageTemplate from './Image.twig';
import type { ImageArgs } from '../../components/Image/Image.types';
import { initImageLightbox } from '../../components/Image/Image.behavior';
import { iconTemplate } from '../Icon';

function imageTemplate(args: ImageArgs): string {
  // The lightbox close button uses the Icon component (xmark), rendered
  // synchronously from the registry (the twig bundle includes it statically).
  const closeIconMarkup = iconTemplate({
    icon: 'xmark',
    size: args.lightboxIconSize ?? 'xl',
    ariaHidden: true,
  });
  return renderImageTemplate({ ...args, closeIconMarkup });
}

function Image(args: ImageArgs): string {
  return imageTemplate(args);
}

export default Image;
export { imageTemplate, initImageLightbox };
export type { ImageArgs, ImageFit, ImageRadius, ImageLoading } from '../../components/Image/Image.types';
