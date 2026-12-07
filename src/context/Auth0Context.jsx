import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createAuth0Client } from '@auth0/auth0-spa-js';

const Auth0Context = createContext(null);

const AUTH0_DOMAIN = 'dev-n88flfzgl81jzs3a.us.auth0.com';
const AUTH0_CLIENT_ID = 'fZIJG9z8tOPt6vQh2NtDiqrIbfykY87U';

export const Auth0Provider = ({ children }) => {
  const [client, setClient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;

    const initAuth0 = async () => {
      try {
        const auth0Client = await createAuth0Client({
          domain: AUTH0_DOMAIN,
          clientId: AUTH0_CLIENT_ID,
          authorizationParams: {
            redirect_uri: window.location.origin,
          },
        });

        if (cancelled) return;
        setClient(auth0Client);

        const search = window.location.search;

        // Handle errors returned by Auth0 after a redirect
        if (search.includes('error=')) {
          const params = new URLSearchParams(search);
          const errMsg = `Error: ${params.get('error')} — ${params.get('error_description')}`;
          setError(errMsg);
          setIsAuthModalOpen(true);
          window.history.replaceState({}, '', window.location.pathname);
          setIsLoading(false);
          return;
        }

        // Handle the redirect callback after a successful login
        if (search.includes('code=') && search.includes('state=')) {
          await auth0Client.handleRedirectCallback();
          window.history.replaceState({}, '', window.location.pathname);
          setIsAuthModalOpen(true);
        }

        const authed = await auth0Client.isAuthenticated();
        if (cancelled) return;
        setIsAuthenticated(authed);

        if (authed) {
          const profile = await auth0Client.getUser();
          if (!cancelled) setUser(profile || null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Failed to initialize Auth0 client.');
          setIsAuthModalOpen(true);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    initAuth0();
    return () => {
      cancelled = true;
    };
  }, []);

  const loginWithRedirect = useCallback(async () => {
    if (!client) return;
    setError(null);
    await client.loginWithRedirect();
  }, [client]);

  const signupWithRedirect = useCallback(async () => {
    if (!client) return;
    setError(null);
    await client.loginWithRedirect({
      authorizationParams: {
        screen_hint: 'signup',
      },
    });
  }, [client]);

  const logout = useCallback(async () => {
    if (!client || typeof window === 'undefined') return;
    await client.logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  }, [client]);

  return (
    <Auth0Context.Provider
      value={{
        client,
        isLoading,
        isAuthenticated,
        user,
        error,
        loginWithRedirect,
        signupWithRedirect,
        logout,
        isAuthModalOpen,
        setIsAuthModalOpen,
      }}
    >
      {children}
    </Auth0Context.Provider>
  );
};

export const useAuth0 = () => {
  const ctx = useContext(Auth0Context);
  if (!ctx) {
    throw new Error('useAuth0 must be used within Auth0Provider');
  }
  return ctx;
};

export default Auth0Context;
