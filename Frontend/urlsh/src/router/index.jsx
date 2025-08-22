import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes.js';
import { AuthProvider } from '../context/AuthProvider.jsx';
import Login from '../pages/Login.jsx';
import Urls from '../pages/Urls.jsx';
import Analytics from '../pages/Analytics.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

export default function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.LOGIN} element={<Login />} />

          <Route
            path={ROUTES.URLS}
            element={
              <ProtectedRoute>
                <Urls />
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.ANALYTICS}
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />

          <Route path={ROUTES.APP_ROOT} element={<Navigate to={ROUTES.URLS} replace />} />
          <Route path="*" element={<Navigate to={ROUTES.URLS} replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
