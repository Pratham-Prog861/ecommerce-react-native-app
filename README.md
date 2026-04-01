# LuxeStore - E-Commerce Demo App

A modern, feature-rich e-commerce mobile application built with **Expo Router**, **React Native**, and **TypeScript**. This demo app showcases a complete shopping experience with product browsing, search functionality, and cart management.

![Expo](https://img.shields.io/badge/Expo-55.0.9-black?logo=expo)
![React Native](https://img.shields.io/badge/React_Native-0.83.4-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?logo=typescript)
![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)

## ✨ Features

- 🛍️ **Product Browsing** - Browse through a curated list of products with beautiful cards
- 🔍 **Smart Search** - Real-time search filtering by product name, brand, or category
- 🛒 **Shopping Cart** - Add items to cart, adjust quantities, and manage your order
- 📱 **Cross-Platform** - Runs on iOS, Android, and Web from a single codebase
- 🎨 **Modern UI** - Clean, contemporary design with smooth animations
- 🌙 **Theme Support** - Automatic light/dark mode support
- ⭐ **Product Ratings** - Display product ratings and reviews
- 💰 **Discount Pricing** - Show original and discounted prices with sale badges

## 🏗️ Architecture

### Project Structure

```bash
ecommerce-demo-app/
├── app/                      # Expo Router pages & navigation
│   ├── (tabs)/              # Tab-based navigation screens
│   │   ├── index.tsx        # Home/Shop screen with product grid
│   │   └── two.tsx          # Cart screen
│   ├── _layout.tsx          # Root layout with providers
│   ├── product-detail.tsx   # Product detail page
│   └── modal.tsx            # Modal screen
├── components/              # Reusable React components
│   ├── ProductCard.tsx      # Individual product card
│   ├── ProductGrid.tsx      # Grid layout for products
│   ├── SearchBar.tsx        # Search input component
│   ├── Navbar.tsx           # Navigation bar
│   └── Themed.tsx           # Theme-aware components
├── context/                 # React Context providers
│   └── ecommerce-context.tsx # Global state management
├── types/                   # TypeScript type definitions
│   └── products.ts          # Product, Cart, Order types
├── utils/                   # Utility functions
│   └── generate-dummy-data.ts # Mock data generator
├── constants/               # App constants
│   └── Colors.ts            # Color palette
└── assets/                  # Images, fonts, icons
```

### Tech Stack

- **Framework**: Expo SDK 55 with Expo Router for file-based routing
- **UI Library**: React Native with native components
- **State Management**: React Context API
- **Language**: TypeScript for type safety
- **Styling**: StyleSheet with custom design system
- **Icons**: @expo/vector-icons (Ionicons)
- **Data**: Faker.js for generating realistic dummy data

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun
- Expo CLI
- For mobile testing: Expo Go app (iOS/Android)

### Installation

1. **Clone the repository**

2. **Install dependencies**:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. **Start the development server**:

```bash
npm start
# or
bun start
```

4. **Run on your device**:
   - Scan the QR code with Expo Go app
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

## 📱 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server with tunnel |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS simulator/device |
| `npm run web` | Run in web browser |

## 🧩 Key Components

### StoreContext

Global state management using React Context:

```typescript
interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  decrementFromCart: (productId: string) => void;
  clearCart: () => void;
}
```

### Product Types

Comprehensive TypeScript interfaces for:
- **Product**: Complete product information with pricing, images, ratings
- **Category**: Product categorization
- **CartItem**: Products in shopping cart with quantities
- **Order**: Order history with payment and shipping details
- **Review**: User reviews with ratings and comments

### Routing

Built with Expo Router:
- `/` - Home screen (product listing)
- `/product-detail?id={id}` - Product details page
- `/(tabs)/cart` - Shopping cart

## 🎨 Design Features

- **Modern Card Design**: Elevated cards with subtle shadows and rounded corners
- **Sale Badges**: Visual indicators for discounted products
- **Rating Display**: Star ratings with review counts
- **Price Formatting**: Clear display of original vs. discounted prices
- **Responsive Grid**: Adapts to different screen sizes
- **Smooth Transitions**: Animated transitions between screens

## 📊 Data Model

The app uses a comprehensive e-commerce data model including:

- **Products**: Name, description, price, images, category, brand, ratings, stock
- **Categories**: Hierarchical product organization
- **Users**: Customer information with verification status
- **Orders**: Complete order tracking with payment and shipping status
- **Reviews**: User-generated reviews with ratings and images

## 🔧 Configuration

### app.json

Key configurations:
- **New Architecture**: Enabled for better performance
- **Schemes**: Custom URL scheme (`ecommercedemoapp`)
- **Plugins**: Expo Router, Fonts, Web Browser, Image
- **Platforms**: iOS, Android, and Web support

### TypeScript

Strict type checking with custom type definitions in `/types`.

## 🛠️ Development

### Adding New Features

1. **Create new screens**: Add files to `app/` directory
2. **Add components**: Create reusable components in `components/`
3. **Update types**: Extend TypeScript interfaces in `types/`
4. **Manage state**: Use or extend the Context provider

### Best Practices

- Use TypeScript for all new code
- Follow existing component patterns
- Keep components small and focused
- Use meaningful variable names
- Add proper error handling
- Test on multiple platforms

## 📦 Dependencies

### Production
- `expo` - Core framework
- `expo-router` - File-based routing
- `react-native` - Mobile framework
- `@expo/vector-icons` - Icon library
- `@faker-js/faker` - Dummy data generation
- `react-native-reanimated` - Animations

### Development
- `typescript` - Type safety
- `@types/react` - React type definitions
- `react-test-renderer` - Testing utilities

## 🚧 Future Enhancements

Potential features to add:

- [ ] User authentication
- [ ] Wishlist functionality
- [ ] Checkout flow
- [ ] Payment integration
- [ ] Order tracking
- [ ] Push notifications
- [ ] Product filters
- [ ] Category browsing
- [ ] Profile management
- [ ] Dark mode toggle

## 🤝 Contributing

This is a personal/demo project. Feel free to fork and experiment!

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Icons by [Ionicons](https://ionic.io/ionicons)
- Dummy data from [Faker.js](https://fakerjs.dev/)

---

**Happy Coding! 🎉**