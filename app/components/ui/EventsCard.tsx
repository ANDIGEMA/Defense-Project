import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Buttons from '../AppButton';


// Define the Props interface
interface EventCardProps {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  onRegister: () => void;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  containerStyle?: ViewStyle;
}

export default function EventCard({
  title,
  description,
  date,
  time,
  location,
  onRegister,
  iconName = "calendar-month-outline",
  containerStyle,
}: EventCardProps) {
  return (
    <View style={[styles.cardContainer, containerStyle]}>
      {/* Top Section: Icon and Text */}
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name={iconName} size={30} color="white" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.titleText}>{title}</Text>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </View>

      {/* Middle Section: Date, Time and Location */}
      <View style={styles.detailsContainer}>
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color="#7F8C8D" />
          <Text style={styles.infoText}>{date}</Text>
          <Ionicons name="time-outline" size={16} color="#7F8C8D" style={{ marginLeft: 10 }} />
          <Text style={styles.infoText}>{time}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color="#7F8C8D" />
          <Text style={styles.infoText}>{location}</Text>
        </View>
      </View>

      {/* Bottom Section: The Button */}
      <Buttons        title="Register"
        onPress={onRegister}
        backgroundColor="transparent"
        borderColor="#1DB954"
        borderWidth={1.5}
        borderRadius={25}
        textColor="#1DB954"
        style={styles.registerButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#F9F9F9',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  titleText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  descriptionText: {
    fontSize: 12,
    color: '#7F8C8D',
    lineHeight: 15,
  },
  detailsContainer: {
    marginBottom: 20,
    paddingLeft: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 10,
    color: '#7F8C8D',
    marginLeft: 8,
  },
  registerButton: {
    width: '100%',
    paddingVertical: 10,
  },
});