
import React from 'react';
import { Image, StyleSheet } from 'react-native';


export default function Avatar({ imageSource }) {
  return (
    <Image 
      source={imageSource} 
      style={styles.avatar} 
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 15,
    
  },
});