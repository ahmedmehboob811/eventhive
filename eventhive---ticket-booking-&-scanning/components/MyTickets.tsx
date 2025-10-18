import React from 'react';
import { Ticket, Event } from '../types';

interface MyTicketsProps {
  tickets: Ticket[];
  events: Event[];
  onViewTicket: (ticket: Ticket) => void;
  onBrowseEvents: () => void;
}

const MyTickets: React.FC<MyTicketsProps> = ({ tickets, events, onViewTicket, onBrowseEvents }) => {
  const getEventDate = (eventId: number) => {
    const event = events.find(e => e.id === eventId);
    return event ? new Date(event.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }) : 'N/A';
  };

  return (
    <div>
      <h2 className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">My Tickets</h2>
      {tickets.length === 0 ? (
        <div className="text-center bg-gray-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-4">No Tickets Found</h3>
          <p className="text-gray-400 mb-6">You haven't booked any tickets yet. Explore our events to find your next experience!</p>
          <button
            onClick={onBrowseEvents}
            className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-500 transition-all duration-300 font-semibold text-lg"
          >
            Browse Events
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {tickets.map(ticket => (
            <div key={ticket.id} className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col md:flex-row justify-between items-center transition-all duration-300 hover:shadow-indigo-500/20 hover:border-indigo-500 border border-transparent">
              <div className="flex-1 mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-white">{ticket.eventName}</h3>
                <div className="flex items-center text-gray-400 mt-2 text-sm space-x-4">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{getEventDate(ticket.eventId)}</span>
                  </div>
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                    </svg>
                    <span>{ticket.quantity} Person(s)</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full capitalize ${ticket.status === 'valid' ? 'bg-green-500/20 text-green-300' : 'bg-gray-600/30 text-gray-400'}`}>
                  {ticket.status}
                </span>
                <button
                  onClick={() => onViewTicket(ticket)}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-500 transition-all duration-200 font-semibold"
                >
                  View Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTickets;
