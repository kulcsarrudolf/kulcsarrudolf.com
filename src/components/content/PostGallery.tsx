import { useMemo, useState, type ReactNode } from "react";

import { Image, ImageRatio, PhotoViewer, type ZZImage } from "zimme-zoom";

import { galleryImages } from "./gallery-images";

interface PostGalleryProps {
  /** `<PostImage>` tags. Only their `src`, `alt` and `title` are used. */
  children?: ReactNode;
}

const SIZE = { ratio: ImageRatio.Square, width: "100%" };

/**
 * Several images from a post as a grid of small previews. Clicking one opens
 * the full-screen viewer, which pages left and right through all of them.
 */
const PostGallery = ({ children }: PostGalleryProps) => {
  const images = useMemo(() => galleryImages(children), [children]);
  const [selectedImage, setSelectedImage] = useState<ZZImage | null>(null);

  return (
    <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {images.map((image) => (
        <Image key={image.id} image={image} size={SIZE} onClick={() => setSelectedImage(image)} />
      ))}
      <PhotoViewer
        images={images}
        selectedImage={selectedImage}
        onImageChange={setSelectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

export default PostGallery;
