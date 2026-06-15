import { NavigationContainer } from '@react-navigation/native';

import AuthProvider from './src/providers/AuthProvider';
import GithubProvider from './src/providers/GithubProvider';

import StackNavigation from './src/routes/StackNavigation';

export default function App() {
  return (
    <AuthProvider>
      <GithubProvider>
        <NavigationContainer>
          <StackNavigation />
        </NavigationContainer>
      </GithubProvider>
    </AuthProvider>
  );
}