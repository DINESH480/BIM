import { create } from 'zustand'

const useAuthStore = create((set) => ({
  user: null,
  session: null,
  login: (userData, sessionData) => set({ 
    user: userData, 
    session: sessionData 
  }),
  logout: () => set({ user: null, session: null })
}))

export default useAuthStore
