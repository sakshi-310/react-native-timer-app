import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackList } from '../types';
import HomeScreen from '../screens/home';
import { NavigationContainer } from '@react-navigation/native';
import AddTimerScreen from '../screens/addTimer';
import SplashScreen from '../screens/splash/splashScreen';

const Stack = createNativeStackNavigator<RootStackList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="splash"
      >
        <Stack.Screen
          name="splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="home" component={HomeScreen} />
        <Stack.Screen name="addTimer" component={AddTimerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
