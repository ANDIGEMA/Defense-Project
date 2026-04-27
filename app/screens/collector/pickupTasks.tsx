import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { PickupRequestCard, TopBar } from '../../components'
import { width } from '../../config/constants/Dimensions'
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Buttons from '../../components/AppButton';
import PickupCard from '../../components/collector/PickupCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


export default function PickupTasks() {
  const navigation = useNavigation();
  return (
    <View>
    <TopBar title="Available pickups" onBackPress={() => navigation.goBack()}/>
    <Text style={styles.text}>Accept pickup to start earning. You'll receive 80% of the pickup fee.</Text> 
    <ScrollView style={styles.container}>
       <View style={styles.card}>
      <PickupCard 
        address="Akwa, Rue 123"
        city="Douala"
        category="Metal"
        distance="1.0 km away"
        timeSlot="2:00 PM - 3:00 PM"
        earnings="1000 FCFA"
        weight="20 kg approx"
        onAccept={() => console.log("Job 1 Accepted")}
      />

      <PickupCard 
        address="Bonamoussadi"
        city="Douala"
        category="Paper"
        distance="5.2 km away"
        timeSlot="08:00 AM - 09:00 AM"
        earnings="300 FCFA"
        weight="5 kg approx"
        onAccept={() => console.log("Job 2 Accepted")}
      />

      <PickupCard 
        address="Makepe"
        city="Douala"
        category="Paper"
        distance="2.2 km away"
        timeSlot="08:00 AM - 09:00 AM"
        earnings="1000 FCFA"
        weight="10 kg approx"
        onAccept={() => console.log("Job 2 Accepted")}
      />
      <PickupCard 
        address="Village"
        city="Douala"
        category="Glass"
        distance="2.2 km away"
        timeSlot="08:00 AM - 09:00 AM"
        earnings="500 FCFA"
        weight="8 kg approx"
        onAccept={() => console.log("Job 2 Accepted")}
      />
    </View>
    </ScrollView>
    </View>

  )
}

const styles = StyleSheet.create({
    container:{
      paddingHorizontal: 20,
      marginBottom: 150,
    },
    text:{
      fontSize: 12,
      color: '#757575',
      marginTop: 20,
      marginBottom: 20,
      lineHeight: 20,
      paddingHorizontal: 20,
    },
    card:{
        marginTop: 10,
        gap: 2,
    }
})