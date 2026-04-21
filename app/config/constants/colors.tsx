// constants/colors.ts
export const colors = {
  // Brand Colors
  primary: '#008c48',            // Main brand green (ActiveCollectorsCard, colors.tsx)
  secondary: '#007A3D',          // Secondary green (MyListings, ProducerButtonCard, colors.tsx)
  accent: '#FFC107',             // Amber/Yellow (colors.tsx)
  tertiary: '#b9e4ce',           // Light mint (ProducerButtonCard, ButtonCard, colors.tsx)
  deepGreen: '#007A33',          // ImpactCard background
  darkGreen: '#004d1a',          // Buttons, labels (ProducerButtonCard, ButtonCard, EarningsCard)
  midGreen: '#00802b',           // Buttons (ProducerButtonCard, ButtonCard)
  outlineGreen: '#008a3d',       // Button borders (ProducerButtonCard, ButtonCard)
  
  // UI Background & Surface Colors
  background: '#F1F8E9',         // App background (NearbyPickup, colors.tsx)
  surface: '#FFFFFF',            // Main surface white (colors.tsx, ProducersHomeScreen, Farmer, CollectorHomeScreen)
  backgroundLight: '#f5f5f5',    // Onboarding, WasteCategories background
  backgroundMuted: '#E5E5E5',    // Onboarding background
  backgroundCard: '#F0F4F2',     // ActiveCollectorsCard background
  backgroundListing: '#F8FBF9',  // MyListings background
  backgroundMint: '#D0F2E2',     // WasteCard background
  backgroundMintLight: '#B2DFDB', // StatisticsCard background
  
  // Text Colors
  text: '#212121',               // Main dark text (colors.tsx, ImpactCard, MyListings, WasteCategories)
  textMedium: '#4A4A4A',         // EarningsCard title
  textLight: '#757575',          // Muted text (colors.tsx, StatisticsCard)
  textMuted: '#7A7A7A',          // EarningsCard history text
  textInverse: '#FFFFFF',        // Text on dark backgrounds (colors.tsx, ImpactCard)
  textGray: '#888',              // Subtext (ActiveCollectorsCard, Signup, TopTabBar)
  textLightGreen: '#202720',     // Text on green cards (ImpactCard, StatisticsCard)
  textDarkGreen: '#2D6A4F',      // "see all" text (WasteCategories), dark teal variants (#00695C, #00796B)
  
  //Border Bottom Color 
  borderColor: '#E0E0E0',

  //Payment Card
  MTN: '#FFCC00',
  Orange: '#FF7900',

  // Status Colors
  success: '#4CAF50',            // Positive status (colors.tsx)
  warning: '#FFC107',            // Caution status (colors.tsx)
  error: '#D32F2F',              // Negative status (colors.tsx)
  info: '#2196F3',               // Informational status (colors.tsx)
  
  // Border & Divider
  border: '#66A940',             // Primary border (colors.tsx)
  borderLight: '#E0E0E0',        // List/Card borders (TopBar, StatisticsCard)
  borderMuted: '#E8E8E8',        // Fine borders (MyListings, WasteCategories)
  borderGray: '#ddd',            // General borders (HomeHeader, SignIn)
  
  // Social/Identity Colors
  google: '#DB4437',             // Google Brand Color
  linkedin: '#0077B5',           // LinkedIn Brand Color
  twitter: '#1DA1F2',            // Twitter Brand Color
  instagram: '#E4405F',          // Instagram Brand Color
  
  // States
  disabled: '#BDBDBD',           // Disabled elements (colors.tsx)
  tabInactive: 'gray',           // Navigation inactive state
  shadow: '#000',                // Component shadows
} as const;

export type ColorKeys = keyof typeof colors;
