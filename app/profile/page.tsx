'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  signInEmailClient,
  signInWithGoogleClient,
  signOutClient,
  signUpEmailClient,
} from '@/components/ClientProviders';
import { useAuthStore } from '@/store/useAuthStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { getFirebaseAuth, isFirebaseConfigured } from '@/lib/firebase';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const configured = isFirebaseConfigured();

  async function onGoogle() {
    setBusy(true);
    try {
      await signInWithGoogleClient();
      toast.success('Signed in');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Google sign-in failed');
    } finally {
      setBusy(false);
    }
  }

  async function onEmailSignIn() {
    setBusy(true);
    try {
      await signInEmailClient(email, password);
      toast.success('Welcome back');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Sign-in failed');
    } finally {
      setBusy(false);
    }
  }

  async function onEmailSignUp() {
    setBusy(true);
    try {
      await signUpEmailClient(email, password);
      toast.success('Account created');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Sign-up failed');
    } finally {
      setBusy(false);
    }
  }

  async function onSignOut() {
    setBusy(true);
    try {
      await signOutClient();
      toast.success('Signed out');
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center text-[var(--text-secondary)]">
        Loading…
      </div>
    );
  }

  if (user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <GlassCard className="p-8" hover={false}>
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <p className="mt-2 text-[var(--text-secondary)]">{user.email}</p>
          <p className="mt-1 text-xs text-white/40">UID: {user.uid}</p>
          <button
            type="button"
            onClick={onSignOut}
            disabled={busy}
            className="mt-6 w-full rounded-xl border border-white/10 bg-white/5 py-3 font-medium text-[#FF6B6B] hover:bg-white/10 disabled:opacity-50"
          >
            Sign out
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <GlassCard className="p-8" hover={false}>
        <h1 className="text-2xl font-bold text-white">Login</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Google ya email se sign in karein. Alerts aur wishlist sync ke liye.
        </p>

        {!configured || !getFirebaseAuth() ? (
          <p className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
            Firebase client env vars missing — demo mode mein wishlist/alerts
            memory store par kaam karte hain server par, lekin auth UI tab tak
            limited hai. `.env.local` mein `NEXT_PUBLIC_FIREBASE_*` add karein.
          </p>
        ) : null}

        <button
          type="button"
          onClick={onGoogle}
          disabled={busy || !configured}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 font-medium text-white hover:border-[#6C63FF]/40 disabled:opacity-50"
        >
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <span className="h-px flex-1 bg-white/10" />
          OR EMAIL
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <label className="block text-xs text-[var(--text-secondary)]">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white outline-none"
          />
        </label>
        <label className="mt-3 block text-xs text-[var(--text-secondary)]">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white outline-none"
          />
        </label>

        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={onEmailSignIn}
            disabled={busy || !configured}
            className="gradient-btn flex-1 py-3 font-semibold disabled:opacity-50"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={onEmailSignUp}
            disabled={busy || !configured}
            className="flex-1 rounded-xl border border-white/10 bg-white/5 py-3 font-semibold text-white hover:border-[#6C63FF]/40 disabled:opacity-50"
          >
            Sign up
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
