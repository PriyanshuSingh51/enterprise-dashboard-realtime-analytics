import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@features/auth/hooks/useAuth';
import { Input } from '@components/atoms/Input/Input';
import { Button } from '@components/atoms/Button/Button';

const Login: React.FC = () => {
  const { signIn, loading, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn({ email, password });
    if (!('error' in result)) {
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h1>Sign In</h1>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="form-error">{error}</p>}
      <Button type="submit" loading={loading}>
        Sign In
      </Button>
    </form>
  );
};

export default Login;
