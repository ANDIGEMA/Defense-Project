import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList, ListRenderItem } from 'react-native';
import { s } from 'react-native-size-matters';

// ✅ Define type
type Category = {
  id: string;
  name: string;
  price: string;
};

const CATEGORIES: Category[] = [
  { id: '1', name: 'Organic Compost', price: '50 FCFA/kg' },
  { id: '2', name: 'Crop Residues', price: '40 FCFA/kg' },
  { id: '3', name: 'Animal Manure', price: '200 FCFA/kg' },
  { id: '4', name: 'Animal Waste', price: '300 FCFA/kg' },
  { id: '5', name: 'Agro Waste', price: '200 FCFA/kg' },
  { id: '6', name: 'Fruit & Vegetable', price: '200 FCFA/kg' },
];

const CategorySelector = () => {
  const [selectedId, setSelectedId] = useState<string>('2');

  
  const renderItem: ListRenderItem<Category> = ({ item }) => {
    const isSelected = item.id === selectedId;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelectedId(item.id)}
        style={[styles.card, isSelected && styles.selectedCard]}
      >
        <Text style={[styles.nameText, isSelected && styles.selectedText]}>
          {item.name}
        </Text>

        <Text style={[styles.priceText, isSelected && styles.selectedPriceText]}>
          {item.price}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Category</Text>

      {/* ✅ Tell FlatList the type */}
      <FlatList<Category>
        data={CATEGORIES}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default CategorySelector;

const styles = StyleSheet.create({
  wrapper: {
    padding: 15,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: s(14),
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  card: {
    width: '48%',
    padding: s(15),
    borderRadius: s(18),
    borderWidth: s(1),
    borderColor: '#E0E0E0',
    backgroundColor: '#FDFDFD',
  },

  selectedCard: {
    backgroundColor: '#7EB18E',
    borderColor: '#5D8B6D',
  },

  nameText: {
    fontSize: s(11),
    fontWeight: '700',
    color: '#333',
    marginBottom: s(4),
  },

  priceText: {
    fontSize: 10,
    color: '#888',
  },

  selectedText: {
    color: '#000',
  },

  selectedPriceText: {
    color: '#4A6B55',
  },
});