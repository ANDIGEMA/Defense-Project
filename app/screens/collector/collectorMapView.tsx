import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CollectorMapBox from '../../components/collector/collectorMapBox'
import CollectorOrderCard from '../../components/collector/collectorOrderCard'
import { TopBar } from '../../components'

export default function CollectorMapView() {
  return (
    <View style={styles.container}>
       <TopBar title="Map View"/>
       <CollectorMapBox/>
       <CollectorOrderCard/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
  }
})