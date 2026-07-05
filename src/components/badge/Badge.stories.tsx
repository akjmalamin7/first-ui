import type { Meta, StoryObj } from "@storybook/react-vite";

import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Data Display/Badge",
  component: Badge,
  tags: ["autodocs"],

  args: {
    children: "Badge",
    variant: "soft",
    status: "primary",
    size: "md",
    radius: "full",
    shadow: "none",
    bordered: false,
    disabled: false,
    clickable: false,
    uppercase: false,
    truncate: false,
    dot: false,
    pulse: false,
    loading: false,
    removable: false,
    fullWidth: false,
  },

  argTypes: {
    variant: {
      control: "select",
      options: ["soft", "solid", "outline", "subtle"],
    },

    status: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info"],
    },

    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },

    shadow: {
      control: "select",
      options: ["none", "sm", "md", "lg", "xl"],
    },

    bordered: { control: "boolean" },
    clickable: { control: "boolean" },
    disabled: { control: "boolean" },
    dot: { control: "boolean" },
    pulse: { control: "boolean" },
    loading: { control: "boolean" },
    removable: { control: "boolean" },
    uppercase: { control: "boolean" },
    truncate: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge variant="soft">Soft</Badge>

      <Badge variant="solid">Solid</Badge>

      <Badge variant="outline">Outline</Badge>

      <Badge variant="subtle">Subtle</Badge>
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge status="primary">Primary</Badge>

      <Badge status="secondary">Secondary</Badge>

      <Badge status="success">Success</Badge>

      <Badge status="warning">Warning</Badge>

      <Badge status="danger">Danger</Badge>

      <Badge status="info">Info</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="xs">XS</Badge>

      <Badge size="sm">SM</Badge>

      <Badge size="md">MD</Badge>

      <Badge size="lg">LG</Badge>
    </div>
  ),
};

export const ResponsiveSize: Story = {
  render: () => (
    <Badge
      size={{
        initial: "xs",
        md: "sm",
        lg: "lg",
      }}
    >
      Responsive Size
    </Badge>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge radius={0}>0</Badge>

      <Badge radius={2}>2</Badge>

      <Badge radius={4}>4</Badge>

      <Badge radius={6}>6</Badge>

      <Badge radius="full">Full</Badge>
    </div>
  ),
};

export const Dot: Story = {
  render: () => (
    <Badge dot status="success">
      Online
    </Badge>
  ),
};

export const Pulse: Story = {
  render: () => (
    <Badge pulse status="success">
      Live
    </Badge>
  ),
};

export const Count: Story = {
  render: () => (
    <div className="flex gap-3">
      <Badge count={3} />

      <Badge count={18} />

      <Badge count={125} />

      <Badge count={999} max={99} />
    </div>
  ),
};

export const ShowZero: Story = {
  render: () => <Badge count={0} showZero />,
};

export const Loading: Story = {
  render: () => <Badge loading>Loading...</Badge>,
};

export const LeftRightSection: Story = {
  render: () => (
    <Badge leftSection={<span>🔥</span>} rightSection={<span>→</span>}>
      Trending
    </Badge>
  ),
};

export const Clickable: Story = {
  render: () => (
    <Badge clickable onClick={() => alert("Clicked")}>
      Click Me
    </Badge>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Badge disabled clickable>
      Disabled
    </Badge>
  ),
};

export const Bordered: Story = {
  render: () => <Badge bordered>Bordered</Badge>,
};

export const Shadow: Story = {
  render: () => (
    <div className="flex gap-4 p-6">
      <Badge shadow="sm">SM</Badge>

      <Badge shadow="md">MD</Badge>

      <Badge shadow="lg">LG</Badge>

      <Badge shadow="xl">XL</Badge>
    </div>
  ),
};

export const Uppercase: Story = {
  render: () => <Badge uppercase>uppercase badge</Badge>,
};

export const Truncate: Story = {
  render: () => (
    <div className="w-44">
      <Badge truncate>This is a very very very long badge text</Badge>
    </div>
  ),
};

export const Removable: Story = {
  render: () => (
    <Badge removable onRemove={() => alert("Removed")}>
      React
    </Badge>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className="w-72">
      <Badge fullWidth>Full Width</Badge>
    </div>
  ),
};

export const Combination: Story = {
  render: () => (
    <Badge
      variant="solid"
      status="success"
      size="lg"
      shadow="lg"
      bordered
      pulse
      removable
      leftSection={<span>🚀</span>}
      rightSection={<span>✓</span>}
    >
      Production Ready
    </Badge>
  ),
};
