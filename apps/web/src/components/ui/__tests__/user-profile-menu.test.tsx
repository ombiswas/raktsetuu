import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserProfileMenu } from '../UserProfileMenu.js';

describe('UserProfileMenu Component', () => {
  const mockUser = {
    fullName: 'Aarav Patel',
    email: 'aarav.patel@example.com',
    role: 'donor'
  };

  it('renders trigger button with initials and hides menu initially', () => {
    render(<UserProfileMenu user={mockUser} onLogout={vi.fn()} />);

    // Trigger button should be present with initials "AP"
    const trigger = screen.getByRole('button', { name: /user profile menu for aarav patel/i });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Menu content shouldn't be visible yet
    expect(screen.queryByText('aarav.patel@example.com')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /sign out/i })).not.toBeInTheDocument();
  });

  it('opens menu on click displaying name, email, role badge, and calls sign out', async () => {
    const user = userEvent.setup();
    const handleLogout = vi.fn();
    const handleNavigate = vi.fn();

    render(
      <UserProfileMenu
        user={mockUser}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
    );

    const trigger = screen.getByRole('button', { name: /user profile menu for aarav patel/i });
    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Aarav Patel')).toBeInTheDocument();
    expect(screen.getByText('aarav.patel@example.com')).toBeInTheDocument();
    expect(screen.getByText('DONOR')).toBeInTheDocument();

    const signOutBtn = screen.getByRole('button', { name: /sign out/i });
    expect(signOutBtn).toBeInTheDocument();

    await user.click(signOutBtn);
    expect(handleLogout).toHaveBeenCalledTimes(1);
  });

  it('navigates to relevant portal link on click', async () => {
    const user = userEvent.setup();
    const handleNavigate = vi.fn();

    render(
      <UserProfileMenu
        user={mockUser}
        onLogout={vi.fn()}
        onNavigate={handleNavigate}
      />
    );

    const trigger = screen.getByRole('button', { name: /user profile menu for aarav patel/i });
    await user.click(trigger);

    const donorLink = screen.getByRole('button', { name: /donor operations hub/i });
    await user.click(donorLink);

    expect(handleNavigate).toHaveBeenCalledWith('/donor');
  });

  it('closes dropdown on Escape key press', async () => {
    const user = userEvent.setup();

    render(<UserProfileMenu user={mockUser} onLogout={vi.fn()} />);

    const trigger = screen.getByRole('button', { name: /user profile menu for aarav patel/i });
    await user.click(trigger);
    expect(screen.getByText('aarav.patel@example.com')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByText('aarav.patel@example.com')).not.toBeInTheDocument();
  });
});

