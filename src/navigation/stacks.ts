import { GuestStack } from '@features/guest/navigation/stack';
import { AuthStack } from '@features/auth/navigation/stack';
import { HomeStack } from '@features/home/navigation/stack';

export const AuthenticationStack = AuthStack;

export const AppStack = HomeStack;

export const InviteeStack = GuestStack;