import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { apiFetch } from '../../lib/api/index.js';
import type { DonorProfile } from './donor-types.js';
import { DonorProfileCard } from './DonorProfileCard.js';
import { DonorAvailabilityCard } from './DonorAvailabilityCard.js';
import { DonationHistoryCard } from './DonationHistoryCard.js';
import { LocationConsentCard } from './LocationConsentCard.js';
import { NotificationInbox } from './NotificationInbox.js';
import { Badge } from '../../components/ui/Badge.js';
import { Skeleton } from '../../components/ui/Skeleton.js';
import { Button } from '../../components/ui/Button.js';

function getInitials(name?: string): string {
  if (!name) return 'VD';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'VD';
  const first = parts[0] ?? '';
  if (parts.length === 1) return first.slice(0, 2).toUpperCase() || 'VD';
  const last = parts[parts.length - 1] ?? '';
  return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase() || 'VD';
}

function getBloodTypeLabel(group?: string): string {
  switch (group) {
    case 'O-':  return 'Universal Donor';
    case 'O+':  return 'High Demand';
    case 'AB+': return 'Universal Recipient';
    case 'AB-': return 'Universal Plasma Donor';
    default:    return 'Verified Donor';
  }
}

export function DonorPage(): React.ReactElement {
  const [profile, setProfile] = useState<DonorProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await apiFetch<DonorProfile>('/api/v1/donors/me');
      setProfile(data);
    } catch {
      setErrorMessage('Unable to load donor profile.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const isEligibleNow = useMemo(() => {
    if (!profile) return false;
    return !profile.eligibleAfter || new Date(profile.eligibleAfter) <= new Date();
  }, [profile]);

  /* ── Loading ── */
  if (isLoading) {
    return (
      <div className="w-full pb-10 space-y-6">
        {/* Header skeleton */}
        <Skeleton variant="rect" className="h-20 rounded-xl" />
        {/* Alert banner skeleton */}
        <Skeleton variant="rect" className="h-40 rounded-xl" />
        {/* Two-col grid skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-5">
            <Skeleton variant="rect" className="h-52 rounded-xl" />
            <Skeleton variant="rect" className="h-52 rounded-xl" />
          </div>
          <div className="space-y-5">
            <Skeleton variant="rect" className="h-52 rounded-xl" />
            <Skeleton variant="rect" className="h-52 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  /* ── Error ── */
  if (errorMessage || !profile) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
        <div className="w-10 h-10 rounded-full border border-[#ff7a17]/40 bg-[#ff7a17]/8 flex items-center justify-center text-[#ffc285] text-sm font-mono">
          !
        </div>
        <div>
          <p className="text-sm font-medium text-[#dadbdf]">{errorMessage || 'Profile could not be loaded.'}</p>
          <p className="text-xs text-[#7d8187] mt-1 max-w-xs">
            Unable to reach the donor service. Check your connection and retry.
          </p>
        </div>
        <Button variant="outline" onClick={fetchProfile}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full pb-12">

      {/* ════════════════════════════════════════
          HEADER — identity + key stats in one row
          ════════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-5 border-b border-[#212327]">
        {/* Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 rounded-lg bg-[#1a1c20] border border-[#212327] flex items-center justify-center font-mono font-semibold text-sm text-[#dadbdf] select-none">
            {getInitials(profile.fullName)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#ffffff]">{profile.fullName}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded border border-emerald-500/25 bg-emerald-500/8 text-emerald-400">
                Verified
              </span>
            </div>
            <p className="text-xs text-[#7d8187] mt-0.5">Donor Hub · ID {profile.id.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Blood group */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1c20] border border-[#212327]">
            <span className="font-mono text-sm font-bold text-[#ffc285]">{profile.bloodGroup}</span>
            <span className="text-[10px] font-mono text-[#7d8187]">· {getBloodTypeLabel(profile.bloodGroup)}</span>
          </div>
          {/* Eligibility */}
          <span className={`text-xs font-mono px-2.5 py-1.5 rounded-lg border ${
            isEligibleNow
              ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-400'
              : 'border-[#ff7a17]/25 bg-[#ff7a17]/8 text-[#ffc285]'
          }`}>
            {isEligibleNow ? 'Eligible' : 'In cooldown'}
          </span>
          {/* Dispatch */}
          <Badge variant={profile.isAvailable ? 'success' : 'neutral'} dot>
            {profile.isAvailable ? 'Active' : 'Paused'}
          </Badge>
        </div>
      </div>

      {/* ════════════════════════════════════════
          ROW 1 — Notification Inbox (full width)
          The most time-critical section gets
          maximum real estate & top position.
          ════════════════════════════════════════ */}
      <NotificationInbox />

      {/* ════════════════════════════════════════
          ROW 2 — Two balanced columns
          Left:  Availability + Location (controls)
          Right: Profile form + Donation history
          ════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

        {/* ── Left column: Action controls ── */}
        <div className="flex flex-col gap-5">
          <DonorAvailabilityCard
            profile={profile}
            onProfileUpdated={(up) => setProfile(up)}
          />
          <LocationConsentCard
            profile={profile}
            onLocationSaved={fetchProfile}
          />
        </div>

        {/* ── Right column: Profile data ── */}
        <div className="flex flex-col gap-5">
          <DonorProfileCard
            profile={profile}
            onProfileUpdated={(up) => setProfile(up)}
          />
          <DonationHistoryCard />
        </div>

      </div>
    </div>
  );
}

export default DonorPage;
