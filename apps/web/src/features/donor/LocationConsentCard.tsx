import React, { useState } from 'react';
import { apiFetch } from '../../lib/api/index.js';
import type { DonorProfile } from './donor-types.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { TextInput } from '../../components/ui/TextInput.js';

export interface LocationConsentCardProps {
  profile: DonorProfile;
  onLocationSaved?: () => void;
}

export function LocationConsentCard({
  profile,
  onLocationSaved
}: LocationConsentCardProps): React.ReactElement {
  const [latitude, setLatitude] = useState<number | ''>(28.6139);
  const [longitude, setLongitude] = useState<number | ''>(77.209);
  const [consentGiven, setConsentGiven] = useState<boolean>(false);
  const [isGpsLoading, setIsGpsLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedCoarseCenter, setSavedCoarseCenter] = useState<{
    lat: number;
    lng: number;
    updatedAt: string;
  } | null>(
    profile.hasLocation
      ? {
          lat: 28.6139,
          lng: 77.209,
          updatedAt: profile.locationUpdatedAt || new Date().toISOString()
        }
      : null
  );

  // Browser Geolocation API strictly on user click - never auto-requests on mount
  const handleAcquireGps = () => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (!('geolocation' in navigator)) {
      setErrorMessage('Geolocation API is not supported by your browser. Please enter coordinates manually.');
      return;
    }

    setIsGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(Number(pos.coords.latitude.toFixed(6)));
        setLongitude(Number(pos.coords.longitude.toFixed(6)));
        setIsGpsLoading(false);
        setStatusMessage('GPS coordinates acquired from your device.');
      },
      (err) => {
        setIsGpsLoading(false);
        if (err.code === 1) {
          setErrorMessage('Location permission was denied. You can enter your coordinates manually below.');
        } else if (err.code === 2) {
          setErrorMessage('Location position unavailable. Please enter coordinates manually.');
        } else {
          setErrorMessage('Location request timed out. Please try again or enter manually.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (!consentGiven) {
      setErrorMessage('Explicit consent is required before storing location data.');
      return;
    }

    if (latitude === '' || longitude === '') {
      setErrorMessage('Please provide valid latitude and longitude coordinates.');
      return;
    }

    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      setErrorMessage('Latitude must be between -90 and 90, and longitude between -180 and 180.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiFetch<{ message: string; locationUpdatedAt: string }>(
        '/api/v1/donors/me/location',
        {
          method: 'PUT',
          body: JSON.stringify({
            latitude: Number(latitude),
            longitude: Number(longitude),
            consentGiven: true
          })
        }
      );

      setSavedCoarseCenter({
        lat: Number(latitude),
        lng: Number(longitude),
        updatedAt: res.locationUpdatedAt
      });
      setStatusMessage('Geospatial location saved with explicit consent.');
      if (onLocationSaved) {
        onLocationSaved();
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update location.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="relative">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow variant="breeze" size="sm">TRANSPARENCY DISCLOSURE &amp; CONSENT NOTICE</Eyebrow>
            <CardTitle className="mt-0.5">Location &amp; Proximity Routing</CardTitle>
          </div>
          <Badge variant={savedCoarseCenter ? 'success' : 'neutral'}>
            {savedCoarseCenter ? 'Set' : 'Not Set'}
          </Badge>
        </div>
        <CardDescription>
          RaktSetu stores only your approximate coordinates for proximity matching. Your exact address is never disclosed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Disclosure notice */}
        <div className="flex items-start justify-between gap-3 p-3 rounded-[8px] bg-[#1a1c20] border border-[#212327] text-xs">
          <p className="text-[#7d8187] leading-relaxed">
            Your coordinates are used strictly to calculate proximity bands for urgent hospital requests. They are never shared with hospitals, patients, or third parties.
          </p>
          <a href="/privacy" className="text-[#a0c3ec] hover:underline text-[11px] font-mono shrink-0 mt-0.5">
            Policy →
          </a>
        </div>

        {/* Location form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* GPS acquisition row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#dadbdf]">Coordinate Acquisition</p>
              <p className="text-xs text-[#7d8187] mt-0.5">
                Use your device GPS or enter coordinates manually. Never auto-triggered.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleAcquireGps}
              isLoading={isGpsLoading}
              className="shrink-0"
            >
              Acquire via Device GPS
            </Button>
          </div>

          {/* Coordinate inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              label="Latitude (−90 to 90)"
              type="number"
              step="any"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value === '' ? '' : parseFloat(e.target.value))}
              required
            />
            <TextInput
              label="Longitude (−180 to 180)"
              type="number"
              step="any"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value === '' ? '' : parseFloat(e.target.value))}
              required
            />
          </div>

          {/* Consent checkbox */}
          <label
            htmlFor="location-consent-checkbox"
            className="flex items-start gap-3 p-3 rounded-[8px] border border-[#212327] bg-[#1a1c20] cursor-pointer select-none group"
          >
            <input
              id="location-consent-checkbox"
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#212327] bg-[#191919] accent-[#dadbdf] cursor-pointer"
            />
            <span className="text-xs text-[#dadbdf] leading-relaxed">
              I give explicit, informed consent for RaktSetu to store my approximate coordinates for emergency dispatch matching. My precise location is never publicly disclosed.
            </span>
          </label>

          {/* Status / error banners */}
          {errorMessage && (
            <div role="alert" className="p-3 rounded-[8px] bg-[#ff7a17]/8 border border-[#ff7a17]/30 text-xs font-mono text-[#ffc285]">
              {errorMessage}
            </div>
          )}
          {statusMessage && (
            <div role="status" className="p-3 rounded-[8px] bg-[#a0c3ec]/8 border border-[#a0c3ec]/30 text-xs font-mono text-[#a0c3ec]">
              {statusMessage}
            </div>
          )}

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={!consentGiven}
            >
              Save Location with Explicit Consent
            </Button>
          </div>
        </form>

        {/* Saved location preview */}
        {savedCoarseCenter && (
          <div className="pt-4 border-t border-[#212327] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <Eyebrow size="sm">PRIVACY RADIUS</Eyebrow>
                <p className="text-sm font-medium text-[#dadbdf] mt-0.5">Coarse Coverage Area</p>
              </div>
              <span className="text-[11px] font-mono text-[#7d8187]">
                Updated {new Date(savedCoarseCenter.updatedAt).toLocaleTimeString()}
              </span>
            </div>

            {/* Visual privacy circle */}
            <div
              data-testid="coarse-circle-view"
              className="h-44 w-full bg-[#1a1c20] rounded-[8px] border border-[#212327] relative flex items-center justify-center overflow-hidden"
              aria-label="Coarse approximate location circle without pinpoint marker"
            >
              {/* Dot grid background */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px)',
                  backgroundSize: '18px 18px'
                }}
              />

              {/* Privacy rings */}
              <div className="relative flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-[#a0c3ec]/30 bg-[#a0c3ec]/4 animate-pulse flex items-center justify-center">
                  <div className="w-18 h-18 rounded-full border border-dashed border-[#a0c3ec]/50 bg-[#a0c3ec]/8 flex items-center justify-center">
                    <span className="font-mono text-[10px] text-[#a0c3ec] font-medium">~2.5 km</span>
                  </div>
                </div>
              </div>

              {/* Privacy note */}
              <div className="absolute bottom-2 inset-x-2 text-center text-[10px] font-mono text-[#7d8187] bg-[#191919]/90 py-1 px-2 rounded-[6px] border border-[#212327]">
                Coarse radius representation. Precise coordinates are obfuscated.
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
