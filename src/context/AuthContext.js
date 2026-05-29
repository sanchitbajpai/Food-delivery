import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            isLoading: false,
            isSignout: false,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.token,
            user: action.user,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            isSignout: true,
            userToken: null,
            user: null,
          };
        case 'SIGN_UP':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.token,
            user: action.user,
          };
      }
    },
    {
      isLoading: true,
      isSignout: false,
      userToken: null,
      user: null,
    }
  );

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        let userToken;
        try {
          userToken = await AsyncStorage.getItem('userToken');
          const userData = await AsyncStorage.getItem('userData');
          if (userToken) {
            // Simulate token validation
            dispatch({
              type: 'RESTORE_TOKEN',
              token: userToken,
            });
          } else {
            dispatch({
              type: 'RESTORE_TOKEN',
              token: null,
            });
          }
        } catch (e) {
          // Restoring token failed
          dispatch({
            type: 'RESTORE_TOKEN',
            token: null,
          });
        }
      } catch (e) {
        // Catching any exceptions
      }
    };

    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      signIn: async (email, password) => {
        try {
          // Simulate API call
          const user = {
            id: '1',
            name: 'John Doe',
            email: email,
            avatar: 'https://via.placeholder.com/100',
          };
          const token = 'mock-token-' + Date.now();
          
          await AsyncStorage.setItem('userToken', token);
          await AsyncStorage.setItem('userData', JSON.stringify(user));
          
          dispatch({ type: 'SIGN_IN', token, user });
        } catch (e) {
          console.error(e);
        }
      },
      signUp: async (email, password, name) => {
        try {
          // Simulate API call
          const user = {
            id: '1',
            name: name,
            email: email,
            avatar: 'https://via.placeholder.com/100',
          };
          const token = 'mock-token-' + Date.now();
          
          await AsyncStorage.setItem('userToken', token);
          await AsyncStorage.setItem('userData', JSON.stringify(user));
          
          dispatch({ type: 'SIGN_UP', token, user });
        } catch (e) {
          console.error(e);
        }
      },
      signOut: async () => {
        try {
          await AsyncStorage.removeItem('userToken');
          await AsyncStorage.removeItem('userData');
          dispatch({ type: 'SIGN_OUT' });
        } catch (e) {
          console.error(e);
        }
      },
      signUp: async (email, password, name) => {
        try {
          const user = {
            id: '1',
            name: name,
            email: email,
            avatar: 'https://via.placeholder.com/100',
          };
          const token = 'mock-token-' + Date.now();
          
          await AsyncStorage.setItem('userToken', token);
          await AsyncStorage.setItem('userData', JSON.stringify(user));
          
          dispatch({ type: 'SIGN_UP', token, user });
        } catch (e) {
          console.error(e);
        }
      },
    }),
    []
  );

  return (
    <AuthContext.Provider value={{ state, ...authContext }}>
      {children}
    </AuthContext.Provider>
  );
};
