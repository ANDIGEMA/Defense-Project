import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TopBar } from '../../components'
import { useNavigation } from '@react-navigation/native';

export default function seeAllListing() {
  const navigation = useNavigation();
  return (
    <View>
      <TopBar title="Available pickups" onBackPress={() => navigation.goBack()}/>
      <Text>seeAllListing</Text>
    </View>
  )
}

const styles = StyleSheet.create({})

// seeAllListing