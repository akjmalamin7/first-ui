import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import Modal from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Overlay/Modal",
  component: Modal,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Modal>;

/* =========================
   BASIC
========================= */
export const Basic: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => setOpen(true)}
        >
          Open Modal
        </button>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Basic Modal"
          buttons={[
            {
              label: "Cancel",
              variant: "secondary",
              onClick: () => setOpen(false),
            },
            {
              label: "Confirm",
              variant: "primary",
              onClick: () => alert("Confirmed"),
            },
          ]}
        >
          This is a basic modal example.
        </Modal>
      </div>
    );
  },
};

/* =========================
   RESPONSIVE CONTENT MODE
========================= */
export const ResponsiveContent: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div>
        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={() => setOpen(true)}
        >
          Open Responsive Modal
        </button>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Responsive Content Modal"
          buttons={[
            {
              label: "Close",
              variant: "secondary",
              onClick: () => setOpen(false),
            },
          ]}
        >
          <div className="space-y-3">
            <p>
              This modal grows based on content.
            </p>

            <input
              className="border p-2 w-full"
              placeholder="Type something..."
            />

            <p>
              Resize screen to see responsive behavior.
            </p>
          </div>
        </Modal>
      </div>
    );
  },
};

/* =========================
   LONG CONTENT (SCROLL TEST)
========================= */
export const LongContent: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div>
        <button
          className="px-4 py-2 bg-purple-600 text-white rounded"
          onClick={() => setOpen(true)}
        >
          Open Long Modal
        </button>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Long Content Modal"
          buttons={[
            {
              label: "Close",
              variant: "primary",
              onClick: () => setOpen(false),
            },
          ]}
        >
          {Array.from({ length: 30 }).map(
            (_, i) => (
              <p key={i}>
                This is line {i + 1} of long
                content.
              </p>
            ),
          )}
        </Modal>
      </div>
    );
  },
};

/* =========================
   NO FOOTER CUSTOM
========================= */
export const CustomFooter: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div>
        <button
          className="px-4 py-2 bg-black text-white rounded"
          onClick={() => setOpen(true)}
        >
          Open Custom Footer
        </button>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Custom Footer"
          footer={
            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-gray-200 rounded"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>

              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={() => alert("Saved")}
              >
                Save
              </button>
            </div>
          }
        >
          Custom footer example.
        </Modal>
      </div>
    );
  },
};

/* =========================
   FULL SCREEN
========================= */
export const FullScreen: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div>
        <button
          className="px-4 py-2 bg-red-600 text-white rounded"
          onClick={() => setOpen(true)}
        >
          Open Full Modal
        </button>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Full Screen Modal"
        >
          <div className="p-4">
            Full screen / large modal content here.
          </div>
        </Modal>
      </div>
    );
  },
};