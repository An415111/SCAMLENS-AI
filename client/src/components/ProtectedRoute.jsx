import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SkeletonCard } from './LoadingSkeleton';

export default function ProtectedRoute({ children, allowGuestWhenUnconfigured = true }) {
  const { isAuthenticated, isSupabaseConfigured, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  // If Supabase Auth isn't configured yet, allow guest preview with an inline banner
  if (!isSupabaseConfigured && allowGuestWhenUnconfigured) {
    return children;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
