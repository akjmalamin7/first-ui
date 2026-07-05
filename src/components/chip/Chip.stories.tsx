import type { Meta, StoryObj } from "@storybook/react-vite";

import Chip from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Data Display/Chip",
  component: Chip,
  tags: ["autodocs"],

  args: {
    children: "React",
    variant: "soft",
    color: "primary",
    size: "md",
    radius: "full",
    shadow: "none",
    bordered: false,
    disabled: false,
    clickable: false,
    selectable: false,
    selected: false,
    loading: false,
    removable: false,
    truncate: false,
    uppercase: false,
    fullWidth: false,
  },
};

export default meta;

type Story = StoryObj<typeof Chip>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip variant="soft">Soft</Chip>
      <Chip variant="solid">Solid</Chip>
      <Chip variant="outline">Outline</Chip>
      <Chip variant="subtle">Subtle</Chip>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip color="primary">Primary</Chip>
      <Chip color="secondary">Secondary</Chip>
      <Chip color="success">Success</Chip>
      <Chip color="warning">Warning</Chip>
      <Chip color="danger">Danger</Chip>
      <Chip color="info">Info</Chip>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Chip size="xs">XS</Chip>
      <Chip size="sm">SM</Chip>
      <Chip size="md">MD</Chip>
      <Chip size="lg">LG</Chip>
    </div>
  ),
};

export const ResponsiveSize: Story = {
  render: () => (
    <Chip
      size={{
        initial: "xs",
        md: "sm",
        lg: "lg",
      }}
    >
      Responsive
    </Chip>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="flex gap-3">
      <Chip radius={0}>0</Chip>
      <Chip radius={2}>2</Chip>
      <Chip radius={4}>4</Chip>
      <Chip radius={6}>6</Chip>
      <Chip radius="full">Full</Chip>
    </div>
  ),
};

export const Shadow: Story = {
  render: () => (
    <div className="flex gap-4 p-6">
      <Chip shadow="sm">SM</Chip>
      <Chip shadow="md">MD</Chip>
      <Chip shadow="lg">LG</Chip>
      <Chip shadow="xl">XL</Chip>
    </div>
  ),
};

export const Bordered: Story = {
  render: () => <Chip bordered>Bordered</Chip>,
};

export const Clickable: Story = {
  render: () => (
    <Chip clickable onClick={() => alert("Clicked")}>
      Click Me
    </Chip>
  ),
};

export const Selectable: Story = {
  render: () => (
    <Chip selectable onSelect={(selected) => console.log(selected)}>
      Select Me
    </Chip>
  ),
};

export const Selected: Story = {
  render: () => (
    <Chip selectable selected>
      Selected
    </Chip>
  ),
};

export const Loading: Story = {
  render: () => <Chip loading>Saving...</Chip>,
};

export const LeftSection: Story = {
  render: () => <Chip leftSection={<span>🔥</span>}>Trending</Chip>,
};

export const RightSection: Story = {
  render: () => <Chip rightSection={<span>→</span>}>Next</Chip>,
};

export const BothSections: Story = {
  render: () => (
    <Chip leftSection={<span>📧</span>} rightSection={<span>✓</span>}>
      Inbox
    </Chip>
  ),
};

export const Removable: Story = {
  render: () => (
    <Chip removable onRemove={() => alert("Removed")}>
      React
    </Chip>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Chip disabled clickable>
      Disabled
    </Chip>
  ),
};

export const Uppercase: Story = {
  render: () => <Chip uppercase>uppercase chip</Chip>,
};

export const Truncate: Story = {
  render: () => (
    <div className="w-40">
      <Chip truncate>This is a very very long chip text</Chip>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className="w-80">
      <Chip fullWidth>Full Width</Chip>
    </div>
  ),
};

export const Combination: Story = {
  render: () => (
    <Chip
      variant="solid"
      color="success"
      size="lg"
      shadow="lg"
      bordered
      selectable
      selected
      removable
      leftSection={<span>🚀</span>}
      rightSection={<span>✓</span>}
    >
      Production Ready
    </Chip>
  ),
};
