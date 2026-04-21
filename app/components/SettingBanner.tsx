import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { width } from '../config/constants/Dimensions';

interface SettingProps {
  icon: keyof typeof FontAwesome.glyphMap;
  arrow: keyof typeof FontAwesome.glyphMap;
  text: string;
  onPress: () => void;
}

export default function SettingBanner({
  icon,
  arrow,
  text,
  onPress,
}: SettingProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <FontAwesome name={icon} size={24} color="black" />
        <Text style={styles.text}>{text}</Text>
      </View>

      <FontAwesome name={arrow} size={22} color="black" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  text: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
});