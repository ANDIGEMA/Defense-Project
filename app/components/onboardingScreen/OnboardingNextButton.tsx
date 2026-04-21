import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../config/constants';

type Props = {
  onPress: () => void;
  isLast: boolean;
};

const OnboardingNextButton: React.FC<Props> = ({ onPress, isLast }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Ionicons
        name={isLast ? 'checkmark' : 'arrow-forward'}
        size={24}
        color="#fff"
      />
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
    backgroundColor: colors.primary,
  },
});

export default OnboardingNextButton;
