import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { images, sizes } from '../../config/constants'; // Import your centralized images
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CollectorStackParamList } from '../../types/route';
import { useNavigation } from '@react-navigation/native';

// TypeScript interface for category data
interface WasteCategory {
  id: string;
  name: string;
  image: any;
}

// Data array using the exact names from your images.tsx
const WASTE_DATA: WasteCategory[] = [
  { id: '1', name: 'Plastics', image: images.plastics },
  { id: '2', name: 'Glass', image: images.glass },
  { id: '3', name: 'Cardboard', image: images.cardBoard },
  { id: '4', name: 'Papers', image: images.papers },
  { id: '5', name: 'Electronics', image: images.electronics },
];

type NavProp = NativeStackNavigationProp<CollectorStackParamList>;
export default function WasteCategories() {
  const renderCategory = ({ item }: { item: WasteCategory }) => (
    <TouchableOpacity style={styles.itemContainer} activeOpacity={0.7}>
      <View style={styles.imageCircle}>
        <Image source={item.image} style={styles.categoryImg} resizeMode="cover" />
      </View>
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.sectionContainer}>
      {/* Header Row with "see all" */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Waste Categories</Text>
        <TouchableOpacity onPress={() => navigation.navigate('SeeAll')}>
          <Text style={styles.seeAllText} >see all</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Category List */}
      <FlatList
        data={WASTE_DATA}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 10,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: sizes.smallSmall,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  seeAllText: {
    fontSize: sizes.smallSmall,
    color: '#2D6A4F', // Dark green matching the design
    fontWeight: '600',
  },
  itemContainer: {
    alignItems: 'center',
    marginRight: 22,
  },
  imageCircle: {
    width: 60,
    height: 60,
    borderRadius: 38, // Perfect circle clipping
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    marginBottom: 10,
  },
  categoryImg: {
    width: '100%',
    height: '100%',
  },
  categoryText: {
    fontSize: sizes.small,
    fontWeight: '600',
    color: '#333',
  },
});