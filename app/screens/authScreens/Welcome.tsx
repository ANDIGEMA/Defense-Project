import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, sizes } from '../../config/constants';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: Props) {

  const handleSelectRole = (role: Role) => {
    navigation.navigate('Main', { role });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Welcome 👋</Text>
      <Text style={styles.subtitle}>Please select your role to continue</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Producer')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardText}>Waste Producer</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Collector')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardText}>Collector</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Recycler')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardText}>Recycler</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectRole('Farmer')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardText}>Farmer</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, 
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 40,
    color: colors.textLight,
  },

  card: {
    backgroundColor: colors.primary, // Solid Brand Green
    paddingVertical: 18,
    borderRadius: 14,
    marginBottom: 16,
    alignItems: 'center',
    // Elevation for depth
    elevation: 5,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  cardText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textInverse, // White text on green
    letterSpacing: 0.5,
  },
});