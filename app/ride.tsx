import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Clock, Minus, Plus, Radio } from 'lucide-react-native';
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

const MEMBERS = ['AL', 'PC', 'SA', '+1'];

function Counter({ label, value, onChange, min = 0, max = 8 }: { label: string; value: number; onChange: (n: number) => void; min?: number; max?: number }) {
  return (
    <View style={styles.counterRow}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.counter}>
        <Pressable style={styles.cBtn} onPress={() => onChange(Math.max(min, value - 1))}>
          <Minus size={16} color={C.ink} />
        </Pressable>
        <Text style={styles.cVal}>{value}</Text>
        <Pressable style={styles.cBtn} onPress={() => onChange(Math.min(max, value + 1))}>
          <Plus size={16} color={C.ink} />
        </Pressable>
      </View>
    </View>
  );
}

export default function Ride() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { booked, setBooked, from, to, date } = useRide();
  const [open, setOpen] = useState(false);
  const [flightNo, setFlightNo] = useState('');
  const [dep, setDep] = useState('7:10 AM');
  const [seats, setSeats] = useState(1);
  const [bags, setBags] = useState(1);

  const send = () => {
    setBooked(true);
    setOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={8}>
          <ArrowLeft size={20} color={C.ink} />
        </Pressable>
        <Text style={styles.title}>Trip Details</Text>
        <View style={styles.badge}>
          <Check size={12} color={C.ink} />
          <Text style={styles.badgeText}>Confirmed</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 120 + insets.bottom }]} showsVerticalScrollIndicator={false}>
        <View style={styles.map}>
          <MapPreview />
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Clock size={16} color={C.brown} />
            <Text style={styles.big}>7:10 AM · Sat, {date || '12 Dec'}</Text>
          </View>
          <Text style={styles.meta}>
            Pickup: {from || 'VIT Main Gate'} → {to ? `${to} Stn` : 'Katpadi Stn'}
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: C.green }]}>
          <Text style={styles.meta}>Fair fare</Text>
          <Text style={styles.fare}>
            ₹375–450 <Text style={styles.meta}>/ person</Text>
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Members (3/4)</Text>
          <View style={styles.avatars}>
            {MEMBERS.map((m, i) => (
              <View key={m} style={[styles.avatar, i === 3 && { backgroundColor: C.border }, i > 0 && { marginLeft: -8 }]}>
                <Text style={styles.avatarText}>{m}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Radio size={16} color={C.orange} />
            <Text style={styles.section}>Live Updates</Text>
          </View>
          <Text style={[styles.meta, { marginTop: 6 }]}>Driver is on the way. Pickup in 8 min.</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: 12 + insets.bottom }]}>
        <Pressable
          disabled={booked}
          onPress={() => setOpen(true)}
          style={[styles.cta, booked && { backgroundColor: C.green }]}
        >
          <Text style={styles.ctaText}>{booked ? 'Request Sent' : 'Request to Join'}</Text>
        </Pressable>
      </View>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.backdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: 20 + insets.bottom }]}>
            <View style={styles.handle} />
            <Text style={styles.sheetTitle}>Request to Join</Text>
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>Train / Flight no. (optional)</Text>
              <TextInput value={flightNo} onChangeText={setFlightNo} placeholder="e.g. 12607" placeholderTextColor={C.muted} style={styles.input} />
              <Text style={[styles.label, { marginTop: 14 }]}>Departure time</Text>
              <TextInput value={dep} onChangeText={setDep} style={styles.input} />
              <View style={{ marginTop: 14, gap: 12 }}>
                <Counter label="Seats" value={seats} onChange={setSeats} min={1} max={4} />
                <Counter label="Bags" value={bags} onChange={setBags} />
              </View>
              <Pressable onPress={send} style={[styles.cta, { marginTop: 20 }]}>
                <Text style={styles.ctaText}>Send Request</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: C.ink },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.green, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '600', color: C.ink },
  content: { padding: 20, paddingTop: 4, gap: 14 },
  map: { height: 180, borderRadius: 20, overflow: 'hidden', backgroundColor: '#efe9dc', borderWidth: 1, borderColor: C.border },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.border, padding: 16, gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  big: { fontSize: 17, fontWeight: '700', color: C.ink, flexShrink: 1 },
  meta: { fontSize: 13, color: C.muted },
  fare: { fontSize: 22, fontWeight: '700', color: C.ink },
  section: { fontSize: 15, fontWeight: '700', color: C.ink },
  avatars: { flexDirection: 'row', marginTop: 6 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.yellow, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 12, fontWeight: '700', color: C.ink },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 12, backgroundColor: C.bg, borderTopWidth: 1, borderTopColor: C.border },
  cta: { backgroundColor: C.yellow, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  ctaText: { fontSize: 15, fontWeight: '700', color: C.ink },
  backdrop: { flex: 1, backgroundColor: 'rgba(30,30,36,0.45)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, maxHeight: '85%' },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: C.border, marginBottom: 12 },
  sheetTitle: { fontSize: 20, fontWeight: '700', color: C.ink, marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: C.muted, marginBottom: 6 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: C.ink },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: C.border, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  cVal: { fontSize: 16, fontWeight: '700', color: C.ink, minWidth: 20, textAlign: 'center' },
});
