import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TabRoutes from './TabRoutes';
import DetailsScreen  from '../screens/DetailsScreen';

const Stack = createNativeStackNavigator();

export default function StackRoutes() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1c1f22ff' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Entrar' }}
      />
      <Stack.Screen
        name="Cadastro"
        component={RegisterScreen}
        options={{ title: 'Criar Conta' }}
      />
      <Stack.Screen
        name="Main"
        component={TabRoutes}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RepositoryDetails"
        component={DetailsScreen}
        options={{ title: 'Detalhes do Repositório' }}
      />
    </Stack.Navigator>
  );
}