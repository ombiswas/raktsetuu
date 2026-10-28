import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from './ErrorBoundary.js';
import { AuthProvider, useAuth } from './AuthContext.js';
import { RouteGuard } from './RouteGuard.js';
import { AppShell, type SidebarRowItem } from '../components/ui/AppShell.js';
import { NavBar, type NavItem } from '../components/ui/NavBar.js';
import { UserProfileMenu } from '../components/ui/UserProfileMenu.js';
import { Spinner } from '../components/ui/Spinner.js';
import { Button } from '../components/ui/Button.js';

// Lazy Loaded Feature Routes
const OverviewPage = lazy(() => import('../features/overview/OverviewPage.js'));
const HospitalPage = lazy(() => import('../features/hospital/HospitalPage.js'));
const RequestDetailPage = lazy(() => import('../features/requests/RequestDetailPage.js'));
const DonorPage = lazy(() => import('../features/donor/DonorPage.js'));
const RespondToRequestPage = lazy(() => import('../features/donor/RespondToRequestPage.js'));
const ResearchPage = lazy(() => import('../features/research/ResearchPage.js'));
const LoginPage = lazy(() => import('../features/auth/LoginPage.js'));
const DonorRegisterPage = lazy(() => import('../features/auth/DonorRegisterPage.js'));
const HospitalRegisterPage = lazy(() => import('../features/auth/HospitalRegisterPage.js'));
const BloodBankRegisterPage = lazy(() => import('../features/auth/BloodBankRegisterPage.js'));
const PendingApprovalPage = lazy(() => import('../features/auth/PendingApprovalPage.js'));
const BloodBankPage = lazy(() => import('../features/blood-bank/BloodBankPage.js'));
const ForecastPage = lazy(() => import('../features/forecast/ForecastPage.js'));
const AnalyticsPage = lazy(() => import('../features/analytics/AnalyticsPage.js'));
const AdminPage = lazy(() => import('../features/admin/AdminPage.js'));
const PrivacyPolicyPage = lazy(() => import('../features/privacy/PrivacyPolicyPage.js'));
const NotFoundPage = lazy(() => import('../features/not-found/NotFoundPage.js'));

function LoadingFallback(): React.ReactElement {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Spinner size="lg" label="Loading application module" />
    </div>
  );
}

export function getRoleNavItems(
  role: string | undefined,
  isAuthenticated: boolean,
  currentPath: string
): NavItem[] {
  // 1. Unauthenticated visitors: only public research and overview pages
  if (!isAuthenticated || !role) {
    return [
      { label: 'Overview', href: '/', active: currentPath === '/' },
      { label: 'Benchmark Metrics', href: '/research', active: currentPath === '/research' }
    ];
  }

  // 2. Authenticated users: strictly role-gated items
  const items: NavItem[] = [];

  switch (role) {
    case 'donor':
      items.push({
        label: 'Donor Hub',
        href: '/donor',
        active: currentPath.startsWith('/donor')
      });
      break;

    case 'hospital':
      items.push({
        label: 'Hospital Dispatch',
        href: '/hospital',
        active: currentPath.startsWith('/hospital')
      });
      break;

    case 'blood_bank':
      items.push(
        {
          label: 'Blood Bank',
          href: '/blood-bank',
          active: currentPath === '/blood-bank'
        },
        {
          label: 'Forecast',
          href: '/blood-bank/forecast',
          active: currentPath === '/blood-bank/forecast'
        },
        {
          label: 'Analytics',
          href: '/analytics',
          active: currentPath === '/analytics'
        }
      );
      break;

    case 'admin':
      items.push(
        {
          label: 'Admin Console',
          href: '/admin',
          active: currentPath.startsWith('/admin')
        },
        {
          label: 'Hospital Dispatch',
          href: '/hospital',
          active: currentPath.startsWith('/hospital')
        },
        {
          label: 'Forecast',
          href: '/blood-bank/forecast',
          active: currentPath === '/blood-bank/forecast'
        },
        {
          label: 'Analytics',
          href: '/analytics',
          active: currentPath === '/analytics'
        }
      );
      break;
  }

  // Common shared public/research items
  items.push(
    { label: 'Overview', href: '/', active: currentPath === '/' },
    { label: 'Benchmark Metrics', href: '/research', active: currentPath === '/research' }
  );

  return items;
}

