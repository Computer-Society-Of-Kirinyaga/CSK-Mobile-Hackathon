import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function SignUpScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  
  // State for each input field
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = () => {
    if (!username || !email || !password) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    
    Alert.alert("Account Created", `Welcome, ${username}!`);
    router.replace('/(tabs)'); // Go to main app after signing up
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor={isDarkMode ? "#aaa" : "#666"}
        style={[styles.input, { borderColor: isDarkMode ? "#444" : "#ccc", color: colors.text }]}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor={isDarkMode ? "#aaa" : "#666"}
        style={[styles.input, { borderColor: isDarkMode ? "#444" : "#ccc", color: colors.text }]}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor={isDarkMode ? "#aaa" : "#666"}
        style={[styles.input, { borderColor: isDarkMode ? "#444" : "#ccc", color: colors.text }]}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.primary }]} 
        onPress={handleSignUp}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/Login')} style={{ marginTop: 20 }}>
        <Text style={{ color: colors.primary, textAlign: 'center' }}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 25 ,
    maxWidth: 400,
    maxHeight:450,
    marginTop: 50,
    borderRadius: 15,
    elevation: 10,
},
  title: { 
    fontSize: 28, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 30 
},
  input: { 
    borderWidth: 1, 
    padding: 15, 
    marginBottom: 15, 
    borderRadius: 10 
},
  button: { 
    padding: 18, 
    borderRadius: 10, 
    alignItems: "center" 
},
  buttonText: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "bold" 
},
});