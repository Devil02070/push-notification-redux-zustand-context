import { create } from 'zustand';

interface CounterStoreType {
    z_count: number;
    z_increment: () => void;
    z_decrement: () => void;
}

export const useCounterStore = create<CounterStoreType>((set) => ({
    z_count: 0,
    z_increment: () => set((state) => ({ z_count: state.z_count + 1 })),
    z_decrement: () => set((state) => ({ z_count: state.z_count - 1 }))
}))