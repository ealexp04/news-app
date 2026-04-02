import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator } from 'react-native';

import BookmarksContextProvider from './src/store/context/bookmarks-context';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <BookmarksContextProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </BookmarksContextProvider>
  );
}
