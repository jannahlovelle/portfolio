# Jannah Lovelle - Personal Portfolio

A sleek, modern, single-page responsive portfolio website built with React, Vite, and Tailwind CSS. Features a glassmorphism navigation bar, smooth scrolling, micro-interactions, and a professional dark theme with electric purple and blue accents.

## 🎨 Features

- **Sticky Glassmorphism Navigation**: Modern navigation bar with backdrop blur effects
- **Hero Section**: Typing effect animation and CTA buttons
- **About Section**: Profile overview with animated counter stats
- **Experience Section**: Detailed OJT experience timeline
- **Projects Section**: Filterable project cards with category tabs
- **Skills Section**: Technical stack organized by categories
- **Contact Section**: Functional contact form with contact information
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Smooth Animations**: Fade-in effects, slide-up animations, and hover effects
- **Custom Scrollbar**: Styled scrollbar with purple accent color

## 🚀 Tech Stack

- **Frontend Framework**: React 19.2.6
- **Build Tool**: Vite 8.0.12
- **Styling**: Tailwind CSS 3.4.1
- **Language**: JavaScript ES6+
- **Deployment Ready**: Optimized for Vercel, Netlify, or any static host

## 📦 Installation

1. **Navigate to project directory**:

   ```bash
   cd portfolio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky navigation with smooth scrolling
│   ├── Hero.jsx          # Hero section with typing effect
│   ├── About.jsx         # About section with animated stats
│   ├── Experience.jsx    # Experience timeline
│   ├── Projects.jsx      # Filterable projects gallery
│   ├── Skills.jsx        # Technical stack grid
│   ├── Contact.jsx       # Contact form and information
│   └── Footer.jsx        # Footer with links
├── App.jsx               # Main app component
├── App.css              # Global styles with Tailwind
├── index.css            # Base styles
└── main.jsx             # Entry point

public/                  # Static assets
tailwind.config.js       # Tailwind configuration
postcss.config.js        # PostCSS configuration
vite.config.js           # Vite configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

## 🎨 Color Palette

- **Primary Background**: `#0f0f1e` (dark)
- **Secondary Background**: `#0a0a14` (darker)
- **Primary Accent**: `#a855f7` (purple)
- **Secondary Accent**: `#3b82f6` (blue)
- **Tertiary Accent**: `#14b8a6` (teal)

## ✨ Key Components Details

### Navbar

- Sticky positioning with glassmorphism effect
- Smooth scroll navigation to sections
- Mobile-responsive hamburger menu
- Active link underline animation

### Hero Section

- Full viewport height
- Animated typing effect
- Gradient text for name
- CTA buttons with hover effects
- Animated background elements

### About Section

- Two-column layout (image + info on desktop)
- Animated counter stats
- Profile information grid
- Glassmorphism cards

### Experience Section

- Timeline card layout
- Detailed bullet points with icons
- Hover effects on cards

### Projects Section

- Filterable by category
- Project cards with tech tags
- GitHub link for each project
- Smooth filter transitions

### Skills Section

- Grouped by category (Front-End, Back-End, etc.)
- Icon indicators for each category
- Hover effects on skill tags

### Contact Section

- Two-column layout (info + form)
- Functional contact form
- Contact information cards
- Social media links

## 🔧 Customization

### Update Personal Information

Edit the component files to update:

- Name, title, and bio in `Hero.jsx`
- Profile data and stats in `About.jsx`
- Experience details in `Experience.jsx`
- Projects in `Projects.jsx`
- Skills in `Skills.jsx`
- Contact information in `Contact.jsx`

### Change Colors

Update `tailwind.config.js`:

```javascript
colors: {
  'purple-accent': '#your-color',
  'blue-accent': '#your-color',
  // ...
}
```

### Add Resume Download

In `Hero.jsx`, update the resume link:

```javascript
<a href="/path-to-resume.pdf" download>
  Download Resume
</a>
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 💡 Performance Optimizations

- Code splitting with lazy loading
- Optimized animations using CSS
- Minimal dependencies
- Fast build times with Vite
- Production-ready minification

## 📄 License

This portfolio template is open source and available under the MIT License.

---

**Made with 💜 by Jannah Lovelle B. Sendrijas**
