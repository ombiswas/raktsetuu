import React, { useState } from 'react';
import { apiFetch } from '../../lib/api/index.js';
import type { DonorProfile } from './donor-types.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { TextInput } from '../../components/ui/TextInput.js';

export interface DonorAvailabilityCardProps {
  profile: DonorProfile;
  onProfileUpdated: (updated: DonorProfile) => void;
}

export function DonorAvailabilityCard({
  profile,
  onProfileUpdated
}: DonorAvailabilityCardProps): React.ReactElement {
  const [isAvailable, setIsAvailable] = useState<boolean>(profile.isAvailable);
  const [availableFrom, setAvailableFrom] = useState<string>(
    profile.availableFrom ? profile.availableFrom.slice(0, 16) : ''
  );
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isEligibleNow = !profile.eligibleAfter || new Date(profile.eligibleAfter) <= new Date();

  const handleToggle = async (newAvailable: boolean) => {
    setIsUpdating(true);
    setErrorMessage(null);
    try {
      const payload: { isAvailable: boolean; availableFrom?: string | null } = {
        isAvailable: newAvailable
      };

      if (!newAvailable && availableFrom) {
        payload.availableFrom = new Date(availableFrom).toISOString();
      } else if (newAvailable) {
        payload.availableFrom = null;
      }

      const updated = await apiFetch<DonorProfile>('/api/v1/donors/me', {
        method: 'PATCH',
        body: JSON.stringify(payload)
      });

      setIsAvailable(updated.isAvailable);
      if (!updated.isAvailable && updated.availableFrom) {
        setAvailableFrom(updated.availableFrom.slice(0, 16));
      } else {
        setAvailableFrom('');
      }
      onProfileUpdated(updated);
    } catch {
      setErrorMessage('Failed to update availability status.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleScheduledSave = async () => {
    if (!availableFrom) return;
    setIsUpdating(true);
    setErrorMessage(null);
    try {
      const updated = await apiFetch<DonorProfile>('/api/v1/donors/me', {
        method: 'PATCH',
        body: JSON.stringify({
          isAvailable: false,
          availableFrom: new Date(availableFrom).toISOString()
        })
      });
      setIsAvailable(false);
      onProfileUpdated(updated);
    } catch {
      setErrorMessage('Failed to save scheduled availability.');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow variant={isAvailable ? 'breeze' : 'sunset'} size="sm">
              DISPATCH READINESS
            </Eyebrow>
            <CardTitle className="mt-0.5">Availability &amp; Cooldown</CardTitle>
          </div>
          <Badge variant={isAvailable ? 'success' : 'neutral'} dot>
            {isAvailable ? 'Active' : 'Paused'}
          </Badge>
        </div>
        <CardDescription>
          When active, the priority engine includes you in candidate runs. Pause or schedule a reactivation time below.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Eligibility row */}
        <div className="flex items-center justify-between gap-3 p-3 rounded-[8px] bg-[#1a1c20] border border-[#212327] text-xs">
          <div>
            <span className="block font-mono uppercase text-[10px] tracking-widest text-[#7d8187] mb-0.5">
              Donation Interval
            </span>
            <span className="font-medium text-[#dadbdf]">
              {isEligibleNow
                ? 'Statutory 90-day cooldown satisfied — clinically eligible'
                : `Next eligible: ${new Date(profile.eligibleAfter!).toLocaleDateString()}`}
            </span>
          </div>
          <Badge variant={isEligibleNow ? 'success' : 'urgent'}>
            {isEligibleNow ? 'Eligible' : 'Cooldown'}
          </Badge>
        </div>

        {/* Toggle row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#dadbdf]">
              {isAvailable ? 'Ready for dispatch' : 'Dispatch paused'}
            </p>
            <p className="text-xs text-[#7d8187] mt-0.5">
              {isAvailable
                ? 'You will be notified when a matching request is created nearby.'
                : 'You will not receive alerts until reactivated.'}
            </p>
          </div>
          <Button
            type="button"
            variant={isAvailable ? 'primary' : 'outline'}
            onClick={() => handleToggle(!isAvailable)}
            isLoading={isUpdating}
          >
            {isAvailable ? 'Pause availability' : 'Activate availability'}
          </Button>
        </div>

        {/* Scheduled reactivation */}
        {!isAvailable && (
          <div className="pt-3 border-t border-[#212327] space-y-3">
            <p className="text-xs text-[#7d8187]">
              Schedule an automatic reactivation date:
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1">
                <TextInput
                  label="Reactivate at"
                  type="datetime-local"
                  value={availableFrom}
                  onChange={(e) => setAvailableFrom(e.target.value)}
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleScheduledSave}
                isLoading={isUpdating}
                disabled={!availableFrom}
              >
                Save Schedule
              </Button>
            </div>
          </div>
        )}

        {errorMessage && (
          <div role="alert" className="p-3 rounded-[8px] bg-[#ff7a17]/8 border border-[#ff7a17]/30 text-xs font-mono text-[#ffc285]">
            {errorMessage}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
