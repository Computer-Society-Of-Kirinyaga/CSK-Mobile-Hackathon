import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const { colors, isDarkMode } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    setEmail("")
    setPassword("")
    Alert.alert("Success", `Welcome, ${email}`);
     router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Login</Text>

      <View style={styles.form}>
        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <TextInput
          placeholder="user@example.com"
          placeholderTextColor={isDarkMode ? "#aaa" : "#666"}
          style={[styles.input, { 
            borderColor: isDarkMode ? "#444" : "#ccc", 
            color: colors.text,
            backgroundColor: colors.card 
          }]}
          textContentType='email'
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
        <TextInput
          placeholder="Enter password"
          placeholderTextColor={isDarkMode ? "#aaa" : "#666"}
          style={[styles.input, { 
            borderColor: isDarkMode ? "#444" : "#ccc", 
            color: colors.text,
            backgroundColor: colors.card 
          }]}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.primary }]} 
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/Signup')} style={{ marginTop: 20 }}>
           <Text style={{ color: colors.primary, textAlign: 'center' }}>
             Don't have an account? Sign Up
           </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,  
    padding: 25,
    maxWidth: 400,
    maxHeight:450,
    marginTop: 50,
    borderRadius: 15,
    elevation: 10,
},
  title: { 
    fontSize: 32, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 40 
},
  label: { 
    fontSize: 16, 
    marginBottom: 8, 
    fontWeight: "600" 
},
  input: {
    borderWidth: 1,
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    fontSize: 16,
  },
  button: {
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});