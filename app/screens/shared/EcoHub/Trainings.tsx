import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TrainingCard from '../../../components/ui/TrainingCard'
import { colors } from '../../../config/constants'


export default function Trainings() {
  return (
    <View style={styles.containerOne}>
      <Text style={styles.heading}>Upcoming Training Sessions</Text>
      <Text style={styles.subHeading}>Join our training programs to improve your skills and earn more</Text>
    <ScrollView style={styles.container}>
    <TrainingCard 
      title="Plastic Recycling Mastery"
      description="A deep dive into identifying resin codes and processing PET, HDPE, and PVC plastics."
      info="Feb 05, 2026 • Akwa, Douala"
      onEnroll={() => console.log('Enrolled in Plastic Recycling')}
    />

    <TrainingCard 
      title="Waste Sorting Basics"
      description="Learn how to properly sort different types of waste."
      info="Jan 25, 2026 • Online"
      onEnroll={() => console.log('Enrolled in Basics')}
    />
    <TrainingCard 
      title="Home Composting 101"
      description="Turn your kitchen scraps into black gold. Learn the science of aerobic decomposition."
      info="Feb 12, 2026 • Online"
      onEnroll={() => console.log('Enrolled in Composting')}
    />
    <TrainingCard 
      title="Hazardous Waste Safety"
      description="Essential safety protocols for handling chemical and medical waste in industrial settings."
      info="March 02, 2026 • Bonapriso"
      onEnroll={() => console.log('Enrolled in Safety Training')}
    />  
    <TrainingCard 
      title="Bokashi Composting"
      description="Learn the Japanese method of fermenting organic waste, including meat and dairy, for rich soil."
      info="April 20, 2026 • Online"
      onEnroll={() => console.log('Enrolled in Bokashi')}
    /> 
    <TrainingCard 
      title="Zero Waste Ambassador"
      description="Training for community leaders to implement waste reduction programs in local neighborhoods."
      info="May 05, 2026 • Town Hall, Douala"
      onEnroll={() => console.log('Enrolled in Ambassador Program')}
    />
    <TrainingCard 
      title="ISO 14001 Essentials"
      description="An introduction to International Standards for Environmental Management Systems (EMS)."
      info="May 15, 2026 • Bonanjo"
      onEnroll={() => console.log('Enrolled in ISO Training')}
    />
    <TrainingCard 
      title="ISO 14001 Essentials"
      description="An introduction to International Standards for Environmental Management Systems (EMS)."
      info="May 15, 2026 • Bonanjo"
      onEnroll={() => console.log('Enrolled in ISO Training')}
    />
    </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  containerOne:{
    marginBottom: 70,
  },
  heading:{
    fontSize: 16,
    color: colors.textMedium,
    paddingHorizontal: 20,
    marginBottom: 5,
    fontWeight: 'bold',
    marginTop: 20,
  },
  subHeading:{
    fontSize: 14,
    color: colors.textLight,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  container:{
     marginBottom: 65,
  },

})