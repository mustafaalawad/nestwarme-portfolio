# Nestwärme Portfolio - HTML/CSS/JS Version

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://yourusername.github.io/nestwarme-portfolio)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

This is a vanilla HTML, CSS, and JavaScript conversion of the original Figma Make React/TypeScript portfolio showcase for the Nestwärme project.

## 🚀 Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Navigation**: Accordion-style section navigation with smooth animations
- **Image Carousel**: Multiple carousel types (image, card grid, scrollable gallery)
- **Lightbox Viewer**: Full-screen image viewing with keyboard navigation
- **Progress Indicator**: Visual progress bar showing current section
- **Design System**: Comprehensive CSS custom properties for consistent styling

## 📁 File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # All CSS styles and design system
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Design System

The CSS includes a complete design system with:

- **Typography**: Inter and Snicker fonts with consistent sizing
- **Colors**: Comprehensive color palette with semantic naming
- **Spacing**: Consistent spacing scale using CSS custom properties
- **Components**: Reusable component styles
- **Animations**: Smooth transitions and hover effects

## 🛠️ How to Use

### Quick Start
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/nestwarme-portfolio.git
   cd nestwarme-portfolio
   ```

2. **Open the HTML file**: Simply open `index.html` in any modern web browser
3. **No build process required**: This is pure HTML/CSS/JS - no compilation needed

### Running Locally

For the best experience, serve the files through a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using npm scripts
npm start
# or
npm run serve
# or
npm run dev

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### GitHub Pages Deployment

1. **Fork this repository**
2. **Go to Settings** → **Pages**
3. **Select source**: Deploy from a branch
4. **Choose branch**: main
5. **Save** - Your site will be available at `https://yourusername.github.io/nestwarme-portfolio`

## 🎯 Key Features Explained

### Accordion Navigation
- Click on any section title to expand and view details
- Only one section can be open at a time
- Smooth animations for opening/closing

### Carousel System
- **Image slides**: Single large images with captions
- **Card slides**: Grid layout for multiple items
- **Gallery slides**: Scrollable horizontal gallery showing 2 items at a time
- Navigation arrows and pagination dots
- Click any image to open in lightbox

### Lightbox Viewer
- Full-screen image viewing
- Keyboard navigation (arrow keys, escape)
- Click outside image or close button to exit
- Navigation between all images in current section

### Progress Bar
- Visual indicator of current section
- Clickable dots to jump to any section
- Tooltips showing section titles

## 🎨 Customization

### Colors
All colors are defined as CSS custom properties in `:root`. To change the color scheme, modify the color variables in `styles.css`.

### Content
To update the portfolio content:
1. Edit the `sections` array in `script.js` for navigation items
2. Edit the `carouselContent` object in `script.js` for carousel slides
3. Update image URLs to point to your own images

### Styling
The design system uses CSS custom properties, making it easy to customize:
- Font sizes: Modify `--font-size-*` variables
- Spacing: Adjust `--spacing-*` variables
- Colors: Update `--solid-*` and semantic color variables
- Border radius: Change `--corner-*` variables

## 📱 Responsive Design

The layout adapts to different screen sizes:
- **Desktop**: Two-column layout with navigation on left, carousel on right
- **Tablet**: Stacked layout with full-width sections
- **Mobile**: Optimized spacing and typography for small screens

## 🔧 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📝 Notes

- All images are loaded from external URLs (alawad.ch)
- Placeholder images are used for some sections
- The design closely matches the original Figma Make implementation
- No external dependencies required (except Google Fonts)

## 🎉 Credits

Original design and content from the Figma Make project. Converted to vanilla HTML/CSS/JS while maintaining the original design system and functionality.
