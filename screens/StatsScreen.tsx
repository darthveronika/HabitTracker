import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '../context/HabitContext';

const days = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
const dayNames = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
const dates = [14, 15, 16, 17, 18, 19, 20];

const getDateForIndex = (index: number): string => {
  return `2026-12-${String(dates[index]).padStart(2, '0')}`;
};

export default function StatsScreen() {
  const { habits } = useHabits();

  const weekCounts = days.map((_, index) => {
    const date = getDateForIndex(index);
    return habits.filter(h => h.completedDates.includes(date)).length;
  });

  const totalWeek = weekCounts.reduce((sum, v) => sum + v, 0);
  const maxCount = Math.max(...weekCounts);
  const bestDayIndex = weekCounts.indexOf(maxCount);

  let bestDayText = 'Пока нет данных за неделю';
  let bestDaySub = 'Отметьте привычки, чтобы увидеть анализ';
  if (maxCount > 0) {
    bestDayText = `Лучший день — ${dayNames[bestDayIndex]}`;
    bestDaySub = `Выполнено ${maxCount} из ${habits.length} привычек`;
  }

  const maxBarHeight = 120;
  const scale = maxCount > 0 ? maxBarHeight / maxCount : 1;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.overline}>НАВИГАЦИЯ / ОБЗОР</Text>
        <Text style={styles.title}>Статистика</Text>
        <Text style={styles.subtitle}>14–20 декабря</Text>

        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <View style={styles.metricIconWrap}>
              <Ionicons name="flash" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.metricValue}>3</Text>
            <Text style={styles.metricLabel}>Серия дней подряд</Text>
          </View>
          <View style={styles.metricCard}>
            <View style={[styles.metricIconWrap, { backgroundColor: '#ECFDF5' }]}>
              <Ionicons name="checkmark" size={20} color="#10B981" />
            </View>
            <Text style={[styles.metricValue, { color: '#10B981' }]}>{totalWeek}</Text>
            <Text style={styles.metricLabel}>Всего выполнено за неделю</Text>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Выполнено за неделю</Text>
          <Text style={styles.chartSub}>Количество привычек по дням</Text>
          <View style={styles.chartRow}>
            {weekCounts.map((value, index) => (
              <View key={index} style={styles.chartColumn}>
                <Text style={styles.barValue}>{value > 0 ? value : ''}</Text>
                <View style={[styles.bar, { height: Math.max(value * scale, 6) }]} />
                <Text style={styles.barLabel}>{days[index]}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bestDayCard}>
          <View style={styles.bestDayIcon}>
            <Ionicons name={maxCount > 0 ? 'checkmark-circle' : 'information-circle'} size={22} color={maxCount > 0 ? '#10B981' : '#8E8E93'} />
          </View>
          <View style={styles.bestDayText}>
            <Text style={[styles.bestDayTitle, { color: maxCount > 0 ? '#10B981' : '#8E8E93' }]}>{bestDayText}</Text>
            <Text style={[styles.bestDaySub, { color: maxCount > 0 ? '#10B981' : '#8E8E93' }]}>{bestDaySub}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F5F7' },
  container: { flex: 1, padding: 24 },
  overline: { fontSize: 11, color: '#8E8E93', fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
  title: { fontSize: 28, fontWeight: '800', color: '#1A1A1A' },
  subtitle: { fontSize: 14, color: '#8E8E93', marginTop: 4, marginBottom: 24 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  metricCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 20, width: '48%', elevation: 2 },
  metricIconWrap: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  metricValue: { fontSize: 32, fontWeight: '800', color: '#3B82F6', marginBottom: 6 },
  metricLabel: { fontSize: 13, color: '#8E8E93' },
  chartCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 20, marginBottom: 20, elevation: 2 },
  chartTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  chartSub: { fontSize: 12, color: '#8E8E93', marginBottom: 20 },
  chartRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 160 },
  chartColumn: { alignItems: 'center', flex: 1 },
  bar: { width: 24, backgroundColor: '#3B82F6', borderRadius: 6, marginBottom: 8 },
  barValue: { fontSize: 12, color: '#8E8E93', marginBottom: 4, height: 16 },
  barLabel: { fontSize: 11, color: '#8E8E93' },
  bestDayCard: { backgroundColor: '#ECFDF5', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center' },
  bestDayIcon: { marginRight: 12 },
  bestDayText: { flex: 1 },
  bestDayTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  bestDaySub: { fontSize: 13 }
});