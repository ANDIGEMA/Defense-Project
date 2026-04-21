import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function CollectorMapBox() {
  return (
    <TouchableOpacity style={styles.mapContainer} activeOpacity={0.8}>
      {/* Central Icons */}
      <View style={styles.iconWrapper}>
        <MaterialCommunityIcons name="map-marker-radius" size={48} color="#2D6A4F" />
        {/* Smaller floating pin in the corner */}
        <MaterialCommunityIcons 
          name="map-marker" 
          size={18} 
          color="#2D6A4F" 
          style={styles.cornerPin} 
        />
      </View>

      {/* Text Section */}
      <Text style={styles.title}>Map Integration</Text>
      <Text style={styles.subtitle}>Google Maps / Mapbox</Text>

      {/* Small blue dot decoration from the bottom left of your image */}
      <View style={styles.blueDot} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    width: '95%',
    height: 400,
    backgroundColor: '#F9FBF9', // Very light green/grey tint
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#2D6A4F',     // Dark green border
    borderStyle: 'dashed',      // Dashed effect from image
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',       // Needed for the absolute blue dot
    marginVertical: 25,
    marginHorizontal: 10,
  },
  iconWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  cornerPin: {
    position: 'absolute',
    top: -8,
    right: -24,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A3F52',           // Muted dark purple/grey
  },
  subtitle: {
    fontSize: 12,
    color: '#8E8E8E',           // Grey subtitle
    marginTop: 2,
  },
  blueDot: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF', // Standard iOS/Google blue
  },
});