import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../button/Button";
import Flex from "../flex/Flex";
import Stack from "../stack/Stack";
import Text from "../text/Text";
import Spacer from "./Spacer";

const meta: Meta<typeof Spacer> = {
  title: "Layout/Spacer",
  component: Spacer,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Spacer>;

export const Horizontal: Story = {
  render: () => (
    <Flex className="border rounded-lg p-4">
      <Button>Back</Button>

      <Spacer />

      <Button>Next</Button>
    </Flex>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Stack className="h-72 border rounded-lg p-4">
      <Text size="xl" weight="bold">
        Header
      </Text>

      <Spacer />

      <Button>Bottom Button</Button>
    </Stack>
  ),
};

export const MultipleSpacer: Story = {
  render: () => (
    <Flex className="border rounded-lg p-4">
      <Button>A</Button>

      <Spacer />

      <Button>B</Button>

      <Spacer />

      <Button>C</Button>
    </Flex>
  ),
};

export const Grow: Story = {
  render: () => (
    <Flex className="border rounded-lg p-4">
      <Button>1</Button>

      <Spacer grow={2} />

      <Button>2</Button>

      <Spacer grow={1} />

      <Button>3</Button>
    </Flex>
  ),
};
