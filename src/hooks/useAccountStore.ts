import { create } from "zustand";

export interface Account {
  id: number;
  name: string;
  isActive: boolean;
  role: 'admin' | 'manager' | 'user';
}

interface AccountState {
  currentAccount: Account | null;
  setCurrentAccount: (account: Account) => void;
  clearAccount: () => void;
}

export const useAccountStore = create<AccountState>((set) => ({
  currentAccount: (() => {
    try {
      const saved = localStorage.getItem("activeAccount");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })(),

  setCurrentAccount: (account) => {
    localStorage.setItem("activeAccount", JSON.stringify(account));
    set({ currentAccount: account });
  },

  clearAccount: () => {
    localStorage.removeItem("activeAccount");
    set({ currentAccount: null });
  },
}));
