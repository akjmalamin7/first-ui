import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../button/Button";
import Alert from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],

  args: {
    variant: "soft",
    status: "primary",
    size: "md",
    title: "Alert Title",
    children:
      "This is an alert message. Use it to display important information.",
    rounded: true,
    bordered: false,
    closable: false,
    loading: false,
    hideIcon: false,
    fullWidth: true,
  },

  argTypes: {
    variant: {
      control: "select",
      options: ["soft", "solid", "outline", "subtle", "left-accent"],
    },

    status: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info"],
    },

    color: {
      control: "select",
      options: [
        undefined,
        "primary",
        "secondary",
        "success",
        "warning",
        "danger",
        "info",
      ],
    },

    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },

    bordered: {
      control: "boolean",
    },

    rounded: {
      control: "boolean",
    },

    closable: {
      control: "boolean",
    },

    loading: {
      control: "boolean",
    },

    hideIcon: {
      control: "boolean",
    },

    fullWidth: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <Alert variant="soft">Soft Alert</Alert>

      <Alert variant="solid">Solid Alert</Alert>

      <Alert variant="outline">Outline Alert</Alert>

      <Alert variant="subtle">Subtle Alert</Alert>

      <Alert variant="left-accent">Left Accent Alert</Alert>
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div className="space-y-4">
      <Alert status="primary">Primary</Alert>

      <Alert status="secondary">Secondary</Alert>

      <Alert status="success">Success</Alert>

      <Alert status="warning">Warning</Alert>

      <Alert status="danger">Danger</Alert>

      <Alert status="info">Info</Alert>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Alert size="sm">Small Alert</Alert>

      <Alert size="md">Medium Alert</Alert>

      <Alert size="lg">Large Alert</Alert>
    </div>
  ),
};

export const Closable: Story = {
  render: () => (
    <Alert closable status="warning" title="Closable">
      Click the × button.
    </Alert>
  ),
};

export const Loading: Story = {
  render: () => (
    <Alert loading title="Uploading...">
      Please wait while your files are uploading.
    </Alert>
  ),
};

export const Bordered: Story = {
  render: () => (
    <Alert bordered status="success" title="Bordered Alert">
      Border is enabled.
    </Alert>
  ),
};

export const Actions: Story = {
  render: () => (
    <Alert
      status="warning"
      title="Update Available"
      actions={<Button size="sm">Update</Button>}
    >
      A new version is available.
    </Alert>
  ),
};

export const CustomIcon: Story = {
  render: () => (
    <Alert title="Rocket" icon={<span>🚀</span>}>
      Custom icon example.
    </Alert>
  ),
};

export const HideIcon: Story = {
  render: () => (
    <Alert hideIcon title="Hidden Icon">
      Default icon is hidden.
    </Alert>
  ),
};

export const OverrideColor: Story = {
  render: () => (
    <Alert status="success" color="danger" title="Override">
      Status is success but color is danger.
    </Alert>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Alert status="info" title="Long Content">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi
      repudiandae cumque explicabo, ipsum nemo quos laboriosam officia mollitia
      rerum atque recusandae provident.
    </Alert>
  ),
};

export const Rounded: Story = {
  render: () => (
    <Alert rounded status="success">
      Rounded Alert
    </Alert>
  ),
};

export const WithoutTitle: Story = {
  render: () => <Alert status="danger">Something went wrong.</Alert>,
};

export const AllFeatures: Story = {
  render: () => (
    <Alert
      variant="left-accent"
      status="success"
      size="lg"
      bordered
      closable
      title="Everything Enabled"
      actions={<Button size="sm">View</Button>}
    >
      This alert demonstrates almost every available feature.
    </Alert>
  ),
};
