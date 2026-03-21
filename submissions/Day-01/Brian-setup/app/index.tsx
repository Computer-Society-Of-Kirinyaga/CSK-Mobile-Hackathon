import React from 'react';
import { StyleSheet, Text, View, Image, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <Text style={styles.head}>The Start of the Hackathon</Text>
      <Image 
        source={require('../assets/images/Mbogibig.png')}
        style={styles.logo} 
      />

      <View style={styles.card}>
        <Text style={styles.header}>CSK Mobile Hackathon</Text>
        <Text style={styles.name}>Brian Karani</Text>
        <Text style={styles.uni}>Kirinyaga University</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    elevation: 9, 
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#07a514', 
    textAlign: 'center',
  },
   head: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#07a514', 
    textAlign: 'center',
    marginBottom: 30,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
  },
  uni: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});