import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight, ShieldCheck, User } from 'lucide-react-native';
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

export default function SettingsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>Settings</Text>

        <Pressable style={s.card} onPress={() => router.push('/profile' as any)}>
          <View style={s.avatar}>
            <User size={24} color={C.ink} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>Rohan Kumar</Text>
            <Text style={s.email}>rohan.kumar2022@vitstudent.ac.in</Text>
            <View style={s.demo}>
              <ShieldCheck size={12} color={C.brown} />
              <Text style={s.demoText}>Demo account</Text>
            </View>
          </View>
          <ChevronRight size={20} color={C.muted} />
        </Pressable>

        <Text style={s.hint}>Profile, matching and privacy preferences live in your profile.</Text>
      </ScrollView>
      <BottomNav active="settings" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 36, fontWeight: '800', color: C.ink, marginBottom: 20 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.line, padding: 16 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 17, fontWeight: '700', color: C.ink },
  email: { fontSize: 12, color: C.muted, marginTop: 2 },
  demo: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6, alignSelf: 'flex-start', backgroundColor: C.sage, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  demoText: { fontSize: 11, fontWeight: '700', color: C.ink },
  hint: { color: C.muted, fontSize: 13, marginTop: 14 },
});
