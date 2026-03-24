import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ContactItem({ contact }) {
  return (
    <View style={styles.container}>
      <Image 
        source={typeof contact.avatar === 'string' ? { uri: contact.avatar } : contact.avatar} 
        style={styles.avatar} 
      />
      <View style={styles.info}>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.role}>{contact.role}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee', marginBottom: 5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ddd',
    borderWidth: 2,
    borderColor: '#42dd05',
  },
  info: {
    marginLeft: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  role: {
    fontSize: 14,
    color: '#666',
  },
});