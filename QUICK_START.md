# 🚀 QUICK START GUIDE

## ⚡ Get Your Portfolio Running in 3 Steps

### Step 1: Start the Development Server
```bash
npm start
```
Your portfolio will open at http://localhost:3000

### Step 2: Explore Your Website
Visit these pages:
- **Home** (/) - Hero section with introduction
- **About** (/about) - Your story and skills
- **Portfolio** (/portfolio) - Your work with categories
- **Services** (/services) - What you offer
- **Contact** (/contact) - Get in touch form

### Step 3: Customize Your Content

#### Replace Placeholder Images
Edit `src/data/portfolio.js`:
```javascript
{
  id: 1,
  category: "Poster & Banner",
  title: "Your Project Name",
  img: "YOUR_IMAGE_URL", // ← Change this
  description: "Your description"
}
```

#### Update About Page
Edit `src/pages/About.jsx` - Update the text with your real story

#### Update Contact Info
Edit `src/pages/Contact.jsx` - Add your email, phone, location

#### Change Social Links
Edit `src/components/Footer.jsx` - Update social media URLs

---

## 🎨 Customize Colors (Optional)

Edit `src/styles/variables.css`:
```css
:root {
  --color-accent: #00D4FF; /* Your brand color */
}
```

---

## 📱 Test Responsiveness

1. Open in browser
2. Press F12 (Developer Tools)
3. Click device icon
4. Test different screen sizes

---

## 🚀 Deploy to Internet

### Option 1: Netlify (Easiest)
```bash
npm run build
```
Then drag the `build` folder to https://app.netlify.com/drop

### Option 2: Vercel
```bash
npm i -g vercel
vercel
```

---

## ✅ What You Have

- ✅ 5 complete pages
- ✅ 6 reusable components
- ✅ 22 portfolio samples
- ✅ Smooth animations
- ✅ Mobile responsive
- ✅ Contact form
- ✅ Professional design

---

## 🎯 Ready to Go!

Your portfolio is **100% functional** and ready to showcase your work.
Just customize the content and deploy!

**Happy designing! 🎨**
