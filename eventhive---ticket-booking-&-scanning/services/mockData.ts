
import { Event, Ticket } from '../types';

export const initialEvents: Event[] = [
  {
    id: 1,
    name: 'Starlight Music Festival',
    date: '2024-09-15',
    location: 'Meadowlands Park',
    description: 'An unforgettable night under the stars with the world\'s top DJs and artists. Experience music, art, and magic like never before.',
    price: 85.00,
    totalTickets: 5000,
    image: 'https://picsum.photos/seed/music/800/600'
  },
  {
    id: 2,
    name: 'Tech Innovators Conference 2024',
    date: '2024-10-22',
    location: 'Grand Convention Center',
    description: 'Join the brightest minds in technology as they unveil the future. A two-day event full of keynotes, workshops, and networking.',
    price: 250.00,
    totalTickets: 1200,
    image: 'https://picsum.photos/seed/tech/800/600'
  },
  {
    id: 3,
    name: 'Artisan Food & Craft Fair',
    date: '2024-11-05',
    location: 'City Market Hall',
    description: 'Discover unique, handcrafted goods and delicious artisan foods from local creators. A perfect day out for the family.',
    price: 15.00,
    totalTickets: 3000,
    image: 'https://picsum.photos/seed/food/800/600'
  },
  {
    id: 4,
    name: 'Indie Film Showcase',
    date: '2024-11-18',
    location: 'The Royal Cinema',
    description: 'A celebration of independent filmmaking. Watch a curated selection of short films and features from emerging talent.',
    price: 25.00,
    totalTickets: 300,
    image: 'https://picsum.photos/seed/film/800/600'
  }
];

export const bookedTickets: Ticket[] = [];
