import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import PictureUpload from './app/components/Farmer/pictureUpload';
import CategorySelector from './app/components/Farmer/categorySelector';
import PriceCalculator from './app/components/Farmer/priceCalculator';
import ProductTitleInput from './app/components/Farmer/productTitleInput';
import LocationInput from './app/components/Farmer/locationInput';
import DescriptionInput from './app/components/Farmer/descriptionInput';
import SellProducts from './app/screens/farmer/sellProducts';
import PickupTasks from './app/screens/collector/pickupTasks';
import OrderCard from './app/components/collector/collectorOrderCard';
import CollectorMapBox from './app/components/collector/collectorMapBox';
import CollectorOrderCard from './app/components/collector/collectorOrderCard';
import CollectorMapView from './app/screens/collector/collectorMapView';
import LeaderBoardScreen from './app/screens/shared/LeadBoard/LeaderboardScreen';
import LeaderBoard from './app/screens/shared/LeadBoard/leaderBoard';
import CollectorHomeScreen from './app/screens/collector/CollectorHomeScreen';
import CollectorTabs from './app/navigation/BottomTabs/CollectorTabs';
import Farmer from './app/screens/farmer/farmer';
import RecyclerScreen from './app/screens/recycler/recyclerScreen';
import ProducersHomeScreen from './app/screens/WasteProducer/ProducersHomeScreen';
import RootNavigator from './app/navigation/RootNavigator';
import Subscription from './app/screens/shared/Subscription/subscription';















export default function App() {
  return (
     <SafeAreaProvider>
       <SafeAreaView style={{ flex: 1 }}>
         {/* <CollectorHomeScreen/> */}
         <RootNavigator/>
         {/* <CollectorHomeScreen/> */}
         {/* <SignUp/> */}
       </SafeAreaView>
     </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

});
