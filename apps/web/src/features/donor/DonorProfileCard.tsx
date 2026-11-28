import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiFetch } from '../../lib/api/index.js';
import type { DonorProfile } from './donor-types.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Button } from '../../components/ui/Button.js';
import { TextInput } from '../../components/ui/TextInput.js';
import { Toast } from '../../components/ui/Toast.js';

const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  phone: z.string().trim().regex(/^\+?[1-9]\d{7,14}$/, 'Invalid phone number format (E.164)'),
  weightKg: z.coerce.number().min(45, 'Weight must be at least 45 kg').max(300)
});

type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;

export interface DonorProfileCardProps {
  profile: DonorProfile;
  onProfileUpdated: (updated: DonorProfile) => void;
}

export function DonorProfileCard({ profile, onProfileUpdated }: DonorProfileCardProps): React.ReactElement {
  const [successToast, setSuccessToast] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ProfileUpdateData>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      fullName: profile.fullName,
      phone: profile.phone,
      weightKg: profile.weightKg
    }
  });

  const onSubmit = async (data: ProfileUpdateData) => {
    setErrorMessage(null);
    try {
      const updated = await apiFetch<DonorProfile>('/api/v1/donors/me', {
        method: 'PATCH',
        body: JSON.stringify(data)
      });
      onProfileUpdated(updated);
      setSuccessToast(true);
    } catch {
      setErrorMessage('Failed to update profile. Please try again.');
    }
  };

  return (
    <Card className="relative">
      {successToast && (
        <div className="absolute top-4 right-4 z-20">
          <Toast
            title="Profile updated"
            description="Your donor profile details have been saved."
            variant="info"
            onDismiss={() => setSuccessToast(false)}
          />
        </div>
      )}

      <CardHeader>
        <Eyebrow variant="breeze" size="sm">DONOR PROFILE</Eyebrow>
        <CardTitle className="mt-0.5">Medical &amp; Contact Details</CardTitle>
        <CardDescription>
          Biological fields are immutable after verification. Only name, phone, and weight can be updated.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Immutable clinical facts */}
          <div className="grid grid-cols-3 gap-px bg-[#212327] rounded-[8px] overflow-hidden">
            <ImmutableCell label="Blood Group" value={profile.bloodGroup} accent />
            <ImmutableCell label="Biological Sex" value={profile.sex} capitalize />
            <ImmutableCell label="Date of Birth" value={profile.dateOfBirth} />
          </div>

          <TextInput
            label="Full legal name"
            autoComplete="name"
            error={errors.fullName?.message}
            required
            {...register('fullName')}
          />

          <TextInput
            label="Contact phone (E.164)"
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            required
            {...register('phone')}
          />

          <TextInput
            label="Body weight (kg)"
            type="number"
            error={errors.weightKg?.message}
            required
            {...register('weightKg')}
          />

          {errorMessage && (
            <div role="alert" className="p-3 rounded-lg bg-[#ff7a17]/8 border border-[#ff7a17]/30 text-xs font-mono text-[#ffc285]">
              {errorMessage}
            </div>
          )}

          <div className="flex justify-end pt-1">
            <Button type="submit" variant="primary" isLoading={isSubmitting}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function ImmutableCell({
  label,
  value,
  accent,
  capitalize,
}: {
  label: string;
  value: string;
  accent?: boolean;
  capitalize?: boolean;
}) {
  return (
    <div className="bg-[#1a1c20] px-3 py-2.5">
      <span className="block font-mono uppercase text-[10px] tracking-widest text-[#7d8187] mb-0.5">{label}</span>
      <span className={`text-sm font-semibold ${accent ? 'text-[#ffc285]' : 'text-[#dadbdf]'} ${capitalize ? 'capitalize' : ''}`}>
        {value}
      </span>
    </div>
  );
}
