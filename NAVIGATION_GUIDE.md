# Navigation Patterns Guide - FoodHub App

This guide explains all navigation patterns used in the FoodHub application with code examples and best practices.

## 1. Stack Navigator Pattern

Stack navigator is used for sequential screen flows where navigation is linear (forward and back).

### Usage in FoodHub
- Auth Stack: Login → Signup
- Home Stack: Home → Restaurant Detail → Cart
- Orders Stack: Orders → Order Detail

### Code Example
```javascript
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTintColor: '#FF6B35',
        cardStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="RestaurantDetail" 
        component={RestaurantDetailScreen}
        options={({ route }) => ({
          title: route.params?.restaurantName || 'Restaurant',
          headerBackTitle: 'Back',
        })}
      />
      <Stack.Screen 
        name="Cart" 
        component={CartScreen}
        options={{ title: 'Your Cart' }}
      />
    </Stack.Navigator>
  );
}
```

### Navigation from Stack
```javascript
// Navigate forward
navigation.navigate('RestaurantDetail', {
  restaurantId: '123',
  restaurantName: 'Pizza Paradise',
  restaurantPrice: 15,
});

// Go back
navigation.goBack();

// Replace current screen
navigation.replace('Cart');
```

---

## 2. Bottom Tab Navigator Pattern

Tab navigator provides persistent navigation between major app sections.

### Usage in FoodHub
- Home Tab
- Search Tab
- Orders Tab (with badge)
- Profile Tab

### Code Example
```javascript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator();

export function TabNavigator({ cartItemCount }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
          height: 60,
          paddingBottom: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'package-multiple' : 'package-multiple';
          }
          return (
            <MaterialCommunityIcons 
              name={iconName} 
              size={size} 
              color={color} 
            />
          );
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStackNavigator}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Orders" 
        component={OrdersStackNavigator}
        options={{
          headerShown: false,
          tabBarBadge: cartItemCount > 0 ? cartItemCount : null,
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}
```

### Navigating Between Tabs
```javascript
// From any screen in Home tab
navigation.navigate('Search');

// Navigate to Orders tab (from any tab)
navigation.navigate('Orders');

// With params
navigation.navigate('Home', {
  screen: 'HomeScreen',
  params: { restaurantId: '123' },
});
```

### Badge Implementation
```javascript
// Badge updates based on cart count
tabBarBadge: cartItemCount > 0 ? cartItemCount : null,

// In component, calculate count:
const cartItemCount = cartState.items.length;
```

---

## 3. Drawer Navigator Pattern

Drawer navigator provides side menu navigation with custom content.

### Usage in FoodHub
- Main menu with Home tab navigator
- Secondary navigation options (My Orders, Settings, Help)
- Logout functionality

### Code Example
```javascript
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();

export function DrawerNavigator({ cartItemCount }) {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: '#FF6B35',
        drawerInactiveTintColor: '#999',
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="MainTabNavigator"
        component={() => <TabNavigator cartItemCount={cartItemCount} />}
        options={{
          drawerLabel: 'Home',
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="home" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="MyOrders"
        component={OrdersStackNavigator}
        options={{
          drawerLabel: 'My Orders',
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="package-multiple" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="cog" size={24} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
```

### Custom Drawer Content
```javascript
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';

export const CustomDrawerContent = (props) => {
  const { state: authState, signOut } = useContext(AuthContext);

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>👤</Text>
        </View>
        <Text style={styles.name}>{authState.user?.name}</Text>
        <Text style={styles.email}>{authState.user?.email}</Text>
      </View>

      <Divider />

      {/* Default drawer items */}
      <DrawerItemList {...props} />

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => signOut()}>
          <Text>Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
};
```

### Opening Drawer
```javascript
// From any screen
navigation.openDrawer();

// Usually triggered by hamburger button in Profile
<TouchableOpacity onPress={() => navigation.openDrawer()}>
  <Text>☰</Text>
</TouchableOpacity>
```

---

## 4. Nested Navigators Pattern

