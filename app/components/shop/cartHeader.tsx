import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '../../config/constants'

export default function CartHeader() {
  return (
    <View>
      <Image source={images.logo} style={styles.logo} />
    </View>
  )
}

const styles = StyleSheet.create({
  logo: {
    width: 100,
    height: 100,
  },
  
})