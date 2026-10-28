import React from 'react';

export interface SidebarRowItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface AppShellProps {
  navBar: React.ReactNode;
  sidebarItems?: SidebarRowItem[] | undefined;
  children: React.ReactNode;
  footer?: React.ReactNode | undefined;
}

export function AppShell({
  navBar,
  sidebarItems,
  children,
  footer
}: AppShellProps): React.ReactElement {
  return (
    <div className="min-h-screen bg-canvas-base text-canvas-fg/90 flex flex-col font-sans">
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Primary Sticky Header */}
      {navBar}

      <div
        className={`flex-1 w-full max-w-7xl mx-auto ${
          sidebarItems && sidebarItems.length > 0 ? 'flex flex-col md:flex-row' : 'flex flex-col'
        }`}
      >
        {/* Sidebar Nav (Desktop >= 768px) */}
        {sidebarItems && sidebarItems.length > 0 && (
          <aside
            aria-label="Sidebar Navigation"
            className="w-full md:w-64 border-b md:border-b-0 md:border-r border-canvas-subtle p-4 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible shrink-0"
          >
            {sidebarItems.map((item) => {
              const Tag = item.href ? 'a' : 'button';
              const activeClass = item.active
                ? 'bg-canvas-card text-canvas-fg border-canvas-subtle'
                : 'bg-transparent text-canvas-muted hover:text-canvas-fg hover:bg-canvas-card/50 border-transparent';

              return (
                <Tag
                  key={item.id}
                  href={item.href}
                  onClick={item.onClick}
                  aria-current={item.active ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm font-normal transition-colors text-left no-underline whitespace-nowrap md:whitespace-normal ${activeClass}`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon && <span className="text-canvas-fg">{item.icon}</span>}
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-canvas-muted/10 border border-canvas-subtle text-canvas-fg">
                      {item.badge}
                    </span>
                  )}
                </Tag>
              );
            })}
          </aside>
        )}

        {/* Semantic Main Landmark */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 outline-none"
        >
          {children}
        </main>
      </div>

      {/* Semantic Footer */}
      {footer ? (
        <footer className="border-t border-canvas-subtle py-6 px-4 sm:px-6 lg:px-8 text-xs text-canvas-muted text-center">
          <div className="max-w-7xl mx-auto">{footer}</div>
        </footer>
      ) : (
        <footer className="border-t border-canvas-subtle py-6 px-4 sm:px-6 lg:px-8 text-xs text-canvas-muted text-center space-y-1.5">
          <div className="max-w-7xl mx-auto space-y-1.5">
            <p>© 2026 RaktSetu · Academic Research Prototype · No Clinical Decisions</p>
            <div className="flex items-center justify-center gap-3 text-[11px] text-canvas-muted">
              <a href="/" className="hover:text-canvas-fg no-underline">
                System Overview
              </a>
              <span>·</span>
              <a href="/research" className="hover:text-canvas-fg no-underline">
                Benchmark Metrics
              </a>
              <span>·</span>
              <a href="/privacy" className="hover:text-canvas-fg text-breeze-glow no-underline">
                Privacy Policy
              </a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
