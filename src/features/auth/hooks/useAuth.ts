import { useAppDispatch, useAppSelector } from '@app/hooks';
import { login, logout } from '../slices/authSlice';
import { LoginCredentials } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, loading, error } = useAppSelector((state) => state.auth);

  const signIn = (credentials: LoginCredentials) => dispatch(login(credentials));
  const signOut = () => dispatch(logout());

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: Boolean(token),
    signIn,
    signOut
  };
};
