import React from 'react';
import { useAuth } from '@features/auth/hooks/useAuth';
import { Button } from '@components/atoms/Button/Button';

export const UserMenu: React.FC = () => {
  const { user, signOut } = useAuth();

  if (!user) return null;

  return (
    <div className="user-menu">
      <span>{user.name}</span>
      <Button variant="secondary" onClick={signOut}>
        Sign out
      </Button>
    </div>
  );
};
