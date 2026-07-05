export const modal_size_map = {
  xs: "max-w-[320px]",
  sm: "max-w-[540px]",
  md: "max-w-[640px]",
  lg: "max-w-[960px]",
  xl: "max-w-[1024px]",
  "2xl": "max-w-[1220px]",
  full: "max-w-full",
} as const;

export type ModalSize = keyof typeof modal_size_map;