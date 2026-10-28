import React, { useState, useRef, useEffect } from 'react';
import { Badge } from './Badge.js';

export interface UserProfileMenuProps {
  user: {
    fullName?: string | undefined;
    email: string;
    role: string;
  };
  onLogout: () => void;
  onNavigate?: (href: string) => void;
}

function getInitials(name?: string, email?: string): string {
  const source = name && name.trim().length > 0 ? name : email || 'User';
  const parts = source.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  const first = parts[0] ?? '';
  if (parts.length === 1) return first.slice(0, 2).toUpperCase() || 'U';
  const last = parts[parts.length - 1] ?? '';
  const firstChar = first.length > 0 ? first[0] : '';
  const lastChar = last.length > 0 ? last[0] : '';
  return `${firstChar}${lastChar}`.toUpperCase() || 'U';
}

export function UserProfileMenu({
  user,
  onLogout,
  onNavigate
}: UserProfileMenuProps): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const initials = getInitials(user.fullName, user.email);

  const getRoleBadgeVariant = (role: string): 'neutral' | 'urgent' | 'info' | 'success' => {
    switch (role) {
      case 'donor':
        return 'info';
      case 'hospital':
        return 'urgent';
      case 'blood_bank':
        return 'neutral';
      case 'admin':
        return 'urgent';
      default:
        return 'neutral';
    }
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(href);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Full Rounded Profile Icon Trigger Button (No Arrow) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`User profile menu for ${user.fullName || user.email}`}
        className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-canvas-subtle bg-gradient-to-br from-[#2a2e39] to-[#1c1f26] hover:border-canvas-muted hover:shadow-md text-canvas-fg flex items-center justify-center font-mono font-medium text-xs sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-sunset-glow/50 cursor-pointer shadow-inner"
      >
        <span>{initials}</span>
        <span
          className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-canvas-base"
          aria-hidden="true"
        />
      </button>

      {/* Profile Dropdown Popover */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-[#181a20] border border-canvas-subtle shadow-2xl p-3.5 z-50 flex flex-col gap-3 backdrop-blur-md animate-in fade-in zoom-in-95"
        >
          {/* User Identity Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2a2e39] to-[#1c1f26] border border-canvas-subtle flex items-center justify-center font-mono font-semibold text-sm text-canvas-fg shrink-0 shadow-inner">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-canvas-fg truncate">
                {user.fullName || 'Authenticated User'}
              </div>
              <div className="text-xs font-mono text-canvas-muted truncate">
                {user.email}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-canvas-muted">
              ACCESS ROLE
            </span>
            <Badge variant={getRoleBadgeVariant(user.role)} className="text-[10px] py-0 px-2">
              {user.role.toUpperCase()}
            </Badge>
          </div>

          <div className="border-t border-canvas-subtle/50" />

          {/* Quick Context Navigation */}
          <div className="flex flex-col gap-1 text-xs">
            {user.role === 'donor' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/donor')}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-canvas-fg hover:bg-canvas-card/60 transition-colors flex items-center justify-between"
              >
                <span>Donor Operations Hub</span>
                <span className="text-canvas-muted text-[10px] font-mono">→</span>
              </button>
            )}

            {user.role === 'hospital' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/hospital')}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-canvas-fg hover:bg-canvas-card/60 transition-colors flex items-center justify-between"
              >
                <span>Hospital Dispatch Radar</span>
                <span className="text-canvas-muted text-[10px] font-mono">→</span>
              </button>
            )}

            {user.role === 'blood_bank' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/blood-bank')}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-canvas-fg hover:bg-canvas-card/60 transition-colors flex items-center justify-between"
              >
                <span>Blood Bank Inventory</span>
                <span className="text-canvas-muted text-[10px] font-mono">→</span>
              </button>
            )}

            {user.role === 'admin' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/admin')}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-canvas-fg hover:bg-canvas-card/60 transition-colors flex items-center justify-between"
              >
                <span>Admin Console</span>
                <span className="text-canvas-muted text-[10px] font-mono">→</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleLinkClick('/privacy')}
              className="w-full text-left px-2.5 py-1.5 rounded-lg text-canvas-muted hover:text-canvas-fg hover:bg-canvas-card/60 transition-colors flex items-center justify-between"
            >
              <span>Privacy &amp; Data Ethics Policy</span>
              <span className="text-canvas-muted text-[10px] font-mono">→</span>
            </button>
          </div>

          <div className="border-t border-canvas-subtle/50" />

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onLogout();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-sunset-edge/40 bg-sunset-edge/10 text-sunset-glow hover:bg-sunset-edge/20 text-xs font-mono font-medium transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default UserProfileMenu;
