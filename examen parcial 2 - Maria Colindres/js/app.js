var app = new Framework7({
  root: '#app',
  name: 'Food App',
  id: 'com.food.app',
  panel: {
    swipe: 'left',
  },
  routes: [
    {
      path: '/',
      url: 'pages/home.html',
    },
    {
      path: '/home/',
      url: 'pages/home.html',
    },
    {
      path: '/categories/',
      url: 'pages/categories.html',
    },
  ],
});
