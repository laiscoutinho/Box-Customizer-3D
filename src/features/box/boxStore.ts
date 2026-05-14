import { create } from "zustand";

type State = {
  color: string;
  setColor: (color: string) => void;
};

export const useBoxStore = create<State>((set) => ({
  color: "#ffcc00",
  setColor: (color) => set({ color }),
}));