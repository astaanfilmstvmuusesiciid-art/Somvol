import React, { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const C = { bg: '#0a0614', card: '#1a1128', purple: '#7c3aed', pink: '#ff2d6f', text: '#fff', muted: '#9a8fb0' };

const START = [
  { id: '1', n: 'Liked Songs', c: 0, i: 'star', col: ['#4f46e5', '#7c3aed'] },
  { id: '2', n: 'Recently Played', c: 0, i: 'time-outline', col: ['#f59e0b', '#ea580c'] },
  { id: '3', n: 'My Favorites', c: 0, i: 'heart', col: ['#ec4899', '#ff2d6f'] },
  { id: '4', n: 'My Uploads', c: 0, i: 'cloud-upload-outline', col: ['#0ea5e9', '#2563eb'] },
  { id: '5', n: 'Downloads', c: 0, i: 'download-outline', col: ['#16a34a', '#15803d'] },
  { id: '6', n: 'Somali Hits', c: 0, i: 'musical-notes', col: ['#2563eb', '#7c3aed'] },
  { id: '7', n: 'Nasheeds', c: 0, i: 'business-outline', col: ['#a16207', '#7c3aed'] },
  { id: '8', n: 'International', c: 0, i: 'globe-outline', col: ['#0284c7', '#4f46e5'] },
];

export default function Library({ navigation }) {
  const [lists, setLists] = useState(START);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');

  const add = () => {
    if (!name.trim()) return;
    setLists([...lists, {
      id: Date.now().toString(), n: name.trim(), c: 0,
      i: 'musical-note', col: ['#7c3aed', '#ff2d6f'],
    }]);
    setName('');
    setAdding(false);
  };

  return (
    <View style={s.root}>
      <View style={s.top}>
        <Text style={s.h}>Playlists</Text>
        <TouchableOpacity onPress={() => setAdding(!adding)}>
          <Ionicons name={adding ? 'close' : 'add'} size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      {adding && (
        <View style={s.addBox}>
          <TextInput
            style={s.input}
            placeholder="Magaca playlist-ka"
            placeholderTextColor={C.muted}
            value={name}
            onChangeText={setName}
            autoFocus
          />
          <TouchableOpacity style={s.addBtn} onPress={add}>
            <Text style={s.addT}>Ku dar</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={lists}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.card} onPress={() => navigation.navigate('Player')}>
            <LinearGradient colors={item.col} style={s.icon}>
              <Ionicons name={item.i} size={26} color="#fff" />
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={s.n}>{item.n}</Text>
              <Text style={s.c}>({item.c} songs)</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={C.muted} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, padding: 18, paddingTop: 50 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  h: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  addBox: { flexDirection: 'row', marginBottom: 14 },
  input: { flex: 1, backgroundColor: C.card, color: '#fff', borderRadius: 12, padding: 12 },
  addBtn: { backgroundColor: C.purple, borderRadius: 12, paddingHorizontal: 18, justifyContent: 'center', marginLeft: 8 },
  addT: { color: '#fff', fontWeight: 'bold' },
  card: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  icon: { width: 58, height: 58, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  n: { color: '#fff', fontSize: 16, fontWeight: '600' },
  c: { color: C.muted, fontSize: 13, marginTop: 2 },
});
