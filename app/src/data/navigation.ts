import type { NavItem } from '@/types';

/** Navigation principale — libellés résolus via i18n (`nav.<key>`). */
export const navItems: NavItem[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'destinations', path: '/destinations' },
  { key: 'tours', path: '/tours' },
  { key: 'reviews', path: '/reviews' },
  { key: 'contact', path: '/contact' },
];
