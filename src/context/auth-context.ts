import { createContext } from 'react';
import type { AuthUser, Permission, UserRole } from '../types/auth.types';

export interface AuthContextValue {
  user: AuthUser;
  role: UserRole;
  switchRole: (nextRole: UserRole) => void;
  can: (permission: Permission) => boolean;
  canAny: (permissions: readonly Permission[]) => boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
