import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType, Dimensions } from 'react-native';
import { colors } from '../../config/constants';
const { width: screenWidth } = Dimensions.get('window');

type Props = {
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

const OnboardingCard: React.FC<Props> = ({ title, subtitle, image }) => {
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

export default OnboardingCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    backgroundColor: '#f5f5f5', 
    marginTop: 20,
  },
  image: {
    width: screenWidth * 0.85,
    height: screenWidth * 1.0,
    resizeMode: 'cover',
    borderRadius: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
    color: colors.primary,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 15,
    color: colors.textMedium,
  },
});
