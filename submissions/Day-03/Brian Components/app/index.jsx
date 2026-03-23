
import React from 'react';
import { StyleSheet,  ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from '../Components/ProfileCard';


export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <ProfileCard 
          name="Brian Karani"
          bio="Software Engineering Student | Building BK Beacon"
          image={"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
          onFollow={() => alert('Follow Brian!')}
        />

        <ProfileCard 
          name="Elena"
          bio="UI/UX Enthusiast | React Native Developer"
          image="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
          onFollow={() => alert('Following Elena!')}
        />
        

      </ScrollView>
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
});