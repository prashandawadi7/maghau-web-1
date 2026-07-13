"use client";

import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";
import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

interface UseAuthResult {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
}

const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

/**
 * Client-side auth state, kept in sync with Supabase's auth listener.
 * Use this for UI decisions (show "Sign out" vs "Log in", greet the user
 * by name, etc.) — NOT for gating access to sensitive data or routes.
 * Authorization must always be re-verified server-side (middleware,
 * Server Components calling auth.getUser(), and RLS policies), since a
 * client-reported session can be stale or tampered with.
 *
 * Degrades to a signed-out state (rather than throwing) when Supabase
 * env vars aren't set yet — several pages that use this hook, like the
 * customer dashboard, are meant to be browsable before login/setup.
 */
export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const supabase = createClient();

    async function loadProfile(userId: string) {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      setProfile(data as Profile | null);
    }

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) loadProfile(user.id);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return { user, profile, isLoading };
}
