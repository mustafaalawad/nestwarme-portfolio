// ===========================================
// Data Configuration
// ===========================================
const sections = [
  {
    id: 'rebranding',
    title: 'Rebranding & Visual Identity',
    description: 'We refreshed Nestwärme\'s brand identity, creating a modern, warm visual language that resonates with families. This included logo refinement, color palette development, and typography selection.',
  },
  {
    id: 'design-system',
    title: 'Design System',
    description: 'A comprehensive design system was built to ensure consistency across all digital touchpoints, from the website to internal applications.',
  },
  {
    id: 'website',
    title: 'Website Redesign & Development',
    description: 'The website was completely overhauled with a user-centric approach, focusing on intuitive navigation and showcasing the brand\'s warmth.',
  },
  {
    id: 'system-creation',
    title: 'System Creation',
    description: 'We developed custom internal systems to streamline operations, from parent communication portals to staff management dashboards.',
  },
  {
    id: 'ux-strategy',
    title: 'UX & Strategy',
    description: 'In-depth user research and strategic planning informed every design decision, ensuring the final products met the needs of both parents and staff.',
  },
  {
    id: 'content',
    title: 'Content & Visual Direction',
    description: 'We guided the creation of photography and written content to align perfectly with the new, emotionally resonant brand voice.',
  },
  {
    id: 'printed',
    title: 'Printed & Promotional Materials',
    description: 'From flyers and t-shirts to invitation cards, we designed a suite of materials that brought the brand\'s warmth into the physical world.',
  },
  {
    id: 'infrastructure',
    title: 'Operational Infrastructure',
    description: 'We helped establish efficient operational workflows supported by the new digital systems, improving overall management.',
  },
  {
    id: 'seo',
    title: 'SEO & Google Business Optimization',
    description: 'Strategic SEO and Google Business profile enhancements increased online visibility, making it easier for new families to discover Nestwärme.',
  },
];

const carouselData = {
  rebranding: [
    {
      type: 'scrollable-gallery',
      items: [
        {
          title: 'Logo Sketches',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/sketching.png',
        },
        {
          title: 'Logo Guideline',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/logo_guideline.png',
        },
        {
          title: 'Color Palette',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/color_palette.png',
        },
        {
          title: 'Typography System',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/typography_system.png',
        },
        {
          title: 'Brand Applications Overview',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/brand_applications_overview.webp',
        },
      ],
    },
  ],
  'design-system': [
    {
      type: 'scrollable-gallery',
      items: [
        {
          title: 'Design Ecosystem Overview',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/Nestwaerme_Design_Ecosystem-scaled.png',
        },
        {
          title: 'Typography in Context',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/Typography_in_Context-1.png',
        },
        {
          title: 'Color Language',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/Color_Language.png',
        },
        {
          title: 'Components in Action',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/Components_in_Action.png',
        },
        {
          title: 'Layout & Structure',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/Layout__Structure-1.png',
        },
        {
          title: 'Design System in Context',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/design_system_in_context.png',
        },
      ],
    },
  ],
  website: [
    {
      type: 'scrollable-gallery',
      items: [
        {
          title: 'Website UI Overview',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/website_ui_overview.png.png',
        },
        {
          title: 'Job Management Overview',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/job_management_overview.png',
        },
      ],
    },
  ],
  'system-creation': [
    {
      type: 'card',
      cards: [
        {
          title: 'Parent Portal',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Parent+Portal',
        },
        {
          title: 'Staff Dashboard',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Staff+Dashboard',
        },
      ],
    },
  ],
  'ux-strategy': [
    {
      type: 'image',
      image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=User+Research+Session',
      caption: 'User Research Session',
    },
    {
      type: 'card',
      cards: [
        {
          title: 'User Journey Maps',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=User+Journey+Maps',
        },
      ],
    },
  ],
  content: [
    {
      type: 'card',
      cards: [
        {
          title: 'Photography Direction',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Photography+Direction',
        },
        {
          title: 'Content Guidelines',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Content+Guidelines',
        },
      ],
    },
  ],
  printed: [
    {
      type: 'card',
      cards: [
        {
          title: 'Business Cards',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Business+Cards',
        },
        {
          title: 'Brochures',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Brochures',
        },
      ],
    },
    {
      type: 'card',
      cards: [
        {
          title: 'Signage',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Signage',
        },
        {
          title: 'Promotional Items',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Promotional+Items',
        },
      ],
    },
  ],
  infrastructure: [
    {
      type: 'card',
      cards: [
        {
          title: 'Cloud Hosting',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Cloud+Hosting',
        },
        {
          title: 'Security & Backup',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Security+%26+Backup',
        },
      ],
    },
  ],
  seo: [
    {
      type: 'card',
      cards: [
        {
          title: 'SEO Strategy',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=SEO+Strategy',
        },
        {
          title: 'Analytics Dashboard',
          image: 'https://placehold.co/800x600/F5EDE4/8B7355?text=Analytics+Dashboard',
        },
      ],
    },
  ],
};

