import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext.jsx';
import Profilepic from '../../assets/images/profile.png'

export default function Profile() {
    const { isDarkMode, toggleTheme, colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Ionicons name="person-circle" size={100} color="#bdc3c7" />
        <Image src={Profilepic}/>
        <Text style={[styles.name, { color: colors.text }]}>Brian Karani</Text>
        <Text style={[styles.bio, { color: colors.text }]}>Software Engineering Student | KyU</Text>
      </View>
      
      <View style={[styles.infoSection, { backgroundColor: colors.kyu }]}>
        <Text style={[styles.label, { color: colors.text }]}>University: Kirinyaga University</Text>
        <Text style={[styles.label, { color: colors.text }]}>Status: Always Developing </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa', 
    padding: 20 
},
  header: { 
    alignItems: 'center', 
    marginTop: 40 
},
  name: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginTop: 10 
},
  bio: { 
    fontSize: 14, 
    color: '#7f8c8d' 
},
  infoSection: { 
    marginTop: 40, 
    padding: 20, 
    backgroundColor: '#fff', 
    borderRadius: 15 ,
    elevation:9,
}
});