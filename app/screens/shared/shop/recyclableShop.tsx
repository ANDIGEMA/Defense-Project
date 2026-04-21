import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

import Buttons from '../../../components/AppButton';
import TopBar from '../../../components/TopBar';
import AppTextInput from '../../../components/AppTextInput';

import { shopProduct } from '../../../config/constants/text_strings';
import { sizes } from '../../../config/constants';
import { s } from 'react-native-size-matters';

export default function RecyclableShop() {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>

      {/* TOP BAR */}
      <TopBar title="Recyclable Shop" />

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>

        <AppTextInput
          placeholder="Search recyclable..."
          value={search}
          onChangeText={setSearch}
          leftIcon="magnify"
          style={styles.searchInput}
        />

        <Buttons
          onPress={() => console.log('Searching:', search)}
          backgroundColor="#fff"
          borderColor="#007A3D"
          borderWidth={2}
          borderRadius={50}
          textColor="#007A3D"
          iconName="magnifying-glass"
          iconColor="#007A3D"
          iconSize={s(18)}
          style={styles.iconButton}
        />

      </View>

      {/* PRODUCT LIST */}
      <FlatList
        data={shopProduct.fertilizer}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image source={item.img} style={styles.image} />

            {/* NAME + TYPE */}
            <View style={styles.nameWasteTypeContainer}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.wasteType}>
                {item.wasteType}
              </Text>
            </View>

            {/* QUANTITY + PRICE */}
            <View style={styles.quantityPriceContainer}>
              <Text style={styles.quantity}>
                {item.quantity} {item.unit}
              </Text>
              <Text style={styles.price}>
                {item.price} FCFA
              </Text>
            </View>

            {/* BUTTON */}
            <Buttons
              title="Add to Cart"
              onPress={() => console.log('Add to cart:', item)}
              backgroundColor="#007A3D"
              borderColor="#007A3D"
              borderWidth={0}
              borderRadius={20}
              textColor="white"
              iconName="shopping-cart"
              iconPosition="left"
              iconColor="white"
              iconSize={15}
              style={{
                width: '100%',
                marginTop: 10,
                paddingVertical: 8,
                paddingHorizontal: 10,
              }}
              textStyle={{
                fontSize: 11,
                fontWeight: '600',
              }}
            />

          </View>
        )}
      />

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  searchContainer: {
    paddingHorizontal: s(20),
    marginTop: s(10),
    marginBottom: s(5),
    alignItems: 'center',
    flexDirection: 'row',
    width: '85%',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: s(25),
    backgroundColor: '#fff',
    paddingHorizontal: s(5),
    width: '85%',
    alignSelf: 'center',
    marginTop: s(20),
  },

  searchInput: {
    width: '95%',          // 🔥 reduce width so button has space
    height: s(50),
    borderRadius: s(25),
    borderColor: '#E0E0E0',
 },

  iconButton: {
    width: s(55),
    height: s(45),
    borderRadius: s(50),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007A3D',
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingTop: s(10),
    paddingBottom: s(20),
  },

  row: {
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: s(12),
    padding: s(10),
    marginBottom: s(15),
    elevation: s(2),
  },

  image: {
    width: '100%',
    height: s(110),
    borderRadius: s(10),
  },

  nameWasteTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: s(8),
  },

  name: {
    fontSize: sizes.small,
    fontWeight: '700',
    color: '#222',
  },
  wasteType: {
    fontSize: s(10),
    color: '#888',
    marginLeft: s(6),
  },

  quantityPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: s(6),
  },

  quantity: {
    fontSize: sizes.small,
    color: '#666',
  },

  price: {
    fontSize: sizes.small,
    fontWeight: '600',
    color: '#007A3D',
  },
});