Nesting allows for complex navigation hierarchies with independent stacks.

### Usage in FoodHub
```
Root Navigator
├── Auth Stack (Login/Signup)
├── Onboarding Stack
└── Drawer
    └── Tab Navigator
        ├── Home Stack
        └── Orders Stack
```

### Benefits
- Independent state management
- Proper screen lifecycle
- Isolated navigation stacks
- Easier debugging

### Code Example
```javascript
// Nested: Drawer > Tab > Stack

// Drawer level
<Drawer.Navigator>
  <Drawer.Screen name="Home" component={TabNavigator} />
</Drawer.Navigator>

// Tab level (inside TabNavigator)
<Tab.Navigator>
  <Tab.Screen name="Home" component={HomeStackNavigator} />
</Tab.Navigator>

// Stack level (inside HomeStackNavigator)
<Stack.Navigator>
  <Stack.Screen name="Home" component={HomeScreen} />
  <Stack.Screen name="Restaurant" component={RestaurantScreen} />
</Stack.Navigator>
```

---

## 5. Conditional Navigation (Auth Flow)

Different navigation stacks shown based on authentication state.

### Usage in FoodHub
- Unauthenticated: Auth Stack
- First time: Onboarding Stack
- Authenticated: Main App with Drawer

### Code Example
```javascript
export const RootNavigator = ({ isLoading, userToken, cartItemCount }) => {
  if (isLoading) {
    return null; // Loading spinner
  }

  return (
    <NavigationContainer linking={linking}>
      {userToken == null ? (
        // Unauthenticated
        <Stack.Navigator>
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Onboarding" component={OnboardingStack} />
        </Stack.Navigator>
      ) : (
        // Authenticated
        <Stack.Navigator>
          <Stack.Screen name="MainApp">
            {() => <DrawerNavigator cartItemCount={cartItemCount} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};
```

### In App Component
```javascript
export default function App() {
  const { state: authState } = useContext(AuthContext);
  const { state: cartState } = useContext(CartContext);

  return (
    <RootNavigator
      isLoading={authState.isLoading}
      userToken={authState.userToken}
      cartItemCount={cartState.items.length}
    />
  );
}
```

---

## 6. Passing Data via Route Params

Route params allow passing data between screens.

### Code Example
```javascript
// Passing params
navigation.navigate('RestaurantDetail', {
  restaurantId: '123',
  restaurantName: 'Pizza Paradise',
  restaurantPrice: 15,
});

// Accessing params in destination screen
function RestaurantDetailScreen({ route }) {
  const { restaurantId, restaurantName, restaurantPrice } = route.params;

  return (
    <View>
      <Text>{restaurantName}</Text>
      <Text>${restaurantPrice}</Text>
    </View>
  );
}
```

### Type-Safe Params (with TypeScript)
```typescript
type RootStackParamList = {
  Home: undefined;
  RestaurantDetail: {
    restaurantId: string;
    restaurantName: string;
    restaurantPrice: number;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
```

---

## 7. Programmatic Navigation Methods

### navigate()
Navigate to a screen, or go back to existing instance if tab/drawer exists.
```javascript
// Basic navigation
navigation.navigate('Home');

// With params
navigation.navigate('RestaurantDetail', { restaurantId: '123' });

// Nested navigation
navigation.navigate('Root', {
  screen: 'Home',
  params: { screen: 'Feed' }
});
```

### goBack()
Go back to the previous screen in the stack.
```javascript
// Go back one screen
navigation.goBack();

// Go back to specific screen
navigation.goBack();

// Check if can go back
if (navigation.canGoBack()) {
  navigation.goBack();
}
```

### replace()
Replace the current screen with a new one (removes from history).
```javascript
// Replace current screen
navigation.replace('Home');

// Useful for auth transitions
// After login, replace LoginScreen with Home
navigation.replace('MainApp');
```

