
'use client';

import Link from 'next/link';
import BottomNavigation from '@/components/BottomNavigation';
import { useState, useEffect } from 'react';

export default function QRCode() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    // Simulation d'un scan réussi après 2 secondes
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        commerce: "Salon Belle Coupe",
        points: 15,
        total: 90
      });
      setShowSuccess(true);
    }, 2000);
  };

  const recentScans = [
    {
      id: 1,
      commerce: "Salon Belle Coupe",
      points: 15,
      date: "Aujourd'hui 14:30",
      icon: "ri-scissors-cut-line",
      color: "from-pink-500 to-rose-600"
    },
    {
      id: 2,
      commerce: "Café des Arts",
      points: 10,
      date: "Hier 16:45",
      icon: "ri-cup-line",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: 3,
      commerce: "Restaurant Le Gourmet",
      points: 25,
      date: "Il y a 2 jours",
      icon: "ri-restaurant-line",
      color: "from-red-500 to-orange-600"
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
                  <i className="ri-qr-scan-fill text-white text-lg"></i>
                </div>
                <div className="font-['Pacifico'] text-2xl text-indigo-600">Scanner QR</div>
              </div>
              <div className="flex items-center space-x-2 bg-emerald-100 px-3 py-1.5 rounded-full">
                <i className="ri-add-circle-line text-emerald-600 text-sm"></i>
                <span className="text-emerald-700 font-bold text-sm">Cumuler points</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-28">
          {/* Scanner Section */}
          <div className="mx-4 mb-8">
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Scanner un QR Code</h2>
                <p className="text-gray-600">Scannez le code QR du commerce pour cumuler vos points de fidélité</p>
              </div>
              
              {!showSuccess ? (
                <div className="relative">
                  <div className="w-64 h-64 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mb-6 overflow-hidden">
                    {isScanning ? (
                      <div className="relative w-full h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 opacity-20"></div>
                        <div className="absolute inset-4 border-2 border-indigo-600 rounded-2xl"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                          <p className="text-indigo-600 font-semibold">Scan en cours...</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                          <i className="ri-qr-scan-line text-indigo-600 text-3xl"></i>
                        </div>
                        <p className="text-gray-500 font-medium">Prêt à scanner</p>
                      </div>
                    )}
                  </div>
                  
                  <button
                    onClick={handleScan}
                    disabled={isScanning}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg disabled:opacity-50"
                  >
                    {isScanning ? 'Scan en cours...' : 'Commencer le scan'}
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <i className="ri-check-line text-white text-4xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Points ajoutés !</h3>
                  <p className="text-gray-600 mb-4">
                    Vous avez gagné <span className="font-bold text-emerald-600">+{scanResult?.points} points</span> chez {scanResult?.commerce}
                  </p>
                  <div className="bg-emerald-50 rounded-2xl p-4 mb-6">
                    <div className="text-emerald-700 font-semibold">Total: {scanResult?.total} points</div>
                  </div>
                  <button
                    onClick={() => {
                      setShowSuccess(false);
                      setScanResult(null);
                    }}
                    className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-colors"
                  >
                    Scanner un autre code
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Instructions */}
          <div className="mx-4 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Comment ça marche ?</h3>
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                    <span className="text-indigo-600 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Demandez le QR Code</h4>
                    <p className="text-sm text-gray-600">Demandez au commerçant de vous montrer son QR Code</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                    <span className="text-purple-600 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Scannez le code</h4>
                    <p className="text-sm text-gray-600">Utilisez l'appareil photo pour scanner le QR Code</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
                    <span className="text-emerald-600 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Gagnez des points</h4>
                    <p className="text-sm text-gray-600">Vos points sont automatiquement ajoutés à votre carte</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Scans */}
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900">Scans récents</h3>
              <span className="text-indigo-600 font-semibold text-sm">Voir tout</span>
            </div>
            <div className="px-4">
              <div className="space-y-3">
                {recentScans.map((scan) => (
                  <div key={scan.id} className="bg-white rounded-2xl p-4 shadow-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${scan.color} rounded-xl flex items-center justify-center`}>
                        <i className={`${scan.icon} text-white text-lg`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-gray-900">{scan.commerce}</h4>
                          <span className="text-emerald-600 font-bold">+{scan.points} pts</span>
                        </div>
                        <p className="text-sm text-gray-500">{scan.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </>
  );
}
