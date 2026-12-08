import { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem('medislot-auth')) || { user: null, token: null, role: null }; }
    catch { return { user: null, token: null, role: null }; }
  });
  const login = data => {
    const next = { user: data.user, token: data.token, role: data.user.role };
    setAuth(next); localStorage.setItem('medislot-auth', JSON.stringify(next));
  };
  const logout = () => {
    const empty = { user: null, token: null, role: null };
    setAuth(empty); localStorage.removeItem('medislot-auth');
  };
  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
