import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType, Dimensions } from 'react-native';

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
  },
  image: {
    width: screenWidth * 0.9,
    height: screenWidth * 0.9 * 1.0,
    resizeMode: 'cover',
    borderRadius: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5,
    color: 'black',
  },
});
