// app/config/constants/assets.tsx
export const images = {
  logo: require('../../assets/logo/Waste_Richies_Logo.jpeg'),
  background: require('../../assets/android-icon-background.png'),

  avatarPlaceholder: require('../../assets/logo/Waste_Richies_Logo.jpeg'),
  person: require('../../assets/images/Person.jpg'),

    // OnboardingScreen
  accessTrainingEvents: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg'),
  nearestCollectors: require('../../assets/images/onboardingScreenImages/NearestCollectors.jpg'),
  purchaseRecyclableMaterials: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg'),
  qrCodeVerification: require('../../assets/images/onboardingScreenImages/QRCodeVerification.jpg'),
  

  //AuthScreens
  enterOTP: require('../../assets/images/AuthScreens/EnterOTPScreen.png'),
  forgotEmail: require('../../assets/images/AuthScreens/ForgotEmailScree.png'),
  forgotPassword: require('../../assets/images/AuthScreens/forgotPassword.png'),

  // WasteCategories
  cardBoard: require('../../assets/images/WasteCategories/CardBoard.jpg'),
  glass: require('../../assets/images/WasteCategories/Glass.jpg'),
  electronics: require('../../assets/images/WasteCategories/electronics.jpg'),
  papers: require('../../assets/images/WasteCategories/papers.jpg'),
  plastics: require('../../assets/images/WasteCategories/plastics.jpg'),

  // Subscription
  leaves: require('../../assets/images/Subscription/Leaves.jpg'),
  sky: require('../../assets/images/Subscription/Sky (1).jpg'),
  tree: require('../../assets/images/Subscription/Tree.jpg'),
} as const;