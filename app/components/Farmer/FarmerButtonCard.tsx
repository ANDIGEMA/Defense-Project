import React from 'react';
import { StyleSheet, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Buttons from '../AppButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { FarmerStackParamList } from '../../types/route';
type NavProp = NativeStackNavigationProp<FarmerStackParamList>;
export default function FarmerButtonGrid() {
  const navigation = useNavigation<NavProp>();
  return (
    <View style={styles.gridContainer}>
      {/* Row 1 */}
      <View style={styles.row}>
        <Buttons
          title="Sell Products"
          onPress={() => navigation.navigate('SellProducts')}
          backgroundColor="#007A3D"
          borderColor="transparent"
          borderWidth={0}
          borderRadius={25}
          textColor="white"
          iconName="plus"
          style={styles.button}
        />

        <Buttons
          title="Board"
          onPress={() => navigation.navigate('Board')}
          backgroundColor="transparent"
          borderColor="#007A3D"
          borderWidth={1}
          borderRadius={25}
          textColor="#007A3D"
          iconName="trophy"
          style={styles.button}
        />
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <Buttons
          title="EcoHub"
          onPress={() => navigation.navigate('EcoHub')}
          backgroundColor="#D1E9DB"
          borderColor="transparent"
          borderWidth={0}
          borderRadius={25}
          textColor="#007A3D"
          iconName="trophy"
          style={styles.button}
        />

        <Buttons
          title="View Sales"
          onPress={() => navigation.navigate('seeAllListing')}
          backgroundColor="#007A3D"
          borderColor="transparent"
          borderWidth={0}
          borderRadius={25}
          textColor="white"
          iconName="line-graph"
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    width: '100%',
    paddingVertical: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  button: {
    width: wp(44),
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});