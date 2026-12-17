"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { adminDemoMode, useAdmin } from "@/components/admin/admin-provider";
import { BrandLogo } from "@/components/brand-logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const { ready, user, login, requestPasswordReset } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [forgot, setForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/admin");
  }, [ready, user, router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const message = await login(email, password);
    setPending(false);
    if (message) {
      setError(message);
      return;
    }
    router.replace("/admin");
  }

  async function onForgot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setForgotMessage(null);
    const message = await requestPasswordReset(forgotEmail || email);
    setPending(false);
    setForgotMessage(
      message ?? "If that address has an account, a reset link is on its way. Check your email.",
    );
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,_#123c3e_0%,_#1f5a5a_60%,_#2f6f69_100%)] p-12 text-white lg:flex">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-copper/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-sea-mist/20 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <BrandLogo light />
        </div>
        <div className="relative max-w-md">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sea-mist">Private workspace</p>
          <h1 className="mt-5 font-[family-name:var(--font-serif)] text-5xl leading-none">
            Run the show from one place.
          </h1>
          <p className="mt-6 text-lg leading-8 text-sea-mist/90">
            Add stock, control what is published, track requests and keep your inspection and sales records together.
          </p>
        </div>
        <p className="relative text-sm text-sea-mist/70">Anonymous phones and gadgets, Lagos.</p>
      </section>

      <section className="flex items-center justify-center bg-background px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <div className="mt-10 lg:mt-0">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">Admin access</p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-petrol">
              Sign in to your dashboard
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              This area is private. Use your business account to continue.
            </p>

            {adminDemoMode && (
              <div className="mt-6 rounded-xl border border-copper/30 bg-copper/10 p-4 text-sm leading-6 text-ink-muted">
                <p className="font-semibold text-petrol">Preview mode is on.</p>
                <p className="mt-1">
                  Supabase is not connected yet. Use any email and a password of at least 6 characters to explore the dashboard. Changes stay in this browser.
                </p>
              </div>
            )}

            {forgot ? (
              <form onSubmit={onForgot} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="reset-email" className="block text-sm font-medium text-ink">
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={forgotEmail}
                    onChange={(event) => setForgotEmail(event.target.value)}
                    placeholder="you@anonymous.ng"
                    className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-copper"
                  />
                </div>
                {forgotMessage && (
                  <p role="status" className="rounded-xl bg-sea-mist/30 px-4 py-3 text-sm leading-6 text-petrol">
                    {forgotMessage}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={pending || !ready}
                  className="w-full rounded-full bg-petrol px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper disabled:opacity-60"
                >
                  {pending ? "Sending..." : "Send reset link"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setForgot(false);
                    setForgotMessage(null);
                  }}
                  className="text-sm font-medium text-copper hover:underline"
                >
                  Back to sign in
                </button>
              </form>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@anonymous.ng"
                    className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-copper"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="password" className="block text-sm font-medium text-ink">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotEmail(email);
                        setForgot(true);
                        setError(null);
                      }}
                      className="text-xs font-semibold text-copper hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Your password"
                    className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-copper"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-[#b84a3c]/10 px-4 py-3 text-sm text-[#b84a3c]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending || !ready}
                  className="w-full rounded-full bg-petrol px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper disabled:opacity-60"
                >
                  {pending ? "Signing in..." : "Sign in"}
                </button>
              </form>
            )}

            <Link href="/" className="mt-8 inline-block text-sm font-medium text-copper hover:underline">
              Back to the showroom
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
