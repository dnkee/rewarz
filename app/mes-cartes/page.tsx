
'use client';

import Link from 'next/link';
import BottomNavigation from '@/components/BottomNavigation';
import { useState } from 'react';

export default function MesCartes() {
  const [sortBy, setSortBy] = useState('prochaine');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const cartes = [
    {
      id: 1,
      name: "Salon Belle Coupe",
      category: "Coiffeur",
      points: 75,
      maxPoints: 100,
      logo: "https://readdy.ai/api/search-image?query=Professional%20hair%20salon%20storefront%20with%20modern%20glass%20windows%2C%20elegant%20hairdressing%20salon%20exterior%2C%20contemporary%20beauty%20salon%20facade%20with%20warm%20lighting%2C%20stylish%20salon%20entrance%20with%20professional%20signage&width=60&height=60&seq=301&orientation=squarish",
      nextReward: "Coupe gratuite",
      pointsToNext: 25,
      distance: "0.3 km",
      rating: 4.8,
      memberSince: "Membre depuis Mars 2024",
      cardNumber: "BC-7542"
    },
    {
      id: 2,
      name: "Restaurant Le Gourmet",
      category: "Restaurant", 
      points: 45,
      maxPoints: 80,
      logo: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20storefront%2C%20traditional%20bistro%20facade%20with%20outdoor%20seating%2C%20sophisticated%20dining%20establishment%20exterior%2C%20classic%20Parisian%20restaurant%20entrance%20with%20warm%20ambiance&width=60&height=60&seq=302&orientation=squarish",
      nextReward: "Dessert offert",
      pointsToNext: 35,
      distance: "0.8 km",
      rating: 4.6,
      memberSince: "Membre depuis Janvier 2024",
      cardNumber: "RG-3891"
    },
    {
      id: 3,
      name: "Esthétique Zen",
      category: "Institut de beauté",
      points: 20,
      maxPoints: 60,
      logo: "https://readdy.ai/api/search-image?query=Modern%20spa%20and%20beauty%20salon%20exterior%2C%20zen%20wellness%20center%20facade%2C%20peaceful%20beauty%20institute%20storefront%20with%20natural%20elements%2C%20serene%20spa%20entrance%20with%20calming%20design&width=60&height=60&seq=303&orientation=squarish",
      nextReward: "Soin visage -50%",
      pointsToNext: 40,
      distance: "1.2 km",
      rating: 4.9,
      memberSince: "Membre depuis Novembre 2024",
      cardNumber: "EZ-1205"
    },
    {
      id: 4,
      name: "Fitness Plus",
      category: "Salle de sport",
      points: 120,
      maxPoints: 150,
      logo: "https://readdy.ai/api/search-image?query=Modern%20fitness%20gym%20exterior%2C%20contemporary%20sports%20facility%20facade%2C%20professional%20fitness%20center%20storefront%20with%20large%20windows%2C%20athletic%20training%20facility%20entrance&width=60&height=60&seq=304&orientation=squarish",
      nextReward: "Séance coaching",
      pointsToNext: 30,
      distance: "1.5 km",
      rating: 4.5,
      memberSince: "Membre depuis Février 2024",
      cardNumber: "FP-9876"
    }
  ];

  const sortOptions = [
    { value: 'prochaine', label: 'Prochaine récompense', icon: 'ri-gift-line' },
    { value: 'points', label: 'Plus de points', icon: 'ri-trophy-line' },
    { value: 'categorie', label: 'Catégorie', icon: 'ri-grid-line' },
    { value: 'nom', label: 'Nom A-Z', icon: 'ri-sort-alphabet-asc' }
  ];

  const getSortedCartes = () => {
    switch (sortBy) {
      case 'prochaine':
        return [...cartes].sort((a, b) => a.pointsToNext - b.pointsToNext);
      case 'points':
        return [...cartes].sort((a, b) => b.points - a.points);
      case 'categorie':
        return [...cartes].sort((a, b) => a.category.localeCompare(b.category));
      case 'nom':
        return [...cartes].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return cartes;
    }
  };

  const getCurrentSortLabel = () => {
    return sortOptions.find(option => option.value === sortBy)?.label || 'Trier par';
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pb-20">
        {/* Header */}
        <div className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-gray-100">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                  <i className="ri-wallet-3-fill text-white text-sm"></i>
                </div>
                <div className="font-['Pacifico'] text-xl text-indigo-600">Mes cartes</div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 bg-emerald-100 px-2 py-1 rounded-full">
                  <i className="ri-trophy-line text-emerald-600 text-xs"></i>
                  <span className="text-emerald-700 font-bold text-xs">{cartes.length}</span>
                </div>
                <Link href="/profile">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-sm">
                    <i className="ri-user-line text-indigo-600 text-sm"></i>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-20">
          {/* Sort Options */}
          <div className="mx-4 mb-4">
            <div className="relative">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="w-full bg-white/80 backdrop-blur-sm rounded-xl p-3 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                    <i className="ri-sort-desc text-indigo-600 text-xs"></i>
                  </div>
                  <span className="font-medium text-gray-900 text-sm">{getCurrentSortLabel()}</span>
                </div>
                <i className={`ri-arrow-down-s-line text-gray-400 transition-transform text-sm ${showSortMenu ? 'rotate-180' : ''}`}></i>
              </button>

              {showSortMenu && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-gray-100 py-1 z-40">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setShowSortMenu(false);
                      }}
                      className={`w-full px-3 py-2 flex items-center space-x-2 hover:bg-gray-50 transition-colors ${
                        sortBy === option.value ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                        sortBy === option.value ? 'bg-indigo-100' : 'bg-gray-100'
                      }`}>
                        <i className={`${option.icon} text-xs ${sortBy === option.value ? 'text-indigo-600' : 'text-gray-500'}`}></i>
                      </div>
                      <span className="font-medium text-sm">{option.label}</span>
                      {sortBy === option.value && (
                        <i className="ri-check-line text-indigo-600 ml-auto text-sm"></i>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Cartes de fidélité */}
          <div className="mx-4 space-y-3">
            {getSortedCartes().map((card) => (
              <Link key={card.id} href={`/commerce/${card.id}`}>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:scale-[1.01] transition-all duration-200">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-gray-100">
                        <img 
                          src={card.logo} 
                          alt={card.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm">{card.name}</h3>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{card.category}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-indigo-600">{card.points}</div>
                      <div className="text-xs text-gray-500">points</div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Progression</span>
                      <span className="text-xs text-gray-500">{card.points} / {card.maxPoints}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
                        style={{ width: `${(card.points / card.maxPoints) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Prochaine récompense */}
                  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-3 border border-orange-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center">
                          <i className="ri-gift-line text-orange-600 text-xs"></i>
                        </div>
                        <div>
                          <div className="text-xs text-orange-800 font-semibold">{card.nextReward}</div>
                          <div className="text-xs text-orange-600">Dans {card.pointsToNext} points</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <i className="ri-star-fill text-yellow-400"></i>
                          <span>{card.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <i className="ri-map-pin-line"></i>
                          <span>{card.distance}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Add Card Button */}
          <div className="mx-4 mt-6 mb-8">
            <Link href="/">
              <div className="border-2 border-dashed border-indigo-300 rounded-2xl py-6 flex flex-col items-center justify-center space-y-3 hover:border-indigo-400 hover:bg-indigo-50 transition-colors bg-white/50 backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center shadow-sm">
                  <i className="ri-add-line text-indigo-600 text-xl"></i>
                </div>
                <div className="text-center">
                  <div className="text-indigo-600 font-bold text-sm mb-1">Ajouter une nouvelle carte</div>
                  <div className="text-gray-500 text-xs">Découvrez de nouveaux partenaires fidélité</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
