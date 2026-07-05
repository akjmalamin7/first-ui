import type { Meta, StoryObj } from "@storybook/react-vite";
import Progress from "./Progress";

const meta: Meta<typeof Progress> = {
  title: "Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],

  args: {
    value: 40,
    min: 0,
    max: 100,
    color: "primary",
    variant: "solid",
    size: "auto",
    radius: "md",
    striped: false,
    animated: true,
    indeterminate: false,
    showValue: false,
    duration: 300,
  },

  argTypes: {
    value: {
      control: { type: "number" },
    },

    min: {
      control: { type: "number" },
    },

    max: {
      control: { type: "number" },
    },

    variant: {
      control: "select",
      options: ["solid", "soft", "outline", "gradient"],
    },

    color: {
      control: "select",
      options: ["primary", "secondary", "success", "info", "warning", "danger"],
    },

    formatter: {
      table: { disable: true },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Progress>;

// =======================
// Playground
// =======================
export const Playground: Story = {
  args: {
    value: 80
  },

  render: () => (
    <div className="space-y-3">
      <Progress value={50} color="success" />
      <Progress value={50} color="danger" />
      <Progress value={50} color="warning" />
    </div>
  )
};

// =======================
// Basic
// =======================
export const Basic: Story = {
  args: {
    value: 60,
  },
};

// =======================
// String Safe Test (IMPORTANT)
// =======================
export const StringValueFix: Story = {
  args: {
    value: 75, // ❗ now safe after fix
  },
};

// =======================
// Colors
// =======================
export const Colors: Story = {
  render: () => (
    <div className="space-y-3">
      <Progress value={50} color="primary" />
      <Progress value={50} color="secondary" />
      <Progress value={50} color="success" />
      <Progress value={50} color="info" />
      <Progress value={50} color="warning" />
      <Progress value={50} color="danger" />
    </div>
  ),
};

// =======================
// Variants
// =======================
export const Variants: Story = {
  render: () => (
    <div className="space-y-3">
      <Progress value={60} variant="solid" />
      <Progress value={60} variant="soft" />
      <Progress value={60} variant="outline" />
      <Progress value={60} variant="gradient" />
    </div>
  ),
};

// =======================
// Animated vs Striped
// =======================
export const Effects: Story = {
  render: () => (
    <div className="space-y-3">
      <Progress value={60} animated />
      <Progress value={60} striped />
      <Progress value={60} striped animated />
    </div>
  ),
};

// =======================
// Indeterminate
// =======================
export const Indeterminate: Story = {
  args: {
    indeterminate: true,
  },
};

// =======================
// Show Value
// =======================
export const ShowValue: Story = {
  args: {
    value: 72,
    showValue: true,
  },
};

// =======================
// Formatter
// =======================
export const Formatter: Story = {
  render: () => (
    <Progress value={45} formatter={(_v, p) => `Uploading ${p}%`} />
  ),
};

// =======================
// Label Positions
// =======================
export const Labels: Story = {
  render: () => (
    <div className="space-y-4">
      <Progress value={60} label="Outside Label" />
      <Progress value={60} label="Inside Label" labelPosition="inside" />
    </div>
  ),
};

// =======================
// Multi Sections
// =======================
export const MultiSections: Story = {
  render: () => (
    <Progress
      sections={[
        { value: 40, color: "success" },
        { value: 25, color: "warning" },
        { value: 20, color: "danger" },
      ]}
    />
  ),
};

// =======================
// Vertical
// =======================
export const Vertical: Story = {
  render: () => (
    <div className="h-40 flex items-end gap-4">
      <Progress value={70} vertical />
      <Progress value={40} vertical />
      <Progress value={90} vertical />
    </div>
  ),
};

// =======================
// Custom Range
// =======================
export const CustomRange: Story = {
  args: {
    value: 300,
    max: 500,
    showValue: true,
  },
};
