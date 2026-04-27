import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  StatusBar 
} from 'react-native';
import { colors } from '../../config/constants';

// --- Types ---
interface WastePrice {
  id: string;
  category: string;
  price: number;
  unit: string;
}

// --- Updated Mock Data: Items Recyclers Buy ---
const RECYCLER_PRICES: WastePrice[] = [
  { id: '1', category: 'Plastics', price: 75, unit: 'FCFA/kg' },
  { id: '2', category: 'Cardboard', price: 80, unit: 'FCFA/kg' },
  { id: '3', category: 'Electronics', price: 100, unit: 'FCFA/kg' },
  { id: '4', category: 'Paper', price: 60, unit: 'FCFA/kg' },
  { id: '5', category: 'Glass', price: 45, unit: 'FCFA/kg' },
  { id: '6', category: 'Metals', price: 350, unit: 'FCFA/kg' },
];

const PriceItem = ({ item }: { item: WastePrice }) => (
  <View style={styles.priceItem}>
    <Text style={styles.categoryText} numberOfLines={1}>
      {item.category}
    </Text>
    <View style={styles.priceContainer}>
      <Text style={styles.priceValueText}>{item.price}</Text>
      <Text style={styles.unitText}> {item.unit}</Text>
    </View>
  </View>
);

export default function WastePricesScreen() {
  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Current Waste Prices</Text>
        
        <View style={styles.cardContainer}>
          <FlatList
            data={RECYCLER_PRICES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <PriceItem item={item} />}
            numColumns={2}
            columnWrapperStyle={styles.rowWrapper}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 2,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 12,
  },
  cardContainer: {
    backgroundColor: colors.secondary, // backgroundMintLight
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: 100, 
    elevation: 2,
  },
  listContent: {
    paddingVertical: 10,
  },
  rowWrapper: {
    justifyContent: 'space-between',
  },
  priceItem: {
    width: '46%', // Slightly wider to ensure content doesn't wrap awkwardly
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  categoryText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
    marginRight: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceValueText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: 'white', 
  },
  unitText: {
    fontSize: 9, // Slightly smaller unit to prioritize the price number
    color: 'white',
    fontWeight: '600',
  },
});