import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const C = {
  bg: '#0a0614', card: '#1a1128', purple: '#7c3aed',
  pink: '#ff2d6f', text: '#ffffff', muted: '#9a8fb0',
};

const genres = [
  { n: 'Soomaali', i: 'musical-notes', c: ['#2563eb', '#1d4ed8'] },
  { n: 'English', i: 'globe-outline', c: ['#0ea5e9', '#0369a1'] },
  { n: 'Carabi', i: 'moon-outline', c: ['#16a34a', '#166534'] },
  { n: 'Caalamiin', i: 'star-outline', c: ['#7c3aed', '#5b21b6'] },
  { n: 'Nasheeds', i: 'business-outline', c: ['#2563eb', '#1e3a8a'] },
  { n: 'Pop', i: 'mic-outline', c: ['#ec4899', '#9d174d'] },
  { n: 'Hip-Hop', i: 'headset-outline', c: ['#f59e0b', '#b45309'] },
  { n: 'More', i: 'ellipsis-horizontal', c: ['#4c1d95', '#2e1065'] },
];

const recent = [
  { t: 'Hadaf & Himilo', a: 'Somali Music', c: ['#ff2d6f', '#7c3aed'] },
  { t: 'Nasheed', a: 'Islamic', c: ['#f59e0b', '#7c3aed'] },
  { t: 'Qaraami', a: 'Somali Hits', c: ['#0ea5e9', '#7c3aed'] },
  { t: 'Wadaad', a: 'Nasheeds', c: ['#16a34a', '#7c3aed'] },
];

export default function Home({ navigation }) {
  const [q, setQ] = useState('');

  return (
    <ScrollView style={s.root} contentContainerStyle={{ padding: 18, paddingTop: 50, paddingBottom: 30 }}>
      <View style={s.top}>
        <View>
          <Text style={s.logo}>SOMYOL</Text>
          <Text style={s.logo2}>Music</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications" size={24} color={C.purple} />
        </TouchableOpacity>
      </View>

      <View style={s.search}>
        <Ionicons name="search" size={18} color={C.muted} />
        <TextInput
          style={s.searchInput}
          placeholder="Search songs, artists..."
          placeholderTextColor={C.muted}
          value={q}
          onChangeText={setQ}
        />
      </View>

      <LinearGradient colors={['#4c1d95', '#7c3aed', '#ff2d6f']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.banner}>
        <View style={{ flex: 1 }}>
          <Text style={s.bannerT}>Enjoy the Best Music ♫</Text>
          <Text style={s.bannerS}>Anywhere, Anytime</Text>
        </View>
        <TouchableOpacity style={s.bannerBtn} onPress={() => navigation.navigate("Player")}>
          <Ionicons name="play" size={22} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      <View style={s.row}>
        <Text style={s.h}>Genres</Text>
        <Text style={s.all}>See All ›</Text>
      </View>
      <View style={s.grid}>
        {genres.map((g) => (
          <TouchableOpacity key={g.n} style={s.gWrap}>
            <LinearGradient colors={g.c} style={s.gItem}>
              <Ionicons name={g.i} size={26} color="#fff" />
              <Text style={s.gText}>{g.n}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      <View style={s.row}>
        <Text style={s.h}>Recently Played</Text>
        <Text style={s.all}>See All ›</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recent.map((r) => (
          <TouchableOpacity key={r.t} style={s.rItem}>
            <LinearGradient colors={r.c} style={s.rImg}>
              <Ionicons name="musical-note" size={34} color="#fff" />
            </LinearGradient>
            <Text style={s.rT} numberOfLines={1}>{r.t}</Text>
            <Text style={s.rA} numberOfLines={1}>{r.a}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  logo: { color: C.text, fontSize: 24, fontWeight: 'bold', letterSpacing: 2 },
  logo2: { color: C.pink, fontSize: 18, fontWeight: 'bold', marginTop: -4 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, paddingHorizontal: 14, marginBottom: 16 },
  searchInput: { flex: 1, color: '#fff', padding: 13, marginLeft: 8 },
  banner: { flexDirection: 'row', alignItems: 'center', borderRadius: 18, padding: 20, height: 130 },
  bannerT: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  bannerS: { color: '#e9d5ff', marginTop: 4 },
  bannerBtn: { backgroundColor: 'rgba(255,255,255,0.25)', width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, marginBottom: 12 },
  h: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  all: { color: C.muted, fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  gWrap: { width: '25%', padding: 4 },
  gItem: { height: 74, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  gText: { color: '#fff', fontSize: 11, marginTop: 4, fontWeight: '600' },
  rItem: { width: 110, marginRight: 12 },
  rImg: { width: 110, height: 110, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rT: { color: '#fff', marginTop: 6, fontWeight: '600' },
  rA: { color: C.muted, fontSize: 12 },
});
