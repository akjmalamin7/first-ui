import type { Meta, StoryObj } from "@storybook/react-vite";

import Spinner from "./Spinner";

const meta: Meta<typeof Spinner> = {
  title: "Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],

  args: {
    size: "md",
    color: "primary",
    variant: "border",
    speed: "normal",
    thickness: 2,
    loading: true,
    center: false,
    overlay: false,
    fullScreen: false,
    label: "",
  },

  argTypes: {
    variant: {
      control: "select",
      options: ["border", "dots", "grow"],
    },

    color: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info"],
    },

    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },

    speed: {
      control: "select",
      options: ["slow", "normal", "fast"],
    },

    thickness: {
      control: {
        type: "range",
        min: 1,
        max: 8,
        step: 1,
      },
    },

    loading: {
      control: "boolean",
    },

    center: {
      control: "boolean",
    },

    overlay: {
      control: "boolean",
    },

    fullScreen: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <Spinner variant="border" />

      <Spinner variant="dots" />

      <Spinner variant="grow" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner color="primary" />

      <Spinner color="secondary" />

      <Spinner color="success" />

      <Spinner color="warning" />

      <Spinner color="danger" />

      <Spinner color="info" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="xs" />

      <Spinner size="sm" />

      <Spinner size="md" />

      <Spinner size="lg" />

      <Spinner size="xl" />
    </div>
  ),
};

export const ResponsiveSize: Story = {
  render: () => (
    <Spinner
      size={{
        initial: "xs",
        md: "md",
        lg: "xl",
      }}
    />
  ),
};

export const Speed: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner speed="slow" />

      <Spinner speed="normal" />

      <Spinner speed="fast" />
    </div>
  ),
};

export const Thickness: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner thickness={1} />

      <Spinner thickness={2} />

      <Spinner thickness={4} />

      <Spinner thickness={6} />
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => <Spinner label="Loading..." />,
};

export const Center: Story = {
  render: () => (
    <div className="h-52 border rounded-lg">
      <Spinner center label="Centered" />
    </div>
  ),
};

export const Overlay: Story = {
  render: () => (
    <div className="relative h-56 overflow-hidden rounded-lg border">
      <div className="p-8">
        <h3 className="mb-2 text-lg font-semibold">Content</h3>

        <p>Spinner overlay example.</p>
      </div>

      <Spinner overlay label="Loading..." />
    </div>
  ),
};

export const FullScreen: Story = {
  render: () => <Spinner fullScreen overlay label="Loading..." />,
};

export const LoadingWrapper: Story = {
  render: () => (
    <Spinner loading>
      <div className="rounded-lg border p-8">
        This content will be hidden while loading.
      </div>
    </Spinner>
  ),
};

export const LoadedContent: Story = {
  render: () => (
    <Spinner loading={false}>
      <div className="rounded-lg border p-8">Loading finished 🎉</div>
    </Spinner>
  ),
};

export const Combination: Story = {
  render: () => (
    <Spinner
      variant="border"
      color="success"
      size="xl"
      speed="fast"
      thickness={4}
      label="Fetching Data..."
    />
  ),
};
