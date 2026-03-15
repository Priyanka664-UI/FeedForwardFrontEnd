import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native'
import { ArrowLeft, MapPin, Clock, Phone, Check } from 'lucide-react-native'
import { colors } from '../theme/colors'

interface Props {
  onBack: () => void
  onGetDirections: () => void
  onContactDonor: () => void
  onViewClaims: () => void
}

export function ClaimConfirmationScreen({ onBack, onGetDirections, onContactDonor, onViewClaims }: Props) {
  const scaleAnim = new Animated.Value(0.5)
  const opacityAnim = new Animated.Value(0)
  const contentAnim = new Animated.Value(0)

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]).start()
    }, 300)

    setTimeout(() => {
      Animated.timing(contentAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start()
    }, 800)
  }, [])

  const details = [
    { label: 'Food Name', value: 'Chicken Biryani (5 kg)', icon: null },
    { label: 'Donor', value: 'Hotel Sunshine, Kothrud', icon: null },
    { label: 'Pickup Address', value: '123 MG Road, Pune', icon: <MapPin size={16} color={colors.primary} /> },
    { label: 'Pickup Time', value: 'Today at 6:00 PM', icon: <Clock size={16} color={colors.primary} /> },
    { label: 'Contact', value: '+91 98765 43210', icon: <Phone size={16} color={colors.primary} /> },
  ]

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <ArrowLeft size={20} color={colors.foreground} />
      </TouchableOpacity>

      {/* Success Animation */}
      <View style={styles.successSection}>
        <Animated.View style={[styles.checkCircle, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}>
          <Check size={56} color={colors.primaryForeground} strokeWidth={3} />
        </Animated.View>
        <Animated.Text style={[styles.successTitle, { opacity: contentAnim }]}>Donation Claimed!</Animated.Text>
        <Animated.Text style={[styles.successSub, { opacity: contentAnim }]}>
          You've claimed this donation successfully.
        </Animated.Text>
      </View>

      {/* Details Card */}
      <Animated.View style={[styles.card, { opacity: contentAnim }]}>
        <Text style={styles.cardTitle}>Donation Details</Text>
        {details.map((d, i) => (
          <View key={d.label}>
            {i > 0 && <View style={styles.separator} />}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{d.label}</Text>
              <View style={styles.detailValueRow}>
                <Text style={styles.detailValue}>{d.value}</Text>
                {d.icon}
              </View>
            </View>
          </View>
        ))}
        <View style={styles.separator} />
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Your Ref #</Text>
          <Text style={styles.refNumber}>#FF-2024-0483</Text>
        </View>
      </Animated.View>

      {/* Actions */}
      <Animated.View style={[styles.actions, { opacity: contentAnim }]}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onGetDirections}>
          <Text style={styles.primaryBtnText}>Get Directions</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={onContactDonor}>
          <Text style={styles.secondaryBtnText}>Contact Donor</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onViewClaims}>
          <Text style={styles.linkText}>View My Claims</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Warning Note */}
      <Animated.View style={[styles.warningNote, { opacity: contentAnim }]}>
        <Clock size={16} color="#b45309" />
        <Text style={styles.warningText}>Please arrive on time. Food expires at 8:00 PM.</Text>
      </Animated.View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  backBtn: {
    position: 'absolute', top: 52, left: 16, zIndex: 10,
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  successSection: { paddingTop: 100, paddingBottom: 32, alignItems: 'center', paddingHorizontal: 24 },
  checkCircle: {
    width: 112, height: 112, borderRadius: 56, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 24,
    shadowColor: colors.primary, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6,
  },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: colors.foreground, textAlign: 'center' },
  successSub: { fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginTop: 8 },
  card: {
    marginHorizontal: 24, backgroundColor: colors.card, borderRadius: 16,
    padding: 20, borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.foreground, marginBottom: 16 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  detailLabel: { fontSize: 13, color: colors.mutedForeground },
  detailValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailValue: { fontSize: 13, fontWeight: '500', color: colors.foreground },
  refNumber: { fontSize: 13, fontWeight: '500', color: colors.primary, fontFamily: 'monospace' },
  separator: { height: 1, backgroundColor: colors.border },
  actions: { paddingHorizontal: 24, marginTop: 24, gap: 12 },
  primaryBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 16, fontWeight: 'bold', color: colors.primaryForeground },
  secondaryBtn: {
    height: 52, backgroundColor: colors.card, borderRadius: 12,
    borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  secondaryBtnText: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  linkText: { textAlign: 'center', fontSize: 14, fontWeight: '600', color: colors.accent, paddingVertical: 8 },
  warningNote: {
    marginHorizontal: 24, marginTop: 16, backgroundColor: '#FFF3E0',
    borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10,
    flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  warningText: { fontSize: 12, color: '#b45309', fontWeight: '500', flex: 1 },
})
