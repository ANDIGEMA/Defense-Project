import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

interface ButtonProps {
  title?: string;
  onPress: () => void;
  backgroundColor: string;   // button background
  borderColor: string;       // button border
  borderWidth?: number;       // button border width
  borderRadius: number;      // button corner radius
  textColor: string;         // text color
  style?: StyleProp<ViewStyle>;   // additional container style
  textStyle?: StyleProp<TextStyle>; // additional text style
  iconName?: keyof typeof Entypo.glyphMap;
  iconPosition?: 'left' | 'right';
  iconColor?: string; // optional icon color (defaults to textColor)
  iconSize?: number;
  iconSpacing?: number; // space between icon and text
}

export default function Buttons({
  title,
  onPress,
  backgroundColor,
  borderColor,
  borderWidth,
  borderRadius,
  textColor,
  style,
  textStyle,
  iconName,
  iconPosition = 'left',
  iconColor,
  iconSize = 20,
  iconSpacing = 8,
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor,
          borderColor,
          borderWidth,
          borderRadius,
        },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {iconName && iconPosition === 'left' && (
          <Entypo
            name={iconName}
            size={iconSize}
            color={iconColor || textColor}
            style={{ marginRight: iconSpacing }}
          />
        )}

        <Text style={[styles.text, { color: textColor }, textStyle]}>{title}</Text>

        {iconName && iconPosition === 'right' && (
          <Entypo
            name={iconName}
            size={iconSize}
            color={iconColor || textColor}
            style={{ marginLeft: iconSpacing }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    width: wp(30),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 11,
  },
});


      // <Buttons
      //   title="Profile"
      //   onPress={() => console.log('Profile')}
      //   backgroundColor="#007A3D"
      //   borderRadius={25}
      //   textColor="white"
      //   iconName="arrow-left"
      //   iconPosition="left"
      //   iconColor="white"
      //   iconSpacing={12}
      //   style={{ width: wp(80) }}
      //   textStyle={{ fontSize: 14, fontWeight: 'bold' }}
      // />