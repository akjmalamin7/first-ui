import type { Meta, StoryObj } from "@storybook/react-vite";

import Container from "./Container";

const meta: Meta<typeof Container> = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],

  args: {
    size: "xl",
  },
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Playground: Story = {
  render: (args) => (
    <div className="bg-slate-100 py-10">
      <Container {...args} className="bg-blue-200">
        <div className="h-32 flex items-center justify-center">Container</div>
      </Container>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-5 bg-slate-100 py-10">
      {(["xs", "sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
        <Container key={size} size={size} className="bg-blue-200">
          <div className="h-16 flex items-center justify-center">{size}</div>
        </Container>
      ))}
    </div>
  ),
};

export const Fluid: Story = {
  render: () => (
    <div className="bg-slate-100 py-10">
      <Container fluid className="bg-emerald-200">
        <div className="h-24 flex items-center justify-center">
          Fluid Container
        </div>
      </Container>
    </div>
  ),
};

export const ResponsivePadding: Story = {
  render: () => (
    <div className="bg-slate-100">
      <Container
        className="bg-purple-200"
        padding={{
          initial: 2,
          md: 6,
          lg: 10,
        }}
      >
        <div className="h-24 flex items-center justify-center">
          Resize viewport
        </div>
      </Container>
    </div>
  ),
};
