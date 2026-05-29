# 🚀 FoodHub - Setup & Getting Started Guide

## Quick Start (5 minutes)

### 1. Prerequisites Check
- [ ] Node.js v14+ installed: `node --version`
- [ ] npm/yarn installed: `npm --version`
- [ ] Expo CLI: `npm install -g expo-cli`

### 2. Install Dependencies
```bash
npm install
```

**Troubleshooting**: If you get peer dependency warnings, they're safe to ignore. The `.npmrc` file has `legacy-peer-deps=true` configured.

### 3. Start the App

#### On Simulator/Emulator:
```bash
npm start
```

Then press:
- `i` for iOS Simulator
- `a` for Android Emulator

#### On Physical Device:
```bash
npm start
```
Scan the QR code with Expo Go app

### 4. Quick Test
1. Login with any email/password (e.g., `test@example.com` / `password`)
2. Click "Get Started" on onboarding
3. Browse restaurants on home tab
4. Tap a restaurant to view menu
5. Add items to cart
6. View orders and profile
7. Tap hamburger on profile to open drawer

---

## Detailed Setup Instructions

### Step 1: Project Setup
```bash
# Clone or download the project
cd food-delivery-app

# Install all dependencies
npm install

# Install Expo CLI globally (if not done)
npm install -g expo-cli

# Verify setup
npm start
```

### Step 2: Configure Emulators

#### For iOS (macOS only):
```bash
# Install Xcode from App Store (if not installed)

# Install iOS simulator (if not installed)
xcode-select --install

# Start Xcode and download simulator runtime
open /Applications/Xcode.app

# From npm start, press 'i' to open iOS simulator
```

#### For Android:
```bash
# Install Android Studio from developer.android.com

# Create a virtual device in Android Studio
# - Open Android Studio
# - AVD Manager → Create Virtual Device
# - Select device (e.g., Pixel 5)
# - Select API level (31+)
# - Finish

# From npm start, press 'a' to open Android emulator
```

### Step 3: Deep Link Testing

#### iOS Simulator:
```bash
# Method 1: Direct URI
xcrun simctl openurl booted "foodapp://restaurant/123"

# Method 2: Using xcrun with proper URL encoding
xcrun simctl openurl booted "foodapp://restaurant/1"
```

#### Android Emulator:
```bash
# Test deep link
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/123" com.fooddeliveryapp
```

#### Using Expo CLI:
```bash
# While app is running
expo send --localhost "foodapp://restaurant/123"
```

### Step 4: Auth State Persistence Test

1. Login with email and password
2. Verify you see the main app (Home tab)
3. Close the app completely
4. Reopen the app
5. Verify you're still logged in

To test logout:
1. Go to Profile tab
2. Tap "More Options"
3. Drawer opens with "Logout" button
4. Tap Logout
5. Should see Login screen again

---

## Troubleshooting

### Issue: "Cannot find module '@react-navigation/native'"
**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Metro bundler error"
**Solution**: Clear cache
```bash
npm start -- --clear
```

### Issue: "Peer dependency warning"
**Solution**: Already handled with `.npmrc` file - safe to ignore

### Issue: "Port 8081 already in use"
**Solution**: Kill the process
```bash
# macOS/Linux
lsof -i :8081
kill -9 <PID>

# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

### Issue: "iOS simulator not running"
**Solution**: Open simulator manually
```bash
open /Applications/Simulator.app
```

### Issue: "Android emulator not recognized"
**Solution**: Ensure emulator is running and try again
```bash
# List running devices
adb devices

# Start emulator from Android Studio
# Or: emulator -avd YourAVDName
```

### Issue: "Deep link not opening"
**Solution**: Ensure app scheme is correct
- Verify `scheme: "foodapp"` in app.json
- Test with correct format: `foodapp://restaurant/123`
- Ensure app is running before testing

---

## Testing Scenarios

### Scenario 1: Complete User Flow
1. **Start App** → See Login screen
2. **Login** → Email: `test@test.com`, Password: `test123`
3. **Onboarding** → Click "Get Started"
4. **Home Screen** → Browse restaurants
5. **Restaurant Detail** → View menu, add items
6. **Cart** → Review items, checkout
7. **Orders** → Check order status
8. **Profile** → View profile, open drawer
9. **Drawer** → Click "Logout"
10. **Login Screen** → Logout successful

### Scenario 2: Deep Link Navigation
```bash
# While app is running:
npm start

# In another terminal:
expo send --localhost "foodapp://restaurant/2"

# Expected: Opens Restaurant Detail for restaurant #2
```

### Scenario 3: Auth Persistence
1. Login to app
2. Kill app (cmd+Q or close completely)
3. Reopen app
4. Verify still logged in
5. Profile shows same user info
6. Can navigate normally

### Scenario 4: Cart Badge
1. Home screen → Select restaurant
2. Add items to cart
3. Go to Orders tab → Badge shows item count
4. Remove items from cart
5. Badge disappears when cart is empty

### Scenario 5: Bottom Tab Bar Hiding
1. Home tab → Tap a restaurant
2. Navigate to Restaurant Detail
3. Verify bottom tab bar is hidden
4. Go to Cart
5. Verify bottom tab bar still hidden
6. Go back to Home tab
7. Verify bottom tab bar is visible again

---

## Development Tips

### Hot Reload
- Save any file while app is running
- App automatically reloads changes

### Debug Logs
```javascript
// In any component
console.log('Debug message', variable);
```

View in terminal where `npm start` is running

### React Developer Tools
```bash
# Install Flipper (optional)
# Download from https://fbflipper.com

# Then connect to your running app
# Helps debug React components and network requests
```

### Performance Profiling
- Use React DevTools
- Monitor component renders
- Use React Profiler tab

---

## File Locations

Important files to know:

- **Authentication**: `src/context/AuthContext.js`
- **Cart Management**: `src/context/CartContext.js`
- **Navigation**: `src/navigation/RootNavigator.js`
- **Deep Linking**: `src/utils/linking.js`
- **App Config**: `app.json`
- **Screens**: `src/screens/` (individual screen files)

---

## Available Scripts

```bash
# Start development server
npm start

# Open iOS simulator
npm run ios

# Open Android emulator
npm run android

# Open web version
npm run web

# Eject from Expo (one-way process)
npm run eject
```

---

## Next Steps

1. ✅ Complete setup
2. ✅ Test all navigation patterns
3. ✅ Review code structure
4. ✅ Understand deep linking
5. ✅ Test auth persistence
6. 📝 Add your own features
7. 📱 Build for production (when ready)

---

## Production Build (Optional)

### Build APK (Android):
```bash
eas build --platform android
```

### Build IPA (iOS):
```bash
eas build --platform ios
```

Requires:
- EAS CLI: `npm install -g eas-cli`
- Expo account
- Setup in app.json

---

## Support Resources

- **Expo Docs**: https://docs.expo.dev/
- **React Navigation**: https://reactnavigation.org/
- **React Native**: https://reactnative.dev/
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage/

---

Happy coding! 🎉
