import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { colors, images } from '../config/constants';
import { s, vs } from 'react-native-size-matters';

// Define the shape of your item data
interface WasteItem {
  id?: string | number;
  name: string;
  wasteType: string;
  price: string | number;
  quantity: string | number;
  unit: string;
  img?: ImageSourcePropType;
}

interface CartItemProps {
  item: WasteItem;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  // Logic to handle quantity from the item prop
  const [quantity, setQuantity] = useState<number>(
    typeof item?.quantity === 'string' ? parseInt(item.quantity) : item?.quantity || 1
  );

  return (
    <View style={styles.cardContainer}>
      {/* Product Image */}
      <View style={styles.imageWrapper}>
        <Image 
          source={item?.img || images.papers} 
          style={styles.image}
        />
      </View>

      {/* Product Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{item?.name || 'Item Name'}</Text>
        <Text style={styles.wasteTypeText}>{item?.wasteType || 'Category'}</Text>
        
        {/* Horizontal Price & Unit Row */}
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>{item?.price || '0'} FCFA</Text>
          <Text style={styles.unitText}>/ {item?.unit || '1 unit'}</Text>
        </View>
      </View>

      {/* Actions (Quantity & Trash) */}
      <View style={styles.actionsContainer}>
        <View style={styles.quantityControls}>
          <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))}>
            <MaterialCommunityIcons name="minus" size={s(18)} color={colors.primary} />
          </TouchableOpacity>
          
          <Text style={styles.quantityText}>{quantity}</Text>
          
          <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
            <MaterialCommunityIcons name="plus" size={s(18)} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.deleteButton}>
          <MaterialCommunityIcons 
            name="trash-can-outline" 
            size={s(26)} 
            color={colors.textInverse}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.textDarkGreen,
    padding: s(12),
    borderRadius: s(16),
    alignItems: 'center',
    marginVertical: vs(4),
    borderWidth: 1,
    borderColor: colors.textDarkGreen,
    marginHorizontal: s(10),
  },
  imageWrapper: {
    width: s(90),
    height: s(90),
    backgroundColor: '#fff',
    borderRadius: s(10),
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  detailsContainer: {
    flex: 1,
    marginLeft: s(10),
    justifyContent: 'center',
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: s(13),
    fontWeight: '700',
  },
  wasteTypeText: {
    color: colors.tertiary,
    fontSize: s(9),
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginVertical: vs(7),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: vs(4),
  },
  priceText: {
    color: '#FFFFFF',
    fontSize: s(12),
    fontWeight: 'bold',
  },
  unitText: {
    fontSize: s(12),
    color: '#B2DFDB', 
    marginLeft: s(4),
    fontWeight: '500',
  },
  actionsContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: s(80),
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface, 
    paddingHorizontal: s(4),
    paddingVertical: vs(5),
    borderRadius: s(8),
  },
  quantityText: {
    color: '#004D40', 
    fontSize: s(13),
    fontWeight: 'bold',
    marginHorizontal: s(12),
  },
  deleteButton: {
    marginTop: vs(10),
  },
});

export default CartItem;