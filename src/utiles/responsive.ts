import { colorMap, type Color } from "./map.types";

export type Breakpoint = "initial" | "sm" | "md" | "lg" | "xl" | "2xl";

export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

/**
 * Converts responsive props to Tailwind classes.
 */
export function responsiveClass<T extends PropertyKey>(
  value: ResponsiveValue<T> | undefined,
  map: Record<T, string>,
): string {
  if (!value) return "";

  if (typeof value !== "object") {
    return map[value] ?? "";
  }

  const classes: string[] = [];

  for (const [breakpoint, key] of Object.entries(value)) {
    if (key == null) continue;

    const className = map[key as T];
    if (!className) continue;

    if (breakpoint === "initial") {
      classes.push(className);
    } else {
      classes.push(`${breakpoint}:${className}`);
    }
  }

  return classes.join(" ");
}

export function resolveColor(
  color?: string,
  fallback: Color = "primary",
): Color {
  if (!color) return fallback;

  return (color in colorMap ? color : fallback) as Color;
}
