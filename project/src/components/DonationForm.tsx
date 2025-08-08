import React, { useState } from 'react';
import { MapPin, Clock, Package, AlertCircle, CheckCircle } from 'lucide-react';
import type { Donation } from '../types';

interface DonationFormProps {
  onSubmit: (donation: Omit<Donation, 'id' | 'createdAt' | 'status'>) => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    donorName: '',
    foodType: '',
    quantity: '',
    description: '',
    location: '',
    expiryDate: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const donation = {
      donorId: 'donor-' + Date.now(),
      donorName: formData.donorName,
      foodType: formData.foodType,
      quantity: parseInt(formData.quantity),
      description: formData.description,
      location: formData.location,
      expiryDate: formData.expiryDate,
    };
    
    onSubmit(donation);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        donorName: '',
        foodType: '',
        quantity: '',
        description: '',
        location: '',
        expiryDate: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto p-8">
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
          <p className="text-green-700">
            Your food donation has been submitted successfully. We'll connect you with nearby NGOs and volunteers.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Donate Food</h2>
        <p className="text-gray-600">Help us fight hunger by donating surplus food to those in need.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-lg">
        <div>
          <label htmlFor="donorName" className="block text-sm font-medium text-gray-700 mb-2">
            Your Name *
          </label>
          <input
            type="text"
            id="donorName"
            name="donorName"
            required
            value={formData.donorName}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="foodType" className="block text-sm font-medium text-gray-700 mb-2">
            Food Type *
          </label>
          <select
            id="foodType"
            name="foodType"
            required
            value={formData.foodType}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
          >
            <option value="">Select food type</option>
            <option value="cooked-meal">Cooked Meals</option>
            <option value="vegetables">Fresh Vegetables</option>
            <option value="fruits">Fresh Fruits</option>
            <option value="grains">Grains & Cereals</option>
            <option value="dairy">Dairy Products</option>
            <option value="packaged">Packaged Foods</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
            <Package className="inline h-4 w-4 mr-1" />
            Quantity (servings/kg) *
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            required
            min="1"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
            placeholder="e.g., 10 servings or 5 kg"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors resize-none"
            placeholder="Brief description of the food items..."
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1" />
            Pickup Location *
          </label>
          <input
            type="text"
            id="location"
            name="location"
            required
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
            placeholder="Enter pickup address"
          />
        </div>

        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="inline h-4 w-4 mr-1" />
            Best Before Date *
          </label>
          <input
            type="datetime-local"
            id="expiryDate"
            name="expiryDate"
            required
            value={formData.expiryDate}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
          />
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="text-sm text-yellow-700">
              <p className="font-medium mb-1">Important Guidelines:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Food should be fresh and safe for consumption</li>
                <li>Cooked food should be donated within 4 hours</li>
                <li>Please ensure proper packaging and labeling</li>
              </ul>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          Submit Donation
        </button>
      </form>
    </div>
  );
};

export default DonationForm;