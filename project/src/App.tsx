import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import DonationForm from './components/DonationForm';
import Calendar from './components/Calendar';
import NGOPortal from './components/NGOPortal';
import Chatbot from './components/Chatbot';
import type { Donation } from './types';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [showChatbot, setShowChatbot] = useState(false);

  const handleDonationSubmit = (donation: Omit<Donation, 'id' | 'createdAt' | 'status'>) => {
    const newDonation: Donation = {
      ...donation,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'available',
    };
    setDonations(prev => [...prev, newDonation]);
  };

  const handleViewChange = (view: string) => {
    if (view === 'chat') {
      setShowChatbot(true);
      return;
    }
    setCurrentView(view);
    setShowChatbot(false);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onViewChange={handleViewChange} />;
      case 'donate':
        return <DonationForm onSubmit={handleDonationSubmit} />;
      case 'calendar':
        return <Calendar />;
      case 'ngo':
        return <NGOPortal />;
      default:
        return <Hero onViewChange={handleViewChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={handleViewChange} />
      
      <main className="min-h-screen">
        {currentView === 'chat' ? (
          <div className="max-w-4xl mx-auto p-8">
            <Chatbot />
          </div>
        ) : (
          renderCurrentView()
        )}
      </main>

      {/* Floating Chat Button */}
      {!showChatbot && currentView !== 'chat' && (
        <button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Popup Chatbot */}
      {showChatbot && currentView !== 'chat' && (
        <Chatbot 
          onClose={() => setShowChatbot(false)} 
          isPopup={true}
        />
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">FoodShare</h3>
              <p className="text-gray-400">
                Connecting communities to fight hunger and reduce food waste.
              </p>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => handleViewChange('donate')} className="hover:text-white transition-colors">Donate Food</button></li>
                <li><button onClick={() => handleViewChange('calendar')} className="hover:text-white transition-colors">Volunteer</button></li>
                <li><button onClick={() => handleViewChange('ngo')} className="hover:text-white transition-colors">NGO Portal</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => handleViewChange('chat')} className="hover:text-white transition-colors">Chat Support</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Stats</h4>
              <div className="space-y-2 text-gray-400">
                <p>50,000+ Meals Donated</p>
                <p>2,500+ Active Volunteers</p>
                <p>150+ Partner NGOs</p>
                <p>25+ Cities Covered</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FoodShare. All rights reserved. Built with ❤️ to fight hunger.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;