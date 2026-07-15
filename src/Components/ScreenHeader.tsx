import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../Theme/theme';

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

const { width } = Dimensions.get('window');

const CustomHeader = ({ title, showBack = true }: HeaderProps) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleGoBack = () => {
    navigation.goBack();
  };

  // Only show the back button if it makes sense to (there's actually
  // something to go back to), unless the caller explicitly forces it off.
  const canGoBack = showBack && navigation.canGoBack();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
      {/* Small decorative bubbles - scattered across the header for a layered look */}
      <View pointerEvents="none" style={styles.bubbleWrap}>
        <View style={[styles.bubble, styles.bubbleOne]} />
        <View style={[styles.bubble, styles.bubbleTwo]} />
        <View style={[styles.bubble, styles.bubbleThree]} />
        <View style={[styles.bubble, styles.bubbleFour]} />
        <View style={[styles.bubble, styles.bubbleFive]} />
        <View style={[styles.bubble, styles.bubbleSix]} />
        <View style={[styles.bubble, styles.bubbleSeven]} />
      </View>

      <View style={styles.row}>
        {canGoBack ? (
          <TouchableOpacity onPress={handleGoBack} activeOpacity={0.8} style={styles.circle}>
            <Image source={require('../Icons/BackButton.png')} style={styles.image} />
          </TouchableOpacity>
        ) : (
          <View style={styles.circlePlaceholder} />
        )}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },

  // ---- Small decorative bubbles ----
  bubbleWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  bubble: {
    position: 'absolute',
    borderRadius: 999,
  },
  bubbleOne: {
    width: 46,
    height: 46,
    top: -18,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  bubbleTwo: {
    width: 20,
    height: 20,
    top: 14,
    right: 90,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  bubbleThree: {
    width: 10,
    height: 10,
    top: 40,
    right: 60,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  bubbleFour: {
    width: 14,
    height: 14,
    bottom: 8,
    right: 130,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  bubbleFive: {
    width: 28,
    height: 28,
    top: -6,
    left: -10,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  bubbleSix: {
    width: 8,
    height: 8,
    top: 46,
    left: 40,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  bubbleSeven: {
    width: 34,
    height: 34,
    bottom: -16,
    right: -6,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  circlePlaceholder: {
    width: 0,
    marginRight: 0,
  },
  image: {
    width: 16,
    height: 16,
    tintColor: 'white',
  },
  title: {
    color: 'white',
    fontSize: width * 0.052,
    fontFamily: 'Poppins-Bold',
    fontWeight: '700',
    letterSpacing: 0.3,
    flexShrink: 1,
  },
});

export default CustomHeader;