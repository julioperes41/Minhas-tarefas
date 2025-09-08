import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function FilterButton({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.filterBtn, active && styles.filterBtnActive]}>
      <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  filterBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#16A34A',
    backgroundColor: '#0A0A0A',
  },
  filterBtnActive: {
    borderColor: '#22C55E',
  },
  filterText: {
    color: '#D1FAE5',
  },
  filterTextActive: {
    color: '#22C55E',
    fontWeight: '700',
  },
});


