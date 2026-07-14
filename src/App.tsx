import React, { Suspense } from 'react';
import { AppRouter } from './routes/AppRouter';

const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="app-loading">Loading...</div>}>
      <AppRouter />
    </Suspense>
  );
};

export default App;
