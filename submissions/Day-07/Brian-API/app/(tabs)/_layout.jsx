import {Tabs} from 'expo-router'
import {Ionicons} from "@expo/vector-icons";
import {  useTheme } from '../../context/ThemeContext';

const TabsLayout = () => {
    const { colors } = useTheme();
  return (
    <Tabs
    screenOptions={{
    headerShown: false,
    tabBarStyle: { backgroundColor: colors.card },
      tabBarActiveTintColor: colors.primary,
      headerStyle: { backgroundColor: colors.card },
      headerTintColor: colors.text,
    }}
    >
      <Tabs.Screen
      name="index"
      options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
  name="Posts"
  options={{
    title: "Feed",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="bars" size={size} color={color} />
    ),
  }}
/>
      <Tabs.Screen
      name="contacts"
      options={{
          title: "Contacts",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
      name="Profile"
      options={{
          title: "My profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
      name="Settings"
      options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  )
}

export default TabsLayout;