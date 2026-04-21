export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export type SpacingKeys = keyof typeof spacing;

// import { sizes, spacing } from '../constants/size';
{/* <Text style={{ fontSize: sizes.large, marginBottom: spacing.md }}>Hello</Text> */}