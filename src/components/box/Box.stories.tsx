import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../button/Button";
import Text from "../text/Text";
import Box from "./Box";

const meta: Meta<typeof Box> = {
  title: "Layout/Box",
  component: Box,
  tags: ["autodocs"],

  args: {
    children: "This is a Box component",
    padding: 4,
    radius: "lg",
    border: "none",
  },

  argTypes: {
    padding: {
      control: "object",
    },

    margin: {
      control: "object",
    },

    radius: {
      control: "object",
    },

    border: {
      control: "object",
    },

    display: {
      control: "select",
      options: ["block", "inline", "inline-block", "flex", "grid", "hidden"],
    },

    position: {
      control: "select",
      options: ["static", "relative", "absolute", "fixed", "sticky"],
    },

    overflow: {
      control: "select",
      options: ["visible", "hidden", "auto", "scroll"],
    },

    fullWidth: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Box>;

export const Playground: Story = {};

export const Default: Story = {
  render: () => (
    <Box className="bg-slate-100" padding={4}>
      Default Box
    </Box>
  ),
};

export const Padding: Story = {
  render: () => (
    <div className="flex gap-4">
      <Box className="bg-blue-100" padding={2}>
        p-2
      </Box>

      <Box className="bg-blue-100" padding={4}>
        p-4
      </Box>

      <Box className="bg-blue-100" padding={8}>
        p-8
      </Box>
    </div>
  ),
};

export const BorderRadius: Story = {
  render: () => (
    <div className="flex gap-4">
      <Box className="bg-sky-100" radius="sm" padding={4}>
        sm
      </Box>

      <Box className="bg-sky-100" radius="lg" padding={4}>
        lg
      </Box>

      <Box className="bg-sky-100" radius="2xl" padding={4}>
        2xl
      </Box>

      <Box className="bg-sky-100 rounded-full" padding={4}>
        full
      </Box>
    </div>
  ),
};

export const Borders: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <Box border="thin" padding={4}>
        Thin Border
      </Box>

      <Box border="2" padding={4}>
        Medium Border
      </Box>

      <Box border="thin" padding={4}>
        Thick Border
      </Box>

      <Box border="none" padding={4}>
        No Border
      </Box>
    </div>
  ),
};

export const Flex: Story = {
  render: () => (
    <Box display="flex" className="gap-3 bg-slate-100" padding={4}>
      <Button>Button 1</Button>

      <Button color="success">Button 2</Button>

      <Button color="danger">Button 3</Button>
    </Box>
  ),
};

export const Grid: Story = {
  render: () => (
    <Box display="grid" className="grid-cols-3 gap-4">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Box key={item} padding={4} className="bg-slate-100 text-center">
          {item}
        </Box>
      ))}
    </Box>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Box
      className="bg-indigo-100"
      padding={{
        initial: 2,
        md: 6,
        lg: 10,
      }}
      radius={{
        initial: "md",
        lg: "2xl",
      }}
    >
      Resize Storybook viewport
    </Box>
  ),
};

export const ProfileCard: Story = {
  render: () => (
    <Box
      padding={6}
      radius="xl"
      border="thin"
      className="max-w-sm bg-white space-y-4 shadow-lg"
    >
      <div className="w-20 h-20 rounded-full bg-slate-300" />

      <Text as="h3" weight="bold" size="xl">
        Al Amin
      </Text>

      <Text color="secondary">Frontend Developer</Text>

      <Button block>View Profile</Button>
    </Box>
  ),
};

export const Overflow: Story = {
  render: () => (
    <Box overflow="auto" className="w-72 h-32 bg-slate-100" padding={4}>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur
      molestiae minus voluptates voluptate officia blanditiis ducimus
      consequuntur recusandae sint labore, commodi deserunt aliquid eligendi
      enim reiciendis ipsam autem asperiores corporis.
    </Box>
  ),
};
