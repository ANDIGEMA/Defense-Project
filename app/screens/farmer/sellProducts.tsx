import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import { TopBar } from '../../components'
import PictureUpload from '../../components/Farmer/pictureUpload'
import CategorySelector from '../../components/Farmer/categorySelector'
import ProductTitleInput from '../../components/Farmer/productTitleInput'
import PriceCalculator from '../../components/Farmer/priceCalculator'
import LocationInput from '../../components/Farmer/locationInput'
import DescriptionInput from '../../components/Farmer/descriptionInput'

export default function SellProducts() {
  return (
    <View style={styles.mainWrapper}>
      <TopBar title="Marketplace"/>
      
      {/* Arranged Text Section */}
      <View style={styles.textContainer}>
        <Text style={styles.text}>
          List your products for recyclers to purchase. You can sell on this marketplace.
        </Text>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CategorySelector/>
        <PictureUpload/>
        <ProductTitleInput/>
        <PriceCalculator/>
        <LocationInput/>
        <DescriptionInput/>
        
        <View style={{ height: 150 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  mainWrapper: {
    backgroundColor: '#fff',
  },
  textContainer: {
    paddingLeft: 20,
    paddingVertical: 12, // Provides consistent spacing below the TopBar
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20, // Better readability for the two lines of text
    textAlign: 'left',
  },
  scrollContent: {
    paddingBottom: 20, 
  }
})