import type { Meta, StoryObj } from "@storybook/react-vite";
import Text from "./Text";

const meta: Meta<typeof Text> = {
  title: "Typography/Text",
  component: Text,
  tags: ["autodocs"],

  args: {
    children: "Fast UI Text",
    color: "primary",
    size: "md",
    weight: "normal",
  },

  argTypes: {
    as: {
      control: "select",
      options: [
        "p",
        "span",
        "div",
        "label",
        "small",
        "strong",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
      ],
    },

    color: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "danger",
        "white",
        "blue",
      ],
    },

    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"],
    },

    weight: {
      control: "select",
      options: [
        "thin",
        "light",
        "normal",
        "medium",
        "semibold",
        "bold",
        "extrabold",
        "black",
      ],
    },

    align: {
      control: "select",
      options: ["left", "center", "right", "justify"],
    },

    transform: {
      control: "select",
      options: ["none", "uppercase", "lowercase", "capitalize"],
    },

    tracking: {
      control: "select",
      options: ["tighter", "tight", "normal", "wide", "wider", "widest"],
    },

    leading: {
      control: "select",
      options: ["none", "tight", "snug", "normal", "relaxed", "loose"],
    },

    select: {
      control: "select",
      options: ["none", "text", "all", "auto"],
    },

    italic: {
      control: "boolean",
    },

    underline: {
      control: "boolean",
    },

    truncate: {
      control: "boolean",
    },

    copyable: {
      control: "boolean",
    },

    gradient: {
      control: "object",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Playground: Story = {};

export const Colors: Story = {
  render: () => (
    <div className="space-y-3">
      <Text color="primary">Primary</Text>
      <Text color="secondary">Secondary</Text>
      <Text color="success">Success</Text>
      <Text color="info">Info</Text>
      <Text color="warning">Warning</Text>
      <Text color="danger">Danger</Text>
      <Text color="blue">Blue</Text>
      <div className="bg-black p-3 rounded">
        <Text color="white">White</Text>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-2">
      <Text size="xs">XS</Text>
      <Text size="sm">SM</Text>
      <Text size="md">MD</Text>
      <Text size="lg">LG</Text>
      <Text size="xl">XL</Text>
      <Text size="2xl">2XL</Text>
      <Text size="3xl">3XL</Text>
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div className="space-y-2">
      <Text weight="thin">Thin</Text>
      <Text weight="light">Light</Text>
      <Text weight="normal">Normal</Text>
      <Text weight="medium">Medium</Text>
      <Text weight="semibold">SemiBold</Text>
      <Text weight="bold">Bold</Text>
      <Text weight="extrabold">ExtraBold</Text>
      <Text weight="black">Black</Text>
    </div>
  ),
};

export const Heading: Story = {
  args: {
    as: "h1",
    size: "3xl",
    weight: "bold",
    children: "Fast UI Heading",
  },
};

export const Responsive: Story = {
  args: {
    size: {
      initial: "sm",
      md: "xl",
      lg: "3xl",
    },
    weight: {
      md: "bold",
    },
    children: "Resize Storybook viewport",
  },
};

export const Transform: Story = {
  render: () => (
    <div className="space-y-2">
      <Text transform="uppercase">uppercase text</Text>
      <Text transform="lowercase">LOWERCASE TEXT</Text>
      <Text transform="capitalize">capitalize every word</Text>
    </div>
  ),
};

export const Tracking: Story = {
  render: () => (
    <div className="space-y-2">
      <Text tracking="tight">Tracking Tight</Text>
      <Text tracking="normal">Tracking Normal</Text>
      <Text tracking="wide">Tracking Wide</Text>
      <Text tracking="widest">Tracking Widest</Text>
    </div>
  ),
};

export const Leading: Story = {
  render: () => (
    <div className="max-w-md space-y-6">
      <Text leading="tight">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequatur
        doloremque laudantium voluptate.
      </Text>

      <Text leading="loose">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequatur
        doloremque laudantium voluptate.
      </Text>
    </div>
  ),
};

export const LineClamp: Story = {
  args: {
    className: "max-w-sm",
    lineClamp: 2,
    children:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur suscipit nemo eligendi, repellat impedit sunt molestias deleniti recusandae ipsa laboriosam.",
  },
};

export const Gradient: Story = {
  args: {
    gradient: {
      from: "from-pink-500",
      via: "via-purple-500",
      to: "to-blue-500",
      direction: "r",
    },
    weight: "bold",
    size: "3xl",
    children: "Fast UI Gradient",
  },
};

export const Copyable: Story = {
  args: {
    copyable: true,
    children: "Click to copy",
  },
};

export const AllFeatures: Story = {
  args: {
    as: "h2",
    size: "3xl",
    weight: "bold",
    tracking: "wide",
    leading: "tight",
    transform: "uppercase",
    underline: true,
    gradient: {
      from: "from-indigo-500",
      via: "via-fuchsia-500",
      to: "to-pink-500",
    },
    children: "Fast UI",
  },
};
