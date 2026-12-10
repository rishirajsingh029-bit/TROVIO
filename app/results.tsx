import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, Users } from 'lucide-react-native';
import { useRide } from '../lib/RideContext';
import { MapPreview } from '../components/AppUi';

const C = {
  ink: '#1e1e24',
  muted: '#6e6a63',
  bg: '#faf8f5',
  border: '#dfdbd2',
  yellow: '#f9c823',
  brown: '#b56e38',
  orange: '#d97736',
  green: '#d9e6dc',
};

const CHIPS = ['All rides', 'Seats', 'Gender', 'Time'];

const RIDES = [
  { id: '1', start: '07:15 AM', end: '07:55 AM', filled: '3/5 filled · 2F · 1M', fare: '₹375–450', total: 'Est. total ₹1,500–1,800', left: '2 seats left' },
  { id: '2', start: '07:30 AM', end: '08:10 AM', filled: '2/4 filled · 1F · 1M', fare: '₹400–480', total: 'Est. total ₹1,600–1,920', left: '3 seats left' },
];

export default function Results() {
  const router = useRouter();
  const { from, to, date } = useRide();
  const [active, setActive] = useState('All rides');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={8}>
            <ArrowLeft size={20} color={C.ink} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>All rides</Text>
            <Text style={styles.sub}>
              {from || 'VIT Main Gate'} → {to || 'Katpadi'} · {date || '12 Dec'}
            </Text>
          </View>
        </View>

        <View style={styles.map}>
          <MapPreview />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CHIPS.map((c) => {
            const on = c === active;
            return (
              <Pressable key={c} onPress={() => setActive(c)} style={[styles.chip, on && styles.chipOn]}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{c}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {RIDES.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.time}>{r.start}</Text>
              <ArrowRight size={16} color={C.muted} />
              <Text style={styles.time}>{r.end}</Text>
            </View>
            <View style={[styles.row, { marginTop: 8 }]}>
              <Users size={14} color={C.muted} />
              <Text style={styles.meta}>{r.filled}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.rowBetween}>
              <View style={{ flex: 1 }}>
                <Text style={styles.fare}>
                  {r.fare} <Text style={styles.meta}>/ person</Text>
                </Text>
                <Text style={styles.meta}>{r.total}</Text>
              </View>
              <View style={styles.seatBadge}>
                <Text style={styles.seatText}>{r.left}</Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push('/ride')}
              style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}
            >
              <Text style={styles.ctaText}>View Trip →</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 20, paddingBottom: 40, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', color: C.ink },
  sub: { fontSize: 13, color: C.muted, marginTop: 2 },
  map: { height: 160, borderRadius: 20, overflow: 'hidden', backgroundColor: '#efe9dc', borderWidth: 1, borderColor: C.border },
  chips: { gap: 8, paddingVertical: 2 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, borderWidth: 1, borderColor: C.border, backgroundColor: '#fff' },
  chipOn: { backgroundColor: C.ink, borderColor: C.ink },
  chipText: { fontSize: 13, fontWeight: '600', color: C.ink },
  chipTextOn: { color: '#fff' },
  card: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  time: { fontSize: 18, fontWeight: '700', color: C.ink },
  meta: { fontSize: 13, color: C.muted, fontWeight: '400' },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 12 },
  fare: { fontSize: 18, fontWeight: '700', color: C.brown },
  seatBadge: { backgroundColor: C.green, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  seatText: { fontSize: 12, fontWeight: '600', color: C.ink },
  cta: { marginTop: 14, backgroundColor: C.yellow, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  ctaText: { fontSize: 15, fontWeight: '700', color: C.ink },
});
