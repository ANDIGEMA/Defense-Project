import React from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';
import { colors, sizes, strings } from '../../config/constants';
import { SeeAllCard } from '../../components/collector';

export default function SeeAll() {
  
  // Render main category
  const renderCategory = ({ item }: any) => (
    <View style={styles.categorySection}>
      <View style={styles.sectionHeader}>
        <View style={styles.headerDecoration} />
        <View>
          <Text style={styles.categoryTitle}>{item.title}</Text>
          <Text style={styles.categorySubtitle}>{item.subCategories.length} Types available</Text>
        </View>
      </View>
      
      <FlatList
        data={item.subCategories}
        horizontal
        keyExtractor={(subItem) => subItem.id}
        renderItem={({ item: subItem }) => (
          <SeeAllCard 
            title={item.title} 
            image={subItem.image} 
            name={subItem.name} 
          />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalListPadding}
      />
    </View>
  );

  return (
    <View style={styles.safeArea}>
      <FlatList
        data={strings.wasteData}
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        contentContainerStyle={styles.verticalListPadding}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background, // Soft mint background
  },
  verticalListPadding: {
    paddingTop: 12,
    paddingBottom: 20,
  },
  categorySection: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  headerDecoration: {
    width: 5,
    height: 35,
    backgroundColor: colors.primary,
    borderRadius: 3,
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: sizes.medium,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.5,
  },
  categorySubtitle: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textGray,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  horizontalListPadding: {
    paddingLeft: 20,
    paddingRight: 5,
    paddingBottom: 10, // For shadow visibility
  },
});
