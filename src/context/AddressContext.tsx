"use client";

import type { Address } from "@/types/checkout";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface AddressContextValue {
  addresses: Address[];
  isLoading: boolean;
  defaultAddress: Address | null;
  addAddress: (address: Omit<Address, "id">) => Address;
  updateAddress: (id: string, updates: Omit<Address, "id">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const AddressContext = createContext<AddressContextValue | null>(null);
const STORAGE_KEY = "maghau:addresses";

const seedAddresses: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Aayush Sharma",
    phone: "+977 981-2345678",
    province: "Bagmati Province",
    district: "Chitwan",
    city: "Bharatpur",
    ward: "10",
    street: "Narayangarh Rd, near Bus Park",
    landmark: "Opposite City Center Mall",
    isDefault: true,
  },
];

function generateAddressId() {
  return `addr-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Client-only address book for now — no `addresses` table exists yet.
 * Seeded with one placeholder address so the account/checkout UI has
 * something realistic on first load. Shaped so a future Supabase-backed
 * version is a drop-in swap of this provider's persistence layer only.
 */
export function AddressProvider({ children }: { children: ReactNode }) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setAddresses(raw ? JSON.parse(raw) : seedAddresses);
    } catch {
      setAddresses(seedAddresses);
    } finally {
      setIsLoading(false);
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
  }, [addresses, hydrated]);

  const addAddress = useCallback((address: Omit<Address, "id">) => {
    const newAddress: Address = { ...address, id: generateAddressId() };
    setAddresses((prev) => {
      // First saved address, or explicitly marked default, becomes the
      // default; any previous default is demoted.
      const shouldBeDefault = prev.length === 0 || address.isDefault;
      const next = shouldBeDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : prev;
      return [...next, { ...newAddress, isDefault: shouldBeDefault }];
    });
    return newAddress;
  }, []);

  const updateAddress = useCallback((id: string, updates: Omit<Address, "id">) => {
    setAddresses((prev) => {
      const next = updates.isDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : prev;
      return next.map((a) => (a.id === id ? { ...updates, id } : a));
    });
  }, []);

  const deleteAddress = useCallback((id: string) => {
    setAddresses((prev) => {
      const wasDefault = prev.find((a) => a.id === id)?.isDefault;
      const remaining = prev.filter((a) => a.id !== id);
      if (wasDefault && remaining.length > 0 && remaining[0]) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const defaultAddress = useMemo(
    () => addresses.find((a) => a.isDefault) ?? addresses[0] ?? null,
    [addresses],
  );

  const value = useMemo(
    () => ({
      addresses,
      isLoading,
      defaultAddress,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
    }),
    [addresses, isLoading, defaultAddress, addAddress, updateAddress, deleteAddress, setDefaultAddress],
  );

  return <AddressContext.Provider value={value}>{children}</AddressContext.Provider>;
}

export function useAddresses() {
  const ctx = useContext(AddressContext);
  if (!ctx) throw new Error("useAddresses must be used within an AddressProvider");
  return ctx;
}
