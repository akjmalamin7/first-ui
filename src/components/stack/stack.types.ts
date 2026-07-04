export const stack_direction_map = {
  row: "flex-row",
  column: "flex-col",
  "row-reverse": "flex-row-reverse",
  "column-reverse": "flex-col-reverse",
} as const;

export type StackDirection = keyof typeof stack_direction_map;

export const stack_wrap_map = {
  nowrap: "flex-nowrap",
  wrap: "flex-wrap",
  "wrap-reverse": "flex-wrap-reverse",
} as const;

export type StackWrap = keyof typeof stack_wrap_map;

export const stack_justify_map = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
} as const;

export type StackJustify = keyof typeof stack_justify_map;

export const stack_align_map = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

export type StackAlign = keyof typeof stack_align_map;

export const stack_content_map = {
  start: "content-start",
  center: "content-center",
  end: "content-end",
  between: "content-between",
  around: "content-around",
  evenly: "content-evenly",
  stretch: "content-stretch",
} as const;

export type StackContent = keyof typeof stack_content_map;
