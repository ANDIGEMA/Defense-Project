import React from 'react';
import { View, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Buttons from '../AppButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ProducerStackParamList } from '../../types/route';

type NavProp = NativeStackNavigationProp<ProducerStackParamList>;

export default function ProducerButtonCard() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      {/* Row 1 */}
      <View style={styles.row}>
        <Buttons
          title="History"
          onPress={() => navigation.navigate('History')}
          backgroundColor="#00802b" // Dark green
          borderColor="#004d1a"
          borderWidth={0}
          borderRadius={25}
          textColor="white"
          iconName="back-in-time"
          iconSize={18}
          style={styles.buttonStyle}
        />
        <Buttons
          title="Join Us"
          onPress={() => navigation.navigate('JoinUs')}
          backgroundColor="transparent"
          borderColor="#008a3d" // Outline green
          borderWidth={1.5}
          borderRadius={25}
          textColor="#004d1a"
          iconName="users" // changed from camera since it's Join Us now
          iconSize={18}
          iconSpacing={6}
          style={styles.buttonStyle}
        />
        <Buttons
          title="Board"
          onPress={() => navigation.navigate('Board')}
          backgroundColor="#98d1b3" // Light mint green
          borderColor="#98d1b3"
          borderWidth={1}
          borderRadius={25}
          textColor="#004d1a"
          iconName="trophy"
          iconSize={18}
          iconSpacing={3}
          style={styles.buttonStyle}
        />
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <Buttons
          title="EcoHub"
          onPress={() => navigation.navigate('EcoHub')}
          backgroundColor="#00802b" // Mid green
          borderColor="#00802b"
          borderWidth={0}
          borderRadius={25}
          textColor="white"
          iconName="book"
          iconSpacing={2}
          iconSize={18}
          style={styles.buttonStyle}
        />
        <Buttons
          title="Schedule"
          onPress={() => navigation.navigate('Schedule')}
          backgroundColor="transparent"
          borderColor="#008a3d" // Outline green
          borderWidth={1.3}
          borderRadius={25}
          textColor="#004d1a"
          iconName="location-pin"
          iconSize={20}
          iconSpacing={2}
          style={styles.buttonStyle}
        />
        <Buttons
          title="Report"
          onPress={() => navigation.navigate('Report')}
          backgroundColor="#b9e4ce" // Lightest green
          borderColor="#b9e4ce"
          borderWidth={0}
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