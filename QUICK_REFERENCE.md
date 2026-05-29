# FoodHub - Quick Reference Card

## 🚀 Quick Start

```bash
npm install          # Install all dependencies
npm start            # Start development server
# Press 'i' for iOS, 'a' for Android, 'w' for web
```

---

## 📱 Authentication (AuthContext)

### Login
```javascript
const { signIn } = useContext(AuthContext);
await signIn('email@example.com', 'password');
```

### Signup
```javascript
const { signUp } = useContext(AuthContext);
await signUp('email@example.com', 'password', 'User Name');
```

### Logout
```javascript
const { signOut } = useContext(AuthContext);
await signOut();
```

### Check Auth Status
```javascript
const { state } = useContext(AuthContext);
if (state.userToken) {
  // User is authenticated
}
```

---

## 🛒 Cart Management (CartContext)

### Add Item
```javascript
const { addToCart } = useContext(CartContext);
addToCart({
  id: '123',
  name: 'Pizza',
  price: 12.99,
  restaurant: 'Pizza Paradise',
});
```

### Get Total
```javascript
const { total } = useContext(CartContext);
console.log(`Total: $${total.toFixed(2)}`);
```

### Get Item Count
```javascript
const { state } = useContext(CartContext);
const itemCount = state.items.length;
```

### Remove Item
```javascript
const { removeFromCart } = useContext(CartContext);
removeFromCart('item-id');
```

### Update Quantity
```javascript
const { updateQuantity } = useContext(CartContext);
updateQuantity('item-id', 3);
```

### Clear Cart
```javascript
const { clearCart } = useContext(CartContext);
clearCart();
```

---

## 🧭 Navigation Commands

### Navigate to Screen
```javascript
navigation.navigate('Home');
navigation.navigate('RestaurantDetail', { restaurantId: '123' });
```

### Go Back
```javascript
navigation.goBack();
```

### Replace Screen (No Back)
```javascript
navigation.replace('Login');
```

### Reset Stack
```javascript
navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
});
```

### Open Drawer
```javascript
navigation.openDrawer();
```

### Close Drawer
```javascript
navigation.closeDrawer();
```

---

## 🔗 Deep Linking

### URI Format
```
foodapp://restaurant/123
foodapp://orders
foodapp://search
foodapp://login
```

### Test iOS
```bash
xcrun simctl openurl booted "foodapp://restaurant/1"
```

### Test Android
```bash
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/1"
```

---

## 📂 File Structure Quick Reference

| Path | Purpose |
|------|---------|
| `src/context/AuthContext.js` | Auth state |
| `src/context/CartContext.js` | Cart state |
| `src/navigation/RootNavigator.js` | Navigation setup |
| `src/screens/*.js` | Screen components |
| `src/components/*.js` | Reusable components |
| `src/utils/linking.js` | Deep linking config |
| `app.json` | Expo configuration |
| `App.js` | Main entry point |

---

## 🎨 Theme Color

**Primary Color**: `#FF6B35` (Orange)

Change by searching and replacing throughout:
```javascript
// Find: #FF6B35
// Replace: #YourColor
```

---

## 📊 Screen Names

| Screen | Navigation Name | File |
|--------|-----------------|------|
| Login | `Login` | `LoginScreen.js` |
| Signup | `Signup` | `SignupScreen.js` |
| Onboarding | `OnboardingScreen` | `OnboardingScreen.js` |
| Home | `HomeScreen` | `HomeScreen.js` |
| Restaurant Detail | `RestaurantDetail` | `RestaurantDetailScreen.js` |
| Cart | `Cart` | `CartScreen.js` |
| Search | `Search` | `SearchScreen.js` |
| Orders | `OrdersScreen` | `OrdersScreen.js` |
| Order Detail | `OrderDetail` | `OrderDetailScreen.js` |
| Profile | `Profile` | `ProfileScreen.js` |

---

## 🎯 Common Tasks

### Add New Tab
```javascript
// 1. Create screen component
// 2. Add to TabNavigator
<Tab.Screen 
  name="NewTab" 
  component={NewScreen}
  options={{ tabBarLabel: 'New' }}
/>

// 3. Add icon option
tabBarIcon: ({ focused, color, size }) => (
  <MaterialCommunityIcons name="icon" size={size} color={color} />
)
```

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

### Hide Tab Bar on Screen
```javascript
screenOptions={{
  tabBarStyle: { display: 'none' }
}}
```

### Custom Header
```javascript
options={{
  title: 'Custom Title',
  headerTintColor: '#FF6B35',
  headerTitleStyle: { fontWeight: 'bold' },
}}
```

---

## 🔍 Debugging

### View Logs
```bash
# Terminal where `npm start` is running shows logs
console.log('debug message');
```

### React DevTools
```bash
# Install Flipper
# Download from https://fbflipper.com
# Connect to running app
```

