import React, { useMemo, useContext } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AuthProvider, AuthContext } from './src/context/AuthContext';
import { CartProvider, CartContext } from './src/context/CartContext';
import { RootNavigator } from './src/navigation/RootNavigator';

const AppContent = () => {
  const { state: authState } = useContext(AuthContext);
  const { state: cartState } = useContext(CartContext);

  const cartItemCount = useMemo(() => {
    return cartState.items.length;
  }, [cartState.items]);

  return (
    <RootNavigator
      isLoading={authState.isLoading}
      userToken={authState.userToken}
      cartItemCount={cartItemCount}
    />
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
