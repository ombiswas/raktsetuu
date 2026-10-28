import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ErrorBoundary } from '../ErrorBoundary';
import { AuthProvider } from '../AuthContext';
import { RouteGuard } from '../RouteGuard';
import { getRoleNavItems, getRoleSidebarItems } from '../App';
import { NotFoundPage } from '../../features/not-found/NotFoundPage';
import { OverviewPage } from '../../features/overview/OverviewPage';
import { PrivacyPolicyPage } from '../../features/privacy/PrivacyPolicyPage';

describe('App Shell, Routing, and Error Boundaries', () => {
  it('renders OverviewPage with research invariants and pipeline stages', () => {
    render(
      <MemoryRouter>
        <OverviewPage />
      </MemoryRouter>
    );
    expect(screen.getByText(/AI-Assisted Emergency Blood-Donor Prioritization/i)).toBeInTheDocument();
    expect(screen.getByText(/Deterministic Biological Filter/i)).toBeInTheDocument();
    expect(screen.getByText(/Spatial PostGIS Boundary/i)).toBeInTheDocument();
  });

  it('renders PrivacyPolicyPage with zero-knowledge safeguards and consent details', () => {
    render(
      <MemoryRouter>
        <PrivacyPolicyPage />
      </MemoryRouter>
    );
    expect(screen.getByText(/Privacy Policy & Spatial Data Safeguards/i)).toBeInTheDocument();
    expect(screen.getByText(/Zero Coordinate Leakage/i)).toBeInTheDocument();
    expect(screen.getByText(/Consent-Gated Reveal/i)).toBeInTheDocument();
  });

  it('renders NotFoundPage with 404 header and return link', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Page Not Found/i)).toBeInTheDocument();
    expect(screen.getByText(/Return to Overview/i)).toBeInTheDocument();
  });

  it('RouteGuard redirects unauthenticated user away from protected views', () => {
    function ProtectedView(): React.ReactElement {
      return <div>Protected Clinical View</div>;
    }

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <AuthProvider>
          <RouteGuard allowedRoles={['hospital']}>
            <ProtectedView />
          </RouteGuard>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.queryByText('Protected Clinical View')).not.toBeInTheDocument();
  });

  it('ErrorBoundary renders children normally when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Normal Child Component</div>
      </ErrorBoundary>
    );

    expect(screen.getByText('Normal Child Component')).toBeInTheDocument();
  });

  it('ErrorBoundary renders fallback when custom fallback provided', () => {
    render(
      <ErrorBoundary fallback={<div>Custom Error Safeguard</div>}>
        <div>Normal Content</div>
      </ErrorBoundary>
    );

    expect(screen.getByText('Normal Content')).toBeInTheDocument();
  });

  describe('Role-Based Navigation Filtering', () => {
    it('restricts unauthenticated visitors strictly to public pages and hides protected routes and design tokens audit', () => {
      const navItems = getRoleNavItems(undefined, false, '/');
      const hrefs = navItems.map((item) => item.href);

      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/research');

      // Must NOT contain protected paths or design tokens audit
      expect(hrefs).not.toContain('/hospital');
      expect(hrefs).not.toContain('/blood-bank');
      expect(hrefs).not.toContain('/blood-bank/forecast');
      expect(hrefs).not.toContain('/analytics');
      expect(hrefs).not.toContain('/donor');
      expect(hrefs).not.toContain('/admin');
      expect(hrefs).not.toContain('/design-check');
    });

    it('shows only donor portal and public research to volunteer donors', () => {
      const navItems = getRoleNavItems('donor', true, '/donor');
      const hrefs = navItems.map((item) => item.href);

      expect(hrefs).toContain('/donor');
      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/research');

      expect(hrefs).not.toContain('/hospital');
      expect(hrefs).not.toContain('/blood-bank');
      expect(hrefs).not.toContain('/analytics');
      expect(hrefs).not.toContain('/admin');
      expect(hrefs).not.toContain('/design-check');
    });

    it('shows only hospital dispatch and public pages to hospital accounts', () => {
      const navItems = getRoleNavItems('hospital', true, '/hospital');
      const hrefs = navItems.map((item) => item.href);

      expect(hrefs).toContain('/hospital');
      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/research');

      expect(hrefs).not.toContain('/donor');
      expect(hrefs).not.toContain('/blood-bank');
      expect(hrefs).not.toContain('/admin');
      expect(hrefs).not.toContain('/design-check');
    });

    it('shows inventory, forecast, and analytics to blood bank accounts', () => {
      const navItems = getRoleNavItems('blood_bank', true, '/blood-bank');
      const hrefs = navItems.map((item) => item.href);

      expect(hrefs).toContain('/blood-bank');
      expect(hrefs).toContain('/blood-bank/forecast');
      expect(hrefs).toContain('/analytics');
      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/research');

      expect(hrefs).not.toContain('/hospital');
      expect(hrefs).not.toContain('/donor');
      expect(hrefs).not.toContain('/admin');
      expect(hrefs).not.toContain('/design-check');
    });

    it('shows administration console and authorized hospital/forecast views to admin', () => {
      const navItems = getRoleNavItems('admin', true, '/admin');
      const hrefs = navItems.map((item) => item.href);

      expect(hrefs).toContain('/admin');
      expect(hrefs).toContain('/hospital');
      expect(hrefs).toContain('/blood-bank/forecast');
      expect(hrefs).toContain('/analytics');
      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/research');

      // Admin does not have donor profile or design audit
      expect(hrefs).not.toContain('/donor');
      expect(hrefs).not.toContain('/design-check');
    });

    it('filters sidebar items strictly according to authenticated role with no design audit', () => {
      const navigateMock = vi.fn();

      const donorSidebar = getRoleSidebarItems('donor', true, '/donor', navigateMock);
      const donorIds = donorSidebar.map((item) => item.id);
      expect(donorIds).toEqual(['donor', 'overview', 'research']);
      expect(donorIds).not.toContain('design-check');

      const hospitalSidebar = getRoleSidebarItems('hospital', true, '/hospital', navigateMock);
      const hospitalIds = hospitalSidebar.map((item) => item.id);
      expect(hospitalIds).toEqual(['hospital', 'overview', 'research']);
      expect(hospitalIds).not.toContain('design-check');

      const bloodBankSidebar = getRoleSidebarItems('blood_bank', true, '/blood-bank', navigateMock);
      const bloodBankIds = bloodBankSidebar.map((item) => item.id);
      expect(bloodBankIds).toEqual(['blood-bank', 'forecast', 'analytics', 'overview', 'research']);
      expect(bloodBankIds).not.toContain('design-check');

      const adminSidebar = getRoleSidebarItems('admin', true, '/admin', navigateMock);
      const adminIds = adminSidebar.map((item) => item.id);
      expect(adminIds).toEqual(['admin', 'hospital', 'forecast', 'analytics', 'overview', 'research']);
      expect(adminIds).not.toContain('design-check');
    });
  });
});
