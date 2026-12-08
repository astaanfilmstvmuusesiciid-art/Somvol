import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

const C = { bg: '#0a0614', card: '#1a1128', purple: '#7c3aed', pink: '#ff2d6f', text: '#fff', muted: '#9a8fb0' };

const SONGS = [
  { t: 'Hadaf & Himilo', a: 'Somali Music', u: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { t: 'Nasheed', a: 'Islamic', u: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { t: 'Qaraami', a: 'Somali Hits', u: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

const fmt = (s) => {
  s = Math.floor(s || 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export default function Player({ navigation }) {
  const [idx, setIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [barW, setBarW] = useState(1);
  const player = useAudioPlayer(SONGS[0].u);
  const st = useAudioPlayerStatus(player);

  const go = (i) => {
    const n = (i + SONGS.length) % SONGS.length;
    setIdx(n);
    player.replace(SONGS[n].u);
    player.play();
  };

  useEffect(() => {
    if (st.didJustFinish) go(idx + 1);
  }, [st.didJustFinish]);

  const toggle = () => (st.playing ? player.pause() : player.play());
  const pct = st.duration ? (st.currentTime / st.duration) * 100 : 0;
  const song = SONGS[idx];

  return (
    <View style={s.root}>
      <View style={s.top}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={s.topT}>Now Playing</Text>
        <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
      </View>

      <LinearGradient colors={['#ff2d6f', '#7c3aed', '#1e1b4b']} style={s.art}>
        <Ionicons name="musical-notes" size={90} color="rgba(255,255,255,0.9)" />
      </LinearGradient>

      <Text style={s.title}>{song.t}</Text>
      <Text style={s.artist}>{song.a}</Text>

      <TouchableOpacity
        activeOpacity={1}
        style={s.barBox}
        onLayout={(e) => setBarW(e.nativeEvent.layout.width)}
        onPress={(e) => st.duration && player.seekTo((e.nativeEvent.locationX / barW) * st.duration)}
      >
        <View style={s.bar}><View style={[s.fill, { width: `${pct}%` }]} /></View>
      </TouchableOpacity>
      <View style={s.times}>
        <Text style={s.time}>{fmt(st.currentTime)}</Text>
        <Text style={s.time}>{fmt(st.duration)}</Text>
      </View>

      <View style={s.ctrl}>
        <Ionicons name="shuffle" size={24} color={C.muted} />
        <TouchableOpacity onPress={() => go(idx - 1)}><Ionicons name="play-skip-back" size={32} color="#fff" /></TouchableOpacity>
        <TouchableOpacity onPress={toggle}>
          <LinearGradient colors={[C.purple, '#a855f7']} style={s.playBtn}>
            <Ionicons name={st.playing ? 'pause' : 'play'} size={34} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => go(idx + 1)}><Ionicons name="play-skip-forward" size={32} color="#fff" /></TouchableOpacity>
        <Ionicons name="repeat" size={24} color={C.muted} />
      </View>

      <View style={s.actions}>
        <TouchableOpacity style={s.act} onPress={() => setLiked(!liked)}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={24} color={liked ? C.pink : '#fff'} />
          <Text style={s.actT}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.act}>
          <Ionicons name="download-outline" size={24} color="#fff" />
          <Text style={s.actT}>Download</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.act}>
          <Ionicons name="list" size={24} color="#fff" />
          <Text style={s.actT}>Playlist</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, padding: 20, paddingTop: 50 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topT: { color: '#fff', fontWeight: '600' },
  art: { height: 280, borderRadius: 22, marginTop: 20, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  artist: { color: C.muted, textAlign: 'center', marginTop: 4 },
  barBox: { paddingVertical: 14, marginTop: 14 },
  bar: { height: 5, backgroundColor: '#2a2040', borderRadius: 3 },
  fill: { height: 5, backgroundColor: C.purple, borderRadius: 3 },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { color: C.muted, fontSize: 12 },
  ctrl: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, paddingHorizontal: 6 },
  playBtn: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 26 },
  act: { alignItems: 'center' },
  actT: { color: '#fff', fontSize: 12, marginTop: 4 },
});
