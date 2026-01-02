import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SplashScreen } from './screens/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { HyroxScreen } from './screens/HyroxScreen';
import { WorkoutListScreen } from './screens/WorkoutListScreen';
import { WorkoutDetailScreen } from './screens/WorkoutDetailScreen';
import { colors } from './styles';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
            borderBottomColor: colors.cardBackground,
            borderBottomWidth: 1,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          cardStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Hyrox Training App' }}
        />
        <Stack.Screen
          name="Hyrox"
          component={HyroxScreen}
          options={{ title: 'Hyrox Training' }}
        />
        <Stack.Screen
          name="WorkoutList"
          component={WorkoutListScreen}
          options={({ route }) => ({
            title: route.params?.categoryId
              ? route.params.categoryId.charAt(0).toUpperCase() + route.params.categoryId.slice(1)
              : 'Workouts',
          })}
        />
        <Stack.Screen
          name="WorkoutDetail"
          component={WorkoutDetailScreen}
          options={{ title: 'Workout' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

