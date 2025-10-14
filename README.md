# 🌟 LittleThreads - Kids' Garments Store

A beautiful, animated React landing page for a kids' garments store featuring 3D animations, smooth transitions, and a playful design.

## ✨ Features

### 🎨 Design & Animations
- **3D Hero Section**: Interactive Three.js scene with floating objects and rotating teddy bear
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Playful UI**: Soft pastel colors, rounded corners, and magical interactions
- **Responsive Design**: Fully responsive across all devices

### 🧩 Components
- **Header**: Sticky navigation with cart icon and smooth scroll animations
- **Hero Section**: 3D animated background with floating shapes and rotating teddy bear
- **Featured Products**: Product grid with filtering, hover animations, and add-to-cart functionality
- **About Section**: Animated illustration with floating elements
- **Footer**: Social links, newsletter signup, and animated decorations
- **Scroll to Top**: Smooth scroll-to-top button with animations

### 🛍️ Interactive Elements
- Product filtering (All, Boys, Girls, New Arrivals)
- Add to cart animations with success feedback
- Hover effects on all interactive elements
- Smooth scroll navigation
- Newsletter subscription form
- Social media links with hover animations

## 🚀 Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast development server and build tool
- **Framer Motion** - Smooth animations and transitions
- **Three.js** - 3D graphics and interactive scenes
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **Bootstrap 5** - Responsive CSS framework
- **Google Fonts** - Poppins font family

## 🎯 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kids-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎨 Design System

### Colors
- **Primary Pink**: `#ff6b9d`
- **Primary Teal**: `#4ecdc4`
- **Primary Blue**: `#45b7d1`
- **Accent Yellow**: `#ffd93d`
- **Accent Green**: `#a8e6cf`

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900

### Animations
- **Hover Effects**: Scale, glow, and color transitions
- **Scroll Animations**: Fade-in, slide-up effects
- **3D Animations**: Floating, rotating objects
- **Button Interactions**: Scale and color changes

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 991px
- **Desktop**: > 992px

## 🧪 Component Structure

```
src/
├── components/
│   ├── Header.jsx & Header.css
│   ├── Hero.jsx & Hero.css
│   ├── FeaturedProducts.jsx & FeaturedProducts.css
│   ├── ProductCard.jsx & ProductCard.css
│   ├── About.jsx & About.css
│   ├── Footer.jsx & Footer.css
│   └── ScrollToTop.jsx & ScrollToTop.css
├── App.jsx & App.css
├── main.jsx
└── index.css
```

## 🎭 Animation Features

### Hero Section
- Animated gradient background
- 3D floating objects (spheres, boxes, cones)
- Rotating teddy bear model
- Parallax text animations
- Floating decorative shapes

### Product Cards
- Hover scale and tilt effects
- Add-to-cart success animations
- Floating hearts on hover
- Smooth image transitions

### Navigation
- Sticky header with fade-in on scroll
- Smooth hover transitions
- Cart badge animations

## 🛠️ Customization

### Adding New Products
Edit the `products` array in `FeaturedProducts.jsx`:

```javascript
const products = [
  {
    id: 1,
    name: "Product Name",
    price: 29.99,
    image: "image-url",
    category: "boys", // or "girls", "unisex"
    isNew: true
  }
]
```

### Modifying Colors
Update the CSS custom properties in `App.css` or individual component CSS files.

### Adding New Animations
Use Framer Motion's animation props:
```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

## 🚀 Performance Optimizations

- **Lazy Loading**: Images load only when needed
- **Code Splitting**: Components are efficiently bundled
- **Optimized Animations**: Reduced motion support for accessibility
- **Responsive Images**: Appropriate image sizes for different devices

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Proper ARIA labels and semantic HTML
- **Reduced Motion**: Respects user's motion preferences
- **Focus Indicators**: Clear focus states for all interactive elements
- **Color Contrast**: High contrast ratios for readability

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository.

---

Made with ❤️ for little ones everywhere! 🌟