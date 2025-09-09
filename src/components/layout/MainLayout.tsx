'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Navigation } from './Navigation';

interface MainLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export function MainLayout({ children, showSidebar = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {showSidebar ? (
        <div className="flex">
          <Sidebar />
          <div className="flex-1">
            <Navigation />
            <main className="p-6">
              {children}
            </main>
          </div>
        </div>
      ) : (
        <div>
          <Navigation />
          <main className="p-6">
            {children}
          </main>
        </div>
      )}
    </div>
  );
}