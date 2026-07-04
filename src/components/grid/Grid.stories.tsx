import type { Meta, StoryObj } from "@storybook/react-vite";

import Grid from "./Grid";

const meta: Meta<typeof Grid> = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Grid>;

const Item = ({ n }: { n: number }) => (
  <div className="rounded-lg bg-blue-500 p-6 text-center text-white">{n}</div>
);

export const Playground: Story = {
  render: (args) => (
    <Grid {...args}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <Item key={n} n={n} />
      ))}
    </Grid>
  ),
  args: {
    cols: 3,
    gap: 4,
  },
};

export const Responsive: Story = {
  render: () => (
    <Grid
      cols={{
        initial: 1,
        sm: 2,
        md: 3,
        lg: 4,
      }}
      gap={6}
    >
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <Item key={n} n={n} />
      ))}
    </Grid>
  ),
};

export const Gap: Story = {
  render: () => (
    <Grid cols={4} gap={8}>
      {[1, 2, 3, 4].map((n) => (
        <Item key={n} n={n} />
      ))}
    </Grid>
  ),
};

export const TwelveColumns: Story = {
  render: () => (
    <Grid cols={12} gap={2}>
      {Array.from({ length: 12 }).map((_, i) => (
        <Item key={i} n={i + 1} />
      ))}
    </Grid>
  ),
};
