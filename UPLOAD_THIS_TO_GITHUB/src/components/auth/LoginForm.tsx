'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setStep('code');
      } else {
        alert(data.error || 'Failed to send code');
      }
    } catch (err) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();
      if (data.success) {
        window.location.href = '/';
      } else {
        alert(data.error || 'Invalid code');
      }
    } catch (err) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-shringar-cream rounded-2xl shadow-2xl border border-shringar-rose/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-shringar-plum mb-2">Welcome Back</h2>
        <p className="text-shringar-plum/60 text-sm">
          {step === 'email' 
            ? "Enter your email to receive a verification code." 
            : `Enter the code sent to ${email}`}
        </p>
      </div>

      {step === 'email' ? (
        <form onSubmit={handleSendCode} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-shringar-plum/70 mb-2">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 bg-white border border-shringar-rose/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-shringar-gold text-shringar-plum"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-shringar-plum text-shringar-cream py-3 rounded-lg font-bold uppercase tracking-widest hover:bg-shringar-plum/90 transition disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Code'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyCode} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-shringar-plum/70 mb-2">Verification Code</label>
            <input
              type="text"
              required
              maxLength={6}
              className="w-full px-4 py-3 bg-white border border-shringar-rose/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-shringar-gold text-shringar-plum text-center text-2xl tracking-[0.5em] font-bold"
              placeholder="000000"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-shringar-gold text-shringar-plum py-3 rounded-lg font-bold uppercase tracking-widest hover:bg-shringar-gold/90 transition disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify & Login'}
          </button>
          <button
            type="button"
            onClick={() => setStep('email')}
            className="w-full text-shringar-plum/60 text-xs font-bold uppercase tracking-widest hover:text-shringar-plum transition"
          >
            Change Email
          </button>
        </form>
      )}
    </div>
  );
};
