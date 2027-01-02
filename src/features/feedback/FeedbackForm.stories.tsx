import type { Meta, StoryObj } from "@storybook/react-vite";

import FeedbackForm from "./FeedbackForm";

const meta = {
  title: "Feedback/FeedbackForm",
  component: FeedbackForm,
  parameters: {
    docs: {
      description: {
        component:
          "The anonymous questions on /feedback, posted to Web3Forms using `VITE_WEB3FORMS_ACCESS_KEY`. Storybook does not load `.env.local`, so submitting here shows the error state without sending anything.",
      },
    },
  },
} satisfies Meta<typeof FeedbackForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
