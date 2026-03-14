import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { timeSlots } from '../data/courts';

export default function TimeSlotPicker({ selectedSlot, onSelectSlot, bookedSlots }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Time Slot (1 hour)</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {timeSlots.map((slot) => {
          const isBooked = bookedSlots.includes(slot);
          const isSelected = selectedSlot === slot;
          return (
            <TouchableOpacity
              key={slot}
              style={[
                styles.slot,
                isSelected && styles.selectedSlot,
                isBooked && styles.bookedSlot,
              ]}
              onPress={() => !isBooked && onSelectSlot(slot)}
              disabled={isBooked}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.slotText,
                  isSelected && styles.selectedSlotText,
                  isBooked && styles.bookedSlotText,
                ]}
              >
                {slot}
              </Text>
              {isBooked && <Text style={styles.bookedLabel}>Booked</Text>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
    marginHorizontal: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  slot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    minWidth: 80,
  },
  selectedSlot: {
    backgroundColor: '#EF6C00',
  },
  bookedSlot: {
    backgroundColor: '#FEE2E2',
    opacity: 0.7,
  },
  slotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  selectedSlotText: {
    color: '#FFFFFF',
  },
  bookedSlotText: {
    color: '#DC2626',
    textDecorationLine: 'line-through',
  },
  bookedLabel: {
    fontSize: 9,
    color: '#DC2626',
    marginTop: 2,
  },
});
