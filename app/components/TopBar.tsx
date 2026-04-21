import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'; 
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors, sizes } from '../config/constants';

type TopBarProps = {
  title: string;
  onBackPress?: () => void;
};

export default function TopBar({ title, onBackPress, }: TopBarProps) {
  return (
    <View style={styles.container}>
      {/* Left Arrow */}
      <TouchableOpacity onPress={onBackPress} style={styles.button}>
        <Ionicons name="arrow-back-outline" size={24} color={colors.primary} />
      </TouchableOpacity>

      {/* Screen Text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Placeholder */}
      <View style={{ width: wp(10) }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: wp(100),
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0', // light gray bottom border
    backgroundColor: 'white',      // keeps background white
    paddingHorizontal: 10,
  
  },

  button: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),             
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',   
    borderWidth: 1,                   
    borderColor: colors.primary,      
  },

  textContainer: {
    flex: 1,
    alignItems: 'center',
  },

  title: {
    fontSize: sizes.large,
    fontWeight: 'bold',
    color: 'black',
  },
});