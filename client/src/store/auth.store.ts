import { create } from "zustand";
import { UserType } from "../types";

interface AuthStore {
  currentUser: UserType | null;
  setCurrentUser: (user: UserType | null) => void;
}

const useAuthStore = create<AuthStore>((set) => ({
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
}));

export default useAuthStore;
