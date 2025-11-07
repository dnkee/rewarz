
'use client';

import Link from 'next/link';
import { useState } from 'react';
import BottomNavigation from '@/components/BottomNavigation';

export default function Rechercher() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = [
    { 
      id: 'tous', 
      name: 'Tous', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20grid%20layout%20with%20colorful%20squares%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=801&orientation=squarish',
      color: 'from-gray-500 to-gray-600'
    },
    { 
      id: 'coiffeur', 
      name: 'Coiffeur', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20hair%20salon%20scissors%20and%20comb%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=802&orientation=squarish',
      color: 'from-pink-500 to-rose-600'
    },
    { 
      id: 'restaurant', 
      name: 'Restaurant', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20restaurant%20plate%20with%20fork%20and%20knife%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=803&orientation=squarish',
      color: 'from-red-500 to-orange-600'
    },
    { 
      id: 'cafe', 
      name: 'Café', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20coffee%20cup%20with%20steam%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=804&orientation=squarish',
      color: 'from-amber-500 to-orange-600'
    },
    { 
      id: 'beaute', 
      name: 'Beauté', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20beauty%20makeup%20brush%20and%20lipstick%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=805&orientation=squarish',
      color: 'from-purple-500 to-pink-600'
    },
    { 
      id: 'sport', 
      name: 'Sport', 
      icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20dumbbell%20and%20fitness%20equipment%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=60&height=60&seq=806&orientation=squarish',
      color: 'from-blue-500 to-indigo-600'
    }
  ];

  const commercesData = [
    {
      id: 1,
      name: "Salon Belle Coupe",
      category: "Coiffeur",
      description: "Salon de coiffure moderne et professionnel",
      image: "https://readdy.ai/api/search-image?query=Modern%20luxurious%20hair%20salon%20interior%2C%20professional%20hairdressing%20station%20with%20elegant%20mirrors%20and%20styling%20chairs%2C%20warm%20ambient%20lighting%2C%20contemporary%20beauty%20salon%20atmosphere%2C%20sophisticated%20hairdresser%20workspace%20with%20premium%20equipment&width=280&height=160&seq=901&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Professional%20hair%20salon%20storefront%20with%20modern%20glass%20windows%2C%20elegant%20hairdressing%20salon%20exterior%2C%20contemporary%20beauty%20salon%20facade%20with%20warm%20lighting%2C%20stylish%20salon%20entrance%20with%20professional%20signage&width=40&height=40&seq=902&orientation=squarish",
      distance: "0.3 km",
      rating: 4.8,
      points: 75,
      maxPoints: 100,
      nextReward: "Coupe gratuite",
      isSubscribed: true
    },
    {
      id: 2,
      name: "Restaurant Le Gourmet",
      category: "Restaurant",
      description: "Cuisine française traditionnelle et raffinée",
      image: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20interior%2C%20sophisticated%20dining%20room%20with%20white%20tablecloths%2C%20warm%20lighting%2C%20traditional%20French%20cuisine%20atmosphere%2C%20upscale%20bistro%20setting%20with%20wooden%20furniture%20and%20wine%20displays&width=280&height=160&seq=903&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20storefront%2C%20traditional%20bistro%20facade%20with%20outdoor%20seating%2C%20sophisticated%20dining%20establishment%20exterior%2C%20classic%20Parisian%20restaurant%20entrance%20with%20warm%20ambiance&width=40&height=40&seq=904&orientation=squarish",
      distance: "0.8 km",
      rating: 4.6,
      points: 45,
      maxPoints: 80,
      nextReward: "Dessert offert",
      isSubscribed: true
    },
    {
      id: 3,
      name: "Esthétique Zen",
      category: "Institut de beauté",
      description: "Soins du visage et bien-être relaxant",
      image: "https://readdy.ai/api/search-image?query=Serene%20spa%20treatment%20room%20interior%2C%20peaceful%20beauty%20salon%20with%20soft%20lighting%2C%20zen%20wellness%20atmosphere%2C%20relaxing%20massage%20and%20facial%20treatment%20space%20with%20natural%20elements%20and%20calming%20colors&width=280&height=160&seq=905&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Modern%20spa%20and%20beauty%20salon%20exterior%2C%20zen%20wellness%20center%20facade%2C%20peaceful%20beauty%20institute%20storefront%20with%20natural%20elements%2C%20serene%20spa%20entrance%20with%20calming%20design&width=40&height=40&seq=906&orientation=squarish",
      distance: "1.2 km",
      rating: 4.9,
      isPopular: true,
      loyaltyBonus: "Double points ce mois-ci"
    },
    {
      id: 4,
      name: "Café des Arts",
      category: "Café",
      description: "Café cosy avec ambiance artistique",
      image: "https://readdy.ai/api/search-image?query=Cozy%20artistic%20coffee%20shop%20interior%2C%20bohemian%20cafe%20atmosphere%20with%20artwork%20on%20walls%2C%20creative%20coffee%20house%20setting%20with%20vintage%20furniture%2C%20warm%20lighting%20and%20artistic%20decorations&width=280&height=160&seq=907&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Artistic%20coffee%20shop%20exterior%2C%20bohemian%20cafe%20storefront%20with%20creative%20decorations%2C%20cozy%20coffee%20house%20facade%20with%20artistic%20elements%2C%20charming%20neighborhood%20cafe%20entrance&width=40&height=40&seq=908&orientation=squarish",
      distance: "0.5 km",
      rating: 4.7,
      isPopular: true,
      loyaltyBonus: "Parrainage : 20 points bonus"
    },
    {
      id: 5,
      name: "Fitness Plus",
      category: "Salle de sport",
      description: "Équipements modernes et coaching personnalisé",
      image: "https://readdy.ai/api/search-image?query=Modern%20fitness%20gym%20interior%20with%20professional%20equipment%2C%20contemporary%20sports%20facility%20with%20cardio%20machines%20and%20weights%2C%20bright%20athletic%20training%20space%20with%20motivational%20atmosphere&width=280&height=160&seq=909&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Modern%20fitness%20gym%20exterior%2C%20contemporary%20sports%20facility%20facade%2C%20professional%20fitness%20center%20storefront%20with%20large%20windows%2C%20athletic%20training%20facility%20entrance&width=40&height=40&seq=910&orientation=squarish",
      distance: "1.5 km",
      rating: 4.5,
      isNew: true,
      welcomeOffer: "50 points d'inscription offerts"
    },
    {
      id: 6,
      name: "Boulangerie du Coin",
      category: "Boulangerie",
      description: "Pain frais et pâtisseries artisanales",
      image: "https://readdy.ai/api/search-image?query=Traditional%20French%20bakery%20interior%20with%20fresh%20bread%20displays%2C%20artisan%20pastry%20showcase%2C%20warm%20wooden%20shelves%20with%20baguettes%20and%20croissants%2C%20cozy%20neighborhood%20boulangerie%20atmosphere&width=280&height=160&seq=911&orientation=landscape",
      logo: "https://readdy.ai/api/search-image?query=Traditional%20bakery%20storefront%2C%20French%20boulangerie%20facade%20with%20bread%20displays%20in%20windows%2C%20artisan%20pastry%20shop%20exterior%2C%20neighborhood%20bakery%20entrance%20with%20warm%20lighting&width=40&height=40&seq=912&orientation=squarish",
      distance: "0.3 km",
      rating: 4.7,
      isNew: true,
      welcomeOffer: "Première consultation gratuite"
    }
  ];

  const filteredCommerces = commercesData.filter(commerce => {
    const matchesSearch = commerce.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         commerce.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         commerce.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'Tous' || commerce.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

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
                  <i className="ri-search-line text-white text-lg"></i>
                </div>
                <div className="font-['Pacifico'] text-2xl text-indigo-600">Rechercher</div>
              </div>
              <div className="flex items-center space-x-2 bg-emerald-100 px-3 py-1.5 rounded-full">
                <i className="ri-store-line text-emerald-600 text-sm"></i>
                <span className="text-emerald-700 font-bold text-sm">{filteredCommerces.length} commerces</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-28">
          {/* Search Bar */}
          <div className="mx-4 mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un commerce, une catégorie..."
                className="w-full bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 pl-4 pr-12 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-lg"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-indigo-100 rounded-xl flex items-center justify-center">
                <i className="ri-search-line text-indigo-600"></i>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900">Catégories</h3>
              <span className="text-indigo-600 font-semibold text-sm">Filtrer</span>
            </div>
            <div className="px-4">
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.name)}
                    className="flex-shrink-0 w-20 text-center group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${
                      selectedCategory === category.name ? category.color : 'from-gray-200 to-gray-300'
                    } rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform duration-200 overflow-hidden`}>
                      <img 
                        src={category.icon} 
                        alt={category.name}
                        className="w-10 h-10 object-cover"
                      />
                    </div>
                    <span className={`text-xs font-medium transition-colors ${
                      selectedCategory === category.name ? 'text-indigo-600' : 'text-gray-700'
                    }`}>
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredCommerces.length > 0 ? (
            <div className="mb-8">
              <div className="flex items-center justify-between px-4 mb-4">
                <h3 className="text-xl font-bold text-gray-900">Résultats</h3>
                <span className="text-indigo-600 font-semibold text-sm">{filteredCommerces.length} commerces</span>
              </div>
              <div className="px-4">
                <div className="space-y-4">
                  {filteredCommerces.map((commerce) => (
                    <Link key={commerce.id} href={`/commerce/${commerce.id}`}>
                      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                        <div className="relative h-32 overflow-hidden">
                          <img 
                            src={commerce.image} 
                            alt={commerce.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                          
                          {/* Status Badges */}
                          <div className="absolute top-3 left-3">
                            {commerce.isSubscribed && (
                              <div className="bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1 mb-2">
                                <i className="ri-check-line"></i>
                                <span>FIDÉLISÉ</span>
                              </div>
                            )}
                            {commerce.isPopular && (
                              <div className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1 mb-2">
                                <i className="ri-fire-fill"></i>
                                <span>POPULAIRE</span>
                              </div>
                            )}
                            {commerce.isNew && (
                              <div className="bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                                <i className="ri-sparkle-fill"></i>
                                <span>NOUVEAU</span>
                              </div>
                            )}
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
                          
                          <p className="text-sm text-gray-600 mb-3">{commerce.description}</p>
                          
                          {/* Special Offers */}
                          {commerce.loyaltyBonus && (
                            <div className="mb-3 p-2 bg-orange-50 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <i className="ri-gift-line text-orange-600 text-sm"></i>
                                <span className="text-orange-700 text-xs font-medium">{commerce.loyaltyBonus}</span>
                              </div>
                            </div>
                          )}
                          
                          {commerce.welcomeOffer && (
                            <div className="mb-3 p-2 bg-emerald-50 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <i className="ri-gift-2-line text-emerald-600 text-sm"></i>
                                <span className="text-emerald-700 text-xs font-medium">{commerce.welcomeOffer}</span>
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between">
                            {commerce.isSubscribed ? (
                              <div>
                                <div className="text-xs text-emerald-600 font-bold">{commerce.nextReward}</div>
                                <div className="text-xs text-gray-500">{commerce.points}/{commerce.maxPoints} points</div>
                              </div>
                            ) : (
                              <div>
                                <div className="text-xs text-indigo-600 font-bold">Rejoindre</div>
                                <div className="text-xs text-gray-500">Commencer à cumuler</div>
                              </div>
                            )}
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
          ) : (
            <div className="mx-4 text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <i className="ri-search-line text-gray-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Aucun résultat</h3>
              <p className="text-gray-600 mb-4">
                Aucun commerce ne correspond à vos critères de recherche.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
                }}
                className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
