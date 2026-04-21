import React from 'react';
import { View, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Buttons from '../AppButton';
import { 
  CollectorScreenType, 
  sharedScreens, 
  TopTabsScreens 
} from '../../types/route';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

// ✅ Combine ONLY your existing types
type NavigationType = CollectorScreenType & sharedScreens & TopTabsScreens;
type NavigationProp = NativeStackNavigationProp<NavigationType>;

export default function ButtonCard() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>

      {/* Row 1 */}
      <View style={styles.row}>
        <Buttons
          title="History"
          onPress={() => navigation.navigate('HistoryTopTabs')}
          backgroundColor="#00802b"
          borderColor="#004d1a"
          borderWidth={1}
          borderRadius={25}
          textColor="white"
          iconName="text-document"
          iconSize={18}
          iconSpacing={2}
          style={styles.buttonStyle}
        />

        <Buttons
          title="Join Us"
          onPress={() => navigation.navigate('JoinUs')}
          backgroundColor="transparent"
          borderColor="#008a3d"
          borderWidth={1.5}
          borderRadius={25}
          textColor="#004d1a"
          iconName="users"
          iconSize={18}
          iconSpacing={2}
          style={styles.buttonStyle}
        />

        <Buttons
          title="Pick Up"
          onPress={() => navigation.navigate('PickUp')}
          backgroundColor="#98d1b3"
          borderColor="#98d1b3"
          borderWidth={1}
          borderRadius={25}
          textColor="#004d1a"
          iconName="direction"
          iconSize={18}
          iconSpacing={2}
          style={styles.buttonStyle}
        />
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <Buttons
          title="EcoHub"
          onPress={() => navigation.navigate('EcoHubTopTabs')}
          backgroundColor="#00802b"
          borderColor="#00802b"
          borderWidth={1}
          borderRadius={25}
          textColor="white"
          iconName="globe"
          iconSize={18}
          iconSpacing={4}
          style={styles.buttonStyle}
        />

        <Buttons
          title="Scan"
          onPress={() => navigation.navigate('QRVerificationTabs')}
          backgroundColor="transparent"
          borderColor="#008a3d"
          borderWidth={1.5}
          borderRadius={25}
          textColor="#004d1a"
          iconName="camera"
          iconSize={20}
          iconSpacing={2}
          style={styles.buttonStyle}
        />

        <Buttons
          title="Report"
          onPress={() => navigation.navigate('Report')}
          backgroundColor="#b9e4ce"
          borderColor="#b9e4ce"
          borderWidth={1}
          borderRadius={25}
          textColor="#004d1a"
          iconName="bookmark"
          iconSize={18}
          iconSpacing={2}
          style={styles.buttonStyle}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5, // Space between the two rows
  },
  buttonStyle: {
    width: wp(28), // Adjusted to fit 3 in a row with spacing
    height: 48,
    justifyContent: 'center',
  },
});