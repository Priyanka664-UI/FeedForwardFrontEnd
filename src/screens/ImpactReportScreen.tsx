import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { colors } from '../theme/colors'
import { UserProfile } from '../services/api'
import { getToken } from '../services/api'

const BASE_URL = 'http://10.40.52.47:8081/api'

interface Props {
  onBack: () => void
  user: UserProfile | null
}

interface ImpactStats {
  mealsSaved: number
  totalDonations: number
  totalClaims: number
  rating: number
}

export function ImpactReportScreen({ onBack, user }: Props) {
  const [stats, setStats] = useState<ImpactStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    getToken().then(token =>
      fetch(`${BASE_URL}/users/${user.userId}/impact`, {
        headers: { Authorization: `Bearer ${token}` },
      })
    ).then(r => r.json()).then(setStats).catch(() => {}).finally(() => setLoading(false))
  }, [user])

  const items = stats ? [
    { emoji: '🍽️', label: 'Meals Saved', value: stats.mealsSaved },
    { emoji: '📦', label: user?.role === 'DONOR' ? 'Total Donations' : 'Total Claims', value: user?.role === 'DONOR' ? stats.totalDonations : stats.totalClaims },
    { emoji: '⭐', label: 'Rating', value: stats.rating.toFixed(1) },
    { emoji: '🌍', label: 'CO₂ Saved (kg)', value: (stats.mealsSaved * 0.5).toFixed(1) },
  ] : []

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Impact Report</Text>
      </View>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.subtitle}>Your contribution to reducing food waste</Text>
          {items.map(item => (
            <View key={item.label} style={styles.card}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={styles.info}>
                <Text style={styles.label}>{item.label}</Text>
              </View>
              <Text style={styles.value}>{item.value}</Text>
            </View>
          ))}
          <View style={styles.note}>
            <Text style={styles.noteText}>🌱 Every meal saved helps reduce food waste and feeds someone in need.</Text>
          </View>
        </ScrollView>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 20,
    paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: { padding: 4 },
  title: { fontSize: 18, fontWeight: 'bold', color: colors.primaryForeground },
  content: { padding: 16, gap: 12 },
  subtitle: { fontSize: 13, color: colors.mutedForeground, marginBottom: 8 },
  card: {
    backgroundColor: colors.card, borderRadius: 12, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  emoji: { fontSize: 28 },
  info: { flex: 1 },
  label: { fontSize: 14, color: colors.foreground, fontWeight: '500' },
  value: { fontSize: 22, fontWeight: 'bold', color: colors.primary },
  note: {
    backgroundColor: '#f0fdf4', borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: '#bbf7d0', marginTop: 8,
  },
  noteText: { fontSize: 13, color: '#166534', lineHeight: 20 },
})
