export const sizes = {
  small: 12,
  smallSmall: 14,
  medium: 16,
  large: 18,
  xlarge: 20,
} as const;

export type SizeKeys = keyof typeof sizes;