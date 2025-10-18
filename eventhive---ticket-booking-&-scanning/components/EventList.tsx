
import React from 'react';
import { Event } from '../types';
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
  onSelectEvent: (event: Event) => void;
  onViewDashboard: (event: Event) => void;
}

const EventList: React.FC<EventListProps> = ({ events, onSelectEvent, onViewDashboard }) => {
  return (
    <div>
      <h2 className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Upcoming Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map(event => (
          <EventCard key={event.id} event={event} onSelectEvent={onSelectEvent} onViewDashboard={onViewDashboard} />
        ))}
      </div>
    </div>
  );
};

export default EventList;