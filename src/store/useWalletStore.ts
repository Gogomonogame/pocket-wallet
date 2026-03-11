import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface UserData {
  password: string;
  assets: any[];
}

interface WalletState {
  users: Record<string, UserData>; 
  currentUser: string | null;
  isDarkMode: boolean;
  toggleTheme: () => void;
  register: (name: string, pass: string) => void;
  login: (name: string, pass: string) => boolean;
  logout: () => void;
  getUserAssets: () => any[];
  addAsset: (asset: any) => void;
  deleteAsset: (id: string) => void;
  updateAsset: (updatedAsset: any) => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      users: {},
      currentUser: null,
      isDarkMode: false,

      toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      register: (name, pass) => set((state) => {
        if (state.users[name]) return { currentUser: name };
        return {
          users: { ...state.users, [name]: { password: pass, assets: [] } },
          currentUser: name
        };
      }),

      login: (name, pass) => {
        const user = get().users[name];
        if (user && user.password === pass) {
          set({ currentUser: name });
          return true;
        }
        return false;
      },

      logout: () => set({ currentUser: null }),

      getUserAssets: () => {
        const state = get();
        if (!state.currentUser || !state.users[state.currentUser]) return [];
        return state.users[state.currentUser].assets;
      },

      addAsset: (asset) => set((state) => {
        const user = state.currentUser;
        if (!user) return state;
        const userData = state.users[user];
        return {
          users: { ...state.users, [user]: { ...userData, assets: [asset, ...userData.assets] } }
        };
      }),

      deleteAsset: (id) => set((state) => {
        const user = state.currentUser;
        if (!user) return state;
        const userData = state.users[user];
        return {
          users: { ...state.users, [user]: { ...userData, assets: userData.assets.filter((a: any) => a.id !== id) } }
        };
      }),

      updateAsset: (updatedAsset: any) => set((state) => {
        const user = state.currentUser;
        if (!user) return state;
        const userData = state.users[user];
        return {
          users: {
            ...state.users,
            [user]: { 
              ...userData, 
              assets: userData.assets.map((a: any) => a.id === updatedAsset.id ? updatedAsset : a) 
            }
          }
        };
      }),
    }),
    {
      name: 'wallet-storage-v6', 
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);