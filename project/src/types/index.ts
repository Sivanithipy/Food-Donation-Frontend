export interface User {
  id: string;
  name: string;
  email: string;
  type: 'donor' | 'volunteer' | 'ngo';
  avatar?: string;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  foodType: string;
  quantity: number;
  description: string;
  location: string;
  expiryDate: string;
  status: 'available' | 'claimed' | 'completed';
  createdAt: string;
  claimedBy?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  volunteers: string[];
  maxVolunteers: number;
  type: 'collection' | 'distribution' | 'sorting' | 'other';
}

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: string;
}