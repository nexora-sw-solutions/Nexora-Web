/**
 * Centralized application route definitions.
 */
export const PATHS = {
  // Public Routes
  home: '/',
  about: '/about',
  services: '/services',
  portfolio: '/portfolio',
  contact: '/contact',
  blog: '/blog',
  products: '/products',
  cookies: '/cookies',
  privacy: '/privacy',
  terms: '/terms',

  // Authentication Routes
  login: '/login',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',

  // Client Portal
  client: {
    dashboard: '/client/dashboard',
    projects: '/client/projects',
    documents: '/client/documents',
    tickets: '/client/tickets',
    approvals: '/client/approvals',
    settings: '/client/settings',
  },

  // Staff Dashboard
  staff: {
    dashboard: '/staff/dashboard',
    clients: '/staff/clients',
    projects: '/staff/projects',
    tasks: '/staff/tasks',
    tickets: '/staff/tickets',
    reports: '/staff/reports',
    employees: '/staff/employees',
    settings: '/staff/settings',
  }
} as const;
