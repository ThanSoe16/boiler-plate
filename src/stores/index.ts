import { create } from "zustand";

interface State {
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useStore = create<State>((set) => ({
  loading: false,
  setLoading: (loading: boolean) => set({ loading }),
}));
