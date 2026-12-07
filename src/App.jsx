import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import { Auth0Provider } from './context/Auth0Context';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Lazy load admin pages for optimal public page performance
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));

// Public Notebook loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-[#F3EFE6] flex items-center justify-center p-4">
    <div className="flex flex-col items-center gap-3 px-8 py-6 bg-white border border-[#1D1D1B]/30">
      <div className="px-3 py-1 bg-[#F6B81D] text-[#1D1D1B] font-mono font-bold text-xs uppercase">
        CREATIVE DATABASE
      </div>
      <div className="w-5 h-5 border-2 border-[#1D1D1B] border-t-[#EE4B22] rounded-full animate-spin" />
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#6E6A61]">
        Loading Notebook...
      </span>
    </div>
  </div>
);

function App() {
  return (
    <Auth0Provider>
      <PortfolioProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Admin Authentication */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Command Center */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* Public Portfolio */}
              <Route
                path="/"
                element={
                  <MainLayout>
                    <HomePage />
                  </MainLayout>
                }
              />
              <Route
                path="*"
                element={
                  <MainLayout>
                    <HomePage />
                  </MainLayout>
                }
              />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </PortfolioProvider>
    </Auth0Provider>
  );
}

export default App;
