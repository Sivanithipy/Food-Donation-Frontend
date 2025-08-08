import React from 'react';
import { ArrowRight, Users, Calendar, Heart } from 'lucide-react';

interface HeroProps {
  onViewChange: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onViewChange }) => {
  const stats = [
    { label: 'Meals Donated', value: '50,000+', icon: Heart },
    { label: 'Active Volunteers', value: '2,500+', icon: Users },
    { label: 'Partner NGOs', value: '150+', icon: Users },
    { label: 'Cities Covered', value: '25+', icon: Calendar },
  ];

  return (
    <div className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Fighting Hunger,
            <span className="text-green-600"> One Meal</span> at a Time
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect food donors with those in need. Join our community of volunteers 
            and NGOs working together to reduce food waste and eliminate hunger.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => onViewChange('donate')}
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
            >
              <Heart className="h-5 w-5" />
              <span>Donate Food</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => onViewChange('calendar')}
              className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
            >
              <Calendar className="h-5 w-5" />
              <span>Volunteer Today</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                    <Icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-orange-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
      </div>
    </div>
  );
};

export default Hero;