import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native'
import { Bell, ChevronRight, Plus, Utensils } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'
import { getMyDonations, Donation, UserProfile } from '../services/api'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface Props {
  onNavigate: (screen: string) => void
  onPostDonation: () => void
  onNotifications: () => void
  activeTab: string
  user: UserProfile | null
}

export function DonorDashboardScreen({ onNavigate, onPostDonation, onNotifications, activeTab, user }: Props) {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.userId) loadDonations()
  }, [user])

  const loadDonations = async () => {
    try {
      const data = await getMyDonations(user!.userId)
      setDonations(data)
    } catch {
      setDonations([])
    } finally {
      setLoading(false)
    }
  }

  const activeDonations = donations.filter(d => d.status !== 'COMPLETED' && d.status !== 'EXPIRED')
  const completedCount = donations.filter(d => d.status === 'COMPLETED').length

  const getStatusBadge = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'POSTED': return { label: 'Posted', bg: colors.muted, text: colors.mutedForeground }
      case 'CLAIMED': return { label: 'Accepted', bg: '#fef3c7', text: '#b45309' }
      case 'COMPLETED': return { label: 'Collected', bg: '#dcfce7', text: '#15803d' }
      default: return { label: status, bg: colors.muted, text: colors.mutedForeground }
    }
  }

  const chartData = days.map((_, i) => {
    const day = donations.filter(d => new Date(d.createdAt).getDay() === (i + 1) % 7).length
    return day || 0
  })
  const maxChart = Math.max(...chartData, 1)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Hello, {user?.organization || user?.fullName || ''}</Text>
          <Text style={styles.headerSub}>You've saved {user?.mealsSaved ?? 0} meals this month!</Text>
        </View>
        <TouchableOpacity onPress={onNotifications} style={styles.bellBtn}>
          <Bell size={24} color={colors.primaryForeground} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Impact This Month</Text>
          <View style={styles.metricsRow}>
            {[
              { emoji: '🍽️', value: `${user?.mealsSaved ?? 0} Meals` },
              { emoji: '📦', value: `${user?.totalDonations ?? 0} Donations` },
              { emoji: '✅', value: `${completedCount} Completed` },
            ].map((m) => (
              <View key={m.value} style={styles.metricItem}>
                <Text style={styles.metricEmoji}>{m.emoji}</Text>
                <Text style={styles.metricText}>{m.value}</Text>
              </View>
            ))}
          </View>
          <View style={styles.chartRow}>
            {chartData.map((v, i) => (
              <View key={i} style={styles.chartBarWrapper}>
                <View style={[styles.chartBar, { height: (v / maxChart) * 48 || 4 }]} />
                <Text style={styles.chartLabel}>{days[i]}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.ctaCard}>
          <Text style={styles.ctaEmoji}>🍱</Text>
          <View style={styles.ctaText}>
            <Text style={styles.ctaTitle}>Have surplus food?</Text>
            <Text style={styles.ctaSub}>Post a donation in 30 seconds</Text>
          </View>
          <TouchableOpacity style={styles.ctaBtn} onPress={onPostDonation}>
            <Text style={styles.ctaBtnText}>Post Now</Text>
            <ChevronRight size={16} color={colors.accentForeground} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Active Donations</Text>
          </View>
          {loading ? (
            <ActivityIndicator color={colors.primary} />
          ) : activeDonations.length === 0 ? (
            <Text style={{ color: colors.mutedForeground, textAlign: 'center', marginTop: 8 }}>No active donations</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
              {activeDonations.map((d) => {
                const badge = getStatusBadge(d.status)
                return (
                  <View key={d.id} style={styles.donationCard}>
                    <View style={styles.donationImage}>
                      <Utensils size={28} color={colors.mutedForeground} />
                    </View>
                    <View style={styles.donationCardBody}>
                      <Text style={styles.donationName}>{d.foodName}</Text>
                      <Text style={styles.donationTime}>Posted {formatTime(d.createdAt)}</Text>
                      <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                        <Text style={[styles.statusText, { color: badge.text }]}>{badge.label}</Text>
                      </View>
                    </View>
                  </View>
                )
              })}
            </ScrollView>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={onPostDonation}>
        <Plus size={28} color={colors.accentForeground} />
      </TouchableOpacity>

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} role="donor" />
    </View>
  )
}

function formatTime(dateStr: string): string {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const h = Math.floor(diff / 3600000)
  if (h < 1) return 'just now'
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 24,
    paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.primaryForeground },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  bellBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  card: {
    backgroundColor: colors.card, borderRadius: 16, padding: 16, margin: 16,
    borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.primary, marginBottom: 12 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  metricItem: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.muted, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10,
  },
  metricEmoji: { fontSize: 16 },
  metricText: { fontSize: 13, fontWeight: '500', color: colors.foreground },
  chartRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 64 },
  chartBarWrapper: { alignItems: 'center', flex: 1 },
  chartBar: { width: 8, backgroundColor: colors.primary, borderRadius: 4, marginBottom: 4 },
  chartLabel: { fontSize: 9, color: colors.mutedForeground },
  ctaCard: {
    backgroundColor: '#FFF3E0', borderRadius: 16, padding: 16, marginHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16,
  },
  ctaEmoji: { fontSize: 36 },
  ctaText: { flex: 1 },
  ctaTitle: { fontSize: 15, fontWeight: 'bold', color: colors.foreground },
  ctaSub: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  ctaBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.accent, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
  },
  ctaBtnText: { fontSize: 13, fontWeight: '600', color: colors.accentForeground },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.foreground },
  donationCard: {
    width: 176, backgroundColor: colors.card, borderRadius: 12,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
  },
  donationImage: { height: 88, backgroundColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
  donationCardBody: { padding: 12 },
  donationName: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  donationTime: { fontSize: 11, color: colors.mutedForeground, marginTop: 4 },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, marginTop: 6 },
  statusText: { fontSize: 10, fontWeight: '500' },
  fab: {
    position: 'absolute', bottom: 100, right: 20, width: 56, height: 56,
    backgroundColor: colors.accent, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6,
  },
})
