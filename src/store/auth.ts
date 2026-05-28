import { useState, useEffect, useCallback } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
  orders: Order[];
};

export type Address = {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type OrderItem = {
  productId: string;
  productName: string;
  productImage: string;
  size: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  address: Address;
};

const AUTH_KEY = "aarambh_user";

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveUser(user: User | null) {
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}

// Simple event bus
const listeners = new Set<() => void>();
function notifyAll() {
  listeners.forEach((fn) => fn());
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(loadUser);

  useEffect(() => {
    const refresh = () => setUser(loadUser());
    listeners.add(refresh);
    return () => { listeners.delete(refresh); };
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    // Check stored accounts
    const accounts: Record<string, { password: string; user: User }> = JSON.parse(
      localStorage.getItem("aarambh_accounts") || "{}"
    );
    const account = accounts[email.toLowerCase()];
    if (!account || account.password !== password) return false;
    saveUser(account.user);
    setUser(account.user);
    notifyAll();
    return true;
  }, []);

  const signup = useCallback((name: string, email: string, password: string): boolean => {
    const accounts: Record<string, { password: string; user: User }> = JSON.parse(
      localStorage.getItem("aarambh_accounts") || "{}"
    );
    if (accounts[email.toLowerCase()]) return false; // already exists
    const newUser: User = {
      id: `u_${Date.now()}`,
      name,
      email: email.toLowerCase(),
      addresses: [],
      orders: [],
    };
    accounts[email.toLowerCase()] = { password, user: newUser };
    localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
    saveUser(newUser);
    setUser(newUser);
    notifyAll();
    return true;
  }, []);

  const logout = useCallback(() => {
    saveUser(null);
    setUser(null);
    notifyAll();
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      saveUser(updated);
      // Also update in accounts store
      const accounts: Record<string, { password: string; user: User }> = JSON.parse(
        localStorage.getItem("aarambh_accounts") || "{}"
      );
      if (accounts[prev.email]) {
        accounts[prev.email].user = updated;
        localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
      }
      notifyAll();
      return updated;
    });
  }, []);

  const addOrder = useCallback((order: Order) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, orders: [order, ...prev.orders] };
      saveUser(updated);
      const accounts: Record<string, { password: string; user: User }> = JSON.parse(
        localStorage.getItem("aarambh_accounts") || "{}"
      );
      if (accounts[prev.email]) {
        accounts[prev.email].user = updated;
        localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
      }
      notifyAll();
      return updated;
    });
  }, []);

  return { user, login, signup, logout, updateUser, addOrder, isLoggedIn: !!user };
}