// ===========================================
// State Management
// ===========================================
let currentSection = sections[0].id;
let currentSlide = 0;
let scrollPosition = 0;
let lightboxOpen = false;
let lightboxIndex = 0;
let allImages = [];

// ===========================================
// DOM Elements
// ===========================================
const accordionNavigation = document.getElementById('accordionNavigation');
const carouselContent = document.getElementById('carouselContent');
const carouselControls = document.getElementById('carouselControls');
const progressFill = document.getElementById('progressFill');
const progressDots = document.getElementById('progressDots');
const paginationDots = document.getElementById('paginationDots');
const paginationText = document.getElementById('paginationText');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const lightbox = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxPagination = document.getElementById('lightboxPagination');

// ===========================================
// Utility Functions
// ===========================================
function createChevronIcon() {
  return `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6,9 12,15 18,9"></polyline>
    </svg>
  `;
}

function getAllImages() {
  const images = [];
  const currentSlides = carouselData[currentSection] || [];
  
  currentSlides.forEach((slide) => {
    if (slide.type === 'image' && slide.image) {
      images.push({ image: slide.image, title: slide.caption || '' });
    } else if (slide.type === 'card' && slide.cards) {
      slide.cards.forEach((card) => {
        if (card.image) {
          images.push({ image: card.image, title: card.title });
        }
      });
    } else if (slide.type === 'scrollable-gallery' && slide.items) {
      slide.items.forEach((item) => {
        if (item.image) {
          images.push({ image: item.image, title: item.title });
        }
      });
    }
  });
  
  return images;
}

// ===========================================
// Accordion Navigation
// ===========================================
function renderAccordionNavigation() {
  console.log('Rendering accordion navigation:', { currentSection, sections });
  
  if (accordionNavigation) {
    accordionNavigation.innerHTML = sections.map((section, index) => `
      <div class="accordion-item">
        <button class="accordion-summary ${section.id === currentSection ? 'active' : ''}" 
                onclick="handleSectionChange('${section.id}')">
          <h2>${section.title}</h2>
          <div class="accordion-icon ${section.id === currentSection ? 'rotated' : ''}">
            ${createChevronIcon()}
          </div>
        </button>
        <div class="accordion-content ${section.id === currentSection ? 'open' : 'closed'}">
          <p>${section.description}</p>
        </div>
        ${index < sections.length - 1 ? '<div class="accordion-separator"></div>' : ''}
      </div>
    `).join('');
  }
}

function handleSectionChange(sectionId) {
  currentSection = sectionId;
  currentSlide = 0;
  scrollPosition = 0;
  
  renderAccordionNavigation();
  renderCarousel();
  updateProgressBar();
  updateAllImages();
}

// ===========================================
// Progress Bar
// ===========================================
function updateProgressBar() {
  const currentIndex = sections.findIndex(s => s.id === currentSection);
  const percentage = ((currentIndex + 1) / sections.length) * 100;
  
  console.log('Updating progress bar:', { currentIndex, percentage, currentSection });
  
  // Update progress fill
  if (progressFill) {
    progressFill.style.setProperty('--progress-width', `${percentage}%`);
  }
  
  // Update progress dots
  if (progressDots) {
    progressDots.innerHTML = sections.map((_, index) => `
      <div class="progress-dot ${index <= currentIndex ? 'active' : 'inactive'}" 
           onclick="handleSectionChange('${sections[index].id}')"
           title="${sections[index].title}">
      </div>
    `).join('');
  }
}

