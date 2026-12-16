import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '../context/HabitContext';

const ICONS: { name: string; icon: any }[] = [
  { name: 'checkmark', icon: 'checkmark' },
  { name: 'book', icon: 'book' },
  { name: 'water', icon: 'water' },
  { name: 'flash', icon: 'flash' },
  { name: 'sunny', icon: 'sunny' },
];

const COLORS = ['#3B82F6', '#4ADE80', '#A78BFA', '#FBBF24', '#F472B6'];

export default function AddHabitScreen({ navigation }: any) {
  const { addHabit } = useHabits();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('checkmark');
  const [selectedColor, setSelectedColor] = useState('#3B82F6');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Ошибка', 'Введите название привычки');
      return;
    }
    addHabit(title.trim(), desc.trim(), selectedIcon, selectedColor);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Новая привычка</Text>
        <Text style={styles.subtitle}>Что вы хотите делать каждый день?</Text>

        <Text style={styles.label}>Название</Text>
        <TextInput
          style={styles.input}
          placeholder="Например, читать каждый день"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Описание</Text>
        <TextInput
          style={styles.input}
          placeholder="Например, 10 страниц перед сном"
          value={desc}
          onChangeText={setDesc}
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Цвет</Text>
        <View style={styles.colorRow}>
          {COLORS.map(color => (
            <TouchableOpacity
              key={color}
              style={[styles.colorCircle, { backgroundColor: color }, selectedColor === color && styles.colorSelected]}
              onPress={() => setSelectedColor(color)}
            >
              {selectedColor === color && <Ionicons name="checkmark" size={18} color="#fff" />}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Иконка</Text>
        <View style={styles.iconRow}>
          {ICONS.map(item => (
            <TouchableOpacity
              key={item.name}
              style={[styles.iconCircle, selectedIcon === item.name && { backgroundColor: selectedColor + '30', borderColor: selectedColor }]}
              onPress={() => setSelectedIcon(item.name)}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={selectedIcon === item.name ? selectedColor : '#8E8E93'}
              />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.saveButton, { backgroundColor: selectedColor }]} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Сохранить</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButtonText}>Отмена</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF' },
  container: { flex: 1, padding: 24 },
  headerTitle: { fontSize: 28, fontWeight: '800', marginTop: 10, color: '#1A1A1A' },
  subtitle: { fontSize: 14, color: '#8E8E93', marginTop: 6, marginBottom: 28 },
  label: { fontSize: 14, color: '#8E8E93', marginBottom: 8, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 20, backgroundColor: '#F8FAFC', color: '#1A1A1A' },
  colorRow: { flexDirection: 'row', marginBottom: 20 },
  colorCircle: { width: 40, height: 40, borderRadius: 20, marginRight: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  colorSelected: { borderColor: '#1A1A1A' },
  iconRow: { flexDirection: 'row', marginBottom: 30 },
  iconCircle: { width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  saveButton: { padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 10 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  cancelButton: { padding: 18, alignItems: 'center', marginTop: 8 },
  cancelButtonText: { color: '#8E8E93', fontSize: 16, fontWeight: '600' }
});