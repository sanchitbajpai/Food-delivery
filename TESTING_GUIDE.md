# FoodHub - Comprehensive Testing Guide

This guide explains how to thoroughly test all features of the FoodHub application.

## Pre-Testing Setup

### Environment
- [ ] Dependencies installed: `npm install`
- [ ] Expo CLI installed: `npm install -g expo-cli`
- [ ] Emulator/Simulator running
- [ ] App started: `npm start`

### Demo Credentials
- Email: `test@example.com`
- Password: `password` (or any password)
- Note: Mock authentication accepts any credentials

---

## 1. Authentication Flow Testing

### Test 1.1: Login Screen Display
**Steps**:
1. Start app
2. Verify Login screen displays
3. Check email and password fields visible
4. Verify "Sign Up" link visible
5. Verify "Demo Login" button visible

**Expected Result**: Login screen rendered correctly with all elements

### Test 1.2: Login Validation
**Steps**:
1. Try clicking Login with empty fields
2. Enter only email
3. Try clicking Login
4. Verify error alert

**Expected Result**: Validation prevents empty login

### Test 1.3: Successful Login
**Steps**:
1. Enter email: `test@example.com`
2. Enter password: `test123`
3. Click Login
4. Verify loading indicator shows
5. Wait for onboarding screen

**Expected Result**: Transitions to Onboarding screen

### Test 1.4: Demo Login
**Steps**:
1. Click "Demo Login" button on Login screen
2. Verify immediate transition (or quick loading)
3. Should see Onboarding screen

**Expected Result**: Quick access to app for demo

### Test 1.5: Navigation to Signup
**Steps**:
1. From Login screen, click "Sign Up"
2. Verify Signup screen displays
3. Verify back button available

**Expected Result**: Navigates to Signup screen

### Test 1.6: Signup Flow
**Steps**:
1. On Signup screen, fill in:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `test123`
   - Confirm Password: `test123`
2. Click "Create Account"
3. Verify transition to Onboarding/Main app

**Expected Result**: Signup successful, user created

### Test 1.7: Signup Validation
**Steps**:
1. Fill only name
2. Click "Create Account"
3. Verify error about missing fields
4. Enter mismatched passwords
5. Click "Create Account"
6. Verify password mismatch error

**Expected Result**: Validation works correctly

### Test 1.8: Back from Signup
**Steps**:
1. On Signup screen, click back button
2. Verify returns to Login screen

**Expected Result**: Navigation back works

---

## 2. Onboarding Flow Testing

### Test 2.1: Onboarding Screen Display
**Steps**:
1. After login, Onboarding screen should display
2. Verify title "Welcome to FoodHub"
3. Verify features displayed
4. Verify "Get Started" button

**Expected Result**: Onboarding screen shows features

### Test 2.2: Get Started Action
**Steps**:
1. Click "Get Started" button
2. Verify transition to Home screen

**Expected Result**: Navigates to main app

### Test 2.3: Skip Option
**Steps**:
1. On Onboarding, click "Skip"
2. Verify transition to Home screen

**Expected Result**: Skips onboarding

---

## 3. Home Screen & Navigation Testing

### Test 3.1: Home Screen Display
**Steps**:
1. After onboarding, verify Home screen displays
2. Check restaurants listed
3. Verify search box present
4. Verify all tabs visible at bottom

**Expected Result**: Home screen fully rendered

### Test 3.2: Restaurant List
**Steps**:
1. Verify 4 restaurants display
2. Check each shows: name, cuisine, rating, delivery time
3. Verify restaurant cards clickable

**Expected Result**: All restaurants displayed correctly

### Test 3.3: Search Functionality
**Steps**:
1. Type "Pizza" in search box
2. Verify still on Home screen (search is for search tab)
3. Go to Search tab
4. Type "Pizza" in search
5. Verify filtered results show

**Expected Result**: Search shows relevant restaurants

### Test 3.4: Restaurant Navigation
**Steps**:
1. Click on "Pizza Paradise" restaurant
2. Verify navigates to Restaurant Detail screen
3. Verify bottom tab bar is hidden
4. Verify restaurant name in header

**Expected Result**: Navigation to detail works, tab bar hidden

---

## 4. Restaurant Detail Screen Testing

### Test 4.1: Detail Screen Display
**Steps**:
1. Navigate to restaurant
2. Verify restaurant name displays
3. Verify rating and delivery info
4. Verify menu items list

**Expected Result**: Detail screen shows restaurant info

### Test 4.2: Menu Items
**Steps**:
1. Verify menu items display with:
   - Item name
   - Description
   - Price
   - Add button
2. Scroll through items
3. Verify all items visible

**Expected Result**: Menu items properly displayed

### Test 4.3: Add to Cart
**Steps**:
1. Click "+ Add" on menu item
2. Verify alert shows "Added to cart"
3. Choose "Go to Cart"
4. Verify navigates to Cart screen

