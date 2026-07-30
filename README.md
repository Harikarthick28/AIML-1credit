# Hari Karthick P — Portfolio

A modern, interactive portfolio built with **React**, **HTML**, **CSS**, and **JavaScript**.

## Project Structure

```
├── public/
│   └── index.html              # React entry point
├── src/
│   ├── components/
│   │   ├── Navigation.js       # Navigation component
│   │   ├── Hero.js             # Hero section
│   │   ├── Skills.js           # Skills section
│   │   ├── Experience.js       # Experience section
│   │   ├── Projects.js         # Projects section
│   │   ├── Education.js        # Education section
│   │   ├── Certifications.js   # Certifications section
│   │   ├── Contact.js          # Contact section
│   │   ├── Footer.js           # Footer component
│   │   ├── ParticleCanvas.js   # Animated particle background
│   │   └── Cursor.js           # Custom cursor
│   ├── App.js                  # Main App component
│   └── index.js                # React DOM render
├── style.css                   # Global styles
├── hk.html                     # Original HTML (backup)
├── script.js                   # Original JavaScript (backup)
├── package.json                # Dependencies & scripts
└── README.md                   # This file
```

## Features

✨ **Modern React Architecture** - Component-based structure
🎨 **Custom Styling** - Beautiful dark theme with cyan accents
✨ **Animated Cursor** - Custom mouse trail and hover effects
🌊 **Particle Background** - Animated particle canvas
📱 **Responsive Design** - Mobile-friendly layout
⚡ **Smooth Animations** - Scroll reveal & transitions
📝 **Contact Form** - Functional message form

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
   ```bash
   cd d:\portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   - The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Technologies Used

- **React 18** - UI framework
- **React DOM** - DOM rendering
- **CSS3** - Styling & animations
- **JavaScript ES6+** - Logic & interactivity
- **Google Fonts** - Typography (Syne, DM Sans)

## Components Overview

### Navigation
- Sticky header with navigation links
- Mobile hamburger menu
- Active link highlighting

### Hero
- Animated intro section
- Profile photo with glow effects
- Counter animations for stats
- Resume download functionality

### Skills
- Grid layout of skill cards
- Categorized with tags
- Hover effects

### Experience
- Timeline layout
- Work history with descriptions
- Company details and dates

### Projects
- Featured project showcase
- Technology pills/badges
- Responsive grid layout

### Education & Certifications
- Academic credentials
- Certified achievements
- Icon-based display

### Contact
- Contact information links
- Functional contact form
- Social media links

### Custom Effects
- **ParticleCanvas** - Background particle animation
- **Cursor** - Custom mouse cursor with trail effect
- **Scroll Reveal** - Elements animate on scroll
- **Hover Effects** - Interactive hover states

## Customization

### Update Content
Edit the data arrays in component files:
- `src/components/Skills.js` - skillsData
- `src/components/Experience.js` - experienceData
- `src/components/Projects.js` - projectsData
- `src/components/Education.js` - educationData
- `src/components/Certifications.js` - certificationsData

### Change Styling
Modify `style.css`:
- CSS variables in `:root` for color scheme
- Component-specific styles

### Configure Resume
Update the resume file path in `src/components/Hero.js` in the `downloadResume` function.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Lazy loading with Intersection Observer
- Optimized animations with requestAnimationFrame
- Efficient particle rendering
- CSS animations for better performance

## License

© 2025 Hari Karthick P. All rights reserved.

## Contact

- Email: harikarthik1846@gmail.com
- Phone: +91 6382363556
- GitHub: [harikarthick28](https://github.com/harikarthick28)
- Location: Tiruchengode, Tamil Nadu, India
