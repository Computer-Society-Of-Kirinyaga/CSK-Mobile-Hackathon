import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, StatusBar } from 'react-native';


export default function App() {
  
  const [isFollowing, setIsFollowing] = useState(false);


  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content"/>
      
      <View style={styles.card}>
        <Image 
          source={require('../assets/images/profile.png')} 
          style={styles.profileImage} 
        />    
        <Text style={styles.name}>Brian Karani</Text>
        <Text style={styles.bio}>Full Stack Developer | Kirinyaga University</Text> 
        <TouchableOpacity 
          style={[styles.button, isFollowing ? styles.buttonFollowing : styles.buttonFollow]} 
          onPress={toggleFollow}
        >
          <Text style={[styles.buttonText, isFollowing ? styles.buttonTextFollowing : styles.buttonTextFollow]}>
            {isFollowing ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
        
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
  card: {
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 25,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center', 
    elevation: 10, 
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60, 
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#42dd05',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  bio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20, 
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  
  buttonFollow: {
    backgroundColor: '#07c526',
  },
  buttonTextFollow: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },

  buttonText:{
    fontWeight: '600',
    fontSize: 16,
  },
  
  buttonFollowing: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  buttonTextFollowing: {
    color: '#555',
    fontWeight: '600',
    fontSize: 16,
  },
});