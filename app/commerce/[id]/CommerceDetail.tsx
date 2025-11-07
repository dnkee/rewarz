
'use client';

import Link from 'next/link';
import { useState } from 'react';
import BottomNavigation from '@/components/BottomNavigation';

interface CommerceDetailProps {
  commerceId: string;
}

export default function CommerceDetail({ commerceId }: CommerceDetailProps) {
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState<any>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  // État local pour gérer la fidélisation
  const [localSubscriptionState, setLocalSubscriptionState] = useState<{[key: string]: boolean}>({
    '1': true,
    '2': true,
    '3': false,
    '4': false
  });

  const commerceData = {
    '1': {
      name: "Salon Belle Coupe",
      category: "Coiffeur",
      address: "25 Rue de Vaugirard, 75015 Paris",
      logo: "https://readdy.ai/api/search-image?query=Professional%20hair%20salon%20storefront%20with%20modern%20glass%20windows%2C%20elegant%20hairdressing%20salon%20exterior%2C%20contemporary%20beauty%20salon%20facade%20with%20warm%20lighting%2C%20stylish%20salon%20entrance%20with%20professional%20signage&width=80&height=80&seq=201&orientation=squarish",
      image: "https://readdy.ai/api/search-image?query=Modern%20luxurious%20hair%20salon%20interior%2C%20professional%20hairdressing%20station%20with%20elegant%20mirrors%20and%20styling%20chairs%2C%20warm%20ambient%20lighting%2C%20contemporary%20beauty%20salon%20atmosphere%2C%20sophisticated%20hairdresser%20workspace%20with%20premium%20equipment&width=375&height=160&seq=202&orientation=landscape",
      currentPoints: 35,
      maxPoints: 100,
      pointsRules: [
        { service: "Coupe classique", points: 10 },
        { service: "Coupe + Brushing", points: 15 },
        { service: "Coloration", points: 25 },
        { service: "Soin capillaire", points: 8 }
      ],
      generalRule: "1€ = 1 point",
      rewards: [
        { id: 1, points: 20, title: "Café offert", description: "Un café ou thé offert avec votre service", available: true, unlocked: true },
        { id: 2, points: 50, title: "-10% sur coupe", description: "Réduction de 10% sur votre prochaine coupe", available: false, unlocked: false },
        { id: 3, points: 100, title: "Coupe gratuite", description: "Une coupe complète offerte", available: false, unlocked: false }
      ]
    },
    '2': {
      name: "Restaurant Le Gourmet",
      category: "Restaurant",
      address: "15 Rue Oberkampf, 75011 Paris", 
      logo: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20storefront%2C%20traditional%20bistro%20facade%20with%20outdoor%20seating%2C%20sophisticated%20dining%20establishment%20exterior%2C%20classic%20Parisian%20restaurant%20entrance%20with%20warm%20ambiance&width=80&height=80&seq=203&orientation=squarish",
      image: "https://readdy.ai/api/search-image?query=Elegant%20French%20restaurant%20interior%2C%20sophisticated%20dining%20room%20with%20white%20tablecloths%2C%20warm%20lighting%2C%20traditional%20French%20cuisine%20atmosphere%2C%20upscale%20bistro%20setting%20with%20wooden%20furniture%20and%20wine%20displays&width=375&height=160&seq=204&orientation=landscape",
      currentPoints: 45,
      maxPoints: 120,
      pointsRules: [
        { service: "Menu du jour", points: 12 },
        { service: "Menu découverte", points: 25 },
        { service: "Carte des vins", points: 5 },
        { service: "Dessert", points: 6 }
      ],
      generalRule: "1€ = 1 point",
      rewards: [
        { id: 1, points: 30, title: "Café offert", description: "Un café ou thé offert avec votre repas", available: true, unlocked: true },
        { id: 2, points: 60, title: "Dessert gratuit", description: "Un dessert de votre choix offert", available: false, unlocked: false },
        { id: 3, points: 120, title: "Plat principal gratuit", description: "Un plat principal de votre choix offert", available: false, unlocked: false }
      ]
    },
    '3': {
      name: "Esthétique Zen",
      category: "Institut de beauté",
      address: "12 Avenue Montaigne, 75008 Paris",
      logo: "https://readdy.ai/api/search-image?query=Modern%20spa%20and%20beauty%20salon%20exterior%2C%20zen%20wellness%20center%20facade%2C%20peaceful%20beauty%20institute%20storefront%20with%20natural%20elements%2C%20serene%20spa%20entrance%20with%20calming%20design&width=80&height=80&seq=205&orientation=squarish",
      image: "https://readdy.ai/api/search-image?query=Serene%20spa%20treatment%20room%20interior%2C%20peaceful%20beauty%20salon%20with%20soft%20lighting%2C%20zen%20wellness%20atmosphere%2C%20relaxing%20massage%20and%20facial%20treatment%20space%20with%20natural%20elements%20and%20calming%20colors&width=375&height=160&seq=206&orientation=landscape",
      currentPoints: 0,
      maxPoints: 60,
      pointsRules: [
        { service: "Soin visage", points: 15 },
        { service: "Massage relaxant", points: 20 },
        { service: "Épilation", points: 8 },
        { service: "Manucure", points: 10 }
      ],
      generalRule: "1€ = 1 point",
      rewards: [
        { id: 1, points: 20, title: "Vernis offert", available: false, unlocked: false },
        { id: 2, points: 40, title: "-20% soin visage", available: false, unlocked: false },
        { id: 3, points: 60, title: "Massage gratuit", available: false, unlocked: false }
      ]
    },
    '4': {
      name: "Café des Arts",
      category: "Café",
      address: "8 Rue Mouffetard, 75005 Paris",
      logo: "https://readdy.ai/api/search-image?query=Artistic%20coffee%20shop%20exterior%2C%20bohemian%20cafe%20storefront%20with%20creative%20decorations%2C%20cozy%20coffee%20house%20facade%20with%20artistic%20elements%2C%20charming%20neighborhood%20cafe%20entrance&width=80&height=80&seq=207&orientation=squarish",
      image: "https://readdy.ai/api/search-image?query=Cozy%20artistic%20coffee%20shop%20interior%2C%20bohemian%20cafe%20atmosphere%20with%20artwork%20on%20walls%2C%20creative%20coffee%20house%20setting%20with%20vintage%20furniture%2C%20warm%20lighting%20and%20artistic%20decorations&width=375&height=160&seq=208&orientation=landscape",
      currentPoints: 0,
      maxPoints: 50,
      pointsRules: [
        { service: "Café", points: 2 },
        { service: "Petit déjeuner", points: 8 },
        { service: "Déjeuner", points: 12 },
        { service: "Pâtisserie", points: 4 }
      ],
      generalRule: "1€ = 1 point",
      rewards: [
        { id: 1, points: 15, title: "Café offert", available: false, unlocked: false },
        { id: 2, points: 30, title: "Pâtisserie gratuite", available: false, unlocked: false },
        { id: 3, points: 50, title: "Petit déjeuner gratuit", available: false, unlocked: false }
      ]
    }
  };

  const commerce = commerceData[commerceId as keyof typeof commerceData] || commerceData['1'];

  // Vérifier si l'utilisateur est fidélisé (état local + données initiales)
  const isAlreadySubscribed = localSubscriptionState[commerceId] || false;

  const handleUseReward = (reward: any) => {
    setSelectedReward(reward);
    setShowRewardModal(true);
  };

  const handleSubscription = () => {
    if (isAlreadySubscribed) {
      setShowSubscriptionModal(true);
    } else {
      // Fidéliser l'utilisateur
      setLocalSubscriptionState(prev => ({
        ...prev,
        [commerceId]: true
      }));
    }
  };

  const handleUnsubscribe = () => {
    // Défidéliser l'utilisateur
    setLocalSubscriptionState(prev => ({
      ...prev,
      [commerceId]: false
    }));
    setShowSubscriptionModal(false);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pb-20">
        {/* Header unifié style accueil */}
        <div className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-gray-100">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <Link href="/">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                  <i className="ri-arrow-left-line text-indigo-600 text-lg"></i>
                </div>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="font-['Pacifico'] text-lg text-indigo-600">Rewarz</div>
                <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <i className="ri-gift-fill text-white text-sm"></i>
                </div>
              </div>
              <div className="bg-indigo-100 px-2 py-1 rounded-full">
                <span className="text-xs font-semibold text-indigo-700">Fiche</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <i className="ri-store-line text-white text-xs"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Commerce partenaire</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-24">
          {/* Commerce Header compact */}
          <div className="mx-4 mb-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative h-32">
                <img 
                  src={commerce.image} 
                  alt={commerce.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end space-x-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-lg border-2 border-white bg-white">
                    <img 
                      src={commerce.logo} 
                      alt={commerce.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-white">
                    <h1 className="text-lg font-bold mb-1">{commerce.name}</h1>
                    <span className="text-xs font-medium bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                      {commerce.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <i className="ri-map-pin-line mr-2 text-indigo-600"></i>
                  {commerce.address}
                </div>

                {/* Status compact */}
                {isAlreadySubscribed && (
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <div className="flex-1">
                      <span className="text-emerald-800 font-semibold text-sm">Fidélisé</span>
                      <p className="text-emerald-600 text-xs">Vous cumulez des points</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Programme de fidélité compact */}
          {isAlreadySubscribed && (
            <div className="mx-4 mb-4">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header compact */}
                <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4 py-4 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <i className="ri-trophy-fill text-white text-lg"></i>
                      </div>
                      <h2 className="text-lg font-bold">Programme fidélité</h2>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black">{commerce.currentPoints}</div>
                      <div className="text-xs text-white/80">points</div>
                    </div>
                  </div>
                  
                  {/* Progress Bar compact */}
                  <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mb-2">
                    <div 
                      className="h-full bg-gradient-to-r from-white via-yellow-200 to-white rounded-full transition-all duration-1000"
                      style={{ width: `${(commerce.currentPoints / commerce.maxPoints) * 100}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-xs text-white/90">
                    <span>0</span>
                    <span className="font-medium">{commerce.currentPoints} / {commerce.maxPoints}</span>
                    <span>{commerce.maxPoints}</span>
                  </div>
                </div>

                {/* Rewards compact */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-gray-900">Récompenses</h3>
                    <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {commerce.rewards.filter(r => commerce.currentPoints >= r.points).length} disponible(s)
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {commerce.rewards.map((reward, index) => {
                      const isUnlocked = commerce.currentPoints >= reward.points;
                      const pointsNeeded = reward.points - commerce.currentPoints;
                      
                      return (
                        <div
                          key={reward.id}
                          className={`p-3 rounded-xl border transition-all ${
                            isUnlocked 
                              ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200' 
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold ${
                                isUnlocked ? 'bg-gradient-to-br from-emerald-500 to-teal-600' : 'bg-gray-400'
                              }`}>
                                {reward.points}
                              </div>
                              <div>
                                <h4 className={`font-semibold text-sm ${
                                  isUnlocked ? 'text-emerald-900' : 'text-gray-600'
                                }`}>
                                  {reward.title}
                                </h4>
                                {reward.description && (
                                  <p className={`text-xs ${
                                    isUnlocked ? 'text-emerald-700' : 'text-gray-500'
                                  }`}>
                                    {reward.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            
                            {isUnlocked ? (
                              <button
                                onClick={() => handleUseReward(reward)}
                                className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors"
                              >
                                Utiliser
                              </button>
                            ) : (
                              <div className="text-xs text-gray-500 font-medium">
                                -{pointsNeeded}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Points Rules compact */}
          <div className="mx-4 mb-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-3">Comment gagner des points ?</h3>
              
              {/* General Rule */}
              <div className="flex items-center bg-orange-50 rounded-lg p-2 mb-3">
                <div className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center mr-2">
                  <i className="ri-information-line text-orange-600 text-sm"></i>
                </div>
                <span className="text-sm font-medium text-orange-800">{commerce.generalRule}</span>
              </div>
              
              {/* Services */}
              <div className="space-y-2">
                {commerce.pointsRules.map((rule, index) => (
                  <div key={index} className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-b-0">
                    <span className="text-sm text-gray-700">{rule.service}</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-bold text-orange-600">+{rule.points}</span>
                      <i className="ri-award-line text-orange-600 text-xs"></i>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Avis Google Section */}
          <div className="mx-4 mb-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <i className="ri-google-fill text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-blue-900">Partagez votre expérience</h3>
                    <p className="text-xs text-blue-700">Laissez un avis et gagnez +5 points bonus</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(commerce.name + ' ' + commerce.address)}&hl=fr#lrd=0x0:0x0,3`, '_blank')}
                  className="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-1"
                >
                  <i className="ri-star-line text-sm"></i>
                  <span>Noter</span>
                </button>
              </div>
              
              <div className="mt-3 flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <i key={star} className="ri-star-fill text-yellow-400 text-sm"></i>
                  ))}
                </div>
                <span className="text-xs text-blue-700 font-medium">4.8/5 • 127 avis</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mx-4 space-y-3">
            {isAlreadySubscribed ? (
              <>
                <Link href={`/scanner/${commerceId}`}>
                  <button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 transition-colors flex items-center justify-center space-x-2">
                    <i className="ri-qr-scan-line text-lg"></i>
                    <span>Scanner QR pour cumuler</span>
                  </button>
                </Link>
                <button
                  onClick={() => setShowSubscriptionModal(true)}
                  className="w-full bg-red-100 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <i className="ri-heart-off-line text-lg"></i>
                  <span>Se défidéliser</span>
                </button>
              </>
            ) : (
              <button
                onClick={handleSubscription}
                className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 transition-colors flex items-center justify-center space-x-2"
              >
                <i className="ri-heart-add-line text-lg"></i>
                <span>Se fidéliser à ce commerce</span>
              </button>
            )}
          </div>

          {/* Modals */}
          {showSubscriptionModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <i className="ri-heart-off-line text-red-600 text-xl"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Se défidéliser</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Êtes-vous sûr de vouloir vous défidéliser de {commerce.name} ? 
                    Vous perdrez tous vos points accumulés.
                  </p>
                  <div className="space-y-2">
                    <button 
                      onClick={handleUnsubscribe}
                      className="w-full bg-red-600 text-white py-2.5 rounded-xl font-semibold hover:bg-red-700 transition-colors"
                    >
                      Confirmer
                    </button>
                    <button 
                      onClick={() => setShowSubscriptionModal(false)}
                      className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showRewardModal && selectedReward && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <i className="ri-gift-fill text-green-600 text-xl"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Utiliser la récompense</h3>
                  <p className="text-sm text-gray-600 mb-4">{selectedReward.title}</p>
                  <div className="space-y-2">
                    <Link href={`/qr-reward/${commerceId}/${selectedReward.id}`}>
                      <button className="w-full bg-green-600 text-white py-2.5 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                        Générer le QR Code
                      </button>
                    </Link>
                    <button 
                      onClick={() => setShowRewardModal(false)}
                      className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
