import { Platform, Dimensions } from 'react-native';


// ======================================================
// 1. CHECK WHICH PHONE OPERATING SYSTEM IS RUNNING
// ======================================================

// True when the app runs on iPhone or iPad
export const onIOS: boolean = Platform.OS === 'ios';

// Example:
// paddingTop: onIOS ? 40 : 20
//
// Explanation:
// If the device is iOS, paddingTop becomes 40.
// If not, it uses 20.
// This helps because iPhones often need more top spacing.


// True when the app runs on Android phones
export const onAndroid: boolean = Platform.OS === 'android';

// Example:
// marginTop: onAndroid ? 10 : 0
//
// Explanation:
// If the device is Android, marginTop becomes 10.
// If not, marginTop becomes 0.
// Useful when Android needs small layout adjustments.



// ======================================================
// 2. GET THE USABLE APP WINDOW SIZE
// ======================================================

// "window" means the usable space your app can draw on.
// It excludes:
// - status bar
// - bottom navigation buttons

export const { width, height } = Dimensions.get('window');

// width  = usable width of the app
// height = usable height of the app


// Example:
/// <View style={{ width: width * 0.9, height: height * 0.3 }} />
//
// Explanation:
// width * 0.9 means: use 90% of the screen width
// height * 0.3 means: use 30% of the screen height
//
// Why use this?
// So the box automatically fits small and large phones.



// ======================================================
// 3. GET THE FULL PHONE SCREEN SIZE
// ======================================================

// "screen" means full device size including:
// - status bar
// - notch
// - navigation area

export const screenWidth: number = Dimensions.get('screen').width;
export const screenHeight: number = Dimensions.get('screen').height;


// Example:
// <Image source={bgImage} style={{ width: screenWidth, height: screenHeight }} />
//
// Explanation:
// screenWidth makes image fill full phone width
// screenHeight makes image fill full phone height
//
// Why use this?
// Good for:
// - splash screens
// - background images
// - full-screen layouts