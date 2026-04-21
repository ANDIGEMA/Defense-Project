import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import Buttons from '../AppButton';
import { sizes } from '../../config/constants';


// Define the Props interface
interface TrainingCardProps {
  title: string;
  description: string;
  info: string; // e.g., "Jan 25, 2026 • Online"
  onEnroll: () => void;
  containerStyle?: ViewStyle; // Optional: To allow custom margins/colors per use
}

export default function TrainingCard({
  title,
  description,
  info,
  onEnroll,
  containerStyle,
}: TrainingCardProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Dynamic Header Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Dynamic Description */}
      <Text style={styles.description}>{description}</Text>

      {/* Footer Row */}
      <View style={styles.footer}>
        {/* Dynamic Info Text */}
        <Text style={styles.infoText}>{info}</Text>
        
        <Buttons
          title="Enroll"
          onPress={onEnroll}
          backgroundColor="#1DB954"
          borderColor="#1DB954"
          borderWidth={0}
          borderRadius={20}
          textColor="white"
          style={styles.enrollButton}
          textStyle={styles.buttonText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9F9F9',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10, // Changed from 'margin: 16' for better stacking in lists
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  description: {
    fontSize: sizes.small,
    color: '#555',
    marginBottom: 20,
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 10,
    color: '#7F8C8D',
  },
  enrollButton: {
    width: 80,
    paddingVertical: 6,
  },
  buttonText: {
    fontSize: 10,
    fontWeight: '600',
  },
});