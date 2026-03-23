import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext'; 

export default function Home() {
  const router = useRouter();
  const { isDarkMode, toggleTheme, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>BK Beacon Dashboard</Text>
      <Text style={[styles.subtitle, { color: colors.text }]}>Welcome, Brian! Ready to focus today?</Text>
      <View style={styles.auth}>
        <TouchableOpacity 
        style={[styles.loginBtn, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/Login')} 
      >
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.loginBtn, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/Signup')} 
      >
        <Text style={styles.btnText}>Sign up</Text>
      </TouchableOpacity>
      </View>
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push('/Profile')}
      >
        
        <Text style={styles.buttonText}>View My Profile</Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding:50
},
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginTop: 20 
},
  subtitle: { 
    fontSize: 16, 
    color: 'gray', 
    marginBottom: 30 
},
  button: { 
    backgroundColor: '#208f04', 
    paddingHorizontal: 30, 
    paddingVertical: 12, 
    borderRadius: 25 
},
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
},
  loginBtn: {
     backgroundColor: '#208f04', 
    paddingHorizontal: 30, 
    paddingVertical: 12, 
    borderRadius: 25, 
    marginTop: 30 
    },
  btnText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  auth:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
     marginBottom: 20,
     gap: 20
  }
});