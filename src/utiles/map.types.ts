// padding
export const paddingMap = {
  0: "p-0",
  1: "p-1",
  2: "p-2",
  3: "p-3",
  4: "p-4",
  5: "p-5",
  6: "p-6",
  8: "p-8",
  10: "p-10",
} as const;

export type Padding = keyof typeof paddingMap;
// color
export const colorMap = {
  primary: "bg-blue-600 text-white",
  secondary: "bg-gray-600 text-white",
  success: "bg-green-600 text-white",
  info: "bg-sky-600 text-white",
  warning: "bg-yellow-500 text-black",
  danger: "bg-red-600 text-white",
  white: "bg-white text-black",
  blue: "bg-blue-500 text-white",
} as const;

export type Color = keyof typeof colorMap;
// radius
export const radiusMap = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
} as const;

export type Radius = keyof typeof radiusMap;
// border
export const borderMap = {
  none: "border-0",
  thin: "border",
  "2": "border-2",
  "4": "border-4",
  "8": "border-8",
} as const;

export type Border = keyof typeof borderMap;

// gap
export const gapMap = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
} as const;

export type Gap = keyof typeof gapMap;

// margin
export const marginMap = {
  0: "m-0",
  1: "m-1",
  2: "m-2",
  3: "m-3",
  4: "m-4",
  5: "m-5",
  6: "m-6",
  8: "m-8",
  10: "m-10",
  12: "m-12",
  16: "m-16",
  20: "m-20",
  auto: "m-auto",
} as const;

export type Margin = keyof typeof marginMap;
export const margin_top_map = {
  0: "mt-0",
  1: "mt-1",
  2: "mt-2",
  3: "mt-3",
  4: "mt-4",
  5: "mt-5",
  6: "mt-6",
  8: "mt-8",
  10: "mt-10",
  auto: "mt-auto",
} as const;

export type MarginTop = keyof typeof margin_top_map;

export const margin_bottom_map = {
  0: "mb-0",
  1: "mb-1",
  2: "mb-2",
  3: "mb-3",
  4: "mb-4",
  5: "mb-5",
  6: "mb-6",
  8: "mb-8",
  10: "mb-10",
  auto: "mb-auto",
} as const;

export type MarginBottom = keyof typeof margin_bottom_map;

export const margin_left_map = {
  0: "ml-0",
  1: "ml-1",
  2: "ml-2",
  3: "ml-3",
  4: "ml-4",
  5: "ml-5",
  6: "ml-6",
  8: "ml-8",
  10: "ml-10",
  auto: "ml-auto",
} as const;

export type MarginLeft = keyof typeof margin_left_map;

export const margin_right_map = {
  0: "mr-0",
  1: "mr-1",
  2: "mr-2",
  3: "mr-3",
  4: "mr-4",
  5: "mr-5",
  6: "mr-6",
  8: "mr-8",
  10: "mr-10",
  auto: "mr-auto",
} as const;

export type MarginRight = keyof typeof margin_right_map;

export const margin_x_map = {
  0: "mx-0",
  1: "mx-1",
  2: "mx-2",
  3: "mx-3",
  4: "mx-4",
  5: "mx-5",
  6: "mx-6",
  8: "mx-8",
  10: "mx-10",
  auto: "mx-auto",
} as const;

export type MarginX = keyof typeof margin_x_map;

export const margin_y_map = {
  0: "my-0",
  1: "my-1",
  2: "my-2",
  3: "my-3",
  4: "my-4",
  5: "my-5",
  6: "my-6",
  8: "my-8",
  10: "my-10",
  auto: "my-auto",
} as const;

export type MarginY = keyof typeof margin_y_map;
export const flex_direction_map = {
  row: "flex-row",
  column: "flex-col",
  "row-reverse": "flex-row-reverse",
  "column-reverse": "flex-col-reverse",
} as const;

export type FlexDirection = keyof typeof flex_direction_map;

export const flex_wrap_map = {
  nowrap: "flex-nowrap",
  wrap: "flex-wrap",
  "wrap-reverse": "flex-wrap-reverse",
} as const;

export type FlexWrap = keyof typeof flex_wrap_map;

export const flex_justify_map = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
} as const;

export type FlexJustify = keyof typeof flex_justify_map;

export const flex_align_map = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

export type FlexAlign = keyof typeof flex_align_map;

export const flex_content_map = {
  start: "content-start",
  center: "content-center",
  end: "content-end",
  between: "content-between",
  around: "content-around",
  evenly: "content-evenly",
  stretch: "content-stretch",
} as const;

export type FlexContent = keyof typeof flex_content_map;
export const flex_basis_map = {
  auto: "basis-auto",
  full: "basis-full",

  "1/2": "basis-1/2",

  "1/3": "basis-1/3",
  "2/3": "basis-2/3",

  "1/4": "basis-1/4",
  "2/4": "basis-2/4",
  "3/4": "basis-3/4",

  "1/5": "basis-1/5",
  "2/5": "basis-2/5",
  "3/5": "basis-3/5",
  "4/5": "basis-4/5",

  "1/6": "basis-1/6",
  "2/6": "basis-2/6",
  "3/6": "basis-3/6",
  "4/6": "basis-4/6",
  "5/6": "basis-5/6",
} as const;

export type FlexBasis = keyof typeof flex_basis_map;
export const flex_order_map = {
  first: "order-first",
  last: "order-last",
  none: "order-none",

  1: "order-1",
  2: "order-2",
  3: "order-3",
  4: "order-4",
  5: "order-5",
  6: "order-6",
  7: "order-7",
  8: "order-8",
  9: "order-9",
  10: "order-10",
  11: "order-11",
  12: "order-12",
} as const;

export type FlexOrder = keyof typeof flex_order_map;

export const width_map = {
  auto: "w-auto",
  full: "w-full",
  fit: "w-fit",

  4: "w-4",
  8: "w-8",
  10: "w-10",
  12: "w-12",
  16: "w-16",
  20: "w-20",
  24: "w-24",
  32: "w-32",
  40: "w-40",
  48: "w-48",
  56: "w-56",
  64: "w-64",
  72: "w-72",
  80: "w-80",
  96: "w-96",
} as const;
export type Width = keyof typeof width_map;
export const height_map = {
  auto: "h-auto",
  full: "h-full",
  fit: "h-fit",

  4: "h-4",
  8: "h-8",
  10: "h-10",
  12: "h-12",
  16: "h-16",
  20: "h-20",
  24: "h-24",
  32: "h-32",
  40: "h-40",
  48: "h-48",
  56: "h-56",
  64: "h-64",
  72: "h-72",
  80: "h-80",
  96: "h-96",
} as const;
export type Height = keyof typeof height_map;
