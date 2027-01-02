import { Children, isValidElement, type ReactNode } from "react";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

interface ImageProps {
  src?: string;
  alt?: string;
  title?: string;
  children?: ReactNode;
}

/**
 * The images written inside a `<PostGallery>`, in order. Markdown may wrap the
 * tags in a paragraph or leave whitespace between them, so this looks through
 * whatever sits around them.
 */
export function galleryImages(children: ReactNode): GalleryImage[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<ImageProps>(child)) return [];

    const { src, alt = "", title, children: nested } = child.props;
    return src ? [{ id: src, src, alt, title }] : galleryImages(nested);
  });
}
