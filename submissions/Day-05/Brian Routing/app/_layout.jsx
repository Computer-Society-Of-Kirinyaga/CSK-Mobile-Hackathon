import { Stack } from "expo-router";
import { ThemeProvider, useTheme } from '../context/ThemeContext';

export default function RootLayout() {
  return (
  
  <ThemeProvider>
    <Stack  screenOptions={{headerShown:false}}>
      <Stack.Screen name='(tabs)'/>
    </Stack>
  </ThemeProvider>
  );
}
