import React from 'react';
import {StyleSheet,Text,View,Image,ImageSourcePropType} from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Buttons from './AppButton';
import { colors, sizes } from '../config/constants';

interface WasteCardProps {
  title: string;
  subTitle: string;
  image: ImageSourcePropType;
  price: string | number;
  currency?: string;
  buttonTitle: string;
  onButtonPress: () => void;
  cardBackgroundColor: string;
  buttonProps?: any;
}

export default function WasteCard({
  title,
  subTitle,
  image,
  price,
  currency = 'FCFA',
  buttonTitle,
  onButtonPress,
  cardBackgroundColor,
  buttonProps,
}: WasteCardProps) {
  return (
    <View style={[styles.container, { backgroundColor: cardBackgroundColor }]}>
      {/* Image */}
      <Image source={image} style={styles.image} resizeMode="cover" />

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Subtitle */}
      <Text style={styles.subTitle}>{subTitle}</Text>

      {/* Price */}
      <View style={styles.priceContainer}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.currency}>{currency}</Text>
      </View>

      {/* Button */}
      <View style={styles.buttonContainer}>
        <Buttons
        title={buttonTitle}
        onPress={onButtonPress}
        borderRadius={5}
        style={{ width: '90%', marginTop: 10 }}
        {...buttonProps}
      />
      </View>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: wp(50),
    height: hp(40),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
    paddingBottom: 20,
  },

  image: {
    width: '100%',
    height: '50%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },

  title: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginTop: 8,
  },

  subTitle: {
    fontSize: sizes.small,
    fontWeight: 'bold',
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 2,
  },

  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },

  price: {
    fontSize: sizes.small,
    // fontWeight: 'bold',
    color: colors.textLight,
    marginRight: 4,
  },

  currency: {
    fontSize: sizes.small,
    color: colors.textLight,
    // fontWeight: 'bold',
  },
  buttonContainer:{
    flexDirection: 'row',
    justifyContent: 'center',
    width: wp(50),
  }
});


{/* <WasteCard
       title="Piles of Cardboard"
       subTitle="250Kg per ton"
       image={require('./app/assets/images/onboardingScreenImages/QRCodeVerification.jpg')}
       price='$1999.9'
       currency="20000FCFA"
       buttonTitle="Add to Cart"
       onButtonPress={() => console.log('Collect')}
       cardBackgroundColor="#D0F2E2"
       buttonProps={{
       backgroundColor: colors.secondary,
       textColor: 'white',
       borderRadius: 20,
  }}
/> */}