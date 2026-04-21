import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  TextInput,
  View,
  StyleSheet,
  TextInputProps,
} from 'react-native';

interface AppTextInputProps extends TextInputProps {
  leftIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
  rightIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export default function AppTextInput({
  style,
  leftIcon,
  rightIcon,
  ...otherProps
}: AppTextInputProps) {
  return (
    <View style={styles.container}>
      {/* Left Icon */}
      {leftIcon && (
        <MaterialCommunityIcons
          name={leftIcon}
          size={22}
          color="#666"
          style={styles.leftIcon}
        />
      )}

      {/* Input */}
      <TextInput
        style={[
          styles.input,
          leftIcon && { paddingLeft: 40 },
          rightIcon && { paddingRight: 40 },
          style,
        ]}
        placeholderTextColor="#999"
        {...otherProps}
      />

      {/* Right Icon */}
      {rightIcon && (
        <MaterialCommunityIcons
          name={rightIcon}
          size={22}
          color="#666"
          style={styles.rightIcon}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    justifyContent: 'center',
  },

  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 2,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },

  leftIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },

  rightIcon: {
    position: 'absolute',
    right: 12,
    zIndex: 1,
  },
});

// <AppTextInput
//   placeholder="Enter MOMO Number"
//   value={phone}
//   onChangeText={setPhone}
//   keyboardType="phone-pad"
//   textContentType="telephoneNumber"
//   maxLength={15}
//   style={styles.inputStyle}
// />