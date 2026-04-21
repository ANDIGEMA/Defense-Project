import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Role, RootStackParamList } from '../../types/route';



type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: Props) {

  const handleSelectRole = (role: Role) => {
    navigation.navigate('Auth', { role });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Welcome 👋</Text>
      <Text style={styles.subtitle}>Choose your role</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Producer')}
      >
        <Text style={styles.cardText}>Waste Producer</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Collector')}
      >
        <Text style={styles.cardText}>Collector</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Recycler')}
      >
        <Text style={styles.cardText}>Recycler</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Farmer')}
      >
        <Text style={styles.cardText}>Farmer</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },

  card: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },

  cardText: {
    fontSize: 16,
    fontWeight: '600',
  },
});