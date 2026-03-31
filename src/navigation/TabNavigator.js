import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import USNewsScreen from '../screens/USNewsScreen';
import WorldNewsScreen from '../screens/WorldNewsScreen';
import SportsNewsScreen from '../screens/SportsNewsScreen';

const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="USNews" 
        component={USNewsScreen} 
        options={{ title: 'US News' }}
      />
      <Tab.Screen 
        name="WorldNews" 
        component={WorldNewsScreen} 
        options={{ title: 'World News' }}
      />
      <Tab.Screen 
        name="SportsNews" 
        component={SportsNewsScreen} 
        options={{ title: 'Sports' }}
      />
    </Tab.Navigator>
  );
}

export default TabNavigator;
