import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
} from 'react-native';
import { CartContext } from '../context/CartContext';

const MOCK_RESTAURANTS = [
  {
    id: '1',
    name: 'Pizza Paradise',
    rating: 4.5,
    deliveryTime: '25-35 min',
    deliveryFee: '$2.99',
    cuisine: 'Pizza',
    image: '🍕',
    price: 15,
  },
  {
    id: '2',
    name: 'Burger Kingdom',
    rating: 4.8,
    deliveryTime: '20-30 min',
    deliveryFee: '$1.99',
    cuisine: 'Burgers',
    image: '🍔',
    price: 12,
  },
  {
    id: '3',
    name: 'Sushi Palace',
    rating: 4.3,
    deliveryTime: '30-40 min',
    deliveryFee: '$3.99',
    cuisine: 'Sushi',
    image: '🍣',
    price: 20,
  },
  {
    id: '4',
    name: 'Taco Fiesta',
    rating: 4.6,
    deliveryTime: '15-25 min',
    deliveryFee: '$1.49',
    cuisine: 'Mexican',
    image: '🌮',
    price: 10,
  },
];

const HomeScreen = ({ navigation }) => {
  const { state: cartState } = useContext(CartContext);
  const [searchText, setSearchText] = React.useState('');

  const handleNavigateToRestaurant = (restaurant) => {
    navigation.navigate('RestaurantDetail', {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantPrice: restaurant.price,
    });
  };

  const renderRestaurant = ({ item }) => (
    <TouchableOpacity
      style={styles.restaurantCard}
      onPress={() => handleNavigateToRestaurant(item)}
    >
      <View style={styles.imageContainer}>
        <Text style={styles.restaurantImage}>{item.image}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {item.rating}</Text>
        </View>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <Text style={styles.cuisine}>{item.cuisine}</Text>
        <View style={styles.bottomInfo}>
          <Text style={styles.deliveryTime}>🕒 {item.deliveryTime}</Text>
          <Text style={styles.deliveryFee}>{item.deliveryFee}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FoodHub</Text>
        <Text style={styles.headerSubtitle}>Order delicious food online</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search restaurants..."
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <FlatList
        data={MOCK_RESTAURANTS}
        renderItem={renderRestaurant}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FF6B35',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  restaurantCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  imageContainer: {
    height: 150,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  restaurantImage: {
    fontSize: 60,
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  infoContainer: {
    padding: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryTime: {
    fontSize: 12,
    color: '#666',
  },
  deliveryFee: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B35',
  },
});

export default HomeScreen;
