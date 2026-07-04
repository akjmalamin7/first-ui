import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../button/Button";
import Card from "../card/Card";
import Text from "../text/Text";
import Stack from "./Stack";

const meta: Meta<typeof Stack> = {
  title: "Layout/Stack",
  component: Stack,
  tags: ["autodocs"],

  args: {
    direction: "column",
    gap: 4,
  },

  argTypes: {
    direction: {
      control: "object",
    },
    gap: {
      control: "object",
    },
    justify: {
      control: "select",
      options: ["start", "center", "end", "between", "around", "evenly"],
    },
    align: {
      control: "select",
      options: ["start", "center", "end", "stretch", "baseline"],
    },
    wrap: {
      control: "select",
      options: ["nowrap", "wrap", "wrap-reverse"],
    },
    inline: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Stack>;

export const Playground: Story = {
  render: (args) => (
    <Stack {...args}>
      <Button>First</Button>
      <Button color="success">Second</Button>
      <Button color="danger">Third</Button>
    </Stack>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Stack gap={4}>
      <Button>Dashboard</Button>
      <Button color="success">Projects</Button>
      <Button color="warning">Settings</Button>
    </Stack>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Stack direction="row" gap={4}>
      <Button>Home</Button>
      <Button color="success">About</Button>
      <Button color="danger">Contact</Button>
    </Stack>
  ),
};

export const Gap: Story = {
  render: () => (
    <Stack direction="row" gap={8}>
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </Stack>
  ),
};

export const Justify: Story = {
  render: () => (
    <div className="w-full border rounded-lg p-4">
      <Stack direction="row" justify="between">
        <Button>Left</Button>
        <Button>Right</Button>
      </Stack>
    </div>
  ),
};

export const Align: Story = {
  render: () => (
    <div className="h-40 border rounded-lg p-4">
      <Stack direction="row" align="center" className="h-full" gap={4}>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button>Medium</Button>
      </Stack>
    </div>
  ),
};

export const Wrap: Story = {
  render: () => (
    <Stack direction="row" wrap="wrap" gap={3} className="max-w-md">
      {Array.from({ length: 12 }).map((_, index) => (
        <Button key={index}>Item {index + 1}</Button>
      ))}
    </Stack>
  ),
};

export const Inline: Story = {
  render: () => (
    <>
      <Text>Before </Text>

      <Stack inline direction="row" gap={2}>
        <Button size="sm">A</Button>
        <Button size="sm">B</Button>
        <Button size="sm">C</Button>
      </Stack>

      <Text> After</Text>
    </>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Stack
      direction={{
        initial: "column",
        md: "row",
      }}
      gap={{
        initial: 2,
        md: 6,
      }}
    >
      <Button>First</Button>
      <Button color="success">Second</Button>
      <Button color="danger">Third</Button>
    </Stack>
  ),
};

export const NavbarExample: Story = {
  render: () => (
    <Stack
      direction="row"
      justify="between"
      align="center"
      className="w-full rounded-lg border p-4"
    >
      <Text as="h3" weight="bold" size="xl">
        FastUI
      </Text>

      <Stack direction="row" gap={3}>
        <Button variant="plain">Home</Button>

        <Button variant="plain">Docs</Button>

        <Button>Login</Button>
      </Stack>
    </Stack>
  ),
};

export const CardActions: Story = {
  render: () => (
    <Card padding={6} className="max-w-md">
      <Text as="h3" weight="bold" size="xl">
        Delete Project
      </Text>

      <Text className="mt-2">This action cannot be undone.</Text>

      <Stack direction="row" justify="end" gap={3} className="mt-6">
        <Button variant="outline">Cancel</Button>

        <Button color="danger">Delete</Button>
      </Stack>
    </Card>
  ),
};

export const PricingActions: Story = {
  render: () => (
    <Card padding={8} className="max-w-sm">
      <Stack gap={6}>
        <Text size="2xl" weight="bold">
          Pro Plan
        </Text>

        <Text color="secondary">Everything you need to build modern apps.</Text>

        <Stack direction="row" gap={3}>
          <Button block>Buy Now</Button>

          <Button variant="outline" block>
            Learn More
          </Button>
        </Stack>
      </Stack>
    </Card>
  ),
};