**Expected Result**: Item added to cart, navigates to cart

### Test 4.4: Add Another Item
**Steps**:
1. Go back to restaurant
2. Add another item
3. Click "Continue Shopping"
4. Verify still on restaurant detail

**Expected Result**: Allows adding multiple items

### Test 4.5: Floating Cart Button
**Steps**:
1. Add items to cart
2. Verify floating "View Cart" button appears at bottom
3. Click floating button
4. Verify navigates to Cart

**Expected Result**: Floating button shows and works

### Test 4.6: Tab Bar Status
**Steps**:
1. On Restaurant Detail screen
2. Verify bottom tab bar is HIDDEN
3. Go back to Home tab
4. Verify bottom tab bar is VISIBLE

**Expected Result**: Tab bar hides on detail screen

---

## 5. Cart Screen Testing

### Test 5.1: Cart Display
**Steps**:
1. Navigate to Cart with items
2. Verify all items display with:
   - Item name
   - Restaurant name
   - Price
   - Quantity controls
   - Delete button

**Expected Result**: Cart shows all items correctly

### Test 5.2: Quantity Controls
**Steps**:
1. Click "+" to increase quantity
2. Verify quantity increments
3. Click "-" to decrease
4. Verify quantity decrements
5. Verify total price updates

**Expected Result**: Quantity controls work, total updates

### Test 5.3: Remove Item
**Steps**:
1. Click trash icon on item
2. Verify item removed from cart
3. Verify total updates

**Expected Result**: Item removed successfully

### Test 5.4: Price Calculation
**Steps**:
1. Add items: 2x $10 + 1x $15
2. Verify subtotal: $35
3. Verify delivery fee: $2.99
4. Verify total: $37.99

**Expected Result**: Prices calculate correctly

### Test 5.5: Checkout Flow
**Steps**:
1. Click "Proceed to Checkout"
2. Verify alert with total
3. Click "Track Order"
4. Verify navigates to Orders tab
5. Verify cart cleared

**Expected Result**: Checkout completes, navigates to orders

### Test 5.6: Empty Cart
**Steps**:
1. Remove all items from cart
2. Verify empty state message
3. Click "Continue Shopping"
4. Verify navigates to Home

**Expected Result**: Empty state handled correctly

### Test 5.7: Tab Bar Visibility
**Steps**:
1. On Cart screen
2. Verify bottom tab bar is HIDDEN
3. Go back to Home
4. Verify bottom tab bar is VISIBLE

**Expected Result**: Tab bar correctly hidden/shown

---

## 6. Bottom Tab Navigation Testing

### Test 6.1: Tab Switching
**Steps**:
1. From Home tab, click Search tab
2. Verify navigates to Search screen
3. Click Orders tab
4. Verify navigates to Orders screen
5. Click Profile tab
6. Verify navigates to Profile screen

**Expected Result**: Tab switching works smoothly

### Test 6.2: Tab Icons
**Steps**:
1. Verify each tab has icon
2. Verify active tab icon filled
3. Verify inactive tab icon outline
4. Verify icons match function

**Expected Result**: Icons display correctly

### Test 6.3: Tab Bar Persistence
**Steps**:
1. On Home tab, add items to cart
2. Switch to Orders tab
3. Verify cart items count displays in badge

**Expected Result**: Cart persists across tabs

### Test 6.4: Orders Badge
**Steps**:
1. Add items to cart (cart should show count)
2. Go to Orders tab
3. Verify badge shows item count
4. Go to another tab
5. Remove all cart items
6. Go to Orders tab
7. Verify badge disappears

**Expected Result**: Badge updates correctly

### Test 6.5: State Persistence
**Steps**:
1. On Home tab, add items
2. Switch to Search tab
3. Go back to Home tab
4. Verify cart items still there

**Expected Result**: State persists when switching tabs

---

## 7. Search Screen Testing

### Test 7.1: Search Display
**Steps**:
1. Click Search tab
2. Verify search input field visible
3. Verify empty state message

**Expected Result**: Search screen displays correctly

### Test 7.2: Search Results
**Steps**:
1. Type "Pizza" in search
2. Verify "Pizza Paradise" appears in results
3. Type "Burger"
4. Verify "Burger Kingdom" appears

**Expected Result**: Search filters correctly

### Test 7.3: Navigate from Search
**Steps**:
1. Search for "Pizza"
2. Click on "Pizza Paradise" result
3. Verify navigates to Restaurant Detail

**Expected Result**: Can navigate to detail from search

### Test 7.4: No Results
**Steps**:
1. Search for "Nonexistent"
2. Verify "No restaurants found" message

**Expected Result**: Shows appropriate message

---

## 8. Orders Screen Testing

