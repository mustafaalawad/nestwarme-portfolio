import React, { useState } from 'react';
import { ProgressBar } from './components/ProgressBar';
import { AccordionNavigation, Section } from './components/AccordionNavigation';
import { CarouselDisplay, CarouselSlide } from './components/CarouselDisplay';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Button } from './components/ui/button';
import { Info, ExternalLink } from 'lucide-react';


const sections: Section[] = [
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

const carouselContent: Record<string, CarouselSlide[]> = {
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
      type: 'scrollable-gallery',
      items: [
        {
          title: 'System Creation Overview',
          image: 'https://alawad.ch/wp-content/uploads/2025/10/System_Creation_Overview.png',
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

export default function App() {
  const [currentSection, setCurrentSection] = useState(sections[0].id);

  const handleSectionChange = (sectionId: string) => {
    setCurrentSection(sectionId);
  };

  const currentIndex = sections.findIndex(s => s.id === currentSection);
  const currentCarouselSlides = carouselContent[currentSection] || [];

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: 'var(--bg-surface-secondary)' }}>
      <main className="flex-grow w-full max-w-screen-2xl mx-auto" style={{ padding: 'var(--spacing-l)' }}>
        {/* Hero Title - Matching Figma Specs */}
        <div 
          className="flex flex-col justify-center items-start"
          style={{ 
            padding: 'var(--spacing-xl)',
            gap: '8px',
            marginBottom: 'var(--spacing-xl)'
          }}
        >
          <div className="flex items-center" style={{ gap: '8px' }}>
            <h1
              style={{
                color: '#202020',
                fontFamily: 'var(--font-snicker)',
                fontSize: '48px',
                fontWeight: 'var(--font-weight-bold)',
                lineHeight: '56px',
                letterSpacing: '-0.96px',
                margin: 0
              }}
            >
              From Warm Identity to Digital Experience.
            </h1>
          </div>
          <h1
            style={{
              color: '#202020',
              fontFamily: 'var(--font-snicker)',
              fontSize: '48px',
              fontWeight: 'var(--font-weight-bold)',
              lineHeight: '56px',
              letterSpacing: '-0.96px',
              margin: 0
            }}
          >
            Discover the Nestwärme Story
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 'var(--spacing-xxl)' }}>
          {/* Left column - 30% (4 out of 12 columns) */}
          <div className="lg:col-span-4">
            <div className="mb-8 sticky" style={{ top: 'var(--spacing-l)' }}>
              <ProgressBar 
                value={currentIndex + 1} 
                total={sections.length}
                sections={sections}
              />
              <AccordionNavigation
                sections={sections}
                currentSection={currentSection}
                onSectionChange={handleSectionChange}
              />
            </div>
          </div>

          {/* Right column - 70% (8 out of 12 columns) */}
          <div className="lg:col-span-8 flex items-center justify-center min-h-[500px] lg:min-h-full">
            <CarouselDisplay slides={currentCarouselSlides} />
          </div>
        </div>

        {/* Alert at the bottom - Matching Figma Design */}
        <div 
          className="inline-flex flex-col justify-start items-start"
          style={{ 
            alignSelf: 'stretch',
            paddingLeft: 'var(--spacing-l)',
            paddingRight: 'var(--spacing-l)',
            gap: 'var(--spacing-xs)',
            marginTop: 'var(--spacing-section-s)'
          }}
        >
          <div 
            className="inline-flex justify-start items-center"
            style={{ 
              padding: 'var(--spacing-m)',
              background: 'linear-gradient(0deg, rgba(0, 143, 245, 0.10) 0%, rgba(0, 143, 245, 0.10) 100%), white',
              borderRadius: 'var(--corner-m)',
              outline: '1px solid var(--solid-blue-900)',
              outlineOffset: '-1px',
              gap: 'var(--spacing-l)'
            }}
          >
            {/* Content Column */}
            <div 
              className="inline-flex flex-col justify-start items-start"
              style={{ gap: 'var(--spacing-xs)' }}
            >
              {/* Header: Icon + Title */}
              <div 
                className="inline-flex items-center"
                style={{ 
                  alignSelf: 'stretch',
                  height: 'var(--size-icon-base)',
                  gap: 'var(--spacing-xs)'
                }}
              >
                <Info 
                  style={{ 
                    width: 'var(--size-icon-base)', 
                    height: 'var(--size-icon-base)',
                    color: 'var(--solid-blue-900)',
                    flexShrink: 0
                  }} 
                />
                <h3
                  style={{ 
                    position: 'relative',
                    color: 'var(--text-default)',
                    fontFamily: 'var(--font-inter)',
                    fontSize: 'var(--font-size-400)',
                    fontWeight: 'var(--font-weight-bold)',
                    lineHeight: 'var(--line-height-m)',
                    margin: 0
                  }}
                >
                  Explore the Live Website
                </h3>
              </div>
              
              {/* Description with left padding */}
              <div 
                className="inline-flex justify-center items-center"
                style={{ 
                  width: '682px',
                  paddingLeft: 'var(--spacing-xl)',
                  gap: 'var(--spacing-xs)'
                }}
              >
                <p 
                  style={{ 
                    flex: '1 1 0',
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-inter)',
                    fontSize: 'var(--font-size-300)',
                    fontWeight: 'var(--font-weight-regular)',
                    lineHeight: 'var(--line-height-m)',
                    margin: 0
                  }}
                >
                  Curious to see how it all comes together? Explore the live Nestwärme website and experience the full system in action — from registration to design details.
                </p>
              </div>
            </div>
            
            {/* Button - Matching Figma Specs */}
            <button
              className="inline-flex justify-center items-center"
              style={{ 
                height: 'var(--size-component-small)',
                minWidth: '115px',
                padding: '0 var(--spacing-xs)',
                gap: 'var(--spacing-xxs)',
                flexShrink: 0,
                borderRadius: 'var(--corner-m)',
                background: 'var(--solid-blue-900)',
                overflow: 'hidden',
                color: 'var(--text-inverse)',
                fontFamily: 'var(--font-inter)',
                fontSize: 'var(--font-size-200)',
                fontWeight: 'var(--font-weight-regular)',
                lineHeight: 'var(--line-height-xs)',
                border: 'none',
                cursor: 'pointer'
              }}
              onClick={() => window.open('https://nest-waerme.ch', '_blank')}
            >
              Visit Website
              <ExternalLink style={{ width: 'var(--size-icon-small)', height: 'var(--size-icon-small)' }} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
