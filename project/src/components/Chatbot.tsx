import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X } from 'lucide-react';
import type { Message } from '../types';

interface ChatbotProps {
  onClose?: () => void;
  isPopup?: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, isPopup = false }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m FoodBot, your food donation assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('donate') || lowerMessage.includes('food')) {
      return 'Great! To donate food, click on "Donate Food" in the navigation. You\'ll need to provide details about the food type, quantity, pickup location, and expiry date. Make sure the food is fresh and safe for consumption.';
    } else if (lowerMessage.includes('volunteer')) {
      return 'Wonderful! We always need volunteers. Check out our "Volunteer Calendar" to see upcoming events like food collection, sorting, and distribution. You can sign up for events that match your availability.';
    } else if (lowerMessage.includes('ngo')) {
      return 'NGOs can register through our NGO Portal to receive food donations and coordinate with volunteers. We work with 150+ partner NGOs across 25+ cities.';
    } else if (lowerMessage.includes('pickup') || lowerMessage.includes('delivery')) {
      return 'Our volunteers and partner NGOs handle food pickup. When you submit a donation, we\'ll connect you with nearby organizations. Pickup is usually arranged within 2-4 hours for fresh food.';
    } else if (lowerMessage.includes('hours') || lowerMessage.includes('time')) {
      return 'Our platform operates 24/7, but food pickup times vary by location. Most pickups happen between 8 AM - 8 PM. For urgent donations, our emergency response team is available.';
    } else if (lowerMessage.includes('location') || lowerMessage.includes('area')) {
      return 'We operate in 25+ cities across the country. Enter your location when donating, and we\'ll connect you with nearby NGOs and volunteers in your area.';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return 'I can help with:\n• Food donation process\n• Volunteer opportunities\n• NGO registration\n• Pickup scheduling\n• General questions about our platform\n\nWhat would you like to know more about?';
    } else {
      return 'Thank you for your message! I can help you with food donations, volunteering opportunities, NGO partnerships, and general platform questions. Could you please be more specific about what you\'d like to know?';
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const containerClass = isPopup 
    ? "fixed bottom-20 right-4 w-96 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50"
    : "max-w-4xl mx-auto h-96 bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col";

  return (
    <div className={containerClass}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
        <div className="flex items-center space-x-3">
          <Bot className="h-6 w-6" />
          <div>
            <h3 className="font-semibold">FoodBot Assistant</h3>
            <p className="text-sm text-blue-100">Always here to help</p>
          </div>
        </div>
        {isPopup && onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-blue-800 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="flex items-start space-x-2 max-w-xs lg:max-w-md">
              {message.sender === 'bot' && (
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
              )}
              <div
                className={`px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-green-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
              </div>
              {message.sender === 'user' && (
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-green-600" />
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-blue-600" />
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded-lg rounded-bl-none">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;