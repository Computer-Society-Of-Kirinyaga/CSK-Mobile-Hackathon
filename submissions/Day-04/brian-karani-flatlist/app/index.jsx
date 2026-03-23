
import React from 'react';
import { StyleSheet,FlatList,View, Text,  StatusBar} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ContactItem from '../Components/ContactItem';
import { contacts } from '../Contacts.js';



export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar type="dark-content" />
        <View style={styles.header}>
        <Text style={styles.headerText}>My Contacts</Text>
      </View>
        
        <FlatList
        data={contacts}
        renderItem={({ item }) => <ContactItem contact={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 0,
  },
  header: {
    padding: 20,
    backgroundColor: '#1daa10',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 20,
    marginBottom: 20,
  },
});