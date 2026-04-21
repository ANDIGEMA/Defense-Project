import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import { images, sizes } from '../../config/constants';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function HomeHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.imageText}>
        <Image
          source={images.person}
          style={styles.image}
        />

        <View>
          <Text style={styles.greeting}>Hello, Andigema</Text>
          <Text style={styles.subtitle}>Good Morning</Text>
        </View>
      </View>

      <View style={styles.iconContainer}>
        <Ionicons
          name="notifications-outline"
          size={22}
          color="black"
          onPress={()=>console.log("My Account")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  imageText: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
  },

  greeting: {
    fontSize: sizes.small,
    fontWeight: 'bold',
    color: '#000',
  },

  subtitle: {
    fontSize: sizes.small,
    color: '#666',
    marginTop: 2,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});