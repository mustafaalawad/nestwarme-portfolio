import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface ProgressBarProps {
  value: number;
  total: number;
  sections: { id: string; title: string }[];
}

export function ProgressBar({ value, total, sections }: ProgressBarProps) {
  const percentage = (value / total) * 100;
  const currentActiveIndex = value - 1; // 0-based index of the current active section
  
  return (
    <div className="relative pt-1" style={{ marginBottom: 'var(--spacing-m)' }}>
      <div className="relative">
        <div 
          className="overflow-hidden flex"
          style={{
            height: '6px',
            borderRadius: 'var(--corner-round)',
            backgroundColor: 'var(--bg-neutral)'
          }}
        >
          <div 
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ease-in-out"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: 'var(--bg-brand-primary)'
            }}
          />
        </div>
        
        {/* Circles positioned in the middle of the line */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
          <TooltipProvider delayDuration={200}>
            {Array.from({ length: total }).map((_, index) => {
              const isActive = index === currentActiveIndex;
              
              return (
                <Tooltip key={index} open={isActive ? true : undefined}>
                  <TooltipTrigger asChild>
                    <div className="pointer-events-auto">
                      <span
                        className="block rounded-full transition-all duration-300 cursor-pointer hover:scale-125"
                        style={{
                          width: 'var(--size-component-xxsmall)',
                          height: 'var(--size-component-xxsmall)',
                          backgroundColor: index < value 
                            ? 'var(--bg-brand-primary)' 
                            : 'var(--bg-neutral-hover)'
                        }}
                      />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent 
                    side="top"
                    align={index === 0 ? "start" : "center"}
                    className="relative [&>span]:hidden"
                    style={{
                      backgroundColor: 'var(--popover)',
                      color: 'var(--popover-foreground)',
                      borderRadius: 'var(--corner-s)',
                      padding: 'var(--spacing-xs) var(--spacing-s)',
                      marginBottom: 'var(--spacing-xs)',
                      border: 'none'
                    }}
                  >
                    <p style={{ margin: 0 }}>{sections[index]?.title || `Section ${index + 1}`}</p>
                    {/* Custom arrow that matches the tooltip background - positioned based on index */}
                    <div 
                      className={index === 0 ? "absolute left-4 -bottom-1" : "absolute left-1/2 -translate-x-1/2 -bottom-1"}
                      style={{
                        width: 0,
                        height: 0,
                        borderLeft: '4px solid transparent',
                        borderRight: '4px solid transparent',
                        borderTop: '4px solid var(--popover)'
                      }}
                    />
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
