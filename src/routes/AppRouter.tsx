import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@components/templates/DashboardLayout/DashboardLayout';
import { AuthLayout } from '@components/templates/AuthLayout/AuthLayout';
import { RequireAuth } from './RequireAuth';

const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'));
const Analytics = lazy(() => import('@/pages/Analytics/Analytics'));
const Settings = lazy(() => import('@/pages/Settings/Settings'));
const Login = lazy(() => import('@/pages/Login/Login'));

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
      </Route>

      <Route
        path="/"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