### reset()
Reset the entire navigation stack to a new state.
```javascript
// Reset to Home screen only
navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
});

// Reset with multiple screens
navigation.reset({
  index: 1,
  routes: [
    { name: 'Home' },
    { name: 'Profile' }
  ],
});

// Used on logout to clear all history
navigation.reset({
  index: 0,
  routes: [{ name: 'Login' }],
});
```

### jumpTo()
Jump to a specific tab without animation.
```javascript
navigation.jumpTo('Profile');
```

---

## 8. Deep Linking

Deep linking allows navigation via URI schemes.

### Configuration
```javascript
// src/utils/linking.js
const linking = {
  prefixes: ['foodapp://', 'https://foodapp.com'],
  config: {
    screens: {
      MainApp: {
        screens: {
          Home: 'home',
          Search: 'search',
        }
      },
      RestaurantDetail: 'restaurant/:id',
      Orders: 'orders',
      Login: 'login',
    },
  },
};
```

### Usage
```javascript
// Opening deep links
// Direct to restaurant
foodapp://restaurant/123

// Direct to orders
foodapp://orders

// Direct to login
foodapp://login
```

### Testing Deep Links
```bash
# iOS
xcrun simctl openurl booted "foodapp://restaurant/123"

# Android
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/123" com.fooddeliveryapp

# Expo CLI
expo send --localhost "foodapp://restaurant/123"
```

---

## 9. Header Customization

### Custom Header Options
```javascript
<Stack.Screen
  name="RestaurantDetail"
  component={RestaurantDetailScreen}
  options={({ route, navigation }) => ({
    title: route.params?.restaurantName || 'Restaurant',
    headerBackTitle: 'Back',
    headerTintColor: '#FF6B35',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 18,
    },
    headerStyle: {
      backgroundColor: '#ffffff',
      elevation: 2,
      shadowOpacity: 0.1,
    },
    headerLeft: () => (
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text>Custom Back</Text>
      </TouchableOpacity>
    ),
  })}
/>
```

### Hiding Headers
```javascript
// Hide on specific screen
options={{ headerShown: false }}

// Hide for entire navigator
screenOptions={{ headerShown: false }}
```

---

## 10. Tab Bar Customization

### Hide Tab Bar on Specific Screens
```javascript
// Option 1: Nested stack with hidden tab bar
<Tab.Screen
  name="Home"
  component={HomeStackNavigator}
  listeners={({ navigation }) => ({
    tabPress: () => {
      // Can hide tab bar here
    }
  })}
/>

// Option 2: Use screenOptions in nested stack
screenOptions={({ route }) => ({
  tabBarStyle: { display: 'none' }
})}

// Option 3: In the nested stack
options={({ route }) => ({
  tabBarStyle: { display: 'none' },
  tabBarVisible: false,
})}
```

---

## Best Practices

1. **Keep Navigation Simple**: Avoid deeply nested navigators
2. **Use Context for State**: Manage global state separately from navigation
3. **Handle Back Button**: Test back navigation thoroughly
4. **Consistent Naming**: Use clear, consistent screen names
5. **Type Safety**: Use TypeScript for route parameters
6. **Test Deep Links**: Test all deep link scenarios
7. **Error Boundaries**: Handle navigation errors gracefully
8. **Performance**: Use lazy loading for large screen stacks
9. **Accessibility**: Ensure navigation is accessible
10. **Documentation**: Document custom navigation patterns

---

## Common Navigation Patterns

### Tab + Stack Pattern
```javascript
// Home tab contains a stack
<Tab.Screen name="Home">
  {() => (
    <Stack.Navigator>
      <Stack.Screen name="Feed" component={FeedScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  )}
</Tab.Screen>
```

### Drawer + Stack Pattern
```javascript
// Drawer contains stack
<Drawer.Screen name="HomeStack">
  {() => (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  )}
</Drawer.Screen>
```

### Modal Pattern
```javascript
// Using stack for modals
<Stack.Group screenOptions={{ presentation: 'modal' }}>
  <Stack.Screen name="Modal" component={ModalScreen} />
</Stack.Group>
```

---

For more information, visit:
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
