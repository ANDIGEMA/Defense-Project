import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { colors, sizes } from '../config/constants';
import { s, vs } from "react-native-size-matters";
import Entypo from '@expo/vector-icons/Entypo';
import { SvgProps } from "react-native-svg";

interface PaymentMethodCardProps {
  isSelected?: boolean;
  label: string;
  Icon: React.FC<SvgProps>;
  onPress?: () => void;
}

const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  isSelected = false,
  label,
  Icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.card}
    >
      {/* Checkmark */}
      {isSelected && (
        <View style={styles.checkMarkContainer}>
          <Entypo name="check" size={18} color="white" />
        </View>
      )}

      {/* Icon (INNER BOX selection) */}
      <View style={[styles.payCard, isSelected && styles.selectedPayCard]}>
        <Icon width={90} height={80} />
      </View>

      {/* Label */}
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default PaymentMethodCard;

const styles = StyleSheet.create({
  checkMarkContainer: {
    height: s(35),
    width: s(35),
    borderRadius: s(25),
    borderWidth: s(2),
    borderColor: colors.backgroundMint,
    backgroundColor: colors.primary,
    position: 'absolute',
    zIndex: 1,
    top: s(2),
    right: s(2),
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: s(130),
    height: vs(150),
    alignItems: 'center',
    justifyContent: 'center',
  },

  payCard: {
    backgroundColor: '#F1F8E9',
    borderRadius: s(15),
    width: s(120),
    height: vs(100),
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ✅ INNER selection only
  selectedPayCard: {
    borderWidth: s(2),
    borderColor: colors.primary,
    backgroundColor: '#fff',
  },

  label: {
    fontSize: sizes.smallSmall,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginTop: 2,
  },
});