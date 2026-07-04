import type { Meta, StoryObj } from "@storybook/react-vite";

import Box from "../box/Box";
import Button from "../button/Button";
import Card from "../card/Card";
import Text from "../text/Text";
import Flex from "./Flex";

const meta: Meta<typeof Flex> = {
  title: "Layout/Flex",
  component: Flex,
  tags: ["autodocs"],

  args: {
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

    grow: {
      control: "boolean",
    },

    shrink: {
      control: "boolean",
    },

    fullWidth: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Flex>;

const Item = ({ children }: { children: React.ReactNode }) => (
  <Box padding={4} radius="lg" className="bg-blue-500 text-white text-center">
    {children}
  </Box>
);

export const Playground: Story = {
  render: (args) => (
    <Flex {...args}>
      <Item>One</Item>
      <Item>Two</Item>
      <Item>Three</Item>
    </Flex>
  ),
};

export const Direction: Story = {
  render: () => (
    <Flex direction="column" gap={3}>
      <Item>One</Item>
      <Item>Two</Item>
      <Item>Three</Item>
    </Flex>
  ),
};

export const Justify: Story = {
  render: () => (
    <div className="border rounded-lg p-4">
      <Flex justify="between">
        <Item>Left</Item>
        <Item>Right</Item>
      </Flex>
    </div>
  ),
};

export const Align: Story = {
  render: () => (
    <div className="h-40 border rounded-lg p-4">
      <Flex align="center" gap={4} className="h-full">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
      </Flex>
    </div>
  ),
};

export const Wrap: Story = {
  render: () => (
    <Flex wrap="wrap" gap={3} className="max-w-lg">
      {Array.from({ length: 10 }).map((_, i) => (
        <Item key={i}>{i + 1}</Item>
      ))}
    </Flex>
  ),
};

export const Inline: Story = {
  render: () => (
    <>
      <Text>Before </Text>

      <Flex inline gap={2}>
        <Button size="sm">A</Button>
        <Button size="sm">B</Button>
      </Flex>

      <Text> After</Text>
    </>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Flex
      direction={{
        initial: "column",
        md: "row",
      }}
      gap={{
        initial: 2,
        md: 6,
      }}
    >
      <Item>One</Item>
      <Item>Two</Item>
      <Item>Three</Item>
    </Flex>
  ),
};

export const Basis: Story = {
  render: () => (
    <Flex wrap="wrap" gap={4}>
      <Box basis="1/4" padding={4} className="bg-red-200 text-center">
        1/4
      </Box>

      <Box basis="3/4" padding={4} className="bg-blue-200 text-center">
        3/4
      </Box>
    </Flex>
  ),
};

export const ResponsiveBasis: Story = {
  render: () => (
    <Flex wrap="wrap" gap={4}>
      <Box
        basis={{
          initial: "full",
          md: "1/2",
          lg: "1/3",
        }}
        padding={4}
        className="bg-emerald-200 text-center"
      >
        Responsive
      </Box>

      <Box
        basis={{
          initial: "full",
          md: "1/2",
          lg: "2/3",
        }}
        padding={4}
        className="bg-amber-200 text-center"
      >
        Responsive
      </Box>
    </Flex>
  ),
};

export const Order: Story = {
  render: () => (
    <Flex gap={3}>
      <Box order={2} padding={4} className="bg-blue-200">
        Second
      </Box>

      <Box order={1} padding={4} className="bg-red-200">
        First
      </Box>

      <Box order={3} padding={4} className="bg-green-200">
        Third
      </Box>
    </Flex>
  ),
};

export const Grow: Story = {
  render: () => (
    <Flex gap={4}>
      <Box grow padding={4} className="bg-blue-200 text-center">
        Grow
      </Box>

      <Box padding={4} className="bg-red-200">
        Fixed
      </Box>
    </Flex>
  ),
};

export const Navbar: Story = {
  render: () => (
    <Flex
      justify="between"
      align="center"
      className="w-full border rounded-xl p-4"
    >
      <Text size="xl" weight="bold">
        FastUI
      </Text>

      <Flex gap={3}>
        <Button variant="plain">Docs</Button>
        <Button variant="plain">Components</Button>
        <Button>Login</Button>
      </Flex>
    </Flex>
  ),
};

export const DashboardLayout: Story = {
  render: () => (
    <Flex gap={6} wrap="wrap">
      <Card className="bg-slate-100" padding={6}>
        <Text weight="bold">Revenue</Text>

        <Text size="2xl">$12,400</Text>
      </Card>

      <Card className="bg-slate-100" padding={6}>
        <Text weight="bold">Users</Text>

        <Text size="2xl">4,250</Text>
      </Card>

      <Card className="bg-slate-100" padding={6}>
        <Text weight="bold">Orders</Text>

        <Text size="2xl">981</Text>
      </Card>
    </Flex>
  ),
};
