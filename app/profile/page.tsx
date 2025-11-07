
'use client';

import Link from 'next/link';
import BottomNavigation from '@/components/BottomNavigation';
import { useState } from 'react';

export default function Profile() {
  const [showNotifications, setShowNotifications] = useState(true);
  const [showPromotions, setShowPromotions] = useState(true);

  const userStats = {
    totalPoints: 340,
    totalRewards: 12,
    activeCards: 4,
    level: "Gold"
  };

  const recentActivity = [
    {
      id: 1,
      type: 'points',
      commerce: 'Salon Belle Coupe',
      points: 15,
      date: 'Aujourd\'hui',
      icon: 'ri-add-circle-line',
      color: 'text-emerald-600'
    },
    {
      id: 2,
      type: 'reward',
      commerce: 'Café des Arts',
      reward: 'Café offert',
      date: 'Hier',
      icon: 'ri-gift-line',
      color: 'text-purple-600'
    },
    {
      id: 3,
      type: 'points',
      commerce: 'Restaurant Le Gourmet',
      points: 25,
      date: 'Il y a 2 jours',
      icon: 'ri-add-circle-line',
      color: 'text-emerald-600'
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pb-20">
        {/* Header Rewarz Style */}
        <div className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-gray-100">
          <div className="px-4 py-4">
            {/* Top Row - Location */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <i className="ri-map-pin-line text-indigo-600 text-lg"></i>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Fidélité active</div>
                  <div className="text-sm font-semibold text-gray-900">25 Rue de Vaugirard, Paris</div>
                </div>
                <i className="ri-arrow-down-s-line text-gray-400"></i>
              </div>
              <Link href="/qr-code">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-sm">
                  <i className="ri-qr-scan-line text-indigo-600 text-lg"></i>
                </div>
              </Link>
            </div>
            
            {/* Bottom Row - Logo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="ri-user-fill text-white text-lg"></i>
                </div>
                <div className="font-['Pacifico'] text-2xl text-indigo-600">Mon profil</div>
              </div>
              <div className="flex items-center space-x-2 bg-yellow-100 px-3 py-1.5 rounded-full">
                <i className="ri-vip-crown-line text-yellow-600 text-sm"></i>
                <span className="text-yellow-700 font-bold text-sm">{userStats.level}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-28">
          {/* Profile Card */}
          <div className="mx-4 mb-8">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 overflow-hidden shadow-xl">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 right-4 w-24 h-24 bg-white rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-white rounded-full"></div>
              </div>
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                    <i className="ri-user-fill text-white text-2xl"></i>
                  </div>
                  <div>
                    <h2 className="text-white text-xl font-bold">Marie Dubois</h2>
                    <p className="text-white/90 text-sm">Membre depuis janvier 2024</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-20 rounded-2xl p-3">
                    <div className="text-white text-2xl font-bold">{userStats.totalPoints}</div>
                    <div className="text-white/90 text-xs">Points totaux</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-2xl p-3">
                    <div className="text-white text-2xl font-bold">{userStats.totalRewards}</div>
                    <div className="text-white/90 text-xs">Récompenses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mx-4 mb-8">
            <div className="grid grid-cols-2 gap-4">
              <Link href="/mes-cartes">
                <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                    <i className="ri-wallet-3-line text-white text-xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{userStats.activeCards} cartes</h4>
                  <p className="text-gray-500 text-sm">Cartes actives</p>
                </div>
              </Link>
              
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <i className="ri-vip-crown-line text-white text-xl"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-1">Niveau {userStats.level}</h4>
                <p className="text-gray-500 text-sm">Statut fidélité</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900">Activité récente</h3>
              <span className="text-indigo-600 font-semibold text-sm">Voir tout</span>
            </div>
            <div className="px-4">
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="bg-white rounded-2xl p-4 shadow-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <i className={`${activity.icon} ${activity.color} text-lg`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-gray-900 text-sm">{activity.commerce}</h4>
                          <span className="text-xs text-gray-500">{activity.date}</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {activity.type === 'points' 
                            ? `+${activity.points} points gagnés`
                            : `Récompense utilisée: ${activity.reward}`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900">Paramètres</h3>
            </div>
            <div className="px-4">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <i className="ri-notification-line text-blue-600"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Notifications</h4>
                        <p className="text-sm text-gray-500">Alertes et rappels</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowNotifications(!showNotifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        showNotifications ? 'bg-indigo-600' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                        showNotifications ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                </div>
                
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                        <i className="ri-mail-line text-purple-600"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Promotions</h4>
                        <p className="text-sm text-gray-500">Offres spéciales</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowPromotions(!showPromotions)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        showPromotions ? 'bg-indigo-600' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                        showPromotions ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                </div>
                
                <Link href="/profile/edit">
                  <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <i className="ri-edit-line text-green-600"></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">Modifier le profil</h4>
                        <p className="text-sm text-gray-500">Informations personnelles</p>
                      </div>
                      <i className="ri-arrow-right-s-line text-gray-400"></i>
                    </div>
                  </div>
                </Link>
                
                <div className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                      <i className="ri-logout-box-line text-red-600"></i>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">Déconnexion</h4>
                      <p className="text-sm text-gray-500">Se déconnecter de l'app</p>
                    </div>
                    <i className="ri-arrow-right-s-line text-gray-400"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
