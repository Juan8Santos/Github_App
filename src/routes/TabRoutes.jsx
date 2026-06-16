import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import RepositoriesScreen from '../screens/RepositoriesScreen';
import IssuesScreen from '../screens/IssuesScreen';
import TokenScreen from '../screens/TokenScreen';

import { image } from '../../assets/favicon.png'

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  'Usuário': { active: 'person', inactive: 'person-outline' },
  'Repositórios': { active: 'git-branch', inactive: 'git-branch-outline' },
  'Issues': { active: 'alert-circle', inactive: 'alert-circle-outline' },
  'Perfil': { active: 'key', inactive: 'key-outline' },
};

export default function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name];
          const name = focused ? icons.active : icons.inactive;

          return <Ionicons name={name} size={size} color={color} />;
        },

        tabBarActiveTintColor: '#0366d6',
        tabBarInactiveTintColor: '#ffffff',

        tabBarStyle: {
          backgroundColor: '#24292e',
          borderTopColor: '#434a54ff',
          borderTopWidth: 1,
          height: 80,
          paddingTop: 19,
        },

        tabBarLabelStyle: {
          fontSize: 1,
          fontWeight: '600',
        },

        headerStyle: {
          backgroundColor: '#1c1f22ff',
        },

        headerShadowVisible: false,

        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen name="Usuário" component={HomeScreen} />
      <Tab.Screen name="Repositórios" component={RepositoriesScreen} />
      <Tab.Screen name="Issues" component={IssuesScreen} />
      <Tab.Screen name="Perfil" component={TokenScreen} />
    </Tab.Navigator>
  );
}