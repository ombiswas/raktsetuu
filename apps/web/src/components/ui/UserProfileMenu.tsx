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
      {/* Clean Full Rounded Profile Icon Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`User profile menu for ${user.fullName || user.email}`}
        className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#212327] bg-[#1a1c20] hover:border-[#7d8187] text-[#dadbdf] hover:text-[#ffffff] font-mono font-medium text-xs transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#ffffff]"
      >
        <span>{initials}</span>
      </button>

      {/* Profile Dropdown Popover */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 top-full mt-2 w-64 sm:w-72 rounded-[8px] bg-[#191919] border border-[#212327] p-3 z-50 flex flex-col gap-2.5 shadow-none"
        >
          {/* User Identity Header */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1a1c20] border border-[#212327] flex items-center justify-center font-mono font-medium text-xs text-[#dadbdf] shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-[#ffffff] truncate">
                {user.fullName || 'Authenticated User'}
              </div>
              <div className="text-xs font-mono text-[#7d8187] truncate">
                {user.email}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#7d8187]">
              ACCESS ROLE
            </span>
            <Badge variant={getRoleBadgeVariant(user.role)} size="sm">
              {user.role.toUpperCase()}
            </Badge>
          </div>

          <div className="border-t border-[#212327]" />

          {/* Quick Context Navigation */}
          <div className="flex flex-col gap-0.5 text-xs">
            {user.role === 'donor' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/donor')}
                className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[#dadbdf] hover:text-[#ffffff] hover:bg-[#1a1c20] transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span>Donor Operations Hub</span>
                <span className="text-[#7d8187] group-hover:text-[#dadbdf] text-[10px] font-mono transition-colors">→</span>
              </button>
            )}

            {user.role === 'hospital' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/hospital')}
                className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[#dadbdf] hover:text-[#ffffff] hover:bg-[#1a1c20] transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span>Hospital Dispatch Radar</span>
                <span className="text-[#7d8187] group-hover:text-[#dadbdf] text-[10px] font-mono transition-colors">→</span>
              </button>
            )}

            {user.role === 'blood_bank' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/blood-bank')}
                className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[#dadbdf] hover:text-[#ffffff] hover:bg-[#1a1c20] transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span>Blood Bank Inventory</span>
                <span className="text-[#7d8187] group-hover:text-[#dadbdf] text-[10px] font-mono transition-colors">→</span>
              </button>
            )}

            {user.role === 'admin' && (
              <button
                type="button"
                onClick={() => handleLinkClick('/admin')}
                className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[#dadbdf] hover:text-[#ffffff] hover:bg-[#1a1c20] transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span>Admin Console</span>
                <span className="text-[#7d8187] group-hover:text-[#dadbdf] text-[10px] font-mono transition-colors">→</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleLinkClick('/privacy')}
              className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[#7d8187] hover:text-[#ffffff] hover:bg-[#1a1c20] transition-colors flex items-center justify-between group cursor-pointer"
            >
              <span>Privacy &amp; Data Ethics Policy</span>
              <span className="text-[#7d8187] group-hover:text-[#dadbdf] text-[10px] font-mono transition-colors">→</span>
            </button>
          </div>

          <div className="border-t border-[#212327]" />

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onLogout();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] border border-[#212327] bg-[#1a1c20] hover:border-[#ff7a17] hover:text-[#ffc285] text-xs font-mono font-medium text-[#dadbdf] transition-colors cursor-pointer"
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
