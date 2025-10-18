import React from 'react';
import { Event, Ticket } from '../types';

interface OrganizerDashboardProps {
  event: Event;
  tickets: Ticket[];
  onBack: () => void;
}

const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ event, tickets, onBack }) => {
  const attendees = tickets.filter(ticket => ticket.eventId === event.id);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Organizer Dashboard</h2>
            <p className="text-xl text-gray-300 mt-1">{event.name}</p>
        </div>
        <button
          onClick={onBack}
          className="bg-gray-600 text-white px-5 py-2 rounded-md hover:bg-gray-500 transition-all duration-200 font-semibold"
        >
          &larr; Back to Events
        </button>
      </div>

      {attendees.length === 0 ? (
        <div className="text-center bg-gray-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-4">No Attendees Yet</h3>
          <p className="text-gray-400">No tickets have been booked for this event. Check back later to see your attendee list.</p>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider">Ticket ID</th>
                  <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider">Purchase Date</th>
                  <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider text-center">Quantity</th>
                  <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {attendees.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="p-4 whitespace-nowrap font-mono text-xs text-gray-400">{ticket.id}</td>
                    <td className="p-4 whitespace-nowrap text-gray-300">{new Date(ticket.purchaseDate).toLocaleDateString()}</td>
                    <td className="p-4 whitespace-nowrap text-gray-300 text-center font-bold">{ticket.quantity}</td>
                    <td className="p-4 whitespace-nowrap text-right">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${ticket.status === 'valid' ? 'bg-green-500/20 text-green-300' : 'bg-gray-600/30 text-gray-400'}`}>
                        {ticket.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizerDashboard;
