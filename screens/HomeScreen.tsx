import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '../context/HabitContext';

const days = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
const dates = [14, 15, 16, 17, 18, 19, 20];

const getDateForIndex = (index: number): string => {
  return `2026-12-${String(dates[index]).padStart(2, '0')}`;
};

const getIconName = (icon: string): any => {
  const map: Record<string, any> = {
    water: 'water',
    flash: 'flash',
    book: 'book',
    checkmark: 'checkmark',
    sunny: 'sunny',
  };
  return map[icon] || 'ellipse';
};

export default function HomeScreen({ navigation }: any) {
  const { habits, addHabit, toggleHabit } = useHabits();
  const [selectedDayIndex, setSelectedDayIndex] = useState(2);

  const selectedDate = getDateForIndex(selectedDayIndex);

  const completedCount = habits.filter(h => h.completedDates.includes(selectedDate)).length;
  const totalCount = habits.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const renderItem = ({ item }: { item: any }) => {
    const isCompleted = item.completedDates.includes(selectedDate);

    return (
      <TouchableOpacity style={styles.habitCard} onPress={() => toggleHabit(item.id, selectedDate)} activeOpacity={0.7}>
        <View style={[styles.checkbox, isCompleted && { backgroundColor: item.color, borderColor: item.color }]}>
          {isCompleted && <Ionicons name="checkmark" size={16} color="#fff" />}
        </View>
        <View style={[styles.iconCircle, { backgroundColor: item.color + '20' }]}>
          <Ionicons name={getIconName(item.icon)} size={20} color={item.color} />
        </View>
        <View style={styles.habitInfo}>
          <Text style={styles.habitTitle}>{item.title}</Text>
          <Text style={styles.habitDesc}>{item.desc}</Text>
        </View>
        {isCompleted && (
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Готово</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Сегодня</Text>
          <Text style={styles.date}>Среда, 16 декабря</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.calendarStrip}>
          {days.map((day, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.dayItem, selectedDayIndex === index && styles.dayItemActive]}
              onPress={() => setSelectedDayIndex(index)}
            >
              <Text style={[styles.dayText, selectedDayIndex === index && styles.dayTextActive]}>{day}</Text>
              <Text style={[styles.dateText, selectedDayIndex === index && styles.dateTextActive]}>{dates[index]}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.progressCard}>
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressLabel}>ПРОГРЕСС ЗА ДЕНЬ</Text>
            <Text style={styles.progressValue}>Выполнено {completedCount} из {totalCount}</Text>
            <Text style={styles.progressSub}>Осталось выполнить ещё {totalCount - completedCount}.</Text>
          </View>
          <View style={styles.circleContainer}>
            <Text style={styles.circlePercent}>{progressPercent}%</Text>
          </View>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Привычки на день</Text>
          <Text style={styles.listCount}>{totalCount} ПРИВЫЧЕК</Text>
        </View>

        <FlatList
          data={habits}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={<Text style={styles.emptyText}>У вас пока нет привычек. Добавьте первую!</Text>}
        />
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddHabit')}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F5F7' },
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 32, fontWeight: '800', color: '#1A1A1A' },
  date: { fontSize: 14, color: '#8E8E93', marginTop: 4 },
  calendarStrip: { flexDirection: 'row', marginBottom: 24 },
  dayItem: { alignItems: 'center', marginRight: 12, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20 },
  dayItemActive: { backgroundColor: '#3B82F6' },
  dayText: { fontSize: 12, color: '#8E8E93', marginBottom: 4 },
  dayTextActive: { color: '#FFF' },
  dateText: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  dateTextActive: { color: '#FFF' },
  progressCard: { backgroundColor: '#1E293B', borderRadius: 24, padding: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, elevation: 4 },
  progressTextContainer: { flex: 1 },
  progressLabel: { color: '#94A3B8', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  progressValue: { color: '#FFF', fontSize: 24, fontWeight: '800', marginVertical: 8 },
  progressSub: { color: '#94A3B8', fontSize: 14 },
  circleContainer: { width: 70, height: 70, borderRadius: 35, borderWidth: 6, borderColor: '#4ADE80', justifyContent: 'center', alignItems: 'center' },
  circlePercent: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  listTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  listCount: { fontSize: 12, color: '#8E8E93', fontWeight: '600' },
  habitCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  checkbox: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  habitInfo: { flex: 1 },
  habitTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  habitDesc: { fontSize: 13, color: '#8E8E93' },
  statusBadge: { backgroundColor: '#ECFDF5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { color: '#10B981', fontSize: 12, fontWeight: '600' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#8E8E93', fontSize: 15 },
  fab: { position: 'absolute', right: 24, bottom: 24, backgroundColor: '#3B82F6', width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 }
});