// ===========================================
// Carousel Rendering
// ===========================================
function renderCarousel() {
  const slides = carouselData[currentSection] || [];
  
  console.log('Rendering carousel:', { currentSection, slides });
  
  if (slides.length === 0) {
    if (carouselContent) {
      carouselContent.innerHTML = `
        <div class="carousel-slide active">
          <p style="color: var(--text-tertiary); opacity: 0.5;">No content available</p>
        </div>
      `;
    }
    if (carouselControls) {
      carouselControls.style.display = 'none';
    }
    return;
  }
  
  const currentSlideData = slides[currentSlide];
  if (!currentSlideData) {
    if (carouselContent) {
      carouselContent.innerHTML = `
        <div class="carousel-slide active">
          <p style="color: var(--text-tertiary); opacity: 0.5;">No content available</p>
        </div>
      `;
    }
    if (carouselControls) {
      carouselControls.style.display = 'none';
    }
    return;
  }
  
  if (carouselContent) {
    carouselContent.innerHTML = renderSlide(currentSlideData);
  }
  updateCarouselControls();
}

function renderSlide(slide) {
  switch (slide.type) {
    case 'image':
      return `
        <div class="carousel-slide active">
          <div class="carousel-image-container" onclick="openLightbox('${slide.image}')">
            <img src="${slide.image}" alt="${slide.caption || 'Carousel image'}" class="carousel-image">
          </div>
          ${slide.caption ? `<div class="carousel-caption">${slide.caption}</div>` : ''}
        </div>
      `;
      
    case 'card':
      const cardClass = slide.cards.length === 1 ? 'single' : 'double';
      return `
        <div class="carousel-slide active">
          <div class="carousel-cards ${cardClass}">
            ${slide.cards.map(card => `
              <div class="carousel-card">
                <div class="carousel-card-image" 
                     style="background-image: url('${card.image}')"
                     onclick="openLightbox('${card.image}')">
                </div>
                <div class="carousel-card-title">${card.title}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
    case 'scrollable-gallery':
      return `
        <div class="carousel-slide active">
          <div class="carousel-gallery" style="transform: translateX(calc(-${scrollPosition} * (50% + var(--spacing-l) / 2)));">
            ${slide.items.map(item => `
              <div class="carousel-gallery-item">
                <div class="carousel-gallery-image" 
                     style="background-image: url('${item.image}')"
                     onclick="openLightbox('${item.image}')">
                </div>
                <div class="carousel-gallery-title">${item.title}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
    default:
      return `
        <div class="carousel-slide active">
          <p style="color: var(--text-tertiary); opacity: 0.5;">No content available</p>
        </div>
      `;
  }
}

// ===========================================
// Carousel Controls
// ===========================================
function updateCarouselControls() {
  const slides = carouselData[currentSection] || [];
  const currentSlideData = slides[currentSlide];
  
  if (!currentSlideData) {
    if (carouselControls) {
      carouselControls.style.display = 'none';
    }
    return;
  }
  
  const isScrollableGallery = currentSlideData.type === 'scrollable-gallery' && currentSlideData.items;
  const hasMultipleSlides = slides.length > 1;
  const showControls = hasMultipleSlides || (isScrollableGallery && currentSlideData.items && currentSlideData.items.length > 2);
  
  if (!showControls) {
    if (carouselControls) {
      carouselControls.style.display = 'none';
    }
    return;
  }
  
  if (carouselControls) {
    carouselControls.style.display = 'flex';
  }
  
  // Calculate pagination
  let totalPages = slides.length;
  let currentPage = currentSlide + 1;
  
  if (isScrollableGallery && currentSlideData.items) {
    totalPages = Math.max(1, currentSlideData.items.length - 1);
    currentPage = scrollPosition + 1;
  }
  
  // Update pagination dots
  paginationDots.innerHTML = Array.from({ length: totalPages }).map((_, index) => `
    <div class="pagination-dot ${(isScrollableGallery ? scrollPosition : currentSlide) === index ? 'active' : 'inactive'}" 
         onclick="goToPage(${index})">
    </div>
  `).join('');
  
  // Update pagination text
  paginationText.textContent = `${currentPage} / ${totalPages}`;
  
  // Update navigation buttons
  const isPrevDisabled = isScrollableGallery ? scrollPosition === 0 : currentSlide === 0;
  const isNextDisabled = isScrollableGallery && currentSlideData.items
    ? scrollPosition >= currentSlideData.items.length - 2
    : currentSlide >= slides.length - 1;
  
  prevButton.disabled = isPrevDisabled;
  nextButton.disabled = isNextDisabled;
}

function goToPage(index) {
  const slides = carouselContent[currentSection] || [];
  const currentSlideData = slides[currentSlide];
  
  if (currentSlideData?.type === 'scrollable-gallery') {
    setScrollPosition(index);
  } else {
    goToSlide(index);
  }
}

function goToSlide(index) {
  const slides = carouselData[currentSection] || [];
  if (index >= 0 && index < slides.length) {
    currentSlide = index;
    scrollPosition = 0;
    renderCarousel();
  }
}

