import React from 'react';
import { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function PrimaryButton({ title, onPress }) {
     const [isFollowing, setIsFollowing] = useState(false);


   const toggleFollow = () => {
     setIsFollowing(!isFollowing);
     if(onPress) {
       onPress();
     }
   };
  return (
    <TouchableOpacity style={[styles.button, isFollowing ? styles.buttonFollowing : styles.buttonFollow]} 
          onPress={toggleFollow}>
      {/* <Text style={styles.buttonText}>{title}</Text> */}
      <Text style={[styles.buttonText, isFollowing ? styles.buttonTextFollowing : styles.buttonTextFollow]}>
           {isFollowing ? 'Following' : 'Follow'}
       </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  }

});