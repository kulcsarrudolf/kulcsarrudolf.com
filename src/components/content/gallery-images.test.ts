import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { galleryImages } from "./gallery-images";

const image = (src: string, title?: string) =>
  createElement("img", { key: src, src, alt: `Alt of ${src}`, title });

describe("galleryImages", () => {
  it("lists the images in order and skips the text between them", () => {
    expect(galleryImages([image("a.png", "First"), "\n  ", image("b.png")])).toEqual([
      { id: "a.png", src: "a.png", alt: "Alt of a.png", title: "First" },
      { id: "b.png", src: "b.png", alt: "Alt of b.png", title: undefined },
    ]);
  });

  it("finds images wrapped in a paragraph", () => {
    const paragraph = createElement("p", null, image("a.png"), " ", image("b.png"));
    expect(galleryImages(paragraph).map(({ src }) => src)).toEqual(["a.png", "b.png"]);
  });

  it("is empty when there is nothing to show", () => {
    expect(galleryImages("just text")).toEqual([]);
    expect(galleryImages(undefined)).toEqual([]);
  });
});
