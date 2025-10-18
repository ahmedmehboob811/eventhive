import React, { useState } from 'react';
import { Event } from '../types';

interface AddEventProps {
  onCreateEvent: (eventData: Omit<Event, 'id'>) => void;
  onBack: () => void;
}

const AddEvent: React.FC<AddEventProps> = ({ onCreateEvent, onBack }) => {
  const [eventData, setEventData] = useState({
    name: '',
    date: '',
    location: '',
    description: '',
    price: 0,
    totalTickets: 0,
    image: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setEventData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (eventData.name && eventData.date && eventData.location && eventData.description && eventData.price > 0 && eventData.totalTickets > 0) {
      onCreateEvent(eventData);
    } else {
      alert('Please fill out all fields correctly.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-lg shadow-2xl">
      <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Create a New Event</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Event Name</label>
            <input type="text" name="name" id="name" value={eventData.name} onChange={handleChange} required className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Date</label>
            <input type="date" name="date" id="date" value={eventData.date} onChange={handleChange} required className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
          </div>
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">Location</label>
          <input type="text" name="location" id="location" value={eventData.location} onChange={handleChange} required className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
          <textarea name="description" id="description" value={eventData.description} onChange={handleChange} required rows={4} className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-1">Price ($)</label>
                <input type="number" name="price" id="price" value={eventData.price} onChange={handleChange} required min="0" step="0.01" className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
            <div>
                <label htmlFor="totalTickets" className="block text-sm font-medium text-gray-300 mb-1">Total Tickets</label>
                <input type="number" name="totalTickets" id="totalTickets" value={eventData.totalTickets} onChange={handleChange} required min="1" className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
          <input type="url" name="image" id="image" value={eventData.image} onChange={handleChange} placeholder="https://picsum.photos/seed/event/800/600" className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
        </div>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button type="submit" className="flex-1 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-500 transition-all duration-300 font-semibold text-lg">
                Create Event
            </button>
            <button type="button" onClick={onBack} className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-500 transition-all duration-300 font-semibold text-lg">
                Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default AddEvent;