import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useReservations } from '../context/ReservationContext';

export default function MyReservationsScreen() {
  const { reservations, cancelReservation } = useReservations();

  const sorted = [...reservations].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.timeSlot.localeCompare(b.timeSlot);
  });

  const today = new Date().toISOString().split('T')[0];
  const upcoming = sorted.filter((r) => r.date >= today);
  const past = sorted.filter((r) => r.date < today);

  const handleCancel = (reservation) => {
    Alert.alert(
      'Cancel Reservation',
      `Cancel your reservation at ${reservation.courtName} on ${reservation.date} at ${reservation.timeSlot}?`,
      [
        { text: 'Keep It', style: 'cancel' },
        {
          text: 'Cancel Reservation',
          style: 'destructive',
          onPress: () => cancelReservation(reservation.id),
        },
      ]
    );
  };

  const renderReservation = ({ item }) => {
    const isPast = item.date < today;
    return (
      <View style={[styles.card, isPast && styles.pastCard]}>
        <View style={styles.cardHeader}>
          <View style={styles.dateChip}>
            <Ionicons name="calendar-outline" size={14} color="#EF6C00" />
            <Text style={styles.dateText}>{item.date}</Text>
          </View>
          <View style={styles.timeChip}>
            <Ionicons name="time-outline" size={14} color="#4F46E5" />
            <Text style={styles.timeText}>{item.timeSlot}</Text>
          </View>
        </View>
        <Text style={styles.courtName}>{item.courtName}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#9CA3AF" />
          <Text style={styles.locationText}>
            {item.courtAddress}, {item.courtCity}
          </Text>
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.tagRow}>
            <View style={[styles.tag, item.indoor ? styles.indoorTag : styles.outdoorTag]}>
              <Text style={[styles.tagText, item.indoor ? styles.indoorText : styles.outdoorText]}>
                {item.indoor ? 'Indoor' : 'Outdoor'}
              </Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.surface}</Text>
            </View>
          </View>
          {!isPast && (
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => handleCancel(item)}
            >
              <Ionicons name="close-circle-outline" size={16} color="#DC2626" />
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          )}
          {isPast && (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={14} color="#059669" />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Reservations</Text>
        <Text style={styles.subtitle}>
          {upcoming.length} upcoming{past.length > 0 ? `, ${past.length} past` : ''}
        </Text>
      </View>

      {reservations.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="calendar-outline" size={56} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>No Reservations</Text>
          <Text style={styles.emptySubtitle}>
            Find a court and make your first reservation!
          </Text>
        </View>
      ) : (
        <FlatList
          data={[...upcoming, ...past]}
          keyExtractor={(item) => item.id}
          renderItem={renderReservation}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
          ListHeaderComponent={
            upcoming.length > 0 ? (
              <Text style={styles.sectionHeader}>Upcoming</Text>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  pastCard: {
    opacity: 0.65,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#EF6C00',
  },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  courtName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 4,
  },
  locationText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagRow: {
    flexDirection: 'row',
    gap: 6,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6B7280',
  },
  indoorTag: {
    backgroundColor: '#EEF2FF',
  },
  indoorText: {
    color: '#4F46E5',
  },
  outdoorTag: {
    backgroundColor: '#ECFDF5',
  },
  outdoorText: {
    color: '#059669',
  },
  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cancelText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC2626',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#059669',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 6,
  },
});
