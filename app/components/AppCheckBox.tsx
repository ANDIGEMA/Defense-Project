import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../config/constants';

type Props = {
  checked: boolean;
  onPress: () => void;
};

export default function AppCheckBox({ checked, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[styles.box, checked && styles.checkedBox]}>
        {checked && (
          <Ionicons name="checkmark" size={14} color="white" />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 6,
  },

  box: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkedBox: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});