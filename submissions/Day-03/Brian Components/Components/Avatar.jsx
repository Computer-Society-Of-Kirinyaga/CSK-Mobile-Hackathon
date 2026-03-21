import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function Avatar({ imageUrl }) {
  return (
    <Image source={{ uri: imageUrl }} style={styles.avatar} />
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#42dd05',
  },
});