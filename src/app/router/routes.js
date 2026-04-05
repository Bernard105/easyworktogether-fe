export const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  tasks: '/tasks',
  analytics: '/analytics',
  members: '/members',
  invitations: '/invitations',
  workspaces: '/workspaces',
  workspaceSelector: '/workspaces',
  profile: '/profile',
  workspaceSetup: '/profile',
  workspaceSetupLegacy: '/setup',
  workspaceInvitations: '/invitations',
  workspaceMembers: '/members',
  register: '/register',
  login: '/login',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  oauthCallback: '/oauth/callback',
};

export const WORKSPACE_TOP_NAV = [
  { label: 'dashboard', to: ROUTES.dashboard, end: true },
  { label: 'tasks', to: ROUTES.tasks },
  { label: 'workspaces', to: ROUTES.workspaces },
  { label: 'analytics', to: ROUTES.analytics },
  { label: 'members', to: ROUTES.members },
  { label: 'profile', to: ROUTES.profile },
];
