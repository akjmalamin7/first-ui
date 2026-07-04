import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../button/Button";
import Text from "../text/Text";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Layout/Card",
  component: Card,
  tags: ["autodocs"],

  args: {
    children: "This is a simple card.",
    shadow: "md",
    background: "white",
    padding: 4,
    radius: "lg",
    hover: false,
    fullWidth: false,
  },

  argTypes: {
    shadow: {
      control: "select",
      options: ["none", "sm", "md", "lg", "xl", "2xl"],
    },

    background: {
      control: "select",
      options: ["white", "slate", "gray", "zinc", "neutral", "transparent"],
    },

    hover: {
      control: "boolean",
    },

    fullWidth: {
      control: "boolean",
    },

    padding: {
      control: "object",
    },

    radius: {
      control: "object",
    },

    border: {
      control: "object",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Playground: Story = {};

export const Default: Story = {};

export const Shadow: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-6">
      <Card shadow="none">None</Card>

      <Card shadow="sm">Small</Card>

      <Card shadow="md">Medium</Card>

      <Card shadow="lg">Large</Card>

      <Card shadow="xl">XL</Card>

      <Card shadow="2xl">2XL</Card>
    </div>
  ),
};

export const Backgrounds: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6">
      <Card background="white" shadow={"2xl"}>
        White
      </Card>

      <Card background="slate">Slate</Card>

      <Card background="gray">Gray</Card>

      <Card background="zinc">Zinc</Card>

      <Card background="neutral">Neutral</Card>

      <div className="bg-slate-800 p-4 rounded-lg">
        <Card background="transparent">Transparent Background</Card>
      </div>
    </div>
  ),
};

export const Hover: Story = {
  args: {
    hover: true,
    children: "Hover over this card.",
  },
};

export const Responsive: Story = {
  args: {
    padding: {
      initial: 2,
      md: 6,
      lg: 8,
    },

    radius: {
      initial: "md",
      lg: "2xl",
    },

    shadow: {
      initial: "sm",
      md: "lg",
      lg: "2xl",
    },

    children: "Resize Storybook viewport.",
  },
};

export const ProductCard: Story = {
  render: () => (
    <Card
      hover
      shadow="lg"
      radius="xl"
      padding={6}
      className="max-w-sm space-y-4"
    >
      <div className="h-48 rounded-lg bg-slate-200" />

      <Text as="h3" size="xl" weight="bold">
        Fast UI Card
      </Text>

      <Text color="secondary">Beautiful reusable React UI components.</Text>

      <Button block>Buy Now</Button>
    </Card>
  ),
};

export const DashboardCard: Story = {
  render: () => (
    <Card shadow="md" padding={6} radius="xl" className="max-w-sm">
      <Text color="secondary" size="sm">
        Revenue
      </Text>

      <Text size="3xl" weight="bold">
        $12,450
      </Text>

      <Text color="success">+18.5% this month</Text>
    </Card>
  ),
};

export const PricingCard: Story = {
  render: () => (
    <Card
      hover
      shadow="xl"
      radius="2xl"
      padding={8}
      className="max-w-sm space-y-6"
    >
      <Text as="h2" size="2xl" weight="bold">
        Pro
      </Text>

      <Text size="3xl" weight="black">
        $29
      </Text>

      <div className="space-y-2">
        <Text>✔ Unlimited Components</Text>
        <Text>✔ Lifetime Updates</Text>
        <Text>✔ Premium Support</Text>
      </div>

      <Button block>Get Started</Button>
    </Card>
  ),
};
