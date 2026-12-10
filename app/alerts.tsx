import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CheckCircle2, Repeat, Train, Wallet } from 'lucide-react-native';
import { BottomNav } from '../components/AppUi';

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

type Alert = {
  id: string;
  group: 'TODAY' | 'EARLIER';
  title: string;
  body: string;
  time: string;
  icon: 'train' | 'wallet' | 'check' | 'repeat';
  href?: string;
};

const INITIAL: Alert[] = [
  { id: 'a1', group: 'TODAY', title: 'Train delayed 35 min', body: 'VIT → Katpadi pickup moved to 7:10 AM', time: '10m ago', icon: 'train', href: '/ride' },
  { id: 'a2', group: 'TODAY', title: 'Settle up: You owe ₹410', body: 'Aivee submitted cab fare', time: '1h ago', icon: 'wallet', href: '/settle' },
  { id: 'a3', group: 'EARLIER', title: 'Join request approved', body: 'You can now ride with your matched group', time: 'Yesterday', icon: 'check', href: '/ride' },
  { id: 'a4', group: 'EARLIER', title: 'Regrouped to a new ride', body: 'Your previous ride was merged into a new group', time: '2d ago', icon: 'repeat', href: '/ride' },
];

const ICONS = { train: Train, wallet: Wallet, check: CheckCircle2, repeat: Repeat };

export default function AlertsScreen() {
  const router = useRouter();
  const [read, setRead] = useState<Record<string, boolean>>({ a3: true, a4: true });
  const allRead = INITIAL.every((a) => read[a.id]);

  const markAll = () => setRead(Object.fromEntries(INITIAL.map((a) => [a.id, true])));

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.header}>
          <Text style={s.title}>Alerts</Text>
          <Pressable onPress={markAll} disabled={allRead}>
            <Text style={[s.mark, allRead && { opacity: 0.4 }]}>Mark all read</Text>
          </Pressable>
        </View>

        {(['TODAY', 'EARLIER'] as const).map((g) => (
          <View key={g}>
            <Text style={s.group}>{g}</Text>
            {INITIAL.filter((a) => a.group === g).map((a) => {
              const Icon = ICONS[a.icon];
              const isRead = !!read[a.id];
              return (
                <Pressable
                  key={a.id}
                  style={[s.card, !isRead && s.cardUnread]}
                  onPress={() => {
                    setRead((r) => ({ ...r, [a.id]: true }));
                    if (a.href) router.push(a.href as any);
                  }}
                >
                  <View style={[s.iconWrap, { backgroundColor: a.icon === 'wallet' ? '#f6e0cf' : a.icon === 'train' ? '#fdf1c9' : C.sage }]}>
                    <Icon size={20} color={a.icon === 'wallet' ? C.orange : C.ink} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={s.cardTitle}>{a.title}</Text>
                    <Text style={s.cardBody}>{a.body}</Text>
                    <Text style={s.time}>{a.time}</Text>
                  </View>
                  {!isRead && <View style={s.dot} />}
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
      <BottomNav active="alerts" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 32, fontWeight: '800', color: C.ink },
  mark: { color: C.orange, fontWeight: '700', fontSize: 14 },
  group: { color: C.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginTop: 14, marginBottom: 8 },
  card: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: C.line, padding: 14, marginBottom: 10 },
  cardUnread: { borderColor: C.yellow },
  iconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: C.ink },
  cardBody: { fontSize: 13, color: C.muted, marginTop: 2 },
  time: { fontSize: 12, color: C.brown, marginTop: 6 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: C.orange, marginTop: 4 },
});
