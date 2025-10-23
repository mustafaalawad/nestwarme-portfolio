# Project Structure

```
nestwarme-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── .gitignore                  # Git ignore rules
├── index.html                  # Main HTML file
├── styles.css                  # All CSS styles and design system
├── script.js                   # JavaScript functionality
├── package.json                # Node.js dependencies and scripts
├── README.md                   # Project documentation
├── PROJECT_STRUCTURE.md        # This file
├── setup.sh                    # Development setup script
├── deploy.sh                   # Deployment script
└── LICENSE                     # MIT License (optional)
```

## File Descriptions

### Core Files
- **`index.html`** - Main HTML structure with semantic markup
- **`styles.css`** - Complete CSS with design system variables and responsive styles
- **`script.js`** - Full JavaScript functionality for all interactive features

### Configuration Files
- **`package.json`** - Node.js dependencies and npm scripts
- **`.gitignore`** - Git ignore rules for common files/folders
- **`.github/workflows/deploy.yml`** - GitHub Actions for automatic deployment

### Documentation
- **`README.md`** - Comprehensive project documentation
- **`PROJECT_STRUCTURE.md`** - This file explaining the project structure

### Scripts
- **`setup.sh`** - Development environment setup script
- **`deploy.sh`** - Deployment script for GitHub Pages

## Design System

The CSS includes a complete design system with:
- **Typography**: Inter and Snicker fonts with consistent sizing
- **Colors**: Comprehensive color palette with semantic naming
- **Spacing**: Consistent spacing scale using CSS custom properties
- **Components**: Reusable component styles
- **Animations**: Smooth transitions and hover effects

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Navigation**: Accordion-style section navigation
- **Image Carousel**: Multiple carousel types (image, card grid, scrollable gallery)
- **Lightbox Viewer**: Full-screen image viewing with keyboard navigation
- **Progress Indicator**: Visual progress bar showing current section
- **Smooth Animations**: Social media style slide transitions
