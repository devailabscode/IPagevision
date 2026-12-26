import { GalleryImage } from './types';

const render = (id: number, file: string, title: string, subtitle: string): GalleryImage => ({
  id, title, subtitle, src: `/img/${file}.webp`, full: `/img/${file}-full.jpg`,
});

export const GALLERY_IMAGES: GalleryImage[] = [
  render(1, 'tengah-living', 'Living', 'BTO - Tengah'),
  render(2, 'tengah-foyer', 'Foyer', 'BTO - Tengah'),
  render(13, 'punggol-living', 'Living', 'HDB - Punggol'),
  render(14, 'punggol-bedroom-1', 'Bedroom', 'HDB - Punggol'),
  render(15, 'punggol-bedroom-2', 'Bedroom', 'HDB - Punggol'),
  render(16, 'punggol-kitchen', 'Kitchen', 'HDB - Punggol'),
  render(17, 'punggol-bathroom-1', 'Bathroom', 'HDB - Punggol'),
  render(18, 'punggol-bathroom-2', 'Bathroom', 'HDB - Punggol'),
  render(3, 'maisonette-living', 'Living', 'HDB Maisonette'),
  render(4, 'maisonette-master-bedroom', 'Master Bedroom', 'HDB Maisonette'),
  render(7, 'maisonette-bathroom', 'Bathroom', 'HDB Maisonette'),
  render(8, 'maisonette-kitchen', 'Kitchen', 'HDB Maisonette'),
  render(9, 'bungalow-living', 'Living', 'Bungalow'),
  render(10, 'bungalow-master-bedroom', 'Master Bedroom', 'Bungalow'),
  render(11, 'bungalow-guest-bedroom-1', 'Guest Bedroom', 'Bungalow'),
  render(12, 'bungalow-dining', 'Dining', 'Bungalow'),
  render(6, 'bungalow-guest-bedroom-2', 'Guest Bedroom', 'Bungalow'),
];

export const CLIENT_LOGOS: { src: string; size?: string }[] = [
  { src: '/images/c1.png' }, { src: '/images/c2.png' }, { src: '/images/c3.png' }, { src: '/images/c4.png' },
  { src: '/images/c5.png' }, { src: '/images/c6.png' }, { src: '/images/c7.png' }, { src: '/images/c8.png' },
  { src: '/images/c9.png' }, { src: '/images/c10.png' }, { src: '/images/c11.png' }, { src: '/images/c12.png' },
  { src: '/images/c13.png' }, { src: '/images/c15.png' }, { src: '/images/c16.png' }, { src: '/images/c17.png' },
  { src: '/images/c18.png' }, { src: '/images/c19.png' }, { src: '/images/c20.png' }, { src: '/images/c21.png' },
  { src: '/images/c22.png' }, { src: '/images/c23.png' },
  { src: '/images/c24.png', size: 'h-20' },
  { src: '/images/c25.png' }, { src: '/images/c26.png' }, { src: '/images/c27.png' },
  { src: '/images/c28.png' }, { src: '/images/c29.png' }, { src: '/images/c30.png' },
  { src: '/images/c32.png' }, { src: '/images/c33.png' }, { src: '/images/c34.png' }
];

export const MAIN_LINKS: { name: string; href: string }[] = [
  { name: 'About us', href: '/#about-us' },
  { name: 'Projects', href: '/#works' },
  { name: '360°Viz', href: '/360' },
  { name: '360° Video', href: '/360-video' },
  { name: 'Services', href: '/#services' },
  { name: 'Workflow', href: '/#workflow' },
  { name: 'Clients', href: '/#clients' },
  { name: 'Contact', href: '/#contact' },
];
