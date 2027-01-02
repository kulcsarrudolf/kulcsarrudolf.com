import type { Meta, StoryObj } from "@storybook/react-vite";

import PostGallery from "./PostGallery";
import PostImage from "./PostImage";

const meta = {
  title: "Content/PostGallery",
  component: PostGallery,
  parameters: {
    docs: {
      description: {
        component:
          "Several images from a post as a grid of small previews, written in markdown as `<PostImage>` tags inside a `<PostGallery>`. Click one to open the full-screen viewer, which pages left and right through all of them.",
      },
    },
  },
} satisfies Meta<typeof PostGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: [
      <PostImage
        key="logo"
        src="/images/me-logo.png"
        alt="Rudolf's avatar"
        title="The first image"
      />,
      <PostImage
        key="diagram"
        src="https://res.cloudinary.com/dialh0kqy/image/upload/q_auto/f_auto/v1790791198/diamond-system-diagram.png"
        alt="A system diagram"
        title="The second image"
      />,
    ],
  },
};

export const SingleImage: Story = {
  args: {
    children: <PostImage src="/images/me-logo.png" alt="Rudolf's avatar" title="The only image" />,
  },
};
