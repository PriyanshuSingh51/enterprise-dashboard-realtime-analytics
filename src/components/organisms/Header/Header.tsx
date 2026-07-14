import React from 'react';
import { UserMenu } from '@components/molecules/UserMenu/UserMenu';
import { SearchBar } from '@components/molecules/SearchBar/SearchBar';

interface HeaderProps {
  onSearch: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  return (
    <header className="app-header">
      <div className="app-header__logo">Enterprise Dashboard</div>
      <SearchBar onSearch={onSearch} />
      <UserMenu />
    </header>
  );
};
