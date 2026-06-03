import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { getAccessForUser, mockAccessResponse } from './api/mockAccessApi';
import Navbar from './components/Navbar';
import Sidebar, { type RemoteRoute } from './components/Sidebar';
import RemoteErrorBoundary from './components/RemoteErrorBoundary';

const AdminDashboard = lazy(() => import('phub_admin/AdminDashboard'));
const SubscriptionManager = lazy(() => import('phub_subscription/SubscriptionManager'));
const MacroConfigurator = lazy(() => import('phub_macro/MacroConfigurator'));
const SecretGarden = lazy(() => import('phub_secret_garden/SecretGarden'));

const VALID_ROUTES: RemoteRoute[] = ['subscription', 'macro', 'secret-garden', 'admin'];

function routeFromPath(path: string): RemoteRoute {
  const segment = path.replace(/^\//, '') as RemoteRoute;
  if (!segment || segment === 'subscription') return 'subscription';
  return VALID_ROUTES.includes(segment) ? segment : 'subscription';
}

function pathFromRoute(route: RemoteRoute): string {
  return route === 'subscription' ? '/' : `/${route}`;
}

function RemoteFallback() {
  return (
    <div className="grid min-h-[360px] place-items-center rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-500" />
        <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">Loading remote module...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedUserId, setSelectedUserId] = useState(mockAccessResponse[0].user.id);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeRoute, setActiveRoute] = useState<RemoteRoute>(() => routeFromPath(window.location.pathname));
  const access = useMemo(() => getAccessForUser(selectedUserId), [selectedUserId]);

  const navigate = useCallback((route: RemoteRoute) => {
    setActiveRoute(route);
    window.history.pushState(null, '', pathFromRoute(route));
  }, []);

  // Keep URL in sync when access changes drop the current route
  useEffect(() => {
    if (!access.allowedRoutes.includes(activeRoute)) {
      const fallback = access.allowedRoutes[0];
      setActiveRoute(fallback);
      window.history.replaceState(null, '', pathFromRoute(fallback));
    }
  }, [access.allowedRoutes, activeRoute]);

  // Handle browser back / forward
  useEffect(() => {
    function onPopState() {
      setActiveRoute(routeFromPath(window.location.pathname));
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);

  const activeRemote = useMemo(() => {
    switch (activeRoute) {
      case 'admin':
        return <AdminDashboard />;
      case 'macro':
        return <MacroConfigurator />;
      case 'secret-garden':
        return <SecretGarden />;
      case 'subscription':
      default:
        return <SubscriptionManager />;
    }
  }, [activeRoute]);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-slate-50">
        <Navbar
          users={mockAccessResponse.map((entry) => entry.user)}
          selectedUserId={selectedUserId}
          user={access.user}
          isDarkMode={isDarkMode}
          onDarkModeChange={setIsDarkMode}
          onUserChange={setSelectedUserId}
          onAdminClick={() => navigate('admin')}
        />
        <div className="flex min-h-[calc(100vh-64px)]">
          <Sidebar
            activeRoute={activeRoute}
            availableRoutes={access.allowedRoutes}
            onNavigate={navigate}
          />
          <main className="flex-1 overflow-y-auto p-6">
            <RemoteErrorBoundary resetKey={`${selectedUserId}:${activeRoute}`}>
              <Suspense fallback={<RemoteFallback />}>{activeRemote}</Suspense>
            </RemoteErrorBoundary>
          </main>
        </div>
      </div>
    </div>
  );
}
