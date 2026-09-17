import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Lazy load admin pages for optimal public page performance
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));

// High-contrast loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-xl bg-white text-black flex items-center justify-center font-mono font-black text-xs">
        AR
      </div>
      <div className="w-5 h-5 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
      <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
        Loading Command Center...
      </span>
    </div>
  </div>
);

function App() {
  return (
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
  );
}

export default App;
