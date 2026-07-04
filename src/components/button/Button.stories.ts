import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "@storybook/test";
import { Button } from "./Button"; // আপনার Button কম্পোনেন্টের সঠিক পাথ অনুযায়ী এটি চেঞ্জ করতে পারেন

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    // কম্পোনেন্টটিকে ক্যানভাসের একদম মাঝখানে দেখানোর জন্য
    layout: "centered",
  },
  // অটোমেটিক ডকুমেন্টেশন (Autodocs) পেজ তৈরি করার জন্য
  tags: ["autodocs"],
  // স্টোরিবুকের কন্ট্রোল প্যানেলে ড্রপডাউন সিলেক্ট অপশন দেখানোর জন্য
  argTypes: {
    color: {
      options: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "danger",
        "white",
        "blue",
        "indigo",
      ],
      control: { type: "select" },
    },
    variant: {
      options: ["fill", "solid", "outline", "plain", "link"],
      control: { type: "select" },
    },
    size: {
      options: ["xs", "sm", "md", "lg"],
      control: { type: "select" },
      description:
        "Accepts standard sizes or custom Tailwind responsive classes",
    },
    block: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
  },
  // ডিফল্ট অ্যাকশন স্পাই (onClick টেস্ট করার জন্য)
  args: {
    onClick: fn(),
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof Button>;

// --- 1. Default / Basic Story ---
export const Default: Story = {
  args: {
    children: "Click Me",
    variant: "fill",
    color: "primary",
    size: "md",
  },
};

// --- 2. Variants Stories ---
export const Fill: Story = {
  args: {
    variant: "fill",
    color: "primary",
    children: "Fill Button",
  },
};

export const Solid: Story = {
  args: {
    variant: "solid",
    color: "primary",
    children: "Solid Button",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    color: "primary",
    children: "Outline Button",
  },
};

export const Plain: Story = {
  args: {
    variant: "plain",
    color: "primary",
    children: "Plain Button",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    color: "primary",
    children: "Link Button",
  },
};

// --- 3. Colors Showcase ---
export const Secondary: Story = {
  args: { color: "secondary", children: "Secondary" },
};

export const Success: Story = {
  args: { color: "success", children: "Success" },
};

export const Danger: Story = {
  args: { color: "danger", children: "Danger" },
};

export const Warning: Story = {
  args: { color: "warning", children: "Warning", className: "text-black" },
};

// --- 4. Sizes Stories ---
export const ExtraSmall: Story = {
  args: { size: "xs", children: "Extra Small" },
};

export const Small: Story = {
  args: { size: "sm", children: "Small" },
};

export const Medium: Story = {
  args: { size: "md", children: "Medium" },
};

export const Large: Story = {
  args: { size: "lg", children: "Large" },
};

// --- 5. Advanced / Responsive Props Showcase ---
export const ResponsiveSize: Story = {
  name: "Responsive Size (Tailwind Classes)",
  args: {
    // মোবাইল স্ক্রিনে ছোট, বড় স্ক্রিনে অনেক বড় হবে
    size: { sm: "sm", md: "lg", lg: "xl" },
    color: "blue",
    children: "Resize Window to Test",
  },
};

export const ResponsiveWidth: Story = {
  name: "Responsive Width (Block)",
  args: {
    className: "w-full md:w-auto",
    color: "blue",
    children: "Full Width on Mobile",
  },
};

export const WithIcon: Story = {
  args: {
    color: "primary",
    children: "Get Started",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled Button",
  },
};
