
import React, { useState } from 'react';
import { Event } from '../types';

interface EventDetailProps {
  event: Event;
  onBookTicket: (event: Event, quantity: number) => void;
  onBack: () => void;
}

const EventDetail: React.FC<EventDetailProps> = ({ event, onBookTicket, onBack }) => {
  const [quantity, setQuantity] = useState(1);
  
  const totalPrice = (event.price * quantity).toFixed(2);

  const handleBooking = () => {
    if (quantity > 0) {
      onBookTicket(event, quantity);
    }
  };

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden max-w-4xl mx-auto">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img className="h-64 w-full object-cover md:w-64" src={event.image} alt={event.name} />
        </div>
        <div className="p-8 flex-grow">
          <div className="uppercase tracking-wide text-sm text-indigo-400 font-semibold">{event.location}</div>
          <h1 className="block mt-1 text-4xl leading-tight font-extrabold text-white">{event.name}</h1>
          <p className="mt-2 text-gray-400">{formattedDate}</p>
          <p className="mt-4 text-gray-300">{event.description}</p>
          
          <div className="mt-6">
            <h3 className="text-xl font-bold text-white mb-2">Book Tickets</h3>
            <div className="flex items-center space-x-4 bg-gray-900/50 p-4 rounded-lg">
              <div className="flex items-center">
                <label htmlFor="quantity" className="mr-3 text-gray-300">Quantity:</label>
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-20 bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div className="flex-grow text-right">
                <span className="text-gray-400">Total: </span>
                <span className="text-2xl font-bold text-indigo-400">${totalPrice}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={handleBooking}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-500 transition-all duration-300 font-semibold text-lg"
              >
                Confirm Booking
              </button>
              <button
                onClick={onBack}
                className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-500 transition-all duration-300 font-semibold text-lg"
              >
                Back to Events
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
