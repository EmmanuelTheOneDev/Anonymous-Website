"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { useAdmin } from "@/components/admin/admin-provider";
import { BrandLogo } from "@/components/brand-logo";
import { validatePasswordChange } from "@/lib/admin/password";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const { ready, user, changePassword } = useAdmin();
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = validatePasswordChange(next, confirm);
    if (problem) {
      setMessage(problem);
      return;
    }
    setPending(true);
    setMessage(null);
    const error = await changePassword(next);
    setPending(false);
    if (error) {
      setMessage(error);
      return;
    }
    router.replace("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <BrandLogo />
        <div className="mt-10 rounded-2xl border border-line bg-white p-7 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">Account security</p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-petrol">
            Choose a new password
          </h1>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            {ready && !user
              ? "Open the reset link from your email first, then set a new password here."
              : "Use at least 8 characters. Your new password takes effect immediately."}
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="new-password" className="block text-sm font-medium text-ink">
                New password
              </label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                value={next}
                onChange={(event) => setNext(event.target.value)}
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-copper"
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-ink">
                Confirm password
              </label>
              <input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-copper"
              />
            </div>
            {message && (
              <p role="status" className="rounded-xl bg-[#b84a3c]/10 px-4 py-3 text-sm text-[#b84a3c]">
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-petrol px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper disabled:opacity-60"
            >
              {pending ? "Saving..." : "Save new password"}
            </button>
          </form>

          <Link href="/admin/login" className="mt-6 inline-block text-sm font-medium text-copper hover:underline">
            Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
