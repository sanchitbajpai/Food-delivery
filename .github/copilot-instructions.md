# FoodHub - Food Delivery App UI

## Project Overview

FoodHub is a React Native food delivery application built with Expo, demonstrating professional navigation architecture including stack navigators, bottom-tab navigators, drawer navigators, authentication flow, deep linking, and programmatic navigation.

## Technology Stack

- React Native 0.73.6
- Expo 50.0.0
- React Navigation 6.1.0+
- AsyncStorage for persistence
- React Native Gesture Handler & Reanimated
- Vector Icons (MaterialCommunityIcons)

## Project Structure

```
src/
├── context/          # State management (Auth, Cart)
├── navigation/       # Navigation structure (RootNavigator)
├── screens/          # Screen components (11 screens)
├── components/       # Reusable components
└── utils/            # Utility files (linking config)
```

## Key Features Implemented

1. **Authentication Flow**: Login → Signup → Onboarding
2. **Bottom Tab Navigation**: Home, Search, Orders, Profile
3. **Stack Navigation**: Nested stacks for different flows
4. **Drawer Navigation**: Accessible from profile screen
5. **Deep Linking**: `foodapp://` URI scheme support
6. **State Persistence**: AsyncStorage for auth token
7. **Cart Management**: Context API for cart state
8. **Badge System**: Orders tab shows cart item count
9. **Programmatic Navigation**: navigate, goBack, replace, reset
10. **Screen Transitions**: Smooth animations between screens

## Navigation Hierarchy

```
RootNavigator
├── Auth Stack (Unauthenticated)
│   ├── Login
│   └── Signup
├── Onboarding Stack
│   └── Onboarding
└── Main App (Authenticated)
    └── Drawer
        ├── Bottom Tabs
        │   ├── Home Stack (with nested detail)
        │   ├── Search
        │   ├── Orders Stack
        │   └── Profile
        └── Drawer Items (My Orders, Settings, Help, Logout)
```

## Important Files

- `App.js`: Main entry point
- `src/navigation/RootNavigator.js`: Navigation structure
- `src/context/AuthContext.js`: Authentication state
- `src/context/CartContext.js`: Cart state
- `src/utils/linking.js`: Deep linking configuration
- `app.json`: Expo configuration with URI scheme

## How to Run

```bash
npm install
npm start
```

Press `i` for iOS or `a` for Android

## Deep Linking

Format: `foodapp://restaurant/ID`

Example: `foodapp://restaurant/123`

Test with:
```bash
xcrun simctl openurl booted "foodapp://restaurant/123"  # iOS
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/123" # Android
```

## Auth Testing

Test credentials can be anything (mock auth):
- Email: any@email.com
- Password: anything

Auth state persists across app reloads via AsyncStorage.

## Code Conventions

- Functional components with hooks
- Context API for global state
- Expo-managed app (no native code)
- Vector icons for UI elements
- Mock data instead of real API
- Proper error handling in contexts

## Common Customizations

- **Theme Color**: Change `#FF6B35` throughout
- **Add Tab**: Add to Tab.Navigator in RootNavigator
- **Add Drawer Item**: Add Drawer.Screen in DrawerNavigator
- **New Screen**: Create in src/screens/, add to navigation

## Known Limitations

- Mock authentication (no backend)
- Mock data only
- Emoji images instead of real images
- No push notifications
- No real-time updates
- No actual payment processing

## Deployment

When ready for production:

1. Build APK/IPA using EAS
2. Deploy to app stores
3. Configure real authentication backend
4. Connect to actual API
5. Set up analytics and crash reporting

## Resources

- React Navigation: https://reactnavigation.org/
- Expo: https://docs.expo.dev/
- React Native: https://reactnative.dev/
