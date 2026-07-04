import type { Meta, StoryObj } from "@storybook/react-vite";

import Divider from "./Divider";

const meta: Meta<typeof Divider> = {
  title: "Layout/Divider",
  component: Divider,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Divider>;

export const Playground: Story = {};

export const Horizontal: Story = {
  render: () => <Divider />,
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-32">
      <Divider orientation="vertical" />
    </div>
  ),
};

export const Dashed: Story = {
  render: () => <Divider variant="dashed" />,
};

export const Dotted: Story = {
  render: () => <Divider variant="dotted" />,
};

export const Label: Story = {
  render: () => <Divider label="OR" />,
};

export const Colors: Story = {
  render: () => (
    <div className="space-y-5">
      <Divider color="default" />
      <Divider color="primary" />
      <Divider color="success" />
      <Divider color="warning" />
      <Divider color="danger" />
    </div>
  ),
};