### Test 8.1: Orders Display
**Steps**:
1. Click Orders tab
2. Verify orders list displays
3. Verify each order shows:
   - Restaurant name
   - Order date
   - Status badge
   - Total price

**Expected Result**: Orders displayed correctly

### Test 8.2: Order Status Colors
**Steps**:
1. Check "Delivered" order - green status
2. Check "In Progress" order - orange status
3. Verify color matches status

**Expected Result**: Status colors correct

### Test 8.3: Navigate to Order Detail
**Steps**:
1. Click on an order
2. Verify navigates to Order Detail screen
3. Verify back button available

**Expected Result**: Navigation to detail works

### Test 8.4: Order Detail Screen
**Steps**:
1. On Order Detail screen, verify:
   - Order status
   - Restaurant name
   - All items with quantities
   - Subtotal, delivery fee, total
   - Reorder button
   - Support button

**Expected Result**: Order detail shows all info

### Test 8.5: Reorder
**Steps**:
1. On delivered order detail
2. Click "Reorder"
3. Verify items add to cart
4. Verify navigates to Cart

**Expected Result**: Reorder adds items to cart

---

## 9. Profile Screen Testing

### Test 9.1: Profile Display
**Steps**:
1. Click Profile tab
2. Verify user avatar
3. Verify user name
4. Verify user email
5. Verify profile menu items

**Expected Result**: Profile info displays

### Test 9.2: Profile Menu Items
**Steps**:
1. Verify "My Profile" option
2. Verify "Saved Addresses" option
3. Verify "Payment Methods" option
4. Verify "Preferences" option
5. Click each (should be tappable)

**Expected Result**: Menu items present

### Test 9.3: More Options Button
**Steps**:
1. On Profile tab
2. Click "More Options" button
3. Verify Drawer opens

**Expected Result**: Opens drawer navigation

---

## 10. Drawer Navigation Testing

### Test 10.1: Drawer Opening
**Steps**:
1. From any screen, swipe from left edge
2. OR click "More Options" from Profile
3. Verify Drawer opens

**Expected Result**: Drawer opens smoothly

### Test 10.2: Drawer Content
**Steps**:
1. Open Drawer
2. Verify user avatar at top
3. Verify user name
4. Verify user email
5. Verify drawer items below

**Expected Result**: Drawer shows custom content

### Test 10.3: Drawer Items
**Steps**:
1. Open Drawer
2. Verify "Home" item
3. Verify "My Orders" item
4. Verify "Settings" item
5. Verify "Help" item

**Expected Result**: All drawer items present

### Test 10.4: Navigate from Drawer
**Steps**:
1. Open Drawer
2. Click "My Orders"
3. Verify navigates to Orders screen
4. Open Drawer
5. Click "Home"
6. Verify navigates to Home screen

**Expected Result**: Navigation from drawer works

### Test 10.5: Logout
**Steps**:
1. Open Drawer
2. Verify "Logout" button
3. Click Logout
4. Verify navigates to Login screen
5. Verify cart cleared
6. Verify auth state reset

**Expected Result**: Logout works correctly

### Test 10.6: Logout & Return
**Steps**:
1. Login again
2. Verify on Onboarding or Main app
3. Check user data correct

**Expected Result**: Can login again after logout

---

## 11. Auth Persistence Testing

### Test 11.1: App Reload with Auth
**Steps**:
1. Login to app
2. Navigate to Home screen
3. Close app completely
4. Reopen app
5. Verify still logged in
6. Verify on Home screen or Drawer + Tabs

**Expected Result**: Auth state persists

### Test 11.2: User Data Persistence
**Steps**:
1. Login as user
2. Close app
3. Reopen app
4. Go to Profile
5. Verify same user name and email

**Expected Result**: User data persists

### Test 11.3: Cart Persistence (Current Session)
**Steps**:
1. Add items to cart
2. Go to different tab
3. Return to Home
4. Verify cart items still there
5. Close app
6. Note: Cart usually clears on app close (context-based)

**Expected Result**: Cart persists during session

### Test 11.4: Logout Clears Auth
**Steps**:
1. Login and navigate
2. Logout via drawer
3. Close app completely
4. Reopen app
5. Verify on Login screen
6. Verify need to login again

**Expected Result**: Logout clears persisted auth

---

## 12. Deep Linking Testing

### Test 12.1: Deep Link Setup
**Steps**:
1. Verify app.json has scheme: "foodapp"
2. Verify linking.js configured
3. Check deep link routes defined

**Expected Result**: Setup complete

### Test 12.2: Test Deep Link - Restaurant
**Steps**:
1. Start app: `npm start`
2. In another terminal, run:
   ```bash
   xcrun simctl openurl booted "foodapp://restaurant/1"  # iOS
   # OR
   adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/1"  # Android
   ```
3. Verify directly opens Restaurant Detail for restaurant #1

