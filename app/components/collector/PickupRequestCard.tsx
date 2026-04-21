import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import Buttons from '../AppButton';
import { sizes } from '../../config/constants';


export default function PickupRequestCard() {
  return (
    <View>
      <Text style={styles.sectionTitle}>Nearby Pickup Requests</Text>
      {/* Main Card Container */}
      <View style={styles.card}>
        
        {/* Top Row: Location and Category Tag */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.locationText}>Bonapriso, Douala</Text>
            <View style={styles.infoRow}>
              <Feather name="map-pin" size={14} color="#666" />
              <Text style={styles.subInfoText}> 2.5 km</Text>
              <MaterialCommunityIcons 
                name="clock-outline" 
                size={14} 
                color="#666" 
                style={{ marginLeft: 15 }} 
              />
              <Text style={styles.subInfoText}> 10:00 AM</Text>
            </View>
          </View>

          {/* Category Tag */}
          <View style={styles.tag}>
            <Text style={styles.tagText}>Plastic</Text>
          </View>
        </View>

        {/* Action Button using your AppButton */}
        <Buttons
          title="Accept Pickup"
          onPress={() => console.log('Pickup Accepted')}
          backgroundColor='#008c48' // Dark green from design
          borderColor='#b9e4ce'
          borderWidth={0}
          borderRadius={25}
          textColor="white"
          iconName="check" // Entypo name for the checkmark
          iconSize={18}
          iconSpacing={10}
          style={styles.fullWidthButton}
          textStyle={styles.buttonText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
 
  sectionTitle: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF', // Light grey/blue tinted background
    borderRadius: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  locationText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subInfoText: {
    fontSize: 12,
    color: '#636E72',
  },
  tag: {
    backgroundColor: '#D1E7DD', // Light green tag background
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 15,
  },
  tagText: {
    color: '#2D6A4F',
    fontSize: 12,
    fontWeight: 'bold',
  },
  fullWidthButton: {
    width: '100%', // Overriding your wp(30) default to match the upload
    height: 40,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});