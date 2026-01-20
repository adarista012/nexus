import React, { createContext, useEffect, useState } from "react";

import { Session } from "@supabase/supabase-js";
import { UserRole } from "@/core/constants/roles";

import { authService } from ".";
import { AuthContextProps, AuthContextType } from "./types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthContextProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const currentSession = await authService.getCurrentSession();
      setSession(currentSession);
      setIsLoading(false);
    };

    initializeAuth();

    const subscription = authService.subscribeToAuthChanges(newSession => {
      setSession(newSession);
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const value: AuthContextType = {
    session,
    isLoading,
    isAnonymous: authService.isGuest(session),
    userRole:
      session?.user?.user_metadata?.role ||
      (authService.isGuest(session) ? UserRole.GUEST : null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
