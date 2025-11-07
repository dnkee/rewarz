
'use client';

import Link from 'next/link';
import BottomNavigation from '@/components/BottomNavigation';
import { useState } from 'react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    { 
      id: 'coiffeur', 
      name: 'Coiffeur', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20hair%20salon%20scissors%20and%20comb%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=401&orientation=squarish',
      color: 'from-pink-500 to-rose-600'
    },
    { 
      id: 'restaurant', 
      name: 'Restaurant', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20restaurant%20plate%20with%20fork%20and%20knife%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=402&orientation=squarish',
      color: 'from-red-500 to-orange-600'
    },
    { 
      id: 'cafe', 
      name: 'Café', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20coffee%20cup%20with%20steam%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=403&orientation=squarish',
      color: 'from-amber-500 to-orange-600'
    },
    { 
      id: 'beaute', 
      name: 'Beauté', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20beauty%20makeup%20brush%20and%20lipstick%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=404&orientation=squarish',
      color: 'from-purple-500 to-pink-600'
    },
    { 
      id: 'sport', 
      name: 'Sport', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20dumbbell%20and%20fitness%20equipment%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=405&orientation=squarish',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      id: 'shopping', 
      name: 'Shopping', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20shopping%20bag%20with%20gift%20box%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=406&orientation=squarish',
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  const favoriteCommerces = [
    {
      id: 1,
      name: "Salon Belle Coupe",
      category: "Coiffeur",
      image: "https://readdy.ai/api/search-image?query=Modern%20luxurious%20hair%20salon%20interior%2C%20professional%20hairdressing%20station%20with%20elegant%20mirrors%20and%20styling%20chairs%2C%20warm%20ambient%20lighting%2C%20contemporary%20beauty%20salon%20atmosphere%2C%20sophisticated%20hairdresser%20workspace%20with%20premium%20equipment&width=280&height=160&seq=501&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Professional%20hair%20salon%20storefront%20with%20modern%20glass%20windows%2C%20elegant%20hairdressing%20salon%20exterior%2C%20contemporary%20beauty%20salon%20facade%20with%20warm%20lighting%2C%20stylish%20salon%20entrance%20with%20professional%20signage&width=40&height=40&seq=502&orientation=squarish",
      points: 75,
      maxPoints: 100,
      nextReward: "Coupe gratuite",
      distance: "0.3 km",
      rating: 4.8,
      isSubscribed: true
    },
    {
      id: 2,
      name: "Restaurant Le Gourmet",
      category: "Restaurant",
      image: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20interior%2C%20sophisticated%20dining%20room%20with%20white%20tablecloths%2C%20warm%20lighting%2C%20traditional%20French%20cuisine%20atmosphere%2C%20upscale%20bistro%20setting%20with%20wooden%20furniture%20and%20wine%20displays&width=280&height=160&seq=503&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20storefront%2C%20traditional%20bistro%20facade%20with%20outdoor%20seating%2C%20sophisticated%20dining%20establishment%20exterior%2C%20classic%20Parisian%20restaurant%20entrance%20with%20warm%20ambiance&width=40&height=40&seq=504&orientation=squarish",
      points: 45,
      maxPoints: 80,
      nextReward: "Dessert offert",
      distance: "0.8 km",
      rating: 4.6,
      isSubscribed: true
    }
  ];

  const popularCommerces = [
    {
      id: 3,
      name: "Esthétique Zen",
      category: "Institut de beauté",
      image: "https://readdy.ai/api/search-image?query=Serene%20spa%20treatment%20room%20interior%2C%20peaceful%20beauty%20salon%20with%20soft%20lighting%2C%20zen%20wellness%20atmosphere%2C%20relaxing%20massage%20and%20facial%20treatment%20space%20with%20natural%20elements%20and%20calming%20colors&width=280&height=160&seq=505&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Modern%20spa%20and%20beauty%20salon%20exterior%2C%20zen%20wellness%20center%20facade%2C%20peaceful%20beauty%20institute%20storefront%20with%20natural%20elements%2C%20serene%20spa%20entrance%20with%20calming%20design&width=40&height=40&seq=506&orientation=squarish",
      points: 0,
      maxPoints: 60,
      nextReward: "Soin visage -50%",
      distance: "1.2 km",
      rating: 4.9,
      isPopular: true,
      loyaltyBonus: "Double points ce mois-ci"
    },
    {
      id: 4,
      name: "Café des Arts",
      category: "Café",
      image: "https://readdy.ai/api/search-image?query=Cozy%20artistic%20coffee%20shop%20interior%2C%20bohemian%20cafe%20atmosphere%20with%20artwork%20on%20walls%2C%20creative%20coffee%20house%20setting%20with%20vintage%20furniture%2C%20warm%20lighting%20and%20artistic%20decorations&width=280&height=160&seq=507&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Artistic%20coffee%20shop%20exterior%2C%20bohemian%20cafe%20storefront%20with%20creative%20decorations%2C%20cozy%20coffee%20house%20facade%20with%20artistic%20elements%2C%20charming%20neighborhood%20cafe%20entrance&width=40&height=40&seq=508&orientation=squarish",
      points: 0,
      maxPoints: 50,
      nextReward: "Café offert",
      distance: "0.5 km",
      rating: 4.7,
      isPopular: true,
      loyaltyBonus: "Parrainage : 20 points bonus"
    }
  ];

  const newPartners = [
    {
      id: 5,
      name: "Fitness Plus",
      category: "Salle de sport",
      image: "https://readdy.ai/api/search-image?query=Modern%20fitness%20gym%20interior%20with%20professional%20equipment%2C%20contemporary%20sports%20facility%20with%20cardio%20machines%20and%20weights%2C%20bright%20athletic%20training%20space%20with%20motivational%20atmosphere&width=280&height=160&seq=509&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Modern%20fitness%20gym%20exterior%2C%20contemporary%20sports%20facility%20facade%2C%20professional%20fitness%20center%20storefront%20with%20large%20windows%2C%20athletic%20training%20facility%20entrance&width=40&height=40&seq=510&orientation=squarish",
      points: 0,
      maxPoints: 150,
      nextReward: "Séance coaching",
      distance: "1.5 km",
      rating: 4.5,
      isNew: true,
      welcomeOffer: "50 points d'inscription offerts"
    },
    {
      id: 6,
      name: "Optique Vision",
      category: "Opticien",
      image: "https://readdy.ai/api/search-image?query=Modern%20optical%20store%20interior%20with%20elegant%20eyewear%20displays%2C%20contemporary%20optician%20shop%20with%20professional%20eye%20care%20equipment%2C%20sophisticated%20glasses%20boutique%20with%20clean%20design&width=280&height=160&seq=511&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Modern%20optical%20store%20exterior%2C%20contemporary%20eyewear%20shop%20facade%2C%20professional%20optician%20storefront%20with%20large%20windows%20displaying%20glasses%2C%20elegant%20vision%20care%20center%20entrance&width=40&height=40&seq=512&orientation=squarish",
      points: 0,
      maxPoints: 100,
      nextReward: "Nettoyage gratuit",
      distance: "0.9 km",
      rating: 4.4,
      isNew: true,
      welcomeOffer: "Première consultation gratuite"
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
              <Link href="/profile">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-sm">
                  <i className="ri-user-line text-indigo-600 text-lg"></i>
                </div>
              </Link>
            </div>
            
            {/* Bottom Row - Logo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="ri-gift-fill text-white text-lg"></i>
                </div>
                <div className="font-['Pacifico'] text-2xl text-indigo-600">Rewarz</div>
              </div>
              <div className="flex items-center space-x-2 bg-emerald-100 px-3 py-1.5 rounded-full">
                <i className="ri-trophy-line text-emerald-600 text-sm"></i>
                <span className="text-emerald-700 font-bold text-sm">2 cartes actives</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-28">
          {/* Promotional Banner */}
          <div className="mx-4 mb-8">
            <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 overflow-hidden shadow-xl">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 right-4 w-24 h-24 bg-white rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-white rounded-full"></div>
              </div>
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                    <i className="ri-scissors-cut-line text-white text-xl"></i>
                  </div>
                  <span className="text-white font-bold text-lg">Salon Belle Coupe</span>
                </div>
                <h2 className="text-white text-2xl font-bold mb-2">-30% sur toutes les coupes !</h2>
                <p className="text-white/90 text-sm mb-4">Offre exclusive pour les membres fidèles jusqu'au 31 décembre</p>
                <Link href="/commerce/1">
                  <button className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-bold hover:bg-gray-100 transition-colors shadow-lg">
                    Profiter de l'offre
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900">Catégories</h3>
              <Link href="/rechercher" className="text-indigo-600 font-semibold text-sm">Voir tout</Link>
            </div>
            <div className="px-4">
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Link key={category.id} href={`/rechercher?category=${category.id}`}>
                    <div className="flex-shrink-0 w-20 text-center group">
                      <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform duration-200 overflow-hidden`}>
                        <img 
                          src={category.icon} 
                          alt={category.name}
                          className="w-10 h-10 object-cover"
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">
                        {category.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Vos commerces fidélisés */}
          {favoriteCommerces.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between px-4 mb-4">
                <div className="flex items-center space-x-2">
                  <i className="ri-heart-fill text-red-500 text-xl"></i>
                  <h3 className="text-xl font-bold text-gray-900">Vos commerces fidélisés</h3>
                </div>
                <Link href="/mes-cartes" className="text-indigo-600 font-semibold text-sm">Voir tout</Link>
              </div>
              <div className="px-4">
                <div className="flex space-x-4 overflow-x-auto pb-2">
                  {favoriteCommerces.map((commerce) => (
                    <Link key={commerce.id} href={`/commerce/${commerce.id}`}>
                      <div className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                        <div className="relative h-32 overflow-hidden">
                          <img 
                            src={commerce.image} 
                            alt={commerce.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                          <div className="absolute top-3 left-3">
                            <div className="bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                              <i className="ri-check-line"></i>
                              <span>FIDÉLISÉ</span>
                            </div>
                          </div>
                          <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                            <i className="ri-star-fill text-yellow-400 text-xs"></i>
                            <span className="text-white text-xs font-medium">{commerce.rating}</span>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                              <img 
                                src={commerce.logo} 
                                alt={commerce.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-gray-900 text-sm truncate">{commerce.name}</h4>
                              <p className="text-gray-500 text-xs">{commerce.category} • {commerce.distance}</p>
                            </div>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-gray-600">Progression</span>
                              <span className="text-xs font-bold text-indigo-600">{commerce.points}/{commerce.maxPoints}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${(commerce.points / commerce.maxPoints) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xs text-emerald-600 font-bold">{commerce.nextReward}</div>
                              <div className="text-xs text-gray-500">Plus que {commerce.maxPoints - commerce.points} pts</div>
                            </div>
                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                              <i className="ri-arrow-right-s-line text-indigo-600"></i>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Populaires près de vous */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <div className="flex items-center space-x-2">
                <i className="ri-fire-line text-orange-500 text-xl"></i>
                <h3 className="text-xl font-bold text-gray-900">Populaires près de vous</h3>
              </div>
              <Link href="/rechercher" className="text-indigo-600 font-semibold text-sm">Voir tout</Link>
            </div>
            <div className="px-4">
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {popularCommerces.map((commerce) => (
                  <Link key={commerce.id} href={`/commerce/${commerce.id}`}>
                    <div className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                      <div className="relative h-32 overflow-hidden">
                        <img 
                          src={commerce.image} 
                          alt={commerce.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        <div className="absolute top-3 left-3">
                          <div className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                            <i className="ri-fire-fill"></i>
                            <span>POPULAIRE</span>
                          </div>
                        </div>
                        <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                          <i className="ri-star-fill text-yellow-400 text-xs"></i>
                          <span className="text-white text-xs font-medium">{commerce.rating}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                            <img 
                              src={commerce.logo} 
                              alt={commerce.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 text-sm truncate">{commerce.name}</h4>
                            <p className="text-gray-500 text-xs">{commerce.category} • {commerce.distance}</p>
                          </div>
                        </div>
                        
                        {/* Loyalty Bonus */}
                        <div className="mb-3 p-2 bg-orange-50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <i className="ri-gift-line text-orange-600 text-sm"></i>
                            <span className="text-orange-700 text-xs font-medium">{commerce.loyaltyBonus}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs text-emerald-600 font-bold">{commerce.nextReward}</div>
                            <div className="text-xs text-gray-500">{commerce.maxPoints} points max</div>
                          </div>
                          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors">
                            Découvrir
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Nouveaux partenaires */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <div className="flex items-center space-x-2">
                <i className="ri-sparkle-line text-emerald-500 text-xl"></i>
                <h3 className="text-xl font-bold text-gray-900">Nouveaux partenaires</h3>
              </div>
              <Link href="/rechercher" className="text-indigo-600 font-semibold text-sm">Voir tout</Link>
            </div>
            <div className="px-4">
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {newPartners.map((commerce) => (
                  <Link key={commerce.id} href={`/commerce/${commerce.id}`}>
                    <div className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                      <div className="relative h-32 overflow-hidden">
                        <img 
                          src={commerce.image} 
                          alt={commerce.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        <div className="absolute top-3 left-3">
                          <div className="bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                            <i className="ri-sparkle-fill"></i>
                            <span>NOUVEAU</span>
                          </div>
                        </div>
                        <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                          <i className="ri-star-fill text-yellow-400 text-xs"></i>
                          <span className="text-white text-xs font-medium">{commerce.rating}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                            <img 
                              src={commerce.logo} 
                              alt={commerce.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 text-sm truncate">{commerce.name}</h4>
                            <p className="text-gray-500 text-xs">{commerce.category} • {commerce.distance}</p>
                          </div>
                        </div>
                        
                        {/* Welcome Offer */}
                        <div className="mb-3 p-2 bg-emerald-50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <i className="ri-gift-2-line text-emerald-600 text-sm"></i>
                            <span className="text-emerald-700 text-xs font-medium">{commerce.welcomeOffer}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs text-emerald-600 font-bold">{commerce.nextReward}</div>
                            <div className="text-xs text-gray-500">{commerce.maxPoints} points max</div>
                          </div>
                          <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors">
                            Rejoindre
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mx-4 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Actions rapides</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/qr-code">
                <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                    <i className="ri-qr-scan-line text-white text-xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">Scanner QR</h4>
                  <p className="text-gray-500 text-sm">Cumulez vos points</p>
                </div>
              </Link>
              
              <Link href="/mes-cartes">
                <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                    <i className="ri-wallet-3-line text-white text-xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">Mes cartes</h4>
                  <p className="text-gray-500 text-sm">Gérez vos points</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
