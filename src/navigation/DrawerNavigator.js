import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import BookmarkedNewsScreen from '../screens/BookmarkedNewsScreen';

const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen 
        name="HomeTabs" 
        component={TabNavigator} 
        options={{ title: 'News Categories' }}
      />
      <Drawer.Screen 
        name="BookmarkedNews" 
        component={BookmarkedNewsScreen} 
        options={{ title: 'Bookmarked News' }}
      />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;
