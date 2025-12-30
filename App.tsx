import React, {useState, useEffect} from 'react';
import { LogBox } from 'react-native';
// Suppress React Navigation key prop warning
LogBox.ignoreLogs([
  'A props object containing a "key" prop is being spread into JSX'
]);
import {StyleSheet, View} from 'react-native';
import SplashScreen from './Components/SplashScreen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import Programs from './Components/Programs';
import Elementary from './Components/Programs/Elementary';
import HighSchool from './Components/Programs/HighSchool';
import College from './Components/Programs/College';
import MiddleSchool from './Components/Programs/MiddleSchool';
import Home from './Components/Home';
import Aboutus from './Components/Aboutus';
import Donate from './Components/Donate';
import GetInvolved from './Components/GetInvolved';
import CreateAccountScreen from './Components/Login/CreateAccountScreen';
import LoginScreen from './Components/Login/LoginScreen';
import ForgotPasswordScreen from './Components/Login/ForgotPasswordScreen.tsx';
import ResetPasswordScreen from './Components/Login/ResetPasswordScreen.tsx';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottomBar: {
    flex: 1,
  },
});

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        tabBarLabel: () => null,
        headerShown: false,
        tabBarActiveTintColor: '#bcb6ff',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {paddingBottom: 10, height: 60},
        tabBarIcon: ({color, focused}) => {
          let iconName;
          let iconComponent;

          switch (route.name) {
            case 'Home':
              iconComponent = (
                <Ionicons name="home-outline" size={24} color={color} />
              );
              break;
            case 'Programs':
              iconComponent = (
                <Ionicons name="grid-outline" size={24} color={color} />
              );
              break;
            case 'AboutUS':
              iconComponent = (
                <Ionicons name="people-outline" size={24} color={color} />
              );
              break;
            case 'Elementary':
              iconComponent = (
                <Ionicons name="heart-outline" size={24} color={color} />
              );
              break;
            case 'College':
              iconComponent = (
                <Ionicons name="chatbubble-ellipses-outline" size={24} color={color} />
              );
              break;
            case 'MiddleSchool':
              iconComponent = (
                <MaterialCommunityIcons name="school-outline" size={24} color={color} />
              );
              break;
            case 'HighSchool':
              iconComponent = (
                <MaterialCommunityIcons name="school" size={24} color={color} />
              );
              break;
            case 'Donate':
              iconComponent = (
                <Ionicons name="heart-outline" size={24} color={color} />
              );
              break;
            case 'GetInvolved':
              iconComponent = (
                <Ionicons name="chatbubble-ellipses-outline" size={24} color={color} />
              );
              break;
            default:
              iconComponent = null;
          }

          return (
            <View
              style={{
                backgroundColor: focused ? '#f2eeff' : 'transparent',
                padding: 6,
              }}>
              {iconComponent}
            </View>
          );
        },
      })}>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Programs" component={Programs} />
        <Tab.Screen name="AboutUS" component={Aboutus} />
        <Tab.Screen name="Donate" component={Donate} />
        <Tab.Screen name="GetInvolved" component={GetInvolved} />
    </Tab.Navigator>
  );
}

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading (e.g., fetch data, check storage, etc.)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <SplashScreen />
      ) : (
        <View style={styles.bottomBar}>
          <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
              {!isLoggedIn ? (
                <>
                  <Stack.Screen name="Login">
                    {(props) => (
                      <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />
                    )}
                  </Stack.Screen>
                  <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
                  <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
                  <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
                </>
              ) : (
                <>
                  <Stack.Screen name="MainTabs" component={MainTabs} />
                  <Stack.Screen name="Elementary" component={Elementary} />
                  <Stack.Screen name="College" component={College} />
                  <Stack.Screen name="MiddleSchool" component={MiddleSchool} />
                  <Stack.Screen name="HighSchool" component={HighSchool} />
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        </View>
      )}
    </View>
  );
};

export default App;
