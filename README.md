# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Framer Motion. Features smooth animations, beautiful UI, and a comprehensive showcase of skills and projects.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark theme
- **Responsive**: Fully responsive across all devices
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Interactive Components**: Hover effects, scroll animations, and micro-interactions
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Filterable project gallery with categories
- **Skills Visualization**: Animated skill bars and technology tags
- **SEO Optimized**: Meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with custom properties
- **Animations**: Framer Motion
- **Icons**: React Icons (Feather Icons)
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Sections

1. **Header**: Navigation with smooth scrolling
2. **Hero**: Introduction with call-to-action buttons
3. **About**: Personal information and experience timeline
4. **Skills**: Technical skills with animated progress bars
5. **Projects**: Portfolio showcase with filtering
6. **Contact**: Contact form and information
7. **Footer**: Links and social media

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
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
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Customization

### Personal Information

Update the following files with your information:

- **Hero.jsx**: Change name, title, and description
- **About.jsx**: Update personal story and experience
- **Skills.jsx**: Modify skills and proficiency levels
- **Projects.jsx**: Add your own projects
- **Contact.jsx**: Update contact information
- **Footer.jsx**: Update social links and contact details

### Styling

- **Colors**: Modify CSS custom properties in `src/index.css`
- **Fonts**: Change font imports in `index.html`
- **Animations**: Adjust Framer Motion configurations

### Content

- **Projects**: Add your projects to the `projects` array in `Projects.jsx`
- **Skills**: Update the `skillCategories` array in `Skills.jsx`
- **Experience**: Modify the experience timeline in `About.jsx`

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Design Features

- **Dark Theme**: Modern dark color scheme
- **Gradient Accents**: Purple to blue gradients
- **Glass Morphism**: Backdrop blur effects
- **Smooth Transitions**: CSS transitions and Framer Motion
- **Interactive Elements**: Hover states and animations

## 🔧 Configuration

### Vite Configuration

The project uses Vite with React plugin. Configuration is in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

### Dependencies

Key dependencies include:
- `react`: UI library
- `react-dom`: DOM rendering
- `framer-motion`: Animation library
- `react-icons`: Icon library
- `@vitejs/plugin-react`: Vite React plugin

## 🚀 Deployment

### Netlify

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import your GitHub repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages

1. Add to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/portfolio",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Contact me through the contact form on the website

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) for animations
- [React Icons](https://react-icons.github.io/react-icons/) for icons
- [Unsplash](https://unsplash.com/) for project images
- [Google Fonts](https://fonts.google.com/) for typography

---

**Happy Coding! 🚀**

