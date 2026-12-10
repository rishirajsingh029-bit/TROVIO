import { Stack, useRouter } from 'expo-router';
import { Bell, Plus, User } from 'lucide-react-native';
import * as React from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNav, MapPreview } from '@/components/AppUi';
import { useRide } from '@/lib/RideContext';

const FROM_CHIPS = [
  { label: 'Main Gate', value: 'MAIN GATE' },
  { label: 'LHJ', value: 'LHJ' },
  { label: 'MHT', value: 'MHT' },
];
const TO_CHIPS = [
  { label: 'Katpadi', value: 'KATPADI RAILWAY STATION' },
  { label: 'MAA', value: 'MAA' },
  { label: 'BLR', value: 'BLR' },
];
const FLEX = ['Exact', '±30 min', '±1 hr', '±2 hr'];

function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ride = useRide();
  const { from, setFrom, to, setTo, date, setDate, time, setTime } = ride;
  const [flex, setFlex] = React.useState('±30 min');
  const fromRef = React.useRef<TextInput>(null);
  const toRef = React.useRef<TextInput>(null);

  React.useEffect(() => {
    if (!from) setFrom('MAIN GATE');
    if (!to) setTo('KATPADI RAILWAY STATION');
    if (!date) setDate('12 Dec 2026');
    if (!time) setTime('07:30 AM');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.pillRow}>
              <View style={styles.pill}>
                <Text style={styles.pillText}>VIT EXCLUSIVE</Text>
              </View>
            </View>
            <View style={styles.header}>
              <View>
                <Text style={styles.logo}>
                  TROVIO<Text style={styles.dot}>.</Text>
                </Text>
                <Text style={styles.tagline}>Move Together.</Text>
              </View>
              <View style={styles.icons}>
                <Pressable accessibilityLabel="Notifications" style={styles.iconBtn}>
                  <Bell size={20} color="#1e1e24" />
                </Pressable>
                <Pressable accessibilityLabel="Profile" style={styles.iconBtn}>
                  <User size={20} color="#1e1e24" />
                </Pressable>
              </View>
            </View>

            <View style={styles.map}>
              <MapPreview />
            </View>

            <View style={styles.panel}>
              <Text style={styles.panelTitle}>PLAN YOUR JOURNEY</Text>

              <Text style={styles.label}>FROM / START</Text>
              <TextInput
                ref={fromRef}
                value={from}
                onChangeText={setFrom}
                placeholder="Start location"
                placeholderTextColor="#6e6a63"
                autoCapitalize="characters"
                style={styles.input}
              />
              <View style={styles.chipRow}>
                {FROM_CHIPS.map((c) => (
                  <Chip key={c.label} label={c.label} active={from === c.value} onPress={() => setFrom(c.value)} />
                ))}
                <Chip label="+SEARCH" onPress={() => { setFrom(''); fromRef.current?.focus(); }} />
              </View>

              <Text style={styles.label}>TO / DESTINATION</Text>
              <TextInput
                ref={toRef}
                value={to}
                onChangeText={setTo}
                placeholder="Destination"
                placeholderTextColor="#6e6a63"
                autoCapitalize="characters"
                style={styles.input}
              />
              <View style={styles.chipRow}>
                {TO_CHIPS.map((c) => (
                  <Chip key={c.label} label={c.label} active={to === c.value} onPress={() => setTo(c.value)} />
                ))}
                <Chip label="+SEARCH" onPress={() => { setTo(''); toRef.current?.focus(); }} />
              </View>

              <View style={styles.dtRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>DATE</Text>
                  <TextInput value={date} onChangeText={setDate} style={styles.input} placeholder="12 Dec 2026" placeholderTextColor="#6e6a63" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>TIME</Text>
                  <TextInput value={time} onChangeText={setTime} style={styles.input} placeholder="07:30 AM" placeholderTextColor="#6e6a63" autoCapitalize="characters" />
                </View>
              </View>

              <Text style={styles.label}>TIME FLEXIBILITY</Text>
              <View style={styles.chipRow}>
                {FLEX.map((f) => (
                  <Chip key={f} label={f} active={flex === f} onPress={() => setFlex(f)} />
                ))}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/trips' as never)}
                style={({ pressed }) => [styles.find, pressed && { opacity: 0.85 }]}>
                <Text style={styles.findText}>Find rides →</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/host' as never)}
                style={({ pressed }) => [styles.host, pressed && { opacity: 0.85 }]}>
                <Text style={styles.hostText}>Host a trip</Text>
                <Plus size={18} color="#fff" />
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BottomNav active="home" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  scroll: { paddingBottom: 24 },
  content: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 20 },
  pillRow: { alignItems: 'center', marginTop: 8 },
  pill: { backgroundColor: '#b56e38', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 5 },
  pillText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  logo: { fontSize: 26, fontWeight: '900', color: '#1e1e24', letterSpacing: 1 },
  dot: { color: '#f9c823' },
  tagline: { fontSize: 12, fontWeight: '700', color: '#b56e38' },
  icons: { flexDirection: 'row', gap: 10 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#faf8f5',
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#dfdbd2',
  },
  map: {
    marginTop: 16, width: '100%', maxWidth: 326, aspectRatio: 326 / 184, alignSelf: 'center',
    borderRadius: 20, overflow: 'hidden', backgroundColor: '#dfdbd2',
  },
  panel: {
    marginTop: 16, backgroundColor: '#faf8f5', borderRadius: 28, padding: 18,
    borderWidth: 1, borderColor: '#dfdbd2',
  },
  panelTitle: { fontSize: 14, fontWeight: '900', color: '#1e1e24', letterSpacing: 1.2, marginBottom: 6 },
  label: { marginTop: 12, marginBottom: 6, fontSize: 11, fontWeight: '800', color: '#6e6a63', letterSpacing: 1 },
  input: {
    height: 48, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#dfdbd2',
    paddingHorizontal: 14, fontSize: 14, fontWeight: '700', color: '#1e1e24',
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: {
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#dfdbd2',
  },
  chipActive: { backgroundColor: '#f9c823', borderColor: '#f9c823' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#6e6a63' },
  chipTextActive: { color: '#1e1e24' },
  dtRow: { flexDirection: 'row', gap: 12 },
  find: {
    marginTop: 20, height: 54, borderRadius: 27, backgroundColor: '#f9c823',
    alignItems: 'center', justifyContent: 'center',
  },
  findText: { fontSize: 16, fontWeight: '800', color: '#1e1e24' },
  host: {
    marginTop: 10, height: 54, borderRadius: 27, backgroundColor: '#b56e38',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  hostText: { fontSize: 16, fontWeight: '800', color: '#fff' },
});
