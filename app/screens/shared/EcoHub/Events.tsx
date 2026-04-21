import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import EventCard from '../../../components/ui/EventsCard'

export default function Events() {
  return (
    <ScrollView>
      <EventCard
        title="Eco Conference 2026"
        description="Annual conference on sustainable waste management practices."
        date="Feb 15, 2026"
        time="9:00 AM - 5:00 PM"
        location="Douala Convention Center"
        onRegister={() => console.log('Joined Eco Conference')}
      />

      <EventCard 
        title="Tech Meetup"
        description="Discussing the future of React Native in Cameroon."
        date="March 10, 2026"
        time="2:00 PM - 4:00 PM"
        location="Bonapriso Tech Hub"
        iconName="laptop" // Using a different icon
        onRegister={() => console.log('Joined Tech Meetup')}
        containerStyle={{ backgroundColor: '#fff' }} // Custom background
      />
      <EventCard 
        title="React Native Workshop"
        description="Hands-on session on building cross-platform mobile apps with Expo and TypeScript."
        date="April 05, 2026"
        time="10:00 AM - 3:00 PM"
        location="Digital Transformation Center, Akwa"
        iconName="hammer-wrench"
        onRegister={() => console.log('Registered for Workshop')}
      />
      <EventCard 
        title="Devs & Coffee"
        description="An informal networking event for developers to share ideas and collaborate."
        date="April 12, 2026"
        time="08:30 AM - 11:00 AM"
        location="Terrace Coffee Shop, Bonapriso"
        iconName="coffee"
        onRegister={() => console.log('Registered for Devs & Coffee')}
        containerStyle={{ backgroundColor: '#fdfdfd' }}
      />
      <EventCard 
        title="Solar Energy Seminar"
        description="Exploring affordable solar solutions for businesses and homes in Douala."
        date="May 18, 2026"
        time="1:00 PM - 4:00 PM"
        location="GICAM Building, Douala"
        iconName="sun-wireless"
        onRegister={() => console.log('Registered for Solar Seminar')}
      />      
    </ScrollView>
  )
}

const styles = StyleSheet.create({})