### Check Navigation
```javascript
// Log current route
navigation.addListener('state', () => {
  console.log('Navigation changed:', navigation.getState());
});
```

---

## ⚙️ Common Settings

### Change App Name
Edit `app.json`:
```json
"name": "Your App Name"
```

### Change URI Scheme
Edit `app.json`:
```json
"scheme": "yourscheme"
```

### Change Default Auth
Edit `src/context/AuthContext.js` in `bootstrapAsync` function

### Add Fonts
1. Place font files in `assets/fonts/`
2. Edit `app.json` plugins
3. Rebuild app

---

## 🐛 Troubleshooting

### Port 8081 in Use
```bash
lsof -i :8081          # Find PID
kill -9 <PID>          # Kill process
```

### Clear Cache
```bash
npm start -- --clear
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Deep Link Not Working
1. Check URI scheme in app.json
2. Verify linking.js config
3. Ensure app is running
4. Check deep link format

---

## 📚 Important Files to Know

| File | Purpose |
|------|---------|
| `App.js` | Entry point - wraps providers |
| `app.json` | Expo config - scheme, icons, etc |
| `package.json` | Dependencies - version management |
| `src/navigation/RootNavigator.js` | All navigation setup |
| `src/context/AuthContext.js` | Auth logic and state |
| `src/context/CartContext.js` | Cart logic and state |
| `.github/copilot-instructions.md` | Project documentation |

---

## 🎬 Recording Demo

### What to Show
1. Login/signup flow
2. Onboarding screen
3. Browse restaurants (Home tab)
4. Search functionality
5. Add items to cart
6. View cart
7. Checkout
8. View orders
9. Order details
10. Profile screen
11. Drawer navigation
12. Logout
13. Deep linking
14. Auth persistence (after reload)

### Duration
- 2 minutes maximum
- Show key features
- Natural interaction speed
- Clear narration

---

## 🚢 Deployment Checklist

- [ ] All features tested
- [ ] No console errors
- [ ] No warning messages
- [ ] README complete
- [ ] SETUP_GUIDE complete
- [ ] Deep links working
- [ ] Auth persistence verified
- [ ] All screens functional
- [ ] GitHub repo ready
- [ ] Demo video recorded

---

## 📞 Support Commands

```bash
# Check npm version
npm --version

# Check Node version
node --version

# Install Expo CLI
npm install -g expo-cli

# Clear npm cache
npm cache clean --force

# Update dependencies
npm update

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## 🔐 Test Credentials

### Mock Auth (Works with Any)
- Email: `test@example.com`
- Password: `any_password`

### Demo Account
- Email: `demo@example.com`
- Password: `demo123`

### Note
All authentication is mock - any email/password combination works.

---

## 📖 Documentation Links

- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)

---

## 💡 Pro Tips

1. **Hot Reload**: Save file → app auto-reloads
2. **Debug Menu**: Shake device or press Ctrl+M (Android)
3. **Logs**: Check terminal running `npm start`
4. **Navigate with Params**: Always pass all required params
5. **Test Deep Links Early**: Don't wait until end
6. **Use Context**: Keep state management clean
7. **Mock Data**: Great for testing without backend
8. **Vector Icons**: Use MaterialCommunityIcons
9. **Animations**: Reanimated already configured
10. **Performance**: Use FlatList for long lists

---

## ⏰ Typical Development Workflow

```bash
1. npm install              # Setup
2. npm start                # Start dev server
3. Make code changes
4. Observe hot reload
5. Test feature
6. Repeat 3-5
7. Test in both iOS/Android
8. Commit changes
9. Push to GitHub
10. Record demo
```

---

## 🎯 Assignment Submission

1. **GitHub Repository**
   - Public repo with complete code
   - README explaining setup
   - All 14 features implemented

2. **Demo Video (2 min)**
   - Login/auth flow
   - Navigation through app
   - Cart functionality
   - Drawer access
   - Deep linking demo
   - Auth persistence

3. **Documentation**
   - README ✅
   - SETUP_GUIDE ✅
   - NAVIGATION_GUIDE ✅
   - TESTING_GUIDE ✅

---

## ✅ Final Checklist

- [ ] Code committed to GitHub
- [ ] README complete and clear
- [ ] Demo video recorded and uploaded
- [ ] All 14 features working
- [ ] No console errors
- [ ] Tested on iOS and Android
- [ ] Deep linking verified
- [ ] Auth persistence confirmed
- [ ] Documentation complete
- [ ] Ready for submission

---

**Quick Reference Complete** 📝

For detailed information, see:
- `README.md` - Complete overview
- `SETUP_GUIDE.md` - Installation details
- `TESTING_GUIDE.md` - All test procedures
- `NAVIGATION_GUIDE.md` - Navigation patterns
