
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

// Lazy load all components
const Home = lazy(() => import('../pages/home/page'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Dashboard = lazy(() => import('../pages/dashboard/page'));
const LandingPage = lazy(() => import('../pages/landing/page'));
const AdminPage = lazy(() => import('../pages/admin/page'));
const AnalyticsPage = lazy(() => import('../pages/analytics/page'));
const ArtGenerator = lazy(() => import('../pages/art-generator/page'));
const BrandKit = lazy(() => import('../pages/brand-kit/page'));
const CalendarPage = lazy(() => import('../pages/calendar/page'));
const ChatPage = lazy(() => import('../pages/chat/page'));
const ContentPage = lazy(() => import('../pages/content/page'));
const MediaPage = lazy(() => import('../pages/media/page'));
const PromptGenerator = lazy(() => import('../pages/prompt-generator/page'));
const SettingsPage = lazy(() => import('../pages/settings/page'));
const SocialPage = lazy(() => import('../pages/social/page'));
const UsersPage = lazy(() => import('../pages/users/page'));
const VideoGenerator = lazy(() => import('../pages/video-generator/page'));

// SEMCOM Pages
const SEMCOMDashboard = lazy(() => import('../pages/semcom/dashboard/page'));
const SEMCOMCampaigns = lazy(() => import('../pages/semcom/campaigns/page'));
const SEMCOMAudiences = lazy(() => import('../pages/semcom/audiences/page'));
const SEMCOMCreatives = lazy(() => import('../pages/semcom/creatives/page'));

// CMS Page
const CMS = lazy(() => import('../pages/cms/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/landing',
    element: <LandingPage />
  },
  {
    path: '/dashboard',
    element: <Dashboard />
  },
  {
    path: '/admin',
    element: <AdminPage />
  },
  {
    path: '/analytics',
    element: <AnalyticsPage />
  },
  {
    path: '/art-generator',
    element: <ArtGenerator />
  },
  {
    path: '/brand-kit',
    element: <BrandKit />
  },
  {
    path: '/calendar',
    element: <CalendarPage />
  },
  {
    path: '/chat',
    element: <ChatPage />
  },
  {
    path: '/content',
    element: <ContentPage />
  },
  {
    path: '/media',
    element: <MediaPage />
  },
  {
    path: '/prompt-generator',
    element: <PromptGenerator />
  },
  {
    path: '/settings',
    element: <SettingsPage />
  },
  {
    path: '/social',
    element: <SocialPage />
  },
  {
    path: '/users',
    element: <UsersPage />
  },
  {
    path: '/video-generator',
    element: <VideoGenerator />
  },
  // SEMCOM Routes
  {
    path: '/semcom',
    element: <SEMCOMDashboard />
  },
  {
    path: '/semcom/dashboard',
    element: <SEMCOMDashboard />
  },
  {
    path: '/semcom/campaigns',
    element: <SEMCOMCampaigns />
  },
  {
    path: '/semcom/audiences',
    element: <SEMCOMAudiences />
  },
  {
    path: '/semcom/creatives',
    element: <SEMCOMCreatives />
  },
  // CMS Route
  {
    path: '/cms',
    element: <CMS />
  },
  {
    path: '*',
    element: <NotFound />
  }
];

export default routes;