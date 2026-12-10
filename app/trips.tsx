import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRight, Calendar, ChevronRight } from 'lucide-react-native';
import { BottomNav } from '../components/AppUi';
import { useRide } from '../lib/RideContext';

const C = {
  ink: '#1e1e24',
  muted: '#6e6a63',
  bg: '#faf8f5',
  line: '#dfdbd2',
  yellow: '#f9c823',
  brown: '#b56e38',
  orange: '#d97736',
  sage: '#d9e6dc',
};

type Trip = {
  id: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Matched' | 'Settle up';
  role: 'Host' | 'Joined';
  when: 'Upcoming' | 'Past';
  pay?: boolean;
};

const TRIPS: Trip[] = [
  { id: 't1', date: '12 Dec', time: '07:10 AM', status: 'Confirmed', role: 'Host', when: 'Upcoming' },
  { id: 't2', date: '12 Dec', time: '07:10 AM', status: 'Matched', role: 'Joined', when: 'Upcoming' },
  { id: 't3', date: '18 Dec', time: '04:30 AM', status: 'Settle up', role: 'Joined', when: 'Past', pay: true },
];

export default function TripsScreen() {
  const router = useRouter();
  const ride = useRide() as any;
  const [tab, setTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [filter, setFilter] = useState<'All' | 'Hosted' | 'Joined'>('All');

  const list = useMemo(
    () =>
      TRIPS.filter((t) => t.when === tab).filter(
        (t) => filter === 'All' || (filter === 'Hosted' ? t.role === 'Host' : t.role === 'Joined'),
      ),
    [tab, filter],
  );
  const hasActive = !!(ride?.booked || ride?.hosted);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>My Trips</Text>

        <View style={s.segment}>
          {(['Upcoming', 'Past'] as const).map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} style={[s.segBtn, tab === t && s.segOn]}>
              <Text style={[s.segText, tab === t && s.segTextOn]}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <View style={s.chips}>
          {(['All', 'Hosted', 'Joined'] as const).map((f) => (
            <Pressable key={f} onPress={() => setFilter(f)} style={[s.chip, filter === f && s.chipOn]}>
              <Text style={[s.chipText, filter === f && s.chipTextOn]}>{f}</Text>
            </Pressable>
          ))}
        </View>

        {tab === 'Upcoming' && (
          <View style={s.pending}>
            <View style={s.pendingBadge}>
              <Text style={s.pendingBadgeText}>2</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.pendingTitle}>2 Pending Requests</Text>
              <Text style={s.pendingSub}>Riya & Aarav · VIT → Katpadi (12 Dec)</Text>
            </View>
            <Pressable onPress={() => router.push('/ride' as any)} style={s.review}>
              <Text style={s.reviewText}>Review →</Text>
            </Pressable>
          </View>
        )}

        {hasActive && tab === 'Upcoming' && filter !== 'Joined' && (
          <Text style={s.note}>Your current demo ride is also shown below.</Text>
        )}

        {list.length === 0 && <Text style={s.empty}>No trips here yet.</Text>}

        {list.map((t) => (
          <Pressable key={t.id} style={s.card} onPress={() => router.push('/ride' as any)}>
            <View style={s.rowBetween}>
              <View style={s.route}>
                <Text style={s.routeText}>VIT Main Gate</Text>
                <ArrowRight size={16} color={C.muted} />
                <Text style={s.routeText}>Katpadi</Text>
              </View>
              <ChevronRight size={18} color={C.muted} />
            </View>
            <View style={[s.row, { marginTop: 8 }]}>
              <Calendar size={14} color={C.muted} />
              <Text style={s.date}>
                {t.date} {t.time}
              </Text>
            </View>
            <View style={[s.row, { marginTop: 12, gap: 8 }]}>
              <View
                style={[
                  s.badge,
                  t.status === 'Confirmed' && { backgroundColor: C.sage },
                  t.status === 'Matched' && { backgroundColor: C.yellow },
                  t.status === 'Settle up' && { backgroundColor: C.orange },
                ]}
              >
                <Text style={[s.badgeText, t.status === 'Settle up' && { color: '#fff' }]}>{t.status}</Text>
              </View>
              <View style={[s.badge, { backgroundColor: 'transparent', borderWidth: 1, borderColor: C.line }]}>
                <Text style={[s.badgeText, { color: C.brown }]}>{t.role === 'Host' ? 'Host' : 'Joined'}</Text>
              </View>
              <View style={{ flex: 1 }} />
              {t.pay && (
                <Pressable onPress={() => router.push('/settle' as any)} style={s.pay}>
                  <Text style={s.payText}>Pay now</Text>
                </Pressable>
              )}
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <BottomNav active="trips" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 32, fontWeight: '800', color: C.ink, marginBottom: 16 },
  segment: { flexDirection: 'row', backgroundColor: '#efebe3', borderRadius: 14, padding: 4 },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  segOn: { backgroundColor: C.ink },
  segText: { color: C.muted, fontWeight: '600', fontSize: 14 },
  segTextOn: { color: C.bg },
  chips: { flexDirection: 'row', gap: 8, marginTop: 14, marginBottom: 14 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff' },
  chipOn: { backgroundColor: C.yellow, borderColor: C.yellow },
  chipText: { color: C.muted, fontWeight: '600', fontSize: 13 },
  chipTextOn: { color: C.ink },
  pending: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fdf1c9', borderColor: C.yellow, borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 14 },
  pendingBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' },
  pendingBadgeText: { fontWeight: '800', color: C.ink },
  pendingTitle: { fontWeight: '700', color: C.ink, fontSize: 15 },
  pendingSub: { color: C.muted, fontSize: 12, marginTop: 2 },
  review: { paddingHorizontal: 6, paddingVertical: 6 },
  reviewText: { color: C.orange, fontWeight: '700', fontSize: 13 },
  note: { color: C.muted, fontSize: 12, marginBottom: 10 },
  empty: { color: C.muted, textAlign: 'center', marginTop: 40 },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.line, padding: 16, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  route: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, flexWrap: 'wrap' },
  routeText: { fontSize: 16, fontWeight: '700', color: C.ink },
  date: { color: C.muted, fontSize: 13 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '700', color: C.ink },
  pay: { backgroundColor: C.ink, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  payText: { color: C.bg, fontWeight: '700', fontSize: 13 },
});
