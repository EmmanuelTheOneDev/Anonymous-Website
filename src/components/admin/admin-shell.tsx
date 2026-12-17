"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useAdmin } from "@/components/admin/admin-provider";
import { validatePasswordChange } from "@/lib/admin/password";

const navigation = [
  { href: "/admin", label: "Overview", icon: "◫" },
  { href: "/admin/products", label: "Products", icon: "▦" },
  { href: "/admin/requests", label: "Requests", icon: "⇄" },
  { href: "/admin/inspections", label: "Inspections", icon: "◎" },
];

function navClass(active: boolean) {
  return `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
    active ? "bg-petrol text-white" : "text-ink-muted hover:bg-paper-2 hover:text-petrol"
  }`;
}

export function AdminShell({ children }: { children: ReactNode }) {
  const { ready, user, logout, changePassword, demo, data, resetDemo } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [securityMessage, setSecurityMessage] = useState<string | null>(null);
  const [savingPassword, setSavingPassword] = useState(false);

  async function onSubmitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = validatePasswordChange(newPassword, confirmPassword);
    if (problem) {
      setSecurityMessage(problem);
      return;
    }
    setSavingPassword(true);
    setSecurityMessage(null);
    const error = await changePassword(newPassword);
    setSavingPassword(false);
    if (error) {
      setSecurityMessage(error);
      return;
    }
    setNewPassword("");
    setConfirmPassword("");
    setSecurityMessage("Password updated.");
    setSecurityOpen(false);
  }

  useEffect(() => {
    if (ready && !user) router.replace("/admin/login");
  }, [ready, user, router]);

  // Keep {children} in the tree while the guard resolves so Next.js can
  // prerender and validate each dashboard segment for instant navigation.
  const blocked = !ready || !user;

  const pending = data.requests.filter((request) => request.status === "prepared" || request.status === "handoff_initiated").length;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-6">
        <Link href="/" className="font-[family-name:var(--font-serif)] text-xl tracking-wide text-petrol">
          ANONYMOUS
          <span className="block text-[9px] font-medium uppercase tracking-[0.28em] text-ink-muted">Admin workspace</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-ink-muted lg:hidden"
          aria-label="Close navigation"
        >
          ✕
        </button>
      </div>

      <nav aria-label="Admin" className="flex-1 space-y-1 px-3">
        {navigation.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={navClass(active)} onClick={() => setMobileOpen(false)}>
              <span className="w-5 text-center text-base" aria-hidden="true">{item.icon}</span>
              {item.label}
              {item.href === "/admin/requests" && pending > 0 && (
                <span className="ml-auto rounded-full bg-copper px-2 py-0.5 text-[11px] font-semibold text-white">
                  {pending}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-line p-4">
        {demo && (
          <div className="rounded-xl bg-copper/10 p-3 text-xs leading-5 text-ink-muted">
            <span className="font-semibold text-petrol">Preview mode.</span> Data lives in this browser until Supabase is connected.
            <button
              type="button"
              onClick={resetDemo}
              className="mt-2 block font-semibold text-copper hover:underline"
            >
              Reset demo data
            </button>
          </div>
        )}
        <Link href="/" className={navClass(false)} onClick={() => setMobileOpen(false)}>
          <span className="w-5 text-center text-base" aria-hidden="true">↗</span>
          View showroom
        </Link>
        <button
          type="button"
          onClick={() => setSecurityOpen((open) => !open)}
          className={`${navClass(false)} w-full text-left`}
        >
          <span className="w-5 text-center text-base" aria-hidden="true">⚿</span>
          Change password
        </button>
        {securityOpen && (
          <form onSubmit={onSubmitPassword} className="space-y-3 rounded-xl border border-line bg-paper-2 p-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              New password
              <input
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-white px-2.5 py-2 text-xs text-ink outline-none focus:border-copper"
              />
            </label>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Confirm password
              <input
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-white px-2.5 py-2 text-xs text-ink outline-none focus:border-copper"
              />
            </label>
            {securityMessage && (
              <p role="status" className="text-[11px] leading-4 text-copper">{securityMessage}</p>
            )}
            <button
              type="submit"
              disabled={savingPassword}
              className="w-full rounded-full bg-petrol px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
            >
              {savingPassword ? "Saving..." : "Save password"}
            </button>
          </form>
        )}
        <button type="button" onClick={() => void logout()} className={`${navClass(false)} w-full text-left`}>
          <span className="w-5 text-center text-base" aria-hidden="true">⇥</span>
          Sign out
        </button>
        <p className="truncate px-3 pt-2 text-xs text-ink-muted">Signed in as {user}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper-2">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 border-r border-line bg-white lg:block">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-petrol/40 backdrop-blur-sm"
          />
          <aside className="relative h-full w-[280px] max-w-[85vw] border-r border-line bg-white shadow-xl">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur sm:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-xl border border-line bg-white p-2 text-petrol lg:hidden"
            aria-label="Open navigation"
          >
            ☰
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-petrol">Admin workspace</p>
            <p className="truncate text-xs text-ink-muted">Stock, WhatsApp records and simple stats</p>
          </div>
          <span className="hidden rounded-full bg-sea-mist/40 px-3 py-1 text-xs font-medium text-petrol sm:inline">
            {demo ? "Preview mode" : "Live"}
          </span>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>

      {blocked && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-paper-2" role="status" aria-live="polite">
          <p className="text-sm text-ink-muted">Opening your workspace...</p>
        </div>
      )}
    </div>
  );
}
