import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Minus, Plus } from 'lucide-react-native';
import { useRide } from '../lib/RideContext';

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

const VEHICLES = ['Sedan', 'Auto', 'SUV', 'Hatchback'];
const GENDERS = ['Any', 'Women only', 'Men only'];

function Chips({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.chipWrap}>
      {items.map((i) => {
        const on = i === value;
        return (
          <Pressable key={i} onPress={() => onChange(i)} style={[styles.chip, on && styles.chipOn]}>
            <Text style={[styles.chipText, on && styles.chipTextOn]}>{i}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Counter({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) {
  return (
    <View style={styles.counterRow}>
      <Text style={styles.rowLabel}>{label}</Text>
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

export default function Offer() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { from, to, date, time, setTime, setHosted } = useRide();
  const [train, setTrain] = useState('');
  const [vehicle, setVehicle] = useState('Sedan');
  const [seats, setSeats] = useState(3);
  const [bags, setBags] = useState(2);
  const [gender, setGender] = useState('Any');

  const publish = () => {
    setHosted(true);
    router.push('/trips');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 32 + insets.bottom }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={8}>
          <ArrowLeft size={20} color={C.ink} />
        </Pressable>
        <View>
          <Text style={styles.title}>Host a trip</Text>
          <Text style={styles.sub}>Share your ride and split the fare</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Route</Text>
          <Text style={styles.route}>
            {from || 'VIT Main Gate'} → {to || 'Katpadi Stn'}
          </Text>
          <Text style={styles.sub}>{date || '12 Dec'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Departure time</Text>
          <TextInput value={time || '7:10 AM'} onChangeText={setTime} style={styles.input} placeholderTextColor={C.muted} />
          <Text style={[styles.cardLabel, { marginTop: 14 }]}>Train no. (optional)</Text>
          <TextInput value={train} onChangeText={setTrain} placeholder="e.g. 12607" placeholderTextColor={C.muted} style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Vehicle</Text>
          <Chips items={VEHICLES} value={vehicle} onChange={setVehicle} />
        </View>

        <View style={[styles.card, { gap: 14 }]}>
          <Counter label="Available seats" value={seats} onChange={setSeats} min={1} max={6} />
          <Counter label="Luggage" value={bags} onChange={setBags} min={0} max={8} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Gender preference</Text>
          <Chips items={GENDERS} value={gender} onChange={setGender} />
        </View>

        <View style={styles.estimate}>
          <Text style={styles.cardLabel}>Fare estimate</Text>
          <Text style={styles.estimateVal}>
            ₹375–450 <Text style={styles.sub}>/ person</Text>
          </Text>
        </View>

        <Pressable onPress={publish} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}>
          <Text style={styles.ctaText}>Publish Trip</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 20, gap: 14 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', color: C.ink },
  sub: { fontSize: 14, color: C.muted, fontWeight: '400' },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.border, padding: 16 },
  cardLabel: { fontSize: 13, fontWeight: '600', color: C.muted, marginBottom: 6 },
  route: { fontSize: 17, fontWeight: '700', color: C.ink, marginBottom: 2 },
  input: { backgroundColor: C.bg, borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: C.ink },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg },
  chipOn: { backgroundColor: C.ink, borderColor: C.ink },
  chipText: { fontSize: 13, fontWeight: '600', color: C.ink },
  chipTextOn: { color: '#fff' },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowLabel: { fontSize: 15, fontWeight: '600', color: C.ink },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  cVal: { fontSize: 16, fontWeight: '700', color: C.ink, minWidth: 20, textAlign: 'center' },
  estimate: { backgroundColor: C.green, borderRadius: 18, padding: 16 },
  estimateVal: { fontSize: 24, fontWeight: '700', color: C.ink },
  cta: { backgroundColor: C.yellow, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 4 },
  ctaText: { fontSize: 16, fontWeight: '700', color: C.ink },
});
