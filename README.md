# 🌱 Exotic Green Power Enterprise Limited

> Leading provider of eco-friendly bio fertilizers, organic pest control, and sustainable agriculture solutions in Zambia.

## 📋 Table of Contents

- [🏠 About](#-about)
- [🚀 Quick Start](#-quick-start)
- [📁 Project Structure](#-project-structure)
- [🛠️ Technologies](#-technologies)
- [🎨 Features](#-features)
- [📱 Available Scripts](#-available-scripts)
- [🌐 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🏠 About

**Exotic Green Power Enterprises Limited** is a wholly Zambian-owned agribusiness company incorporated on 24 July 2021. We specialize in sustainable, climate-smart, and organic agricultural solutions with a strong footprint across all 10 provinces of Zambia.

### Our Mission
To improve plant health and farm productivity through sustainable biological solutions, modern irrigation technologies, and reliable private extension services that enhance farmer incomes and resilience.

### Core Products
- **HYPER FEED** - Premium organic liquid fertilizer
- **VH BIOCALCIUM** - Advanced calcium solution for soil enhancement
- **VH BIO PESTICIDE** - Eco-friendly biological pest control
- **VH MICRO ALKALINER** - Soil pH balancing solution
- **VH MICRO ORGANISMS** - Beneficial microbial solutions
- **VREEN BIOCIDE** - Biological disinfectant for crop protection
- **DEAV BIOCIDE** - Advanced agricultural disinfection treatment

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Git** for version control

### Installation

```bash
# Clone the repository
git clone https://github.com/Joshuamuhali/Exotic-Green-Power-Enterprises-.git

# Navigate to project directory
cd Exotic-Green-Power-Enterprises-

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup

```bash
# Set up Node.js environment (if needed)
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH

# Or use Command Prompt instead of PowerShell
cmd
npm run dev
```

---

## 📁 Project Structure

```
Exotic-Green-Power-Enterprises-/
├── public/                     # Static assets and favicon
│   ├── favicon.svg            # Custom SVG favicon
│   ├── favicon.ico            # ICO format for browsers
│   ├── manifest.json          # PWA manifest
│   └── robots.txt            # SEO directives
├── src/                       # Source code
│   ├── components/           # Reusable React components
│   │   ├── layout/         # Header, Footer, Layout
│   │   ├── ui/              # Base UI components
│   │   ├── products/        # Product-related components
│   │   └── ui/              # General UI elements
│   ├── pages/                # Route pages
│   │   ├── Index.tsx         # Homepage
│   │   ├── About.tsx         # About page
│   │   ├── Products.tsx      # Products catalog
│   │   ├── Services.tsx      # Services page
│   │   ├── Gallery.tsx       # Photo gallery
│   │   ├── Contact.tsx       # Contact form
│   │   └── NotFound.tsx       # 404 page
│   ├── hooks/                # Custom React hooks
│   │   ├── useScrollAnimation.ts  # Scroll-triggered animations
│   │   └── useScrollAnimation.ts  # Scroll-triggered animations
│   ├── lib/                  # Utilities and configurations
│   │   ├── seo.ts            # SEO configurations
│   │   └── seo.ts            # SEO configurations
│   ├── data/                 # Static data
│   │   └── products.ts        # Product information
│   ├── assets/                # Static assets
│   │   └── [images]           # Project images
│   ├── index.css             # Global styles with Tailwind
│   └── main.tsx              # Application entry point
├── package.json               # Dependencies and scripts
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite build configuration
└── README.md                # This file
```

---

## 🛠️ Technologies

### Frontend Stack
- **React 18** - Modern UI framework with hooks
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **React Router** - Client-side routing
- **React Hook Form** - Form handling with validation
- **React Query** - Server state management
- **Lucide React** - Beautiful icon library

### Design System
- **Growth Green** (#328A3E) - Primary brand color
- **Solar Gold** (#F6A028) - Secondary/accent color
- **Sky Blue** (#4A90E2) - Additional accent
- **Harvest Yellow** (#EFC441) - Highlight color
- **Deep Charcoal** (#1A1A1B) - Text color

### Development Tools
- **ESLint** - Code linting and formatting
- **Vitest** - Unit testing framework
- **TypeScript ESLint** - Type checking
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

---

## 🎨 Features

### 🌱 SEO Optimization
- **Meta tags** with proper titles and descriptions
- **Structured data** (Schema.org) for rich snippets
- **Open Graph** tags for social media sharing
- **XML sitemaps** for search engine crawling
- **Robots.txt** for crawler directives
- **Semantic HTML5** for accessibility and SEO

### 📱 Responsive Design
- **Mobile-first** approach with progressive enhancement
- **Tailwind responsive** utilities for all screen sizes
- **Touch-friendly** interactions and navigation
- **Optimized images** with lazy loading

### ⚡ Performance
- **Code splitting** with dynamic imports
- **Lazy loading** for images and components
- **Intersection Observer** for scroll-triggered animations
- **Optimized build** with tree shaking
- **Service Worker** for offline capability

### 🎭 Animations & Interactions
- **Scroll animations** using Intersection Observer
- **Staggered animations** for lists and grids
- **Counting animations** for statistics
- **Smooth transitions** with CSS animations
- **Micro-interactions** on hover and focus states

### 🔒 Security & Best Practices
- **Content Security Policy** headers
- **XSS protection** with React's built-in safeguards
- **Type safety** with TypeScript
- **Input validation** with Zod schemas
- **Environment variables** for sensitive data

---

## 📱 Available Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "type-check": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

### Script Descriptions

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production deployment
- `npm run preview` - Preview production build locally
- `npm run lint` - Check code quality and style
- `npm run lint:fix` - Auto-fix linting issues
- `npm run type-check` - Verify TypeScript types
- `npm test` - Run unit tests once
- `npm run test:watch` - Run tests in watch mode

---

## 🌐 Deployment

### Build for Production

```bash
# Build the application
npm run build

# Preview locally (optional)
npm run preview
```

### Deployment Platforms

#### Static Hosting
- **Vercel** - Zero-config deployment from Git
- **Netlify** - Continuous deployment with Git integration
- **GitHub Pages** - Free static hosting
- **AWS S3 + CloudFront** - Scalable CDN hosting
- **Firebase Hosting** - Google's hosting platform

#### Environment Variables
```bash
# Example for production
VITE_API_URL=https://api.exoticgreenpower.com
VITE_SITE_URL=https://exoticgreenpower.com
```

---

## 🤝 Contributing

We welcome contributions to the Exotic Green Power website! Please follow these guidelines:

### 🚀 Getting Started

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Make** your changes with clear commit messages
4. **Test** thoroughly before submitting
5. **Submit** a pull request with detailed description

### 📋 Development Guidelines

- **Code Style**: Follow existing ESLint configuration
- **TypeScript**: Ensure all new code is properly typed
- **Components**: Create reusable, accessible components
- **Performance**: Consider impact on bundle size and runtime
- **Testing**: Add tests for new features and bug fixes
- **Documentation**: Update README for new features

### 🐛 Bug Reports

- Use **GitHub Issues** for bug reports
- Provide **steps to reproduce** the issue
- Include **environment details** (OS, browser, version)
- Add **screenshots** if applicable
- Follow the **template** for issue reports

### 📧 Pull Request Template

```markdown
## Description
Brief description of changes and purpose.

## Type
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested manually
- [ ] All tests pass

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
```

---

## 📄 License

**© 2025 Exotic Green Power Enterprise Limited. All Rights Reserved.**

This project is proprietary software for Exotic Green Power Enterprises Limited. Unauthorized copying, distribution, or modification of this codebase is strictly prohibited.

---

## 👥 Team

- **Joshua Muhali** - Lead Developer & Designer
- **Designed by**: Joshua Muhali

---

## 📞 Contact

- **GitHub**: [Joshua Muhali](https://github.com/Joshuamuhali)
- **Email**: exoticgreenpower@example.com
- **Company**: Exotic Green Power Enterprise Limited

---

## 🙏 Acknowledgments

Special thanks to the open-source community for the amazing tools and libraries that make this project possible:

- **React Team** - For the amazing UI framework
- **Vite Team** - For the lightning-fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Radix UI** - For the accessible component primitives
- **Lucide** - For the beautiful icon library

---

**🌱 Empowering 6,000+ farmers across Zambia with sustainable agricultural solutions!**

## About Exotic Green Power

Exotic Green Power Enterprises Limited is a wholly Zambian-owned agribusiness company incorporated on 24 July 2021. We specialize in:
- Biological fertilizers and soil conditioners
- Organic pest control solutions
- Private extension services
- Irrigation technologies
- Value chain development

## Technologies Used

This project is built with modern web technologies:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **React Router** - Client-side routing

## Getting Started

To run this project locally, you need Node.js & npm installed.

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

```bash
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd exotic-green-power-website

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run type-check` - Run TypeScript type checking
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout components (Header, Footer)
│   ├── products/       # Product-related components
│   └── ui/            # Base UI components
├── data/              # Static data and constants
├── hooks/             # Custom React hooks
├── lib/               # Utility functions and configurations
├── pages/             # Page components
├── assets/            # Static assets (images, etc.)
└── styles/            # Global styles
```

## Features

- **Responsive Design**: Optimized for all device sizes
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Fast Loading**: Optimized images and lazy loading
- **Accessible**: WCAG compliant components
- **Modern UI**: Clean, professional design with smooth animations

## Deployment

This project can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## Support

For support or inquiries about Exotic Green Power products and services:

- **Email**: exoticgreenpower@gmail.com
- **Phone**: +260 977 827 164, +260 967 827 164
- **Address**: Plot 2098, Second Floor, Cairo Road, Lusaka Central Business District, Zambia

## License

© 2025 Exotic Green Power Enterprise Limited. All Rights Reserved.
