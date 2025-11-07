
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNavigation() {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/',
      icon: 'ri-home-line',
      activeIcon: 'ri-home-fill'
    },
    {
      href: '/rechercher',
      icon: 'ri-search-line',
      activeIcon: 'ri-search-fill'
    },
    {
      href: '/qr-code',
      icon: 'ri-qr-scan-line',
      activeIcon: 'ri-qr-scan-fill',
      isCenter: true
    },
    {
      href: '/mes-cartes',
      icon: 'ri-wallet-3-line',
      activeIcon: 'ri-wallet-3-fill'
    },
    {
      href: '/profile',
      icon: 'ri-user-line',
      activeIcon: 'ri-user-fill'
    }
  ];

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100">
        <div className="grid grid-cols-5 h-16 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center justify-center h-full transition-all duration-300 ${
                  isActive 
                    ? 'text-indigo-600 transform scale-105' 
                    : 'text-gray-400 hover:text-indigo-500'
                }`}>
                  {item.isCenter ? (
                    <div className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300 transform ${
                      isActive 
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 scale-110' 
                        : 'bg-gradient-to-br from-indigo-600 to-purple-700 shadow-md shadow-indigo-500/20 hover:scale-105'
                    }`}>
                      <i className={`${isActive ? item.activeIcon : item.icon} text-xl text-white`}></i>
                    </div>
                  ) : (
                    <div className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-indigo-100 shadow-sm' 
                        : 'hover:bg-gray-100'
                    }`}>
                      <i className={`${isActive ? item.activeIcon : item.icon} text-xl`}></i>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
