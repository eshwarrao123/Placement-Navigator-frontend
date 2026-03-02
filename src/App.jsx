import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ApplicationsProvider } from './context/ApplicationsContext';
import { NotificationsProvider } from './context/NotificationsContext';
import { ShortlistedProvider } from './context/ShortlistedContext';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ApplicationsProvider>
          <NotificationsProvider>
            <ShortlistedProvider>
              <AppRouter />
            </ShortlistedProvider>
          </NotificationsProvider>
        </ApplicationsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