**Expected Result**: Deep link opens correct screen

### Test 12.3: Test Deep Link - Orders
**Steps**:
1. App running
2. Test deep link:
   ```bash
   xcrun simctl openurl booted "foodapp://orders"
   ```
3. Verify navigates to Orders tab

**Expected Result**: Orders deep link works

### Test 12.4: Test Deep Link - Not Found
**Steps**:
1. Test invalid link:
   ```bash
   xcrun simctl openurl booted "foodapp://invalid"
   ```
2. Verify handles gracefully (doesn't crash)

**Expected Result**: Invalid link doesn't crash app

---

## 13. Screen Transitions Testing

### Test 13.1: Slide Animations
**Steps**:
1. Navigate through screens
2. Observe slide animation from right
3. Go back and observe slide animation to left

**Expected Result**: Smooth slide animations

### Test 13.2: Tab Transitions
**Steps**:
1. Switch between tabs
2. Observe smooth fade transitions
3. Switch back and forth rapidly

**Expected Result**: Smooth tab transitions

### Test 13.3: Modal Transitions
**Steps**:
1. Navigate to detail screens
2. Observe enter animation
3. Go back and observe exit animation

**Expected Result**: Smooth modal animations

---

## 14. Programmatic Navigation Testing

### Test 14.1: Navigate Action
**Steps**:
1. Use navigation.navigate() throughout app
2. Add items and navigate to cart (uses navigate)
3. Verify correct screen opens

**Expected Result**: navigate() works correctly

### Test 14.2: GoBack Action
**Steps**:
1. Open Restaurant Detail
2. Click back button
3. Verify returns to Home

**Expected Result**: goBack() works

### Test 14.3: Replace Action
**Steps**:
1. Logout triggers replace
2. Verify replaces auth stack
3. Can't go back to previous screen

**Expected Result**: replace() prevents going back

### Test 14.4: Reset Action
**Steps**:
1. Logout triggers reset
2. Verify clears entire stack
3. Only Login screen in history

**Expected Result**: reset() clears stack

---

## 15. Edge Cases & Error Handling

### Test 15.1: Empty Search Results
**Steps**:
1. Search for non-existent restaurant
2. Verify appropriate empty state message

**Expected Result**: Handles empty results

### Test 15.2: Empty Orders
**Steps**:
1. Fresh login (no orders)
2. Go to Orders tab
3. Verify "No orders yet" message

**Expected Result**: Handles empty orders

### Test 15.3: Empty Cart Checkout
**Steps**:
1. Try checkout with empty cart
2. Verify alert prevents checkout

**Expected Result**: Prevents empty cart checkout

### Test 15.4: Rapid Tab Switching
**Steps**:
1. Rapidly click different tabs
2. App shouldn't crash
3. Should stabilize correctly

**Expected Result**: Handles rapid switching

### Test 15.5: Network Timeout (Simulated)
**Steps**:
1. Simulate network error
2. App should handle gracefully
3. Show error message or retry

**Expected Result**: Handles errors gracefully

---

## Testing Checklist

### Core Features
- [ ] Login flow works
- [ ] Signup flow works
- [ ] Onboarding displays correctly
- [ ] Logout clears auth
- [ ] Auth persists on reload

### Navigation
- [ ] Stack navigation works
- [ ] Tab navigation works
- [ ] Drawer navigation works
- [ ] Nested navigators work
- [ ] Deep linking works

### Data Flow
- [ ] Params pass correctly
- [ ] Cart state manages properly
- [ ] Badge updates correctly
- [ ] Orders display correctly

### UI/UX
- [ ] Screens render correctly
- [ ] Animations smooth
- [ ] Tab bar hides/shows properly
- [ ] Buttons all clickable
- [ ] Text readable

### Edge Cases
- [ ] Empty states handled
- [ ] Rapid interactions work
- [ ] Back button works everywhere
- [ ] No crashes
- [ ] Performance acceptable

---

## Performance Testing

### Test P1: App Load Time
- [ ] First launch: < 3 seconds
- [ ] Subsequent launches: < 1 second

### Test P2: Screen Load Time
- [ ] Tab switching: immediate
- [ ] Navigation: smooth (< 300ms)
- [ ] List scrolling: smooth

### Test P3: Memory Usage
- [ ] No memory leaks
- [ ] App stable after repeated actions
- [ ] Background/foreground transitions smooth

---

## Final Checklist Before Submission

- [ ] All 14 major features tested
- [ ] All navigation patterns working
- [ ] Auth flow complete
- [ ] Deep linking tested
- [ ] App persistence verified
- [ ] No console errors
- [ ] No warnings
- [ ] No crashes
- [ ] README complete
- [ ] Demo video recorded
- [ ] GitHub repo updated

---

**Testing Complete!** ✅

Your app is ready for submission and demonstration.
