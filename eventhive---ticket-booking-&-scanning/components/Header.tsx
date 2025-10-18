import React from 'react';
import { View } from '../types';

interface HeaderProps {
  onNavigate: (view: View) => void;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('list')}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
          </svg>
          <h1 className="text-2xl font-bold text-white">EventHive</h1>
        </div>
        <div className="space-x-4 flex items-center">
          <button
            onClick={() => onNavigate('list')}
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            Events
          </button>
          <button
            onClick={() => onNavigate('tickets')}
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            My Tickets
          </button>
          {currentView === 'list' && (
             <button
              onClick={() => onNavigate('add-event')}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-500 transition-all duration-200 font-semibold"
            >
              Add Event
            </button>
          )}
          <button
            onClick={() => onNavigate('scanner')}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 transition-all duration-200 font-semibold"
          >
            Scan Ticket
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;