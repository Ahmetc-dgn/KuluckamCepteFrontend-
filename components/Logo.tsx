import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Image } from 'expo-image';

interface LogoProps {
  size?: number;
}

export function Logo({ size = 120 }: LogoProps) {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  const logoSize = size * 1.2;
  const borderRadius = logoSize / 2;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: logoSize,
          height: logoSize,
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={[styles.glowContainer, { 
        width: logoSize * 1.15, 
        height: logoSize * 1.15,
        borderRadius: (logoSize * 1.15) / 2,
      }]}>
        <View style={[styles.glowInner, { 
          width: logoSize, 
          height: logoSize,
          borderRadius: borderRadius,
        }]} />
      </View>
      
      <View style={[styles.logoWrapper, { 
        width: logoSize, 
        height: logoSize,
        borderRadius: borderRadius,
        borderWidth: 3,
      }]}>
        <Image
          source={require('@/assets/images/Blue Modern Geometric Origami Bird Tech Logo.png')}
          style={[styles.logo, { 
            width: logoSize * 0.9, 
            height: logoSize * 0.9,
            borderRadius: (logoSize * 0.9) / 2,
          }]}
          contentFit="contain"
          transition={200}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    position: 'relative',
  },
  glowContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowInner: {
    backgroundColor: 'rgba(102, 126, 234, 0.5)',
    shadowColor: '#4facfe',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 35,
    elevation: 25,
  },
  logoWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#667eea',
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 25,
    elevation: 20,
  },
  logo: {
    resizeMode: 'contain',
    zIndex: 0,
  },
});
