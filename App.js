
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, StatusBar
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem('somvol_tasks').then(data => {
      if (data) setTasks(JSON.parse(data));
    });
  }, []);

  const saveTasks = async (items) => {
    setTasks(items);
    await AsyncStorage.setItem('somvol_tasks', JSON.stringify(items));
  };

  const addTask = () => {
    if (!title.trim() || !date.trim()) return;
    const item = {
      id: Date.now().toString(),
      title: title.trim(),
      date: date.trim()
    };
    saveTasks([item, ...tasks]);
    setTitle('');
    setDate('');
  };

  const deleteTask = (id) => {
    saveTasks(tasks.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.logo}>SOMVOL</Text>
      <Text style={styles.subtitle}>Jadwalkaaga • Taariikhahaaga</Text>

      <Text style={styles.heading}>Ku dar jadwal cusub</Text>

      <TextInput
        style={styles.input}
        placeholder="Magaca jadwalka"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Taariikhda (YYYY-MM-DD)"
        placeholderTextColor="#888"
        value={date}
        onChangeText={setDate}
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>+ KU DAR JADWAL</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Jadwalladayda ({tasks.length})</Text>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>Weli jadwal lama darin.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.task}>
            <View style={{ flex: 1 }}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text style={styles.taskDate}>{item.date}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>Tirtir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101018',
    padding: 22,
    paddingTop: 55
  },
  logo: {
    color: '#00E5FF',
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: 4
  },
  subtitle: {
    color: '#FF4FA3',
    marginBottom: 30
  },
  heading: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 15
  },
  input: {
    backgroundColor: '#20202D',
    color: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#00BCD4',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: '#101018',
    fontWeight: 'bold'
  },
  task: {
    backgroundColor: '#20202D',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  taskTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  taskDate: {
    color: '#00E5FF',
    marginTop: 6
  },
  delete: {
    color: '#FF4FA3',
    fontWeight: 'bold'
  },
  empty: {
    color: '#888',
    textAlign: 'center',
    marginTop: 25
  }
});
    