export function getRoleSidebarItems(
  role: string | undefined,
  isAuthenticated: boolean,
  currentPath: string,
  navigate: (href: string) => void
): SidebarRowItem[] {
  const navigateTo = (href: string) => (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    navigate(href);
  };

  const items: SidebarRowItem[] = [];

  if (isAuthenticated && role) {
    switch (role) {
      case 'donor':
        items.push({
          id: 'donor',
          label: 'Donor Alerts & Hub',
          href: '/donor',
          active: currentPath.startsWith('/donor'),
          onClick: navigateTo('/donor')
        });
        break;

      case 'hospital':
        items.push({
          id: 'hospital',
          label: 'Hospital Dispatch',
          href: '/hospital',
          badge: 'URGENT',
          active: currentPath.startsWith('/hospital'),
          onClick: navigateTo('/hospital')
        });
        break;

      case 'blood_bank':
        items.push(
          {
            id: 'blood-bank',
            label: 'Blood Bank Inventory',
            href: '/blood-bank',
            active: currentPath === '/blood-bank',
            onClick: navigateTo('/blood-bank')
          },
          {
            id: 'forecast',
            label: 'Demand Forecast',
            href: '/blood-bank/forecast',
            active: currentPath === '/blood-bank/forecast',
            onClick: navigateTo('/blood-bank/forecast')
          },
          {
            id: 'analytics',
            label: 'Dispatch Analytics',
            href: '/analytics',
            active: currentPath === '/analytics',
            onClick: navigateTo('/analytics')
          }
        );
        break;

      case 'admin':
        items.push(
          {
            id: 'admin',
            label: 'Admin Moderation',
            href: '/admin',
            badge: 'RBAC',
            active: currentPath.startsWith('/admin'),
            onClick: navigateTo('/admin')
          },
          {
            id: 'hospital',
            label: 'Hospital Dispatch',
            href: '/hospital',
            badge: 'URGENT',
            active: currentPath.startsWith('/hospital'),
            onClick: navigateTo('/hospital')
          },
          {
            id: 'forecast',
            label: 'Demand Forecast',
            href: '/blood-bank/forecast',
            active: currentPath === '/blood-bank/forecast',
            onClick: navigateTo('/blood-bank/forecast')
          },
          {
            id: 'analytics',
            label: 'Dispatch Analytics',
            href: '/analytics',
            active: currentPath === '/analytics',
            onClick: navigateTo('/analytics')
          }
        );
        break;
    }
  }

  // Common public entries
  items.push(
    {
      id: 'overview',
      label: 'System Overview',
      href: '/',
      active: currentPath === '/',
      onClick: navigateTo('/')
    },
    {
      id: 'research',
      label: 'Benchmark Metrics',
      href: '/research',
      active: currentPath === '/research',
      onClick: navigateTo('/research')
    }
  );

  return items;
}

function AppContent(): React.ReactElement {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = getRoleNavItems(user?.role, isAuthenticated, location.pathname);

  const rightAction = isAuthenticated && user ? (
    <UserProfileMenu user={user} onLogout={logout} onNavigate={(href) => navigate(href)} />
  ) : (
    <div className="flex items-center gap-2">
      <Button variant="outline-sm" onClick={() => navigate('/login')}>
        Sign In
      </Button>
    </div>
  );

  return (
    <AppShell
      navBar={
        <NavBar
          items={navItems}
          rightAction={rightAction}
          onNavigate={(href) => navigate(href)}
        />
      }
    >
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public / General Routes */}
          <Route path="/" element={<OverviewPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register/donor" element={<DonorRegisterPage />} />
          <Route path="/register/hospital" element={<HospitalRegisterPage />} />
          <Route path="/register/blood-bank" element={<BloodBankRegisterPage />} />
          <Route path="/pending-approval" element={<PendingApprovalPage />} />

          {/* Role-Guarded Donor Portal */}
          <Route
            path="/donor"
            element={
              <RouteGuard allowedRoles={['donor']}>
                <DonorPage />
              </RouteGuard>
            }
          />
          <Route
            path="/donor/requests/:id"
            element={
              <RouteGuard allowedRoles={['donor']}>
                <RespondToRequestPage />
              </RouteGuard>
            }
          />

          {/* Role-Guarded Hospital Emergency Workspace */}
          <Route
            path="/hospital"
            element={
              <RouteGuard allowedRoles={['hospital', 'admin']}>
                <HospitalPage />
              </RouteGuard>
            }
          />
          <Route
            path="/hospital/requests/:id"
            element={
              <RouteGuard allowedRoles={['hospital', 'admin']}>
                <RequestDetailPage />
              </RouteGuard>
            }
          />

          {/* Role-Guarded Blood Bank Inventory & Ops */}
          <Route
            path="/blood-bank"
            element={
              <RouteGuard allowedRoles={['blood_bank']}>
                <BloodBankPage />
              </RouteGuard>
            }
          />
          <Route
            path="/blood-bank/forecast"
            element={
              <RouteGuard allowedRoles={['blood_bank', 'admin']}>
                <ForecastPage />
              </RouteGuard>
            }
          />

          {/* Role-Guarded Operational Analytics */}
          <Route
            path="/analytics"
            element={
              <RouteGuard allowedRoles={['blood_bank', 'admin']}>
                <AnalyticsPage />
              </RouteGuard>
            }
          />

          {/* Role-Guarded Admin Console */}
          <Route
            path="/admin"
            element={
              <RouteGuard allowedRoles={['admin']}>
                <AdminPage />
              </RouteGuard>
            }
          />
          <Route
            path="/admin/audit"
            element={
              <RouteGuard allowedRoles={['admin']}>
                <AdminPage />
              </RouteGuard>
            }
          />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

export function App(): React.ReactElement {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
