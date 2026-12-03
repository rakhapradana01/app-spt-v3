import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { hasAnyPermission, hasPermission } from '../config/rbac';
import { DEFAULT_USER_ROLE, MOCK_USERS } from '../data/users.mock';
import type { Permission, UserRole } from '../types/auth.types';
import { AuthContext } from './auth-context';
import type { AuthContextValue } from './auth-context';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(DEFAULT_USER_ROLE);

  const value = useMemo<AuthContextValue>(() => {
    const user = MOCK_USERS[role];
    return {
      user,
      role,
      switchRole: setRole,
      can: (permission: Permission) => hasPermission(role, permission),
      canAny: (permissions: readonly Permission[]) =>
        hasAnyPermission(role, permissions),
    };
  }, [role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
