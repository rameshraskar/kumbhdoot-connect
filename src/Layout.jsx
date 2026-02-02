import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Home, Droplets, MapPin, Bell, User
} from 'lucide-react';

const NAV_ITEMS = [
  { icon: Home, label: 'होम', page: 'Home' },
  { icon: Droplets, label: 'स्नान', page: 'HolyDip' },
  { icon: MapPin, label: 'नक्शा', page: 'Map' },
  { icon: Bell, label: 'सूचनाएं', page: 'Alerts' },
  { icon: User, label: 'प्रोफाइल', page: 'Registration' },
];

export default function Layout({ children, currentPageName }) {
  const hideNavPages = ['VoiceAssistant', 'Registration'];
  const showNav = !hideNavPages.includes(currentPageName);

  return (
    <div className="min-h-screen bg-gray-50">
      {children}
      
      {showNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
          <div className="max-w-lg mx-auto flex items-center justify-around">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPageName === item.page || 
                (item.page === 'Home' && currentPageName === 'Home');
              
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  className={`flex flex-col items-center py-1 px-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'text-orange-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                  <span className="text-xs mt-1">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}