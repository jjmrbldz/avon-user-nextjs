// stores/useAiSearchStore.ts
import { create } from 'zustand';

type AiSearchStore = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const useAiSearchStore = create<AiSearchStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));

export default useAiSearchStore;
