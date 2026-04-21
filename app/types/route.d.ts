import Cancelled from '../screens/shared/History/Cancelled';
import SettingsHome from '../screens/settings/settingsHome';
import Farmer from '../screens/farmer/farmer';
import ProducersHomeScreen from '../screens/WasteProducer/ProducersHomeScreen';
import { Notification } from './notification';
import Alerts from '../screens/shared/notification/alerts';
export type Role = 'Producer' | 'Collector' | 'Recycler' | 'Farmer';

export type RootStackParamList = {
  Onboarding: undefined;   
  Welcome: undefined;
  Auth: { role: Role };  
  Main: { role: Role };
};


export type BottomTabs={
  CollectorTabs: undefined;
  ProducerTabs: undefined;
  FarmerTabs: undefined;
  RecyclerTabs: undefined;
  SettingsStack: undefined;
}

export type AuthScreenTypes = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotEmail: undefined;
  ForgotPassword: undefined;
  OTPScreen: undefined;
};

export type NotificationScreenType = {
  FarmerNotification: undefined;
  RecyclerNotification: undefined;
  ProducerNotification: undefined;
};

export type CollectorScreenType = {
  Home: undefined;
  EcoHub: undefined;
  SeeAllWasteCategories: undefined;
  SeeAllPickupTasks: undefined;
};

export type FarmerScreenType = {
  Home: undefined;
  Farmer: undefined;
  FarmerOrders: undefined;
  SeeAllPickupTasks: undefined;
};

export type ProducerScreenType = {
  Home: undefined;
};

export type RecyclerScreenType = {
  Home: undefined;
  RecyclerScreen: undefined;
};

export type TopTabsScreens ={
   EcoHubTopTabs: undefined;
   HistoryTopTabs: undefined;
   Learn: undefined;
   QRVerificationTabs: undefined;
   NotificationTabs: undefined;
}

export type HistoryTopTabsScreen = {
   Cancelled: undefined;
   Completed: undefined;
   Pending: undefined;
}

export type NotificationTopTabsScreen = {
   Activity: undefined;
   Alerts: undefined;
   Earning: undefined;
   updates: undefined;
}
export type EcoHubTopTabScreen={
  Awards: undefined;
  Events: undefined;
  Trainings: undefined;
}

export type ShopTopTabScreen={
  FertilizerShop: undefined;
  RecyclableShop: undefined;
 
}

export type LearnTopTabScreen={
  Organic: undefined;
  Inorganic: undefined;

}

export type QRVerificationTopTabs={
   ScanQRCode: undefined;
   GenerateQRCode: undefined;
}

export type LearnTopTabs={
  InOrganic: undefined;
  Organic: undefined;
}

export type sharedScreens={
  Shop: undefined;
  Settings: undefined;
  JoinUs: undefined;
  Report: undefined;
  PickUp: undefined;
}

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

}
