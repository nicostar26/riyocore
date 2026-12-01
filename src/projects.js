import havenDesktop from './assets/portfolio/haven-desktop.jpg'
import havenMobile from './assets/portfolio/haven-mobile.jpg'

export const websiteProjects = [
  {
    id: 'cinder',
    label: 'Live demo · Restaurant website',
    title: 'Cinder',
    summary: 'An upscale wood-fired kitchen and bar with seasonal menus, private dining, and a warm ember-lit atmosphere.',
    url: 'https://cinder.riyocore.com/',
    artClass: 'art-cinder',
  },
  {
    id: 'haven',
    label: 'Live demo · Website',
    title: 'Haven & Timber',
    summary: 'A luxury real estate demo for exploring distinctive homes and destinations.',
    url: 'https://haven.riyocore.com/',
    preview: { desktop: havenDesktop, mobile: havenMobile },
  },
]

export const projects = [
  {
    id: 'productivity',
    artClass: 'art-productivity',
    label: 'Concept · Web app',
    title: 'Productivity app',
    summary: 'A dashboard and mobile task list for staying focused.',
    details: 'The desktop dashboard puts progress in view while the mobile layout keeps the next task within reach.',
  },
  {
    id: 'restaurant',
    artClass: 'art-restaurant',
    label: 'Concept · Website',
    title: 'Restaurant website',
    summary: 'A mobile-friendly menu and ordering experience.',
    details: 'Food photography takes the lead and the mobile menu keeps dish choices and ordering close together.',
  },
]
