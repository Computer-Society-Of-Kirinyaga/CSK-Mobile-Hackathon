import { Stack } from "expo-router";
import { ThemeProvider, useTheme } from '../context/ThemeContext';

export default function RootLayout() {
  return (
  
  <ThemeProvider>
    <Stack  screenOptions={{headerShown:false}}>
      <Stack.Screen name='(tabs)'/>
      <Stack.Screen 
      name='Login'
      options={{
        headerShown:true,
        headerTitle:'Sign In',
        presentation: 'modal'
      }}
      />
      <Stack.Screen 
      name='Signup'
      options={{
        headerShown:true,
        headerTitle:'Create Account',
        presentation: 'modal'
      }}
      />
    </Stack>
  </ThemeProvider>
  );
}
