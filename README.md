# 🎨 Ali Design - Creative Portfolio Website

A modern, premium, and fully responsive portfolio website built with React.js for showcasing creative graphic design work.

## 🌐 Live Preview

🚀 **View Live Website:**  
👉 https://k9opaa.github.io/My-Portfolio/

---
![Portfolio Preview](https://img.shields.io/badge/Status-Ready-success)
![React](https://img.shields.io/badge/React-19.2.1-blue)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Animated-purple)

## ✨ Features

- **Modern Premium Design**: Clean, minimal UI with glassmorphism effects and neon cyan accents
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Powered by Framer Motion for beautiful transitions and interactions
- **Multi-Page Navigation**: Home, About, Portfolio, Services, and Contact pages
- **Portfolio Gallery**: Category-wise filtering with modal popup for detailed views
- **Interactive Components**: Hover effects, fade-ins, slide animations, and more
- **Contact Form**: Fully functional contact form with validation
- **SEO Friendly**: Optimized structure for search engines

## 🎯 Portfolio Categories

- Graphics Design
- Poster & Banner
- Logo & Branding
- Leaflet / Business Card
- Video Editing & Motion Graphics
- UI/UX (Figma Work)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd my-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

The app will run on [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

### `npm start`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`

Builds the app for production to the `build` folder.
The build is optimized for best performance.

### `npm run deploy`

Creates a production build ready for deployment to Netlify or Vercel.

## 🛠️ Tech Stack

- **React.js** - UI Library
- **React Router DOM** - Navigation
- **Framer Motion** - Animations
- **CSS3** - Styling (Custom CSS with CSS Variables)
- **Google Fonts** - Poppins Typography

## 📁 Project Structure

```
my-portfolio/
├── public/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioCard.jsx
│   │   └── SectionTitle.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   └── Contact.jsx
│   ├── data/              # Data files
│   │   └── portfolio.js
│   ├── styles/            # Global styles
│   │   └── variables.css
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## 🎨 Design System

### Color Palette
- **Primary**: #121212 (Deep Black)
- **Accent**: #00D4FF (Neon Cyan)
- **Text**: #FAFAFA (Off White)
- **Background**: #0A0A0A (Dark Black)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Effects
- Glassmorphism
- Gradient neon highlights
- Smooth transitions
- Hover animations
- Lazy loading images

## 📱 Responsive Breakpoints

- Desktop: > 992px
- Tablet: 768px - 992px
- Mobile: < 768px

## 🌐 Deployment

### Deploy to Netlify

1. Build the project
```bash
npm run build
```

2. Drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to Vercel

1. Install Vercel CLI
```bash
npm i -g vercel
```

2. Deploy
```bash
vercel
```

## 🎯 Customization

### Update Portfolio Data

Edit `src/data/portfolio.js` to add your own projects:

```javascript
{
  id: 1,
  category: "Poster & Banner",
  title: "Your Project Title",
  img: "/path/to/image.jpg",
  description: "Project description"
}
```

### Change Colors

Update color variables in `src/styles/variables.css`:

```css
:root {
  --color-primary: #121212;
  --color-accent: #00D4FF;
  --color-text: #FAFAFA;
}
```

### Update Personal Info

- Modify text content in page components
- Update social media links in `Footer.jsx` and `Contact.jsx`
- Change contact information in `Contact.jsx`

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Ali - Graphic Designer**
- Portfolio: [Your Portfolio URL]
- Email: ali.design@email.com
- Behance: [Your Behance]
- Dribbble: [Your Dribbble]

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Images from Unsplash (placeholder images)
- Icons: Emoji (Unicode)

---

**Built with ❤️ using React.js**

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
