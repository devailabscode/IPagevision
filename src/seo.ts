// Page titles and search descriptions. Used in the browser and, at build time, to write one HTML file per page.
export const SITE_URL = 'https://www.ipagevision.com';

export interface PageMeta { path: string; title: string; description: string; }

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'IPage Vision | Architectural Visualization Studio, Singapore and India',
    description: 'Architectural visualization studio in Singapore and India. Photorealistic 3D renderings, interior visualisation, 3D modelling and VR/AR walkthroughs.',
  },
  {
    path: '/360',
    title: '360°Viz Interactive Project Tours | IPage Vision',
    description: 'Open interactive 360° tours of residential, convention and interior projects by IPage Vision.',
  },
  {
    path: '/360-video',
    title: '360° Architectural Videos | IPage Vision',
    description: 'Watch 360° videos from IPage Vision and look around each space in every direction.',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | IPage Vision',
    description: 'The terms and conditions for using the IPage Vision website and services.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | IPage Vision',
    description: 'How IPage Vision collects, uses and protects your personal information.',
  },
];

export const NOT_FOUND_TITLE = 'Page not found | IPage Vision';
