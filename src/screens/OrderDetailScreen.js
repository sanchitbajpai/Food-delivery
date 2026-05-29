import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const OrderDetailScreen = ({ route, navigation }) => {
  const { orderId } = route.params;

  const MOCK_ORDER_DETAILS = {
    '1': {
      id: '1',
      restaurant: 'Pizza Paradise',
      status: 'Delivered',
      date: '2024-05-28',
      items: [
        { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
        { name: 'Pepperoni Pizza', quantity: 2, price: 14.99 },
      ],
      subtotal: 42.97,
      deliveryFee: 2.99,
      total: 45.96,
      deliveredAt: '7:45 PM',
    },
    '2': {
      id: '2',
      restaurant: 'Burger Kingdom',
      status: 'In Progress',
      date: '2024-05-29',
      items: [
        { name: 'Classic Burger', quantity: 2, price: 10.99 },
        { name: 'Bacon Burger', quantity: 1, price: 12.99 },
      ],
      subtotal: 34.97,
      deliveryFee: 2.99,
      total: 37.96,
      estimatedTime: '8:15 PM',
    },
    '3': {
      id: '3',
      restaurant: 'Sushi Palace',
      status: 'Delivered',
      date: '2024-05-26',
      items: [
        { name: 'Salmon Roll', quantity: 2, price: 18.99 },
        { name: 'Tuna Roll', quantity: 2, price: 16.99 },
      ],
      subtotal: 71.96,
      deliveryFee: 2.99,
      total: 74.95,
      deliveredAt: '6:30 PM',
    },
  };

  const order = MOCK_ORDER_DETAILS[orderId] || MOCK_ORDER_DETAILS['1'];

  const getStatusColor = () => {
    switch (order.status) {
      case 'Delivered':
        return '#28a745';
      case 'In Progress':
        return '#FF6B35';
      case 'Cancelled':
        return '#dc3545';
      default:
        return '#999';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Order Details</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.statusSection}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.statusText}>{order.status}</Text>
        </View>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <Text style={styles.orderDate}>{order.date}</Text>
      </View>

      <View style={styles.restaurantSection}>
        <Text style={styles.restaurantName}>📍 {order.restaurant}</Text>
        {order.status === 'Delivered' && (
          <Text style={styles.deliveredTime}>Delivered at {order.deliveredAt}</Text>
        )}
        {order.status === 'In Progress' && (
          <Text style={styles.estimatedTime}>
            Estimated arrival: {order.estimatedTime}
          </Text>
        )}
      </View>

      <View style={styles.itemsSection}>
        <Text style={styles.sectionTitle}>Items</Text>
        {order.items.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
            </View>
            <Text style={styles.itemPrice}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.summarySection}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal:</Text>
          <Text style={styles.summaryValue}>${order.subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee:</Text>
          <Text style={styles.summaryValue}>${order.deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.actionsSection}>
        {order.status === 'Delivered' && (
          <TouchableOpacity style={styles.reorderButton}>
            <Text style={styles.reorderButtonText}>Reorder</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.supportButton}>
          <Text style={styles.supportButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FF6B35',
  },
  backButton: {
    padding: 4,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 30,
  },
  statusSection: {
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
  },
  restaurantSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  deliveredTime: {
    fontSize: 12,
    color: '#28a745',
  },
  estimatedTime: {
    fontSize: 12,
    color: '#FF6B35',
  },
  itemsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 12,
    color: '#999',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  summarySection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  totalRow: {
    paddingTopY: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  actionsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  reorderButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  reorderButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  supportButton: {
    borderWidth: 2,
    borderColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  supportButtonText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default OrderDetailScreen;
