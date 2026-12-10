import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react-native';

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

const CABS = ['Uber', 'Maya', 'Rapido', 'Ola', 'Red Taxi', 'Other'];
const PEOPLE = ['Paridhi', 'Suyash', 'Aivee (Host)'];

export default function Settle() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [total, setTotal] = useState('1640');
  const [cab, setCab] = useState('Uber');
  const [mode, setMode] = useState<'equal' | 'custom'>('equal');
  const [custom, setCustom] = useState<string[]>(['', '', '']);
  const [settled, setSettled] = useState(false);

  const t = parseInt(total.replace(/[^0-9]/g, ''), 10) || 0;
  const share = (i: number) =>
    mode === 'equal' ? Math.round(t / PEOPLE.length) : parseInt(custom[i].replace(/[^0-9]/g, ''), 10) || 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 32 + insets.bottom }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={8}>
            <ArrowLeft size={20} color={C.ink} />
          </Pressable>
          <Text style={styles.title}>Settle Up</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Total fare</Text>
          <View style={styles.inputRow}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              value={total}
              onChangeText={setTotal}
              keyboardType="number-pad"
              editable={!settled}
              style={styles.totalInput}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Cab type</Text>
          <View style={styles.wrap}>
            {CABS.map((c) => {
              const on = c === cab;
              return (
                <Pressable key={c} onPress={() => setCab(c)} style={[styles.chip, on && styles.chipOn]}>
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>{c}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.segment}>
          {(['equal', 'custom'] as const).map((m) => (
            <Pressable key={m} onPress={() => setMode(m)} style={[styles.segBtn, mode === m && styles.segOn]}>
              <Text style={[styles.chipText, mode === m && { color: C.ink }]}>{m === 'equal' ? 'Equal' : 'Custom'}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Split Breakdown</Text>
          {PEOPLE.map((p, i) => (
            <View key={p} style={styles.personRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{p[0]}</Text>
              </View>
              <Text style={styles.person}>{p}</Text>
              {mode === 'custom' && !settled ? (
                <TextInput
                  value={custom[i]}
                  onChangeText={(v) => setCustom((c) => c.map((x, j) => (j === i ? v : x)))}
                  keyboardType="number-pad"
                  placeholder="0"
                  placeholderTextColor={C.muted}
                  style={styles.smallInput}
                />
              ) : (
                <Text style={styles.amount}>₹{share(i)}</Text>
              )}
            </View>
          ))}
        </View>

        {settled ? (
          <View style={styles.settled}>
            <CheckCircle2 size={22} color={C.ink} />
            <Text style={styles.settledText}>Settled — all paid via {cab}</Text>
          </View>
        ) : (
          <Pressable onPress={() => setSettled(true)} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}>
            <Text style={styles.ctaText}>Mark as paid</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 20, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', color: C.ink },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.border, padding: 16 },
  label: { fontSize: 13, fontWeight: '600', color: C.muted, marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rupee: { fontSize: 32, fontWeight: '700', color: C.brown },
  totalInput: { flex: 1, fontSize: 32, fontWeight: '700', color: C.ink, padding: 0 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg },
  chipOn: { backgroundColor: C.ink, borderColor: C.ink },
  chipText: { fontSize: 13, fontWeight: '600', color: C.muted },
  chipTextOn: { color: '#fff' },
  segment: { flexDirection: 'row', backgroundColor: C.border, borderRadius: 14, padding: 4 },
  segBtn: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  segOn: { backgroundColor: '#fff' },
  section: { fontSize: 16, fontWeight: '700', color: C.ink, marginBottom: 8 },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 14, fontWeight: '700', color: C.ink },
  person: { flex: 1, fontSize: 15, fontWeight: '600', color: C.ink },
  amount: { fontSize: 16, fontWeight: '700', color: C.orange },
  smallInput: { minWidth: 70, textAlign: 'right', borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, fontSize: 15, color: C.ink },
  cta: { backgroundColor: C.yellow, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  ctaText: { fontSize: 16, fontWeight: '700', color: C.ink },
  settled: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: C.green, borderRadius: 14, paddingVertical: 16 },
  settledText: { fontSize: 15, fontWeight: '700', color: C.ink },
});
