
import React from 'react';
import { Ticket } from '../types';
import Barcode from './Barcode';

interface BookingConfirmationProps {
  ticket: Ticket;
  onDone: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ ticket, onDone }) => {
  return (
    <div className="max-w-md mx-auto text-center bg-gray-800 p-8 rounded-2xl shadow-2xl border border-indigo-500/30">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      <h2 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h2>
      <p className="text-gray-400 mb-6">Your ticket is ready. Present this barcode at the event entrance.</p>
      
      <div className="bg-white p-6 rounded-lg text-gray-900 text-left">
        <h3 className="text-xl font-bold border-b pb-2 mb-4">{ticket.eventName}</h3>
        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
                <p className="font-semibold text-gray-600">QUANTITY</p>
                <p className="font-bold text-lg">{ticket.quantity}</p>
            </div>
            <div>
                <p className="font-semibold text-gray-600">DATE</p>
                <p className="font-bold text-lg">{ticket.purchaseDate.toLocaleDateString()}</p>
            </div>
        </div>
        <div className="mb-4">
            <p className="font-semibold text-gray-600 text-sm">TICKET ID</p>
            <p className="font-mono text-xs break-all">{ticket.id}</p>
        </div>
        <div className="flex justify-center items-center">
          <Barcode value={ticket.id} />
        </div>
      </div>

      <button
        onClick={onDone}
        className="mt-8 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500 transition-all duration-300 font-semibold text-lg"
      >
        Done
      </button>
    </div>
  );
};

export default BookingConfirmation;
