import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { prefetchDefaultCatalog } from '../services/itemService';
import PublicLayout from './PublicLayout';
import CustomerLayout from './CustomerLayout';
import Spinner from '../components/ui/Spinner';

/**
 * Layout wrapper for catalog routes that adapts to auth state:
 * - Guest → PublicLayout (public navbar + footer)
 * - Authenticated → CustomerLayout (sidebar + header)
 *
 * Both layouts render <Outlet />, so child routes work identically.
 */
const CatalogLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [isSlowLoad, setIsSlowLoad] = useState(false);

  // Start fetching public catalog items immediately instead of waiting for /auth/me
  useEffect(() => {
    if (!isLoading) return;
    prefetchDefaultCatalog();
    const timer = setTimeout(() => setIsSlowLoad(true), 4000);
    return () => clearTimeout(timer);
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <Spinner size="lg" />
          {isSlowLoad && (
            <p className="text-slate-300 text-sm">
              Starting server… first load may take a few seconds.
            </p>
          )}
        </div>
      </div>
    );
  }

  return isAuthenticated ? <CustomerLayout /> : <PublicLayout />;
};

export default CatalogLayout;
