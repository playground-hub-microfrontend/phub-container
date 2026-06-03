import type { RemoteRoute } from '../components/Sidebar';
import type { UserProfile } from '../components/Navbar';

export type MockUserAccess = {
  user: UserProfile;
  allowedRoutes: RemoteRoute[];
};

export const mockAccessResponse: MockUserAccess[] = [
  {
    user: {
      id: 'mel-cadano',
      name: 'Mel Cadano',
      email: 'mel@playgroundhub.dev',
      role: 'admin',
      plan: 'platform owner',
      avatar: 'https://api.dicebear.com/10.x/adventurer/svg?seed=1rszb4dk'
    },
    allowedRoutes: ['subscription', 'macro', 'admin', 'secret-garden']
  },
  {
    user: {
      id: 'customer-uno',
      name: 'Customer Uno',
      email: 'uno@customers.example.com',
      role: 'customer',
      plan: 'paying customer',
      avatar: 'https://api.dicebear.com/10.x/adventurer/svg?seed=doxmzlcq'
    },
    allowedRoutes: ['macro']
  },
  {
    user: {
      id: 'customer-dos',
      name: 'Customer Dos',
      email: 'dos@customers.example.com',
      role: 'customer',
      plan: 'paying customer',
      avatar: 'https://api.dicebear.com/10.x/adventurer/svg?seed=894pp1er'
    },
    allowedRoutes: ['macro', 'secret-garden']
  }
];

export function getAccessForUser(userId: string): MockUserAccess {
  return mockAccessResponse.find((entry) => entry.user.id === userId) ?? mockAccessResponse[0];
}
