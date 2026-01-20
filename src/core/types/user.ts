import { UserRole } from '@core/constants/roles';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}