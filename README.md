# BuyMyStuff.com - The World's Most Honest Store

A quirky personal e-commerce website built with React, featuring a humorous and authentic approach to selling personal belongings.

## Features

- **Home Page**: Bold header, tagline, site description, and featured items
- **Shop Page**: Grid of items with filtering by category
- **Mobile Responsive**: Optimized for all device sizes
- **Animations**: Smooth hover effects and fade-in animations
- **Mock Purchase System**: Click "Buy" buttons to see demo functionality
- **Authentic Brand Voice**: Funny, DIY, honest tone throughout

## Tech Stack

- React 18 with functional components
- React Router for navigation
- Tailwind CSS for styling
- Custom animations and transitions

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Footer.js          # Site footer with links
│   └── ProductCard.js     # Individual product display
├── pages/
│   ├── Home.js           # Homepage with hero and featured items
│   └── Shop.js           # Shop page with all products
├── data/
│   └── mockData.js       # Sample product data
├── App.js                # Main app component with routing
└── index.js              # App entry point
```

## Customization

The site is designed to be easily customizable:

- Update product data in `src/data/mockData.js`
- Modify styling in component files using Tailwind classes
- Add new pages by creating components and adding routes in `App.js`
- Customize the brand voice by editing text content in components

## Brand Voice

The site maintains a consistent tone of:
- Humorous and self-aware
- Authentic and honest
- Slightly chaotic but functional
- DIY aesthetic with professional polish

Enjoy exploring the weird world of BuyMyStuff.com! 🛍️
