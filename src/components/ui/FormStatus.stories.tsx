import type { Meta, StoryObj } from "@storybook/react-vite";

import FormStatus from "./FormStatus";

const meta = {
  title: "UI/FormStatus",
  component: FormStatus,
  args: { tone: "success", children: "Form Submitted Successfully" },
  parameters: {
    docs: {
      description: {
        component: "The line under a form that says whether it was sent.",
      },
    },
  },
} satisfies Meta<typeof FormStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};

export const Error: Story = {
  args: { tone: "error", children: "Error submitting form. Please try again." },
};
