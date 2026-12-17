"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { dataFromRows } from "@/lib/admin/mappers";
import type { Row } from "@/lib/admin/mappers";
import { deleteProductWithAssets, persistProduct } from "@/lib/admin/product-persistence";
import { seedAdminData } from "@/lib/admin/seed";
import type { AdminData, AdminProduct } from "@/lib/admin/types";

const DATA_KEY = "anonymous_admin_data_v2";
const SESSION_KEY = "anonymous_admin_user_v1";

export const adminDemoMode =
  !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_ADMIN_DEMO === "true";

type AdminContextValue = {
  ready: boolean;
  demo: boolean;
  user: string | null;
  data: AdminData;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<string | null>;
  changePassword: (next: string) => Promise<string | null>;
  saveProduct: (product: AdminProduct) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  resetDemo: () => void;
};

const AdminContext = createContext<AdminContextValue | null>(null);

async function browserClient() {
  const { createClient } = await import("@/lib/supabase/client");
  return createClient();
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [data, setData] = useState<AdminData>(seedAdminData);

  useEffect(() => {
    let active = true;

    async function init() {
      if (adminDemoMode) {
        window.localStorage.removeItem("anonymous_admin_data_v1");
        const storedUser = window.localStorage.getItem(SESSION_KEY);
        const storedData = window.localStorage.getItem(DATA_KEY);
        if (!active) return;
        setUser(storedUser);
        if (storedData) {
          try {
            setData(JSON.parse(storedData) as AdminData);
          } catch {
            window.localStorage.setItem(DATA_KEY, JSON.stringify(seedAdminData));
          }
        } else {
          window.localStorage.setItem(DATA_KEY, JSON.stringify(seedAdminData));
        }
        setReady(true);
        return;
      }

      try {
        const supabase = await browserClient();
        const { data: auth } = await supabase.auth.getUser();
        if (!active) return;
        setUser(auth.user?.email ?? null);

        if (auth.user) {
          const [products, requests, inspections, transactions] = await Promise.all([
            supabase
              .from("products")
              .select("*, product_images(id, public_url, is_cover, sort_order), categories(name)")
              .order("created_at", { ascending: false }),
            supabase.from("service_requests").select("*").order("created_at", { ascending: false }),
            supabase.from("device_inspections").select("*").order("created_at", { ascending: false }),
            supabase
              .from("transactions")
              .select("*, products(name)")
              .order("created_at", { ascending: false }),
          ]);

          if (active) {
            setData(
              dataFromRows(
                (products.data ?? []) as Row[],
                (requests.data ?? []) as Row[],
                (inspections.data ?? []) as Row[],
                (transactions.data ?? []) as Row[],
              ),
            );
          }
        }
      } catch {
        // Keep the seeded preview so the dashboard still renders if data cannot load.
      } finally {
        if (active) setReady(true);
      }
    }

    void init();
    return () => {
      active = false;
    };
  }, []);

  const commit = useCallback((next: AdminData) => {
    setData(next);
    if (adminDemoMode) {
      window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (!email.trim() || !password) return "Enter your email and password.";
    if (adminDemoMode) {
      if (password.length < 6) return "Password must be at least 6 characters.";
      window.localStorage.setItem(SESSION_KEY, email.trim());
      setUser(email.trim());
      return null;
    }
    try {
      const supabase = await browserClient();
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) return error.message;
      setUser(email.trim());
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : "Could not sign in.";
    }
  }, []);

  const logout = useCallback(async () => {
    if (adminDemoMode) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      const supabase = await browserClient();
      await supabase.auth.signOut();
    }
    setUser(null);
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    if (!email.trim()) return "Enter your email address.";
    if (adminDemoMode) return "Preview mode. Password reset works once Supabase is connected.";
    try {
      const supabase = await browserClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/update-password`,
      });
      if (error) return error.message;
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : "Could not start a password reset.";
    }
  }, []);

  const changePassword = useCallback(async (next: string) => {
    if (adminDemoMode) return "Preview mode. Password changes save once Supabase is connected.";
    try {
      const supabase = await browserClient();
      const { error } = await supabase.auth.updateUser({ password: next });
      if (error) return error.message;
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : "Could not update your password.";
    }
  }, []);

  const saveProduct = useCallback(
    async (product: AdminProduct) => {
      let saved = product;
      if (!adminDemoMode) {
        const supabase = await browserClient();
        saved = await persistProduct(supabase, product);
      }

      const exists = data.products.some((item) => item.id === saved.id);
      const products = exists
        ? data.products.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...data.products];
      commit({ ...data, products });
    },
    [commit, data],
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      if (!adminDemoMode) {
        const supabase = await browserClient();
        await deleteProductWithAssets(supabase, id);
      }
      commit({ ...data, products: data.products.filter((item) => item.id !== id) });
    },
    [commit, data],
  );

  const resetDemo = useCallback(() => {
    window.localStorage.setItem(DATA_KEY, JSON.stringify(seedAdminData));
    setData(seedAdminData);
  }, []);

  const value = useMemo<AdminContextValue>(
    () => ({
      ready,
      demo: adminDemoMode,
      user,
      data,
      login,
      logout,
      requestPasswordReset,
      changePassword,
      saveProduct,
      deleteProduct,
      resetDemo,
    }),
    [
      ready,
      user,
      data,
      login,
      logout,
      requestPasswordReset,
      changePassword,
      saveProduct,
      deleteProduct,
      resetDemo,
    ],
  );

  return <AdminContext value={value}>{children}</AdminContext>;
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdmin must be used inside AdminProvider");
  return context;
}
