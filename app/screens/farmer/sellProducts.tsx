import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { TopBar } from '../../components';

import PictureUpload from '../../components/Farmer/pictureUpload';
import CategorySelector from '../../components/Farmer/categorySelector';
import ProductTitleInput from '../../components/Farmer/productTitleInput';
import PriceCalculator from '../../components/Farmer/priceCalculator';
import LocationInput from '../../components/Farmer/locationInput';
import DescriptionInput from '../../components/Farmer/descriptionInput';

import { colors } from '../../config/constants';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FarmerStackParamList, FarmerTabParamList } from '../../types/route';
import { useNavigation } from '@react-navigation/native';

type NavProp = NativeStackNavigationProp<FarmerTabParamList>;

export default function SellProducts() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <TopBar
        title="Marketplace"
        onBackPress={() => navigation.goBack()}
      />

      {/* DESCRIPTION TEXT */}
      <View style={styles.textContainer}>
        <Text style={styles.text}>
          List your products for recyclers to purchase. You can sell on this marketplace.
        </Text>
      </View>

      {/* FORM CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CategorySelector />
        <PictureUpload />
        <ProductTitleInput />
        <PriceCalculator />
        <LocationInput />
        <DescriptionInput />

        {/* Bottom spacing */}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // ✅ important for full screen
    backgroundColor: colors.background,
  },

  textContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  text: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMedium,
    lineHeight: 20,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  bottomSpace: {
    height: 120,
  },
});