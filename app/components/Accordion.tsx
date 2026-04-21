import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useState } from 'react'
import Collapsible from 'react-native-collapsible';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { colors } from '../config/constants';

// Defining props to allow dynamic content
interface AccordionProps {
  title: string;
  antIconName: keyof typeof AntDesign.glyphMap;
  children: React.ReactNode; // This holds the Text or AppTextInput
}

export default function Accordion({ title, antIconName, children }: AccordionProps) {
    const [collapsed, setCollapsed] = useState(true);

    const toggleExpand = () => {
        setCollapsed(!collapsed);
    };

  return (
    <View style={styles.container}>    
      <TouchableOpacity 
        style={styles.accordionHeader} 
        onPress={toggleExpand}
        activeOpacity={0.7}
      >
        <View style={styles.containerArrow}>
          <View style={styles.containerIcon}>
              <View style={styles.iconBackground}><AntDesign name={antIconName} size={22} color={colors.primary} /></View>
              <Text style={styles.headerText}>{title}</Text>
          </View>    
          <MaterialIcons 
            name={collapsed ? "keyboard-arrow-down" : "keyboard-arrow-up"} 
            size={24} 
            color="black" 
          />
        </View>     
        <Collapsible collapsed={collapsed}>
          <View style={styles.content}>
            {/* This displays whatever you put inside the tags when reusing */}
            {children}              
          </View>
        </Collapsible>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        marginVertical: 5,
    },
    accordionHeader: {
        padding: 15,
        backgroundColor: '#f8f8f8',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
    },
    containerArrow:{
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    containerIcon:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
      alignContent: 'center',
      alignItems: 'center',
    },
    iconBackground:{
      backgroundColor: colors.tertiary,
      color: colors.primary,
      height: 40,
      width: 40,
      flexDirection: 'row',
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
      borderRadius: 25,
    },
    headerText: {
        fontSize: 14,
        fontWeight: '600',
    },
    content: {
      marginTop: 10,
      paddingTop: 10,
      flexDirection: 'row',
    },
})

// Showing the AppTextInput
{/* <Accordion title="MTN Mobile Money" antIconName="money-collect">
  <AppTextInput
    placeholder="Enter MOMO Number"
    keyboardType="phone-pad"
    style={{ borderRadius: 25 }}
    // pass your value and onChangeText here
  />
</Accordion> */}


// Showing a simple Text
{/* <Accordion title="MTN Mobile Money" antIconName="money-collect">
  <AppTextInput
    placeholder="Enter MOMO Number"
    keyboardType="phone-pad"
    style={{ borderRadius: 25 }}
    // pass your value and onChangeText here
  />
</Accordion> */}