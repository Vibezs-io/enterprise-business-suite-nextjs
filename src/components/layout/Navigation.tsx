'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h2 className="text-lg font-semibold text-gray-900">
                Platform Dashboard
              </h2>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              🔔 Notifications
            </Button>
            <Button variant="outline" size="sm">
              👤 Profile
            </Button>
            <Link href="/">
              <Button size="sm">
                🏠 Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}