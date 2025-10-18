export interface Event {
  id: number;
  name: string;
  date: string;
  location: string;
  description: string;
  price: number;
  totalTickets: number;
  image: string;
}

export interface Ticket {
  id: string;
  eventId: number;
  eventName: string;
  quantity: number;
  purchaseDate: Date;
  status: 'valid' | 'used';
}

export type View = 'list' | 'detail' | 'confirmation' | 'scanner' | 'tickets' | 'add-event' | 'organizer-dashboard';