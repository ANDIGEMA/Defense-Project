import { NavigatorScreenParams } from '@react-navigation/native';

// =======================
// ROLES
// =======================
export type Role = 'Producer' | 'Collector' | 'Recycler' | 'Farmer';

// =======================
// ROOT STACK
// =======================
export type RootStackParamList = {
  Onboarding: undefined;
  Welcome: undefined;
  Auth: undefined;
  Main: { role: Role };
};

// =======================
// MAIN STACK (The entry after login)
// =======================
export type MainStackParamList = {
  Collector: undefined;
  Producer: undefined;
  Farmer: undefined;
  Recycler: undefined;
};


// =======================
// AUTH STACK
// =======================
export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotEmail: undefined;
  ForgotPassword: undefined;
  OTPScreen: undefined;
};

// =======================
// COLLECTOR FLOW
// =======================

// Bottom Tabs (REAL tabs)
export type CollectorTabParamList = {
  Home: undefined;
  EcoHub: undefined;
  Learn: undefined;
  Settings: undefined;
};

// Collector Stack
export type CollectorStackParamList = {
  CollectorTabs: NavigatorScreenParams<CollectorTabParamList>;

  // Shared / extra screens
  LeaderBoard: undefined;
  JoinUs: undefined;
  History: undefined; // Top tabs
  PickUp: undefined;
  Scan: undefined; // Top tabs
  SeeAll: undefined;
  Report: undefined;
  Notifications: undefined;
};

// =======================
// PRODUCER FLOW
// =======================
export type ProducerTabParamList = {
  Home: undefined;
  Learn: undefined;
  Shop: undefined;
  Settings: undefined;
};

export type ProducerStackParamList = {
  ProducerTabs: NavigatorScreenParams<ProducerTabParamList>;
  History: undefined;
  JoinUs: undefined;
  RequestPickup: undefined;
  EcoHub: undefined;
  Schedule: undefined;
  Report: undefined;
  Scan: undefined;
  SeeAll: undefined;
  Board: undefined;
  PickupCollection: undefined;
  Notifications: undefined;
};

// =======================
// FARMER FLOW
// =======================
export type FarmerTabParamList = {
  Home: undefined;
  Orders: undefined;
};

export type FarmerStackParamList = {
  FarmerTabs: NavigatorScreenParams<FarmerTabParamList>;
  SellProducts: undefined;
  RequestPickUp: undefined;
  Report: undefined;
  ViewSales: undefined;
  RequestPickup: undefined;
  SeeAll: undefined;
  EcoHub: undefined;
  seeAllListing: undefined;
  Scan: undefined;
  Board: undefined;
  ViewSales: undefined;
  Notifications: undefined;
};

// =======================
// RECYCLER FLOW
// =======================
export type RecyclerTabParamList = {
  Home: undefined;
  Learn: undefined;
  Shop: undefined;
  Settings: undefined;
};

export type RecyclerStackParamList = {
  RecyclerTabs: NavigatorScreenParams<RecyclerTabParamList>;
  EcoHub: undefined;
  History: undefined;
  Report: undefined;
  Scan: undefined;
  SeeAll: undefined;
  Report: undefined;
  PickUp: undefined;
  Board: undefined;
  Notifications: undefined;
};

// =======================
// TOP TABS
// =======================
export type HistoryTopTabsParamList = {
  Pending: undefined;
  Completed: undefined;
  Cancelled: undefined;
};

export type NotificationTopTabsParamList = {
  Activity: undefined;
  Alerts: undefined;
  Earning: undefined;
  Updates: undefined;
};

export type EcoHubTopTabsParamList = {
  Awards: undefined;
  Events: undefined;
  Trainings: undefined;
};

export type QRTopTabsParamList = {
  ScanQRCode: undefined;
  GenerateQRCode: undefined;
};

export type LearnTopTabsParamList = {
  Organic: undefined;
  Inorganic: undefined;
};

export type ShopTopTabsParamList = {
  FertilizerShop: undefined;
  RecyclableShop: undefined;
};


// =======================
// SETTINGS STACK
// =======================
export type SettingsStackParamList = {
  Settings: undefined;
  EditProfile: undefined;
  QRCode: undefined;
  Location: undefined;
  History: undefined;
  PaymentMethod: undefined;
  PaymentHistory: undefined;
  TrainingsEvents: undefined;
  Language: undefined;
  Theme: undefined;
  Support: undefined;
  Notifications: undefined;
};