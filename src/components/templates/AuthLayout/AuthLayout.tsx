import React from 'react';
import { Outlet } from 'react-router-dom';

export const AuthLayout: React.FC = () => (
  <div className="auth-layout">
    <div className="auth-layout__card">
      <Outlet />
    </div>
  </div>
);
