import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { FlatList, Text } from 'react-native';

const Tab = createMaterialTopTabNavigator();

/* ---------------- MOCK DATA ---------------- */
const history = [
  { id: '1', type: 'PICKUP_COMPLETED', message: 'Pickup successfully completed' },
  { id: '2', type: 'PAYMENT_COMPLETED', message: 'Payment successfully received' },
  { id: '3', type: 'DELIVERY_COMPLETED', message: 'Delivery completed to center' },
  { id: '4', type: 'ORDER_COMPLETED', message: 'Order successfully completed' },
];

/* ---------------- UI COMPONENTS ---------------- */

const AllHistory = () => (
  <FlatList
    data={history}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Text>{item.message}</Text>}
  />
);

const PickupHistory = () => (
  <FlatList
    data={history.filter(h => h.type === 'PICKUP_COMPLETED')}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Text>{item.message}</Text>}
  />
);

const PaymentHistory = () => (
  <FlatList
    data={history.filter(h => h.type === 'PAYMENT_COMPLETED')}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Text>{item.message}</Text>}
  />
);

const DeliveryHistory = () => (
  <FlatList
    data={history.filter(h => h.type === 'DELIVERY_COMPLETED')}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Text>{item.message}</Text>}
  />
);

const OrderHistory = () => (
  <FlatList
    data={history.filter(h => h.type === 'ORDER_COMPLETED')}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Text>{item.message}</Text>}
  />
);

/* ---------------- MAIN SCREEN ---------------- */

export default function HistoryScreen() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="All" component={AllHistory} />
      <Tab.Screen name="Pickup" component={PickupHistory} />
      <Tab.Screen name="Payments" component={PaymentHistory} />
      <Tab.Screen name="Delivery" component={DeliveryHistory} />
      <Tab.Screen name="Orders" component={OrderHistory} />
    </Tab.Navigator>
  );
}