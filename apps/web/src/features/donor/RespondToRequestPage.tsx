import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiFetch } from '../../lib/api/index.js';
import type { BloodRequestDetails } from './donor-types.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { Skeleton } from '../../components/ui/Skeleton.js';
import { Toast } from '../../components/ui/Toast.js';

export function RespondToRequestPage(): React.ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [requestData, setRequestData] = useState<BloodRequestDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [optimisticResponse, setOptimisticResponse] = useState<'accepted' | 'declined' | null>(null);
  const [toastNotification, setToastNotification] = useState<{
    title: string;
    description: string;
    variant: 'info' | 'urgent';
  } | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadRequest() {
      if (!id) return;
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const data = await apiFetch<BloodRequestDetails>(`/api/v1/requests/${id}`);
        if (isMounted) { setRequestData(data); }
      } catch {
        if (isMounted) {
          setErrorMessage('Could not load emergency request details. The request may have expired or been fulfilled.');
        }
      } finally {
        if (isMounted) { setIsLoading(false); }
      }
    }
    loadRequest();
    return () => { isMounted = false; };
  }, [id]);

  const handleAction = async (action: 'accept' | 'decline') => {
    if (!id) return;

    const previousState = optimisticResponse;
    setOptimisticResponse(action === 'accept' ? 'accepted' : 'declined');

    try {
      await apiFetch<{ response: 'accepted' | 'declined'; message: string }>(
        `/api/v1/requests/${id}/respond`,
        { method: 'POST', body: JSON.stringify({ action }) }
      );

      setToastNotification({
        title: action === 'accept' ? 'Request Accepted' : 'Request Declined',
        description:
          action === 'accept'
            ? 'Thank you. Your contact details have been securely shared with the hospital emergency team.'
            : 'You declined this request. Your availability status has been preserved.',
        variant: action === 'accept' ? 'info' : 'urgent'
      });
    } catch {
      setOptimisticResponse(previousState);
      setToastNotification({
        title: 'Action Failed',
        description: 'Unable to record your response. Please try again.',
        variant: 'urgent'
      });
    }
  };

  const isUrgent = requestData?.urgency === 'critical' || requestData?.urgency === 'urgent';

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-5">
      {toastNotification && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast
            title={toastNotification.title}
            description={toastNotification.description}
            variant={toastNotification.variant}
            onDismiss={() => setToastNotification(null)}
          />
        </div>
      )}

      {/* Nav row */}
      <div className="flex items-center justify-between">
        <Button variant="outline-sm" onClick={() => navigate('/donor')}>
          ← Donor Hub
        </Button>
        <span className="font-mono text-[11px] text-[#7d8187] uppercase tracking-wider">
          Request #{id?.slice(0, 8)}
        </span>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <Eyebrow variant={isUrgent ? 'sunset' : 'breeze'} size="sm">
                EMERGENCY DISPATCH
              </Eyebrow>
              <CardTitle className="mt-0.5">Blood Donation Request</CardTitle>
            </div>
            {requestData && (
              <Badge variant={isUrgent ? 'urgent' : 'neutral'}>
                {requestData.urgency.toUpperCase() === 'CRITICAL' ? 'CRITICAL PRIORITY' : requestData.urgency.toUpperCase()}
              </Badge>
            )}
          </div>
          <CardDescription>
            A verified healthcare facility has requested emergency blood matching your biological profile. Review the details before responding.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton variant="rect" className="h-24" />
              <Skeleton variant="text" className="w-full h-8" />
              <Skeleton variant="text" className="w-3/4 h-8" />
            </div>
          ) : errorMessage ? (
            <div role="alert" className="p-4 rounded-lg bg-[#ff7a17]/8 border border-[#ff7a17]/30 text-xs font-mono text-[#ffc285] space-y-2">
              <p className="font-semibold">{errorMessage}</p>
              <p className="text-[#7d8187]">
                Emergency requests expire automatically when required units are fulfilled by earlier responding donors.
              </p>
            </div>
          ) : requestData ? (
            <>
              {/* Key metrics strip */}
              <div className="grid grid-cols-4 gap-px bg-[#212327] rounded-lg overflow-hidden">
                <MetricCell label="Blood Group" value={requestData.bloodGroup} large accent />
                <MetricCell label="Component" value={requestData.component} capitalize />
                <MetricCell
                  label="Units Needed"
                  value={`${requestData.unitsRequired - requestData.unitsFulfilled} left`}
                />
                <MetricCell
                  label="Urgency"
                  value={requestData.urgency.toUpperCase()}
                  urgent={isUrgent}
                />
              </div>

              {/* Hospital info */}
              <div className="p-4 rounded-lg bg-[#0e0f11] border border-[#212327] space-y-1.5">
                <span className="block font-mono uppercase text-[10px] tracking-widest text-[#7d8187]">
                  Requesting Institution
                </span>
                <p className="text-sm font-medium text-[#dadbdf]">{requestData.hospitalName}</p>
                <p className="text-xs text-[#7d8187]">{requestData.hospitalAddress}</p>
                <p className="text-xs font-mono text-[#a0c3ec] pt-0.5">
                  Approximate proximity: ~3.2 km distance band
                </p>
              </div>

              {/* Decision status */}
              {optimisticResponse && (
                <div
                  role="status"
                  className={`flex items-center justify-between px-4 py-3 rounded-[8px] border font-mono text-xs ${
                    optimisticResponse === 'accepted'
                      ? 'border-[#a0c3ec]/40 bg-[#1a1c20] text-[#a0c3ec]'
                      : 'border-[#212327] bg-[#1a1c20] text-[#7d8187]'
                  }`}
                >
                  <span>
                    Decision: <strong>{optimisticResponse.toUpperCase()}</strong>
                  </span>
                  <span>
                    {optimisticResponse === 'accepted'
                      ? 'Emergency request accepted. Contact revealed to hospital.'
                      : 'Declined voluntarily'}
                  </span>
                </div>
              )}

              {/* Action footer */}
              <div className="pt-4 border-t border-[#212327] space-y-3">
                <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#7d8187] gap-2">
                  <span>Your phone number and identity remain cloaked unless you accept.</span>
                  <a href="/privacy" className="text-[#a0c3ec] hover:underline font-mono text-[11px] shrink-0">
                    Privacy safeguards →
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleAction('decline')}
                    disabled={optimisticResponse === 'declined'}
                    className="w-full sm:w-auto"
                  >
                    {optimisticResponse === 'declined' ? 'Declined' : 'Decline Request'}
                  </Button>

                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => handleAction('accept')}
                    disabled={optimisticResponse === 'accepted'}
                    className="w-full sm:w-auto"
                  >
                    {optimisticResponse === 'accepted' ? 'Accepted' : 'Accept & Reveal Contact'}
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

/* ── Internal helpers ── */

function MetricCell({
  label,
  value,
  large,
  accent,
  urgent,
  capitalize,
}: {
  label: string;
  value: string;
  large?: boolean;
  accent?: boolean;
  urgent?: boolean;
  capitalize?: boolean;
}) {
  const valueColor = accent
    ? 'text-[#ffc285]'
    : urgent
    ? 'text-[#ffc285] font-mono'
    : 'text-[#dadbdf]';

  return (
    <div className="bg-[#1a1c20] px-3 py-3">
      <span className="block font-mono uppercase text-[10px] tracking-widest text-[#7d8187] mb-1">{label}</span>
      <span className={`${large ? 'text-2xl font-semibold' : 'text-sm font-medium'} ${valueColor} ${capitalize ? 'capitalize' : ''}`}>
        {value}
      </span>
    </div>
  );
}

export default RespondToRequestPage;