function goToSlideWithAnimation(index, direction) {
  const slides = carouselData[currentSection] || [];
  if (index >= 0 && index < slides.length) {
    // Add animation class to current slide
    const currentSlideElement = carouselContent?.querySelector('.carousel-slide.active');
    if (currentSlideElement) {
      currentSlideElement.classList.remove('active');
      currentSlideElement.classList.add(direction === 'right' ? 'prev' : 'next');
    }
    
    // Update slide index
    currentSlide = index;
    scrollPosition = 0;
    
    // Render new slide with animation
    setTimeout(() => {
      renderCarousel();
      const newSlideElement = carouselContent?.querySelector('.carousel-slide.active');
      if (newSlideElement) {
        newSlideElement.classList.add(direction === 'right' ? 'slide-in-right' : 'slide-in-left');
      }
    }, 50);
  }
}

function setScrollPosition(position) {
  const slides = carouselData[currentSection] || [];
  const currentSlideData = slides[currentSlide];
  
  if (currentSlideData?.type === 'scrollable-gallery' && currentSlideData.items) {
    const maxScroll = Math.max(0, currentSlideData.items.length - 2);
    scrollPosition = Math.max(0, Math.min(position, maxScroll));
    renderCarousel();
  }
}

function nextSlide() {
  const slides = carouselData[currentSection] || [];
  const currentSlideData = slides[currentSlide];
  
  if (currentSlideData?.type === 'scrollable-gallery' && currentSlideData.items) {
    const maxScroll = Math.max(0, currentSlideData.items.length - 2);
    if (scrollPosition < maxScroll) {
      setScrollPosition(scrollPosition + 1);
    } else {
      goToSlideWithAnimation((currentSlide + 1) % slides.length, 'right');
    }
  } else {
    goToSlideWithAnimation((currentSlide + 1) % slides.length, 'right');
  }
}

function prevSlide() {
  const slides = carouselData[currentSection] || [];
  const currentSlideData = slides[currentSlide];
  
  if (currentSlideData?.type === 'scrollable-gallery' && scrollPosition > 0) {
    setScrollPosition(scrollPosition - 1);
  } else {
    const prevSlideIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlideWithAnimation(prevSlideIndex, 'left');
    const prevSlideData = slides[prevSlideIndex];
    if (prevSlideData?.type === 'scrollable-gallery' && prevSlideData.items) {
      setScrollPosition(Math.max(0, prevSlideData.items.length - 2));
    }
  }
}

// ===========================================
// Lightbox
// ===========================================
function updateAllImages() {
  allImages = getAllImages();
}

function openLightbox(imageUrl) {
  const index = allImages.findIndex(img => img.image === imageUrl);
  if (index !== -1) {
    lightboxIndex = index;
    lightboxOpen = true;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  lightboxOpen = false;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function nextLightboxImage() {
  if (lightboxIndex < allImages.length - 1) {
    lightboxIndex++;
    updateLightbox();
  }
}

function prevLightboxImage() {
  if (lightboxIndex > 0) {
    lightboxIndex--;
    updateLightbox();
  }
}

function updateLightbox() {
  if (allImages.length === 0) return;
  
  const currentImage = allImages[lightboxIndex];
  lightboxImage.src = currentImage.image;
  lightboxImage.alt = currentImage.title;
  lightboxTitle.textContent = currentImage.title;
  lightboxPagination.textContent = `${lightboxIndex + 1} / ${allImages.length}`;
  
  // Update navigation buttons
  lightboxPrev.style.display = lightboxIndex > 0 ? 'flex' : 'none';
  lightboxNext.style.display = lightboxIndex < allImages.length - 1 ? 'flex' : 'none';
}

// ===========================================
// Event Listeners
// ===========================================
function setupEventListeners() {
  // Carousel navigation
  prevButton.addEventListener('click', prevSlide);
  nextButton.addEventListener('click', nextSlide);
  
  // Lightbox
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevLightboxImage);
  lightboxNext.addEventListener('click', nextLightboxImage);
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightboxOpen) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    }
  });
}

// ===========================================
// Initialization
// ===========================================
function init() {
  console.log('Initializing application...');
  console.log('Sections:', sections);
  console.log('Current section:', currentSection);
  
  renderAccordionNavigation();
  renderCarousel();
  updateProgressBar();
  updateAllImages();
  setupEventListeners();
  
  console.log('Application initialized successfully');
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
