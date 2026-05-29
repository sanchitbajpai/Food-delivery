const linking = {
  prefixes: ['foodapp://', 'https://foodapp.com'],
  config: {
    screens: {
      Login: 'login',
      Onboarding: 'onboarding',
      Home: 'home',
      RestaurantDetail: 'restaurant/:id',
      Cart: 'cart',
      Search: 'search',
      Orders: 'orders',
      Profile: 'profile',
      OrderDetail: 'order/:id',
      NotFound: '*',
    },
  },
};

export default linking;
