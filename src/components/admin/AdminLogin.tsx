'use client';
import './AdminLogin.styles.css';

import { useState } from 'react';
import Image from 'next/image';
import { Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AdminLoginProps {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        onSuccess();
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="x-admin-login-div-1">
      <div className="x-admin-login-div-2">
        {/* Decorative Top Accent Bar */}
        <div className="x-admin-login-div-3" />

        <div className="x-admin-login-div-4">
          <div className="x-admin-login-div-5">
            <Image
              src="/images/brand/qubtic-green.png"
              alt="Qubtic Studio"
              width={1672}
              height={941}
              priority
              className="x-admin-login-image-6"
            />
          </div>
          <span className="x-admin-login-span-7">
            MANAGEMENT PORTAL
          </span>
          <h1 className="x-admin-login-h1-8">
            Admin Access
          </h1>
          <p className="x-admin-login-p-9">
            Sign in to manage projects, services, pricing, blog posts, and site customizations.
          </p>
        </div>

        {error && (
          <div className="x-admin-login-div-10">
            <AlertCircle className="x-admin-login-alert-circle-11" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="x-admin-login-form-12">
          <div>
            <label className="x-admin-login-label-13">
              Email / Username
            </label>
            <div className="x-admin-login-div-14">
              <Mail className="x-admin-login-mail-15" />
              <input
                type="text"
                required
                placeholder="name@example.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="x-admin-login-input-16"
              />
            </div>
          </div>

          <div>
            <label className="x-admin-login-label-13">
              Password
            </label>
            <div className="x-admin-login-div-14">
              <Lock className="x-admin-login-mail-15" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="x-admin-login-input-17"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            variant="primary"
            size="lg"
            className="x-admin-login-button-18"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
            {!loading && <ArrowRight className="x-admin-login-arrow-right-19" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
