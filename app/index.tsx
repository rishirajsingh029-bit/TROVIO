import { Stack, useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SplashScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom + 24 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.bgBlobA} />
      <View style={styles.bgBlobB} />
      <View style={styles.center}>
        <Text style={styles.logo} accessibilityRole="header">
          TROVIO<Text style={styles.dot}>.</Text>
        </Text>
        <Text style={styles.tagline}>Move Together.</Text>
        <Text style={styles.sub}>Find your people. Share your ride.</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/login')}
        style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}>
        <Text style={styles.ctaText}>Get Started</Text>
        <ArrowRight size={20} color="#1e1e24" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#faf8f5', paddingHorizontal: 32, overflow: 'hidden' },
  bgBlobA: {
    position: 'absolute', width: 320, height: 320, borderRadius: 160,
    backgroundColor: '#dfdbd2', opacity: 0.5, top: -100, right: -120,
  },
  bgBlobB: {
    position: 'absolute', width: 260, height: 260, borderRadius: 130,
    backgroundColor: '#f9c823', opacity: 0.18, bottom: 80, left: -110,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 48, fontWeight: '900', color: '#1e1e24', letterSpacing: 2 },
  dot: { color: '#f9c823' },
  tagline: { marginTop: 8, fontSize: 20, fontWeight: '700', color: '#b56e38' },
  sub: { marginTop: 12, fontSize: 15, color: '#6e6a63', textAlign: 'center' },
  cta: {
    alignSelf: 'center', width: '100%', maxWidth: 420, height: 56, borderRadius: 28,
    backgroundColor: '#f9c823', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8,
  },
  ctaText: { fontSize: 17, fontWeight: '800', color: '#1e1e24' },
});
