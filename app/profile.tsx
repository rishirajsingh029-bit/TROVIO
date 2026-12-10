import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Pencil } from 'lucide-react-native';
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

export default function ProfileScreen() {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [upi, setUpi] = useState('rohan.kumar@upi');
  const [sameGender, setSameGender] = useState(true);
  const [hideProfile, setHideProfile] = useState(false);

  const fields: [string, string, (v: string) => void][] = [
    ['Gender', gender, setGender],
    ['Phone', phone, setPhone],
    ['UPI', upi, setUpi],
  ];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <View style={s.header}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <ChevronLeft size={26} color={C.ink} />
          </Pressable>
          <Text style={s.title}>Profile</Text>
          <Pressable onPress={() => setEditing((e) => !e)} style={s.editBtn}>
            {!editing && <Pencil size={14} color={C.orange} />}
            <Text style={s.editText}>{editing ? 'Save' : 'Edit'}</Text>
          </Pressable>
        </View>

        <Text style={s.section}>PROFILE (GOOGLE VERIFIED)</Text>
        <Text style={s.demoNote}>Demo account · sign-in is simulated</Text>
        <View style={s.card}>
          <View style={s.field}>
            <Text style={s.label}>ROHAN KUMAR</Text>
            <Text style={s.value}>rohan.kumar2022@vitstudent.ac.in</Text>
          </View>
          {fields.map(([label, val, set]) => (
            <View key={label} style={[s.field, s.fieldBorder]}>
              <Text style={s.label}>{label}</Text>
              {editing ? (
                <TextInput value={val} onChangeText={set} style={s.input} />
              ) : (
                <Text style={s.value}>{val}</Text>
              )}
            </View>
          ))}
        </View>

        <Text style={s.section}>MATCHING & PRIVACY</Text>
        <View style={s.card}>
          <View style={s.toggleRow}>
            <Text style={s.toggleLabel}>Same-Gender Matching</Text>
            <Switch value={sameGender} onValueChange={setSameGender} trackColor={{ true: C.yellow, false: C.line }} thumbColor="#fff" />
          </View>
          <View style={[s.toggleRow, s.fieldBorder]}>
            <Text style={s.toggleLabel}>Hide Profile on Public Search</Text>
            <Switch value={hideProfile} onValueChange={setHideProfile} trackColor={{ true: C.yellow, false: C.line }} thumbColor="#fff" />
          </View>
        </View>
      </ScrollView>
      <BottomNav active="settings" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingBottom: 32 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  title: { flex: 1, fontSize: 26, fontWeight: '800', color: C.ink },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  editText: { color: C.orange, fontWeight: '700', fontSize: 14 },
  section: { color: C.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginTop: 12, marginBottom: 6 },
  demoNote: { color: C.brown, fontSize: 12, marginBottom: 8 },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.line, overflow: 'hidden', marginBottom: 8 },
  field: { padding: 14 },
  fieldBorder: { borderTopWidth: 1, borderTopColor: C.line },
  label: { color: C.muted, fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  value: { color: C.ink, fontSize: 15, marginTop: 4 },
  input: { color: C.ink, fontSize: 15, marginTop: 2, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: C.yellow },
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, gap: 12 },
  toggleLabel: { flex: 1, color: C.ink, fontSize: 15, fontWeight: '600' },
});
