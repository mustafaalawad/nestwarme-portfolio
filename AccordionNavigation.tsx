import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export interface Section {
  id: string;
  title: string;
  description: string;
}

interface AccordionNavigationProps {
  sections: Section[];
  currentSection: string;
  onSectionChange: (sectionId: string) => void;
}

export function AccordionNavigation({
  sections,
  currentSection,
  onSectionChange,
}: AccordionNavigationProps) {
  const detailsRefs = useRef<(HTMLDetailsElement | null)[]>([]);

  useEffect(() => {
    // Open the current section and close others
    detailsRefs.current.forEach((details, index) => {
      if (details) {
        if (sections[index].id === currentSection) {
          details.open = true;
        } else {
          details.open = false;
        }
      }
    });
  }, [currentSection, sections]);

  const handleToggle = (sectionId: string, index: number) => {
    onSectionChange(sectionId);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xxxs)' }}>
      {sections.map((section, index) => (
        <React.Fragment key={section.id}>
          <details
            ref={(el) => (detailsRefs.current[index] = el)}
            className="group"
            open={section.id === currentSection}
          >
            <summary
              className="flex items-center justify-between cursor-pointer list-none transition-all duration-300"
              style={{
                padding: 'var(--spacing-m)',
                backgroundColor: section.id === currentSection 
                  ? 'var(--bg-surface-selected)' 
                  : 'transparent',
                borderRadius: 'var(--corner-ring)'
              }}
              onClick={(e) => {
                e.preventDefault();
                handleToggle(section.id, index);
              }}
            >
              <h2 style={{ color: 'var(--text-default)' }}>
                {section.title}
              </h2>
              <ChevronDown
                className="transition-transform duration-300 group-open:rotate-180"
                style={{ 
                  width: 'var(--size-icon-base)',
                  height: 'var(--size-icon-base)',
                  color: 'var(--icon-secondary)' 
                }}
              />
            </summary>
            <div 
              className="transition-all duration-500 ease-in-out"
              style={{
                padding: 'var(--spacing-m)',
                color: 'var(--text-secondary)'
              }}
            >
              <p>{section.description}</p>
            </div>
          </details>
          {index < sections.length - 1 && (
            <div 
              style={{
                marginTop: 'var(--spacing-xxxs)',
                marginBottom: 'var(--spacing-xxxs)',
                marginLeft: 'var(--spacing-m)',
                marginRight: 'var(--spacing-m)',
                borderTop: '1px solid var(--border-subtle)'
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
