import React, { useEffect, useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, Animated, Easing } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const sweepAnim = useRef(new Animated.Value(-400)).current;
  const imageScale = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const [displayText, setDisplayText] = useState("");
  const fullText = "Welcome to Day 01";

  useEffect(() => {
    Animated.parallel([
      Animated.timing(sweepAnim, {
        toValue: 0,
        duration: 1200,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.spring(imageScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -15,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1500, useNativeDriver: false }),
      ])
    ).start();

    let currentText = "";
    fullText.split("").forEach((char, index) => {
      setTimeout(() => {
        currentText += char;
        setDisplayText(currentText);
      }, 1500 + index * 100);
    });
  }, []);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#F7D117', '#FFFFFF']
  });

  const shadowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 25]
  });

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.inviteCard, 
          { 
            transform: [{ translateY: bounceAnim }],
            borderColor: borderColor,
            shadowRadius: shadowRadius,
            shadowColor: borderColor
          }
        ]}
      >
        <View style={styles.headerContainer}>
          <Ionicons name="trophy" size={24} color="#F7D117" style={styles.iconLeft} />
          <Animated.Text style={[styles.heading, { transform: [{ translateX: sweepAnim }] }]}>
            <Text>
              
              CSK Mobile Hackathon

            </Text>
          </Animated.Text>
        </View>

        <View style={styles.imageFrame}>
          <Animated.Image 
            source={require('../assets/images/csk.jpg')} 
            style={[styles.logo, { transform: [{ scale: imageScale }] }]} 
          />
        </View>
        
        <View style={styles.footerContainer}>
          <Ionicons name="flash" size={20} color="#F7D117" style={styles.iconSmall} />
          <Text style={styles.subHeading}>{displayText}</Text>
        </View>
      </Animated.View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteCard: {
    backgroundColor: '#1E293B',
    padding: 35,
    borderRadius: 35,
    alignItems: 'center',
    width: '88%',
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    elevation: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconLeft: {
    marginRight: 10,
  },
  imageFrame: {
    padding: 5,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(247, 209, 23, 0.3)',
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    borderRadius: 90,
  },
  heading: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F7D117',
    letterSpacing: 1,
    textAlign: 'center',
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  iconSmall: {
    marginRight: 8,
  },
  subHeading: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 2,
    textAlign: 'center',
  }
});
