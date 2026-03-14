import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import TimeSlotPicker from '../components/TimeSlotPicker';
import { useReservations } from '../context/ReservationContext';

export default function CourtDetailScreen({ route, navigation }) {
  const { court } = route.params;
  const { addReservation, getReservationsForCourt } = useReservations();

  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [playerName, setPlayerName] = useState('');

  const bookedSlots = useMemo(() => {
    return getReservationsForCourt(court.id, selectedDate).map((r) => r.timeSlot);
  }, [court.id, selectedDate, getReservationsForCourt]);

  const handleReserve = () => {
    if (!selectedSlot) {
      Alert.alert('Select a Time', 'Please pick a time slot for your reservation.');
      return;
    }

    Alert.alert(
      'Confirm Reservation',
      `Reserve ${court.name}\n${selectedDate} at ${selectedSlot}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            addReservation({
              courtId: court.id,
              courtName: court.name,
              courtAddress: court.address,
              courtCity: court.city,
              date: selectedDate,
              timeSlot: selectedSlot,
              surface: court.surface,
              indoor: court.indoor,
            });
            Alert.alert('Reserved!', 'Your court has been reserved.', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: court.image }} style={styles.image} />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#111827" />
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{court.name}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text style={styles.ratingText}>{court.rating}</Text>
            </View>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color="#EF6C00" />
            <Text style={styles.address}>
              {court.address}, {court.city}
            </Text>
          </View>
          <Text style={styles.description}>{court.description}</Text>

          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Ionicons name="basketball-outline" size={20} color="#EF6C00" />
              <Text style={styles.detailLabel}>Courts</Text>
              <Text style={styles.detailValue}>{court.courts}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="layers-outline" size={20} color="#EF6C00" />
              <Text style={styles.detailLabel}>Surface</Text>
              <Text style={styles.detailValue}>{court.surface}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="time-outline" size={20} color="#EF6C00" />
              <Text style={styles.detailLabel}>Hours</Text>
              <Text style={styles.detailValue} numberOfLines={1}>{court.hours}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons
                name={court.indoor ? 'home-outline' : 'sunny-outline'}
                size={20}
                color="#EF6C00"
              />
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>
                {court.indoor ? 'Indoor' : 'Outdoor'}
              </Text>
            </View>
          </View>

          <View style={styles.amenitiesSection}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesList}>
              {court.amenities.map((a) => (
                <View key={a} style={styles.amenityChip}>
                  <Ionicons name="checkmark-circle" size={14} color="#059669" />
                  <Text style={styles.amenityText}>{a}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.reserveSection}>
          <Text style={styles.sectionTitle}>Reserve This Court</Text>
          <Calendar
            current={today}
            minDate={today}
            onDayPress={(day) => {
              setSelectedDate(day.dateString);
              setSelectedSlot(null);
            }}
            markedDates={{
              [selectedDate]: {
                selected: true,
                selectedColor: '#EF6C00',
              },
            }}
            theme={{
              todayTextColor: '#EF6C00',
              arrowColor: '#EF6C00',
              selectedDayBackgroundColor: '#EF6C00',
              textDayFontWeight: '500',
              textMonthFontWeight: '700',
              textDayHeaderFontWeight: '600',
            }}
            style={styles.calendar}
          />

          <TimeSlotPicker
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            bookedSlots={bookedSlots}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomDate}>{selectedDate}</Text>
          <Text style={styles.bottomSlot}>
            {selectedSlot || 'No time selected'}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.reserveBtn, !selectedSlot && styles.reserveBtnDisabled]}
          onPress={handleReserve}
          disabled={!selectedSlot}
        >
          <Text style={styles.reserveBtnText}>Reserve</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 220,
    backgroundColor: '#E5E7EB',
  },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 16,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
    marginLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 12,
  },
  address: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#4B5563',
    marginBottom: 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  detailItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginTop: 2,
  },
  amenitiesSection: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
    marginHorizontal: 16,
  },
  amenitiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  amenityText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
  reserveSection: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
  },
  calendar: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomDate: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  bottomSlot: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  reserveBtn: {
    backgroundColor: '#EF6C00',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  reserveBtnDisabled: {
    backgroundColor: '#D1D5DB',
  },
  reserveBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
