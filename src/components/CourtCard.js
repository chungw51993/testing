import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CourtCard({ court, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: court.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {court.name}
          </Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={styles.ratingText}>{court.rating}</Text>
          </View>
        </View>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#6B7280" />
          <Text style={styles.address}>
            {court.address}, {court.city}
          </Text>
        </View>
        <View style={styles.tagsRow}>
          <View style={[styles.tag, court.indoor ? styles.indoorTag : styles.outdoorTag]}>
            <Text style={[styles.tagText, court.indoor ? styles.indoorText : styles.outdoorText]}>
              {court.indoor ? 'Indoor' : 'Outdoor'}
            </Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>
              {court.courts} {court.courts === 1 ? 'Court' : 'Courts'}
            </Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{court.surface}</Text>
          </View>
          {court.lights && (
            <View style={styles.tag}>
              <Ionicons name="flashlight-outline" size={10} color="#6B7280" />
              <Text style={[styles.tagText, { marginLeft: 2 }]}>Lights</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E5E7EB',
  },
  content: {
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D97706',
    marginLeft: 3,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  address: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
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
});
