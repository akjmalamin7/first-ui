import type { Meta, StoryObj } from "@storybook/react-vite";
import Skeleton from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],

  args: {
    visible: true,
    animation: "wave",
    width: 40,
    height: 4,
    radius: "md",
    duration: 1500,
    delay: 0,
    color: "#e5e7eb",
    highlightColor: "#f8fafc",
    rounded: false,
    circle: false,
    inline: false,
    fullWidth: false,
    fitContent: false,
  },

  argTypes: {
    animation: {
      control: "select",
      options: ["wave", "pulse", "shine", "none"],
    },

    lines: {
      control: {
        type: "range",
        min: 1,
        max: 8,
        step: 1,
      },
    },

    duration: {
      control: {
        type: "range",
        min: 500,
        max: 4000,
        step: 100,
      },
    },

    delay: {
      control: {
        type: "range",
        min: 0,
        max: 2000,
        step: 100,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Playground: Story = {};

export const Rectangle: Story = {
  args: {
    width: 64,
    height: 6,
  },
};

export const Rounded: Story = {
  args: {
    width: 64,
    height: 6,
    rounded: true,
  },
};

export const Circle: Story = {
  args: {
    circle: true,
    size: 16,
  },
};

export const TextLines: Story = {
  args: {
    lines: 4,
    fullWidth: true,
  },
};

export const Pulse: Story = {
  args: {
    animation: "pulse",
    width: 64,
    height: 6,
  },
};

export const Shine: Story = {
  args: {
    animation: "shine",
    width: 64,
    height: 6,
  },
};

export const NoAnimation: Story = {
  args: {
    animation: "none",
    width: 64,
    height: 6,
  },
};

export const Inline: Story = {
  render: () => (
    <div className="space-x-2">
      <Skeleton inline width={16} height={4} />
      <Skeleton inline width={24} height={4} />
      <Skeleton inline width={12} height={4} />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    height: 6,
  },
};

export const CustomColors: Story = {
  args: {
    width: 64,
    height: 6,
    color: "#d1d5db",
    highlightColor: "#ffffff",
  },
};

export const LoadingWrapper: Story = {
  render: () => (
    <Skeleton visible>
      <div className="rounded-lg border p-6">
        <h3 className="font-semibold">Profile</h3>
        <p>This content is hidden while loading.</p>
      </div>
    </Skeleton>
  ),
};

export const LoadedContent: Story = {
  render: () => (
    <Skeleton visible={false}>
      <div className="rounded-lg border p-6">
        <h3 className="font-semibold">Profile Loaded 🎉</h3>
        <p>Skeleton has disappeared.</p>
      </div>
    </Skeleton>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <div className="w-80 space-y-4 rounded-lg border p-4">
      <Skeleton circle size={12} />

      <Skeleton width={40} height={5} />

      <Skeleton lines={3} />

      <Skeleton width={24} height={8} rounded />
    </div>
  ),
};

export const AvatarWithText: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Skeleton circle size={14} />

      <div className="flex-1 space-y-2">
        <Skeleton width={32} height={4} />
        <Skeleton width={56} height={4} />
      </div>
    </div>
  ),
};

export const ResponsiveSize: Story = {
  args: {
    width: {
      initial: 24,
      md: 40,
      lg: 64,
    },
    height: {
      initial: 4,
      md: 5,
      lg: 6,
    },
  },
};
