import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HistoryCard from '../../../components/HistoryCard'

export default function Cancelled() {
  return (
    <View>
       <HistoryCard 
         title="E-Waste"
         location="Akwa, Douala"
         amount="1,200 FCFA"
         date="Mar 30, 2026"
         status="Cancelled"
         statusColor="#D32F2F" 
         statusBackgroundColor="#FEF5E7"
       /> 
       <HistoryCard 
          title="Metal Waste"
          location="Makepe"
          amount="2,200 FCFA"
          date="Jan 10, 2026"
          status="Cancelled"
          statusColor="#D32F2F" 
          statusBackgroundColor="#FEF5E7"
        /> 
         <HistoryCard 
           title="Aluminium"
           location="Bonaberi"
           amount="2,800 FCFA"
           date="Feb 19, 2026"
           status="Cancelled"
           statusColor="#D32F2F" 
           statusBackgroundColor="#FEF5E7"
         />  
         <HistoryCard 
           title="Organic Waste"
           location="Cite de Palmier"
           amount="2,200 FCFA"
           date="Mar 30, 2026"
           status="Cancelled"
           statusColor="#D32F2F" 
           statusBackgroundColor="#FEF5E7"
         /> 
         <HistoryCard
            title="Glass Waste"
            location="Akwa, Douala"
            amount="1,200 FCFA"
            date="Mar 30, 2026"
            status="Cancelled"
            statusColor="#D32F2F" 
            statusBackgroundColor="#FEF5E7"
          />  
    </View>
  )
}

const styles = StyleSheet.create({})