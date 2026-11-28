import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../../app/AuthContext.js';
import { loginFormSchema, type LoginFormData } from './auth-schemas.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { TextInput } from '../../components/ui/TextInput.js';

interface RoleOption {
  id: 'donor' | 'hospital' | 'blood_bank' | 'admin';
  title: string;
  portal: string;
  email: string;
  password: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    id: 'donor',
    title: 'Donor',
    portal: 'Donor Hub',
    email: 'simulated.donor.1@raktsetu.simulation',
    password: 'DevDonorPass2026!'
  },
  {
    id: 'hospital',
    title: 'Hospital',
    portal: 'Hospital Dispatch',
    email: 'doon.hospital@hospitals.internal',
    password: 'DevHospitalPass2026!'
  },
  {
    id: 'blood_bank',
    title: 'Blood Bank',
    portal: 'Blood Bank',
    email: 'ima.bloodbank@bloodbanks.internal',
    password: 'DevHospitalPass2026!'
  },
  {
    id: 'admin',
    title: 'Admin',
    portal: 'Admin Console',
    email: 'admin@raktsetu.internal',
    password: 'Admin@RaktSetu2026!'
  }
];

const ROLE_REDIRECT_MAP: Record<string, string> = {
  donor: '/donor',
  hospital: '/hospital',
  blood_bank: '/blood-bank',
  admin: '/admin'
};

export function LoginPage(): React.ReactElement {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [genericError, setGenericError] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const handleSelectRole = (role: RoleOption) => {
    setActiveRole(role.id);
    setGenericError(null);
    setValue('email', role.email, { shouldValidate: true });
    setValue('password', role.password, { shouldValidate: true });
  };

  const onSubmit = async (data: LoginFormData) => {
    setGenericError(null);
    try {
      const authenticatedUser = await login(data.email, data.password);
      let targetRole = authenticatedUser?.role;
      if (!targetRole) {
        if (data.email.includes('admin')) targetRole = 'admin';
        else if (data.email.includes('hospital')) targetRole = 'hospital';
        else if (data.email.includes('bloodbank') || data.email.includes('blood-bank') || data.email.includes('bank')) targetRole = 'blood_bank';
        else targetRole = 'donor';
      }

      const fromPath = (location.state as { from?: { pathname: string } })?.from?.pathname;
      const targetPath =
        fromPath && fromPath !== '/' && fromPath !== '/login'
          ? fromPath
          : ROLE_REDIRECT_MAP[targetRole] || '/';

      navigate(targetPath, { replace: true });
    } catch {
      // Security: Always return generic error message to prevent user/email enumeration
      setGenericError('Invalid email or password. Please verify your credentials.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-16rem)] p-4">
      <Card className="max-w-lg w-full">
        <CardHeader>
          <CardTitle>Sign In to RaktSetu</CardTitle>
          <CardDescription>
            Choose your role to load demo credentials, or enter your registered account details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Quick Role Options */}
          <div className="mb-6 space-y-2">
            <label className="block text-xs font-medium text-canvas-muted uppercase tracking-wider">
              Select Role
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ROLE_OPTIONS.map((opt) => {
                const isSelected = activeRole === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRole(opt)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-sunset-glow bg-sunset-glow/10 text-canvas-fg font-medium ring-1 ring-sunset-glow'
                        : 'border-canvas-subtle bg-canvas-card hover:bg-canvas-card/80 text-canvas-muted hover:text-canvas-fg'
                    }`}
                  >
                    <span className="text-xs font-semibold">{opt.title}</span>
                    <span className="text-[10px] text-canvas-muted mt-0.5">{opt.portal}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            <TextInput
              label="Email Address"
              type="email"
              placeholder="user@example.org"
              autoComplete="username email"
              error={errors.email?.message}
              required
              {...register('email')}
            />

            <TextInput
              label="Password"
              type="password"
              placeholder="••••••••••••"
              autoComplete="current-password"
              error={errors.password?.message}
              required
              {...register('password')}
            />

            {genericError && (
              <div
                role="alert"
                className="p-3 bg-sunset-edge/10 border border-sunset-edge/40 rounded-lg text-xs font-mono text-sunset-glow"
              >
                {genericError}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              className="mt-2 w-full"
            >
              Sign In to Session
            </Button>

            <div className="pt-4 border-t border-canvas-subtle/20 flex flex-col gap-2 text-center text-xs text-canvas-muted">
              <div>
                Volunteer donor?{' '}
                <Link to="/register/donor" className="text-canvas-fg underline hover:text-breeze-glow">
                  Register as Donor
                </Link>
              </div>
              <div>
                Healthcare institution?{' '}
                <Link to="/register/hospital" className="text-canvas-fg underline hover:text-breeze-glow">
                  Register Hospital
                </Link>{' '}
                or{' '}
                <Link to="/register/blood-bank" className="text-canvas-fg underline hover:text-breeze-glow">
                  Blood Bank
                </Link>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
