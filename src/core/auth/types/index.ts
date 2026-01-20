import { Session } from '@supabase/supabase-js';
import { UserRole } from '@/core/constants/roles';


export interface AuthContextType {
  session: Session | null;
  isLoading: boolean;
  isAnonymous: boolean;
  userRole: UserRole | null;
}

export interface AuthContextProps {
  children: React.ReactNode;
}
