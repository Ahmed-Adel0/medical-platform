export interface NavigationLink {
  pathname: string;
  labelKey: string;
}

export const NAVIGATION_LINKS: NavigationLink[] = [
  {
    pathname: '/',
    labelKey: 'home'
  },
  {
    pathname: '/about',
    labelKey: 'about'
  },
  {
    pathname: '/services',
    labelKey: 'services'
  },
  {
    pathname: '/faq',
    labelKey: 'faq'
  },
  {
    pathname: '/contact',
    labelKey: 'contact',
  },
];