
import React from 'react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
  onSelectEvent: (event: Event) => void;
  onViewDashboard: (event: Event) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent, onViewDashboard }) => {
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group flex flex-col">
      <img src={event.image} alt={event.name} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold mb-2 text-white">{event.name}</h3>
        <div className="flex items-center text-gray-400 mb-4 text-sm space-x-4">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{event.location}</span>
          </div>
        </div>
        <p className="text-gray-300 mb-4 text-base line-clamp-3 flex-grow">{event.description}</p>
        <div className="mt-auto pt-4 border-t border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-indigo-400">${event.price.toFixed(2)}</span>
            <div className="flex space-x-2">
               <button
                onClick={() => onViewDashboard(event)}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-500 group-hover:scale-105 transition-all duration-300 font-semibold"
              >
                Dashboard
              </button>
              <button
                onClick={() => onSelectEvent(event)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 group-hover:scale-105 transition-all duration-300 font-semibold"
              >
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;