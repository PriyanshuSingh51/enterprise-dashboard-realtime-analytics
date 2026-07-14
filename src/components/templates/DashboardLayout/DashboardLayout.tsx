import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@components/organisms/Header/Header';
import { Sidebar } from '@components/organisms/Sidebar/Sidebar';

export const DashboardLayout: React.FC = () => {
  const handleSearch = (query: string) => {
    console.log('search:', query);
  };

  return (
    <div className="dashboard-layout">
      <Header onSearch={handleSearch} />
      <div className="dashboard-layout__body">
        <Sidebar />
        <main className="dashboard-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
