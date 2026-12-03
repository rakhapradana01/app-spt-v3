import type { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Permission } from '../../types/auth.types';

interface RoleGuardProps {
  permission?: Permission;
  anyOf?: readonly Permission[];
  fallback?: ReactNode;
  children: ReactNode;
}

export function RoleGuard({
  permission,
  anyOf,
  fallback = null,
  children,
}: RoleGuardProps) {
  const { can, canAny } = useAuth();

  if (permission && !can(permission)) {
    return <>{fallback}</>;
  }

  if (anyOf && anyOf.length > 0 && !canAny(anyOf)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
