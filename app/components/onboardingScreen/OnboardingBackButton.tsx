import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../config/constants';

type Props = {
  onPress: () => void;
  visible: boolean;
};

const OnboardingBackButton: React.FC<Props> = ({ onPress, visible }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        !visible && { opacity: 0 },
      ]}
      disabled={!visible}
    >
      <Ionicons name="arrow-back" size={24} color={colors.primary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.primary,
  },
});

export default OnboardingBackButton;
