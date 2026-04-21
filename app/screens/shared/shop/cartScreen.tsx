import React from 'react';
import { FlatList, StyleSheet, View, SafeAreaView } from 'react-native';
import CartItem from '../../../components/cartItem';
import { TopBar } from '../../../components';
import { images, colors } from '../../../config/constants';
import OrderSummary from '../../../components/OrderSummary';
import {useSelector} from 'react-redux';
import { RootState } from '../../../store/store';

// const {items } = useSelector((state: RootState) => state.cartSlice)
// console.log(items)
const myCartItems = [
  {
    id: 1,
    name: 'Papers',
    wasteType: 'Fertilizer',
    price: '3200',
    quantity: '10',
    unit: '10kg',
    img: images.papers,
  },
  {
    id: 2,
    name: 'Plastic Bottles',
    wasteType: 'Recyclable',
    price: '1500',
    quantity: '5',
    unit: 'kg',
    img: images.logo, 
  },
  {
    id: 3,
    name: 'Plastic Bottles',
    wasteType: 'Recyclable',
    price: '1500',
    quantity: '5',
    unit: '10kg',
    img: images.logo, 
  },
  {
    id: 4,
    name: 'Papers',
    wasteType: 'Fertilizer',
    price: '3200',
    quantity: '10',
    unit: 'kg',
    img: images.papers,
  },
    {
    id: 5,
    name: 'Papers',
    wasteType: 'Fertilizer',
    price: '3200',
    quantity: '10',
    unit: 'kg',
    img: images.papers,
  },
  {
    id: 6,
    name: 'Papers',
    wasteType: 'Fertilizer',
    price: '3200',
    quantity: '10',
    unit: 'kg',
    img: images.papers,
  },
];

export default function CartScreen() {
  const subtotal = 6200; 
  const deliveryFee = 500;
  const total = subtotal + deliveryFee;

  return (
    <View style={styles.mainContainer}>
      {/* Fixed Top Bar */}
      <TopBar 
        title="My Cart" 
        onBackPress={() => navigation.navigate("")} 
      />

      {/* Scrollable List Area */}
      <View style={styles.listWrapper}>
        <FlatList
          data={myCartItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <CartItem item={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Fixed Order Summary at the bottom */}
      <View style={styles.summaryWrapper}>
      <OrderSummary 
        subtotal={subtotal} 
        deliveryFee={deliveryFee} 
        total={total} 
        onPaymentPress={() => console.log("My Payments")} 
      />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.background || '#000',
  },
  listWrapper: {
    flex: 1, // This allows the FlatList to take up all available space between the top and bottom bars
  },
  listContent: {
    paddingVertical: 10,
  },
  summaryWrapper: {
    paddingBottom: 10, 
  },
});