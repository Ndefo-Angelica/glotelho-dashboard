import React from 'react';
import { Button } from '../ui/button';
import { X } from 'lucide-react';
import { cn } from '../ui/utils';

interface ToggleableSidebarProps {
  children: React.ReactNode;
  side?: 'left' | 'right';
  isOpen: boolean;
  toggleSidebar: () => void;
  className?: string;
}

export function ToggleableSidebar({
  children,
  side = 'left',
  isOpen,
  toggleSidebar,
  className,
}: ToggleableSidebarProps) {
  return (
    <>
      {/* Sidebar Container */}
      <div
        className={cn(
          'fixed top-0 bottom-0 w-72 border-r border-gray-200 shadow-lg transition-transform duration-300 ease-in-out z-[1000]',
          side === 'left' ? 'left-0' : 'right-0 border-l',
          !isOpen ? '-translate-x-full' : 'translate-x-0',
          'bg-[#000A2B] border-t border-b border-t-white/20 border-b-white/20', // Added for debugging
          className
        )}
        style={{ height: '100vh', minHeight: '-webkit-fill-available' }}
      >
        {/* Close Button Inside Sidebar */}
        <div className="absolute top-4 right-4 z-[1001]">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="h-8 w-8 p-0 text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Sidebar Content */}
        <div className="h-full overflow-y-auto">{children}</div>
      </div>
    </>
  );
}