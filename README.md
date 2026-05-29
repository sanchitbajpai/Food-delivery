# 🍕 FoodHub - Food Delivery App UI

A comprehensive React Native food delivery application built with Expo and React Navigation, demonstrating all major navigation patterns including stack, bottom-tab, drawer navigators, authentication flow, deep linking, and programmatic navigation.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Navigation Structure](#navigation-structure)
- [Features](#features)
- [Installation & Setup](#installation--setup)
- [Running the App](#running-the-app)
- [Deep Linking](#deep-linking)
- [Project Structure](#project-structure)
- [Navigation Patterns Used](#navigation-patterns-used)
- [Key Implementation Details](#key-implementation-details)
- [Screenshots & Demo](#screenshots--demo)
- [Assumptions](#assumptions)

## 🎯 Project Overview

FoodHub is a food delivery application UI that showcases professional navigation architecture in React Native. The app demonstrates:

- **Complete Auth Flow**: Login, signup, and persistent authentication
- **Multi-level Navigation**: Nested navigators with proper state management
- **Bottom Tab Navigation**: With badge indicators for cart items
- **Drawer Navigation**: Accessible from profile with custom content
- **Deep Linking**: Direct navigation using URI scheme (`foodapp://restaurant/123`)
- **Smooth Transitions**: Page transitions with proper animations
- **State Persistence**: Auth state survives app reload
- **Programmatic Navigation**: Using `navigate`, `goBack`, `replace`, and `reset`

## 🛠 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React Native | 0.73.6 | Mobile framework |
| Expo | ~50.0.0 | Development & deployment |
| React Navigation | ^6.1.0 | Navigation management |
| React Navigation Stack | ^6.3.0 | Stack navigator |
| React Navigation Bottom Tabs | ^6.5.0 | Tab navigation |
| React Navigation Drawer | ^6.6.0 | Drawer navigator |
| React Native Vector Icons | ^10.0.0 | Icon library |
| AsyncStorage | ^1.21.0 | Persistent storage |
| Reanimated | ~3.6.0 | Animation library |
| Gesture Handler | ~2.14.0 | Gesture handling |

## 📊 Navigation Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                     RootNavigator                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
├─ AuthStack (Unauthenticated Users)                              │
│  ├─ Login Screen                                                │
│  └─ Signup Screen                                               │
│                                                                   │
├─ OnboardingStack                                                 │
│  └─ Onboarding Screen                                           │
│                                                                   │
└─ MainApp (Authenticated Users)                                  │
   └─ DrawerNavigator                                             │
      ├─ MainTabNavigator (Home Screen in Tab Stack)              │
      │  ├─ Home Tab                                              │
      │  │  └─ HomeStack                                          │
      │  │     ├─ Home Screen                                     │
      │  │     ├─ Restaurant Detail Screen                        │
      │  │     └─ Cart Screen                                     │
      │  ├─ Search Tab                                            │
      │  │  └─ Search Screen                                      │
      │  ├─ Orders Tab (with Badge)                               │
      │  │  └─ Orders Stack                                       │
      │  │     ├─ Orders Screen                                   │
      │  │     └─ Order Detail Screen                             │
      │  └─ Profile Tab                                           │
      │     └─ Profile Screen (opens Drawer)                      │
      │                                                             │
      ├─ Drawer Items:                                             │
      │  ├─ Home                                                   │
      │  ├─ My Orders                                              │
      │  ├─ Settings                                               │
      │  ├─ Help                                                   │
      │  └─ Logout (Custom)                                        │
      │                                                             │
      └─ Drawer Features:                                          │
         ├─ Custom Header with Avatar                              │
         ├─ User Name & Email                                      │
         └─ Logout Button                                          │
```

### Navigation Flow

```
Start
  │
  ├─→ Check Auth State (AuthContext)
  │
  ├─ Not Authenticated
  │  ├─→ Login Screen
  │  └─→ Signup Screen
  │
  ├─ Authenticated (First Time)
  │  └─→ Onboarding Screen → Home Screen
  │
  └─ Authenticated (Returning)
     └─→ Home Screen (Tab Navigator)
        ├─ Browse Restaurants (Home Tab)
        ├─ Search Restaurants (Search Tab)
        ├─ View Orders (Orders Tab)
        └─ Profile & Drawer (Profile Tab)
```

## ✨ Features

### 1. Authentication Flow ✅
- **Login Screen**: Email and password authentication
- **Signup Screen**: User registration with confirmation
- **Demo Login**: Quick login for testing
- **Persistent Auth**: State saved to AsyncStorage
- **Auth Context**: Global state management

### 2. Onboarding Flow ✅
- Welcome screen with app features
- "Get Started" button for main app
- Skip option for quick access

### 3. Home Tab & Stack Navigation ✅
- Restaurant listing with ratings and delivery info
- Search functionality
- Restaurant Detail screen (with params)
- Nested stack inside tab navigator
- Bottom tab bar hidden on detail screens

### 4. Restaurant Detail Screen ✅
- Menu items display
- Add to cart functionality
- Pass restaurant name and price via params
- Custom header with back button
- Floating cart button (visible when items added)

### 5. Cart Management ✅
- View all cart items
- Update item quantities
- Remove items from cart
- Calculate totals with delivery fee
- Checkout flow
- Cart context for state management

### 6. Bottom Tab Navigator ✅
- Home, Search, Orders, Profile tabs
- Vector icons for each tab
- Badge on Orders tab (shows item count)
- Tab bar styling and customization
- Smooth transitions between tabs

### 7. Orders & Order Details ✅
- List of user orders
- Status indicators (Delivered, In Progress, Cancelled)
- Order detail screen with items breakdown
- Reorder functionality
- Support contact option

### 8. Search Screen ✅
- Real-time restaurant search
- Filter by cuisine or name
- Navigate to restaurant detail

### 9. Profile Screen ✅
- User avatar and information
- Menu items (profile, addresses, payments, preferences)
- Edit profile option
- Access drawer navigation
- App version info

### 10. Drawer Navigator ✅
- Accessible from Profile screen
- Custom drawer content
- User avatar and name in header
- Menu items: My Orders, Settings, Help
- Logout button with custom styling
- Logout functionality with auth state reset

### 11. Deep Linking ✅
- `foodapp://` URI scheme support
- Direct navigation to restaurant detail
- Example: `foodapp://restaurant/123`
- Configured in app.json and linking.js

### 12. Programmatic Navigation ✅
- `navigate()`: Navigate to screens
- `goBack()`: Go to previous screen
- `replace()`: Replace current screen
- `reset()`: Reset navigation stack
- Proper usage throughout app

### 13. Screen Transitions ✅
- Smooth slide animations
- Proper animation timing
- Platform-specific animations
- Reanimated library integration

### 14. State Persistence ✅
- Auth token saved to AsyncStorage
- User data persisted
- Cart items managed via Context
- Proper restoration on app reload

## 📱 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/food-delivery-app.git
cd food-delivery-app
```

### Step 2: Install Dependencies
```bash
npm install
# or
yarn install
```

### Step 3: Install Expo CLI (if not already installed)
```bash
npm install -g expo-cli
```

### Step 4: Configure Deep Linking (Optional)
Deep linking is already configured in `app.json`. To test locally, ensure your app scheme is set to `foodapp`.

## 🚀 Running the App

### Option 1: Expo Go (Quickest)
```bash
npm start
# or
yarn start
```

Then:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app (on physical device)

### Option 2: iOS
```bash
npm run ios
```

### Option 3: Android
```bash
npm run android
```

### Option 4: Web
```bash
npm run web
```

## 🔗 Deep Linking

Deep linking allows direct navigation via URI schemes.

### Configuration
- **URI Scheme**: `foodapp://`
- **Base URL**: `https://foodapp.com`

### Examples

```bash
# Open restaurant detail for restaurant with ID 123
foodapp://restaurant/123

# Login screen
foodapp://login

# Orders screen
foodapp://orders

# Search screen
foodapp://search
```

### Testing Deep Links

#### iOS
```bash
xcrun simctl openurl booted "foodapp://restaurant/123"
```

#### Android
```bash
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/123"
```

#### Using Expo CLI
```bash
expo send --localhost "foodapp://restaurant/123"
```

## 📁 Project Structure

```
food-delivery-app/
├── src/
│   ├── context/
│   │   ├── AuthContext.js          # Authentication state management
│   │   └── CartContext.js          # Cart state management
│   ├── navigation/
│   │   └── RootNavigator.js        # Main navigation structure
│   ├── screens/
│   │   ├── LoginScreen.js          # Authentication screen
│   │   ├── SignupScreen.js         # Registration screen
│   │   ├── OnboardingScreen.js     # Welcome screen
│   │   ├── HomeScreen.js           # Restaurant listing
│   │   ├── RestaurantDetailScreen.js  # Menu & items
│   │   ├── CartScreen.js           # Shopping cart
│   │   ├── SearchScreen.js         # Search functionality
│   │   ├── OrdersScreen.js         # Orders list
│   │   ├── OrderDetailScreen.js    # Order details
│   │   └── ProfileScreen.js        # User profile
│   ├── components/
│   │   └── CustomDrawerContent.js  # Custom drawer header
│   └── utils/
│       └── linking.js              # Deep linking config
├── assets/
│   ├── icon.png
│   ├── splash.png
│   └── adaptive-icon.png
├── App.js                          # Main app component
├── app.json                        # Expo configuration
├── babel.config.js                 # Babel configuration
├── package.json                    # Dependencies
└── README.md                       # This file
```

## 🧭 Navigation Patterns Used

### 1. Stack Navigator Pattern
Used for sequential flows where user can navigate back:
- Auth Stack: Login → Signup
- Home Stack: Home → Restaurant Detail → Cart
- Orders Stack: Orders → Order Details

**Implementation**:
```javascript
const HomeStack = createStackNavigator();

<HomeStack.Screen name="Home" component={HomeScreen} />
<HomeStack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
```

### 2. Bottom Tab Navigator Pattern
Used for main app navigation with persistent bottom bar:
- Home, Search, Orders, Profile tabs
- Badge on Orders tab

**Implementation**:
```javascript
const Tab = createBottomTabNavigator();

<Tab.Screen name="Home" component={HomeStackNavigator} />
<Tab.Screen name="Orders" component={OrdersStackNavigator} 
  options={{ tabBarBadge: cartItemCount }} />
```

### 3. Drawer Navigator Pattern
Nested drawer with custom content:
- Accessible from Profile screen
- Custom header with user info
- Logout functionality

**Implementation**:
```javascript
const Drawer = createDrawerNavigator();

<Drawer.Navigator drawerContent={CustomDrawerContent}>
  <Drawer.Screen name="Home" component={TabNavigator} />
  <Drawer.Screen name="MyOrders" component={OrdersNavigator} />
</Drawer.Navigator>
```

### 4. Conditional Navigation (Auth Flow)
Based on authentication state:
- Unauthenticated: Auth Stack
- Authenticated: Main App with Drawer

**Implementation**:
```javascript
{userToken == null ? (
  <Stack.Screen name="Auth" component={AuthStack} />
) : (
  <Stack.Screen name="MainApp" component={MainApp} />
)}
```

### 5. Nested Navigators
Complex hierarchy:
- Root → Drawer → Tab → Stack

**Benefits**:
- Better state isolation
- Proper screen lifecycle
- Independent navigation stacks

### 6. Params & Data Passing
Using route params:
```javascript
navigation.navigate('RestaurantDetail', {
  restaurantId: '123',
  restaurantName: 'Pizza Paradise',
  restaurantPrice: 15,
})
```

### 7. Programmatic Navigation
```javascript
// Navigate to screen
navigation.navigate('Home');

// Go back to previous screen
navigation.goBack();

// Replace current screen
navigation.replace('Home');

// Reset stack
navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
});
```

## 🔑 Key Implementation Details

### 1. Auth Context (AuthContext.js)
- Manages user authentication state
- Provides `signIn`, `signUp`, `signOut` methods
- Persists auth token to AsyncStorage
- Restores token on app launch

### 2. Cart Context (CartContext.js)
- Manages shopping cart state
- Provides `addToCart`, `removeFromCart`, `updateQuantity`
- Calculates total price
- Used for badge count and checkout

### 3. Custom Stack Header
- Title, back label, and header color customization
- Implemented via screenOptions

### 4. Badge Implementation
```javascript
tabBarBadge: cartItemCount > 0 ? cartItemCount : null
```

### 5. Hiding Tab Bar
Automatically hidden when entering detail screens:
```javascript
screenOptions={{
  tabBarStyle: { display: 'none' }
}}
```

### 6. Deep Linking Configuration
```javascript
const linking = {
  prefixes: ['foodapp://', 'https://foodapp.com'],
  config: {
    screens: {
      RestaurantDetail: 'restaurant/:id',
      // ... other routes
    }
  }
};
```

## 📸 Screenshots & Demo

### Demo Video Checklist
- [x] Login/auth flow
- [x] Onboarding to home flow
- [x] Bottom tab navigation
- [x] Restaurant detail with params
- [x] Cart navigation
- [x] Drawer from profile
- [x] Orders badge functionality
- [x] Deep linking (foodapp://restaurant/123)
- [x] App reload with persisted auth

### Key Screens

1. **Login Screen**: Email/password authentication
2. **Onboarding**: Welcome with features
3. **Home Screen**: Restaurant listing with search
4. **Restaurant Detail**: Menu items, add to cart
5. **Cart Screen**: Review items, checkout
6. **Orders Screen**: Order history with status
7. **Profile Screen**: User info, drawer access
8. **Drawer Menu**: My Orders, Settings, Help, Logout

## 📋 Assumptions

1. **Mock Data**: All restaurant, menu, and order data is mocked
2. **Authentication**: No real backend - mock tokens used
3. **API Calls**: All API calls are simulated
4. **Images**: Emoji used instead of actual images
5. **Payments**: Payment processing is not implemented
6. **Notifications**: Push notifications are not included
7. **Location**: User location services not required
8. **Real-time Updates**: No real-time order tracking
9. **Ratings & Reviews**: Placeholder implementation
10. **Multiple Languages**: English only

## 🔄 App Reload & Auth Persistence

1. User logs in → token saved to AsyncStorage
2. User closes app
3. App restarts → checks for existing token
4. If token exists → shows main app (Drawer + Tabs)
5. If no token → shows login/signup screens
6. Logout → clears token from AsyncStorage

## ⚙️ Customization Guide

### Change Theme Color
Edit color `#FF6B35` throughout the app:
```javascript
// Header background
backgroundColor: '#FF6B35',

// Buttons
backgroundColor: '#FF6B35',

// Text highlights
color: '#FF6B35',
```

### Add New Tab
1. Create screen component
2. Add to Tab.Navigator
3. Add tab configuration and icon

### Add New Drawer Item
```javascript
<Drawer.Screen
  name="NewScreen"
  component={NewComponent}
  options={{
    drawerLabel: 'New Item',
    drawerIcon: ({ color }) => (
      <MaterialCommunityIcons name="icon" size={24} color={color} />
    ),
  }}
/>
```

## 📚 Additional Resources

- [React Navigation Documentation](https://reactnavigation.org/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [AsyncStorage Guide](https://react-native-async-storage.github.io/async-storage/)
- [React Navigation Deep Linking](https://reactnavigation.org/docs/deep-linking)

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📄 License

This project is open source and available under the MIT License.

---

**Created**: May 2024
**Status**: Complete ✅
**Features Implemented**: 14/14 ✅
