import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';

// Keeps Supabase out of the public pages: they work without its keys.
export default function AuthShell() {
  return <AuthProvider><Outlet /></AuthProvider>;
}
