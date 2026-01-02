import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { Logo } from '../components/Logo';
import { styles } from '../styles';

export const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, styles.centered]}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <Logo size="large" />
      </Animated.View>
    </View>
  );
};

