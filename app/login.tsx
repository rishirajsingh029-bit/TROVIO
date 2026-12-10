import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, GraduationCap } from 'lucide-react-native';
import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.bgBlobA} />
      <View style={styles.bgBlobB} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        style={styles.back}>
        <ChevronLeft size={24} color="#1e1e24" />
      </Pressable>
      <View style={styles.top}>
        <Text style={styles.logo}>
          TROVIO<Text style={styles.dot}>.</Text>
        </Text>
        <Text style={styles.tagline}>Move Together.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Find your people. Share your ride.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/home')}
          style={({ pressed }) => [styles.google, pressed && { opacity: 0.85 }]}>
          <View style={styles.gBadge}>
            <Text style={styles.gText}>G</Text>
          </View>
          <Text style={styles.googleText}>Sign in with Google (demo)</Text>
        </Pressable>
        <Text style={styles.demoNote}>
          Demo only: no real authentication happens. Tapping continues straight to the app.
        </Text>
        <View style={styles.vit}>
          <GraduationCap size={18} color="#b56e38" />
          <Text style={styles.vitText}>
            Exclusive to VIT students. Use your VIT email to join.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#faf8f5', paddingHorizontal: 24, overflow: 'hidden' },
  bgBlobA: {
    position: 'absolute', width: 320, height: 320, borderRadius: 160,
    backgroundColor: '#dfdbd2', opacity: 0.5, top: -100, right: -120,
  },
  bgBlobB: {
    position: 'absolute', width: 260, height: 260, borderRadius: 130,
    backgroundColor: '#f9c823', opacity: 0.18, bottom: 120, left: -110,
  },
  back: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  top: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 44, fontWeight: '900', color: '#1e1e24', letterSpacing: 2 },
  dot: { color: '#f9c823' },
  tagline: { marginTop: 6, fontSize: 18, fontWeight: '700', color: '#b56e38' },
  card: {
    width: '100%', maxWidth: 420, alignSelf: 'center', backgroundColor: '#fff',
    borderRadius: 28, padding: 24, gap: 16, borderWidth: 1, borderColor: '#dfdbd2',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#1e1e24', textAlign: 'center' },
  google: {
    height: 54, borderRadius: 27, borderWidth: 1.5, borderColor: '#dfdbd2',
    backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 10,
  },
  gBadge: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: '#f9c823',
    alignItems: 'center', justifyContent: 'center',
  },
  gText: { fontWeight: '900', color: '#1e1e24' },
  googleText: { fontSize: 16, fontWeight: '700', color: '#1e1e24' },
  demoNote: { fontSize: 12, color: '#6e6a63', textAlign: 'center' },
  vit: {
    flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#faf8f5',
    borderRadius: 14, padding: 12,
  },
  vitText: { flex: 1, fontSize: 13, color: '#6e6a63' },
});
