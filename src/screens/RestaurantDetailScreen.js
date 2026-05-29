import React, { useContext, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  Alert,
} from 'react-native';
import { CartContext } from '../context/CartContext';

const MOCK_MENU_ITEMS = {
  '1': [
    { id: '1-1', name: 'Margherita Pizza', price: 12.99, description: 'Cheese & Tomato' },
    { id: '1-2', name: 'Pepperoni Pizza', price: 14.99, description: 'Pepperoni & Cheese' },
    { id: '1-3', name: 'Veggie Pizza', price: 13.99, description: 'Mixed Vegetables' },
  ],
  '2': [
    { id: '2-1', name: 'Classic Burger', price: 10.99, description: 'Beef & Cheese' },
    { id: '2-2', name: 'Bacon Burger', price: 12.99, description: 'Bacon & Cheddar' },
    { id: '2-3', name: 'Chicken Burger', price: 11.99, description: 'Grilled Chicken' },
  ],
  '3': [
    { id: '3-1', name: 'Salmon Roll', price: 18.99, description: 'Fresh Salmon' },
    { id: '3-2', name: 'Tuna Roll', price: 16.99, description: 'Ahi Tuna' },
    { id: '3-3', name: 'Veggie Roll', price: 14.99, description: 'Cucumber & Avocado' },
  ],
  '4': [
    { id: '4-1', name: 'Beef Tacos', price: 9.99, description: '3 Tacos' },
    { id: '4-2', name: 'Chicken Tacos', price: 8.99, description: '3 Tacos' },
    { id: '4-3', name: 'Fish Tacos', price: 10.99, description: '3 Tacos' },
  ],
};

const RestaurantDetailScreen = ({ route, navigation }) => {
  const { restaurantId, restaurantName, restaurantPrice } = route.params;
  const { addToCart, state: cartState } = useContext(CartContext);
  const menuItems = MOCK_MENU_ITEMS[restaurantId] || [];

  // Calculate badge count
  const cartItemCount = useMemo(() => {
    return cartState.items.length;
  }, [cartState.items]);

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurant: restaurantName,
    });
    Alert.alert('Added', `${item.name} added to cart!`, [
      {
        text: 'Continue Shopping',
        onPress: () => {},
      },
      {
        text: 'Go to Cart',
        onPress: () => navigation.navigate('Cart'),
      },
    ]);
  };

  const renderMenuItem = ({ item }) => (
    <View style={styles.menuItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => handleAddToCart(item)}
      >
        <Text style={styles.addButtonText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.emoji}>🏪</Text>
              <Text style={styles.restaurantName}>{restaurantName}</Text>
              <Text style={styles.subInfo}>
                Avg Price: ${restaurantPrice} | ⭐ 4.5 | 25-35 min
              </Text>
            </View>
            <View style={styles.menuHeaderContainer}>
              <Text style={styles.menuHeader}>Menu Items</Text>
            </View>
          </>
        }
        data={menuItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />

      {cartItemCount > 0 && (
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.floatingButtonText}>
            🛒 View Cart ({cartItemCount})
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subInfo: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  menuHeaderContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 80,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 12,
  },
  itemInfo: {
    flex: 1,
    marginRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  addButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  floatingButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RestaurantDetailScreen;
