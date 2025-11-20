# Lumina - Creative Suite Landing Page

A modern, animated landing page built with React, Vite, and Tailwind CSS v4.

![Lumina Landing Page](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-7.2-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-cyan)

## 🚀 Features

- ✨ Modern React 18 with Vite
- 🎨 Tailwind CSS v4 for styling
- 🎭 Custom CSS animations (particles, beams, card transitions)
- 📱 Fully responsive design
- ⚡ Interactive step navigation with card stack preview
- 🎯 Optimized production build
- 🔥 Hot Module Replacement (HMR) for development

## 📦 Tech Stack

- **React 18.3** - UI library
- **Vite 7.2** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Icon library
- **PostCSS** - CSS processing

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/zainulabedeen123/Lumina-Landing-Page.git

# Navigate to project directory
cd lumina-landing

# Install dependencies
npm install
```

## 💻 Development

```bash
# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

## 🏗️ Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist` folder.

## 🌐 Deployment to Cloudways

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Steps:**
1. Build the project: `npm run build`
2. Upload contents of `dist` folder to Cloudways `public_html` directory
3. Access at: https://phpstack-1552850-6013020.cloudwaysapps.com/

## 📁 Project Structure

```
lumina-landing/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   └── Landing.jsx  # Main landing page component
│   ├── assets/          # Images, icons
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & animations
├── .htaccess            # Apache rewrite rules
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## 🎨 Key Features

### Interactive Elements
- **Card Stack Animation** - Smooth transitions between preview cards
- **Step Navigation** - Click to activate different workflow steps
- **Particle Effects** - Animated particles in CTA buttons
- **Falling Beams** - Vertical animated light beams

### Sections
- Hero section with animated CTA
- Interactive workflow preview
- Stats and metrics
- Company logos
- About section

## 🔧 Configuration

### Tailwind CSS v4
The project uses the latest Tailwind CSS v4 with PostCSS plugin:
- Custom animations defined in `index.css`
- Extended theme in `tailwind.config.js`

### Vite Optimization
- Code splitting for vendor and icon libraries
- Minification with Terser
- Optimized asset handling

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Built with ❤️ using React + Vite + Tailwind CSS
