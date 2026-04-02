import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import ListingDetailScreen from '../screens/ListingDetailScreen';

const Stack = createNativeStackNavigator();

function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="DrawerNavigator" 
        component={DrawerNavigator} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="NewsDetail" 
        component={ListingDetailScreen}
        options={{ title: 'News Details' }}
      />
    </Stack.Navigator>
  );
}

export default StackNavigator;
