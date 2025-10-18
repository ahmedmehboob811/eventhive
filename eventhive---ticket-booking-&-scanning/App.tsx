import React, { useState, useCallback, useEffect } from 'react';
import { Event, Ticket, View } from './types';
import { initialEvents, bookedTickets as initialBookedTickets } from './services/mockData';
import Header from './components/Header';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import BookingConfirmation from './components/BookingConfirmation';
import TicketScanner from './components/TicketScanner';
import MyTickets from './components/MyTickets';
import AddEvent from './components/AddEvent';
import OrganizerDashboard from './components/OrganizerDashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('list');
  const [previousView, setPreviousView] = useState<View>('list');
  
  const [events, setEvents] = useState<Event[]>(() => {
    try {
      const savedEvents = localStorage.getItem('events');
      return savedEvents ? JSON.parse(savedEvents) : initialEvents;
    } catch (error) {
      console.error("Failed to parse events from localStorage", error);
      return initialEvents;
    }
  });

  const [bookedTickets, setBookedTickets] = useState<Ticket[]>(() => {
    try {
      const savedTickets = localStorage.getItem('bookedTickets');
      if (savedTickets) {
        const parsed = JSON.parse(savedTickets);
        // Re-hydrate Date objects from ISO strings
        return parsed.map((t: any) => ({ ...t, purchaseDate: new Date(t.purchaseDate) }));
      }
    } catch (error) {
      console.error("Failed to parse tickets from localStorage", error);
    }
    return initialBookedTickets;
  });

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventForDashboard, setEventForDashboard] = useState<Event | null>(null);
  const [ticketToShow, setTicketToShow] = useState<Ticket | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('events', JSON.stringify(events));
    } catch (error) {
      console.error("Failed to save events to localStorage", error);
    }
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem('bookedTickets', JSON.stringify(bookedTickets));
    } catch (error) {
      console.error("Failed to save tickets to localStorage", error);
    }
  }, [bookedTickets]);

  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    setCurrentView('detail');
  };
  
  const handleViewDashboard = (event: Event) => {
    setEventForDashboard(event);
    setCurrentView('organizer-dashboard');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  const handleBookTicket = useCallback((event: Event, quantity: number) => {
    const newTicket: Ticket = {
      id: `EVT${event.id}-TKT${Date.now()}`,
      eventId: event.id,
      eventName: event.name,
      quantity: quantity,
      purchaseDate: new Date(),
      status: 'valid',
    };
    setBookedTickets(prevTickets => [...prevTickets, newTicket]);
    setTicketToShow(newTicket);
    setPreviousView('list');
    setCurrentView('confirmation');
  }, []);
  
  const handleViewTicket = useCallback((ticket: Ticket) => {
    setTicketToShow(ticket);
    setPreviousView('tickets');
    setCurrentView('confirmation');
  }, []);

  const handleCreateEvent = useCallback((eventData: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now(), // Simple unique ID generation
    };
    setEvents(prevEvents => [newEvent, ...prevEvents]);
    setCurrentView('list');
  }, []);

  const handleVerifyTicket = useCallback((ticketId: string): { status: 'success' | 'error', message: string } => {
    const ticket = bookedTickets.find(t => t.id === ticketId);

    if (!ticket) {
      return { status: 'error', message: 'Invalid Ticket: Not found.' };
    }

    if (ticket.status === 'used') {
      return { status: 'error', message: 'Ticket Already Used.' };
    }

    setBookedTickets(prevTickets =>
      prevTickets.map(t =>
        t.id === ticketId ? { ...t, status: 'used' } : t
      )
    );
    
    return { status: 'success', message: `Ticket Valid! Welcome to ${ticket.eventName}. (${ticket.quantity} person/s)` };
  }, [bookedTickets]);

  const renderContent = () => {
    switch (currentView) {
      case 'list':
        return <EventList events={events} onSelectEvent={handleSelectEvent} onViewDashboard={handleViewDashboard} />;
      case 'detail':
        if (selectedEvent) {
          return <EventDetail event={selectedEvent} onBookTicket={handleBookTicket} onBack={() => handleNavigate('list')} />;
        }
        return null;
      case 'confirmation':
        if (ticketToShow) {
          return <BookingConfirmation ticket={ticketToShow} onDone={() => handleNavigate(previousView)} />;
        }
        return null;
      case 'scanner':
        return <TicketScanner onVerifyTicket={handleVerifyTicket} />;
      case 'tickets':
        return <MyTickets tickets={bookedTickets} events={events} onViewTicket={handleViewTicket} onBrowseEvents={() => handleNavigate('list')} />;
      case 'add-event':
        return <AddEvent onCreateEvent={handleCreateEvent} onBack={() => handleNavigate('list')} />;
      case 'organizer-dashboard':
        if (eventForDashboard) {
            return <OrganizerDashboard event={eventForDashboard} tickets={bookedTickets} onBack={() => handleNavigate('list')} />;
        }
        return null;
      default:
        return <EventList events={events} onSelectEvent={handleSelectEvent} onViewDashboard={handleViewDashboard} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header onNavigate={handleNavigate} currentView={currentView} />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} EventHive. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;