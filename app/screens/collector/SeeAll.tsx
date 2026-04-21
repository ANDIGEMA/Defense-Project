import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions } from 'react-native';
import { sizes, strings } from '../../config/constants';

const ITEM_HEIGHT = 200; // Increased slightly for better text fit
const ITEM_WIDTH = 150; 

export default function SeeAll() {
  
  // Render subcategory card (The individual items like "Leftover cooked food")
  const renderSubCategory = ({ item }: any) => (
    <View style={styles.subCategoryCard}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.subCategoryImage} />
      </View>
      <Text style={styles.subCategoryText} numberOfLines={3}>
        {item.name}
      </Text>
    </View>
  );

  // Render main category (The "Household & Market Waste" section)
  const renderCategory = ({ item }: any) => (
    <View style={styles.categoryContainer}>
      <Text style={styles.categoryTitle}>{item.title}</Text>
      <FlatList
        data={item.subCategories}
        horizontal
        keyExtractor={(subItem) => subItem.id}
        renderItem={renderSubCategory}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );

  return (
    <FlatList
      data={strings.wasteData}
      keyExtractor={(item) => item.id}
      renderItem={renderCategory}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  categoryContainer: {
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  subCategoryCard: {
    width: ITEM_WIDTH,
    marginRight: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#76BA1B',
    backgroundColor: '#fff',
    overflow: 'hidden', // Ensures image follows card radius
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  imageContainer: {
    width: '100%',
    height: 130,// Slightly taller
  },
  subCategoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  subCategoryText: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    color: '#000',
    lineHeight: 18,
    padding: 10, // Re-adding padding for the text specifically
  },
});
