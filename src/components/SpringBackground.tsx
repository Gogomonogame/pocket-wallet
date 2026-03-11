import { BlurView } from 'expo-blur';
import React, { useEffect } from 'react';
import { Alert, StyleSheet, TouchableWithoutFeedback, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import { useWalletStore } from '../store/useWalletStore';

const jokes = [
  "Гроші як підсніжники: тільки з'явилися, і вже кудись зникли. 🌸💸",
  "Весна прийшла — гаманець розцвів... порожнечею. Але гарною! 😂",
  "Справжня весна — це коли на балансі не 'мінус', а 'плюсова температура'. ☀️📈",
  "Мій фінансовий стан: чекаю на травневі грози, щоб хоч десь були 'приходи'. ⛈️💰",
  "Весняна дієта: перейшов на сонячну енергію, бо гроші пішли на квіти дівчині. 🌷"
];

const FallingItem = ({ delay }: { delay: number }) => {
  const { width, height } = useWindowDimensions();
  const translateY = useSharedValue(-50);
  const translateX = useSharedValue(Math.random() * width);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(delay, withRepeat(withTiming(height + 50, { duration: 8000 + Math.random() * 4000, easing: Easing.linear }), -1, false));
    rotate.value = withRepeat(withTiming(360, { duration: 6000, easing: Easing.linear }), -1, false);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { translateX: translateX.value }, { rotate: `${rotate.value}deg` }],
  }));

  const showJoke = () => {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    Alert.alert("🌸 Весняна мудрість", randomJoke);
  };

  return (
    <TouchableWithoutFeedback onPress={showJoke}>
      <Animated.View style={[styles.petal, animatedStyle]}>
        <View style={styles.petalShape} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export const SpringBackground = ({ children }: { children: React.ReactNode }) => {
  const isDarkMode = useWalletStore((state) => state.isDarkMode);
  const petals = Array.from({ length: 15 });

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#121212' : '#FDFCFB' }]}>
      {petals.map((_, i) => <FallingItem key={i} delay={i * 700} />)}
      <BlurView intensity={isDarkMode ? 35 : 20} tint={isDarkMode ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  petal: { position: 'absolute', width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  petalShape: { width: 16, height: 12, backgroundColor: '#FFB7C5', borderRadius: 10, opacity: 0.7 },
});