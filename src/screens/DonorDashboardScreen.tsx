import React from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { Bell, ChevronRight, Plus, Check, Package, Utensils } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'

const activeDonations = [
  { id: 1, name: 'Vegetable Biryani', time: '2 hrs ago', status: 'posted' },
  { id: 2, name: 'Dal Makhani', time: '5 hrs ago', status: 'accepted', claimedBy: 'Helping Hands NGO' },
  { id: 3, name: 'Mixed Veg Curry', time: '1 day ago', status: 'collected' },
]

const recentActivity = [
  { id: 1, icon: 'check', text: 'Biryani picked up by Helping Hands NGO', time: '2h ago' },
  { id: 2, icon: 'package', text: 'Dal Makhani claimed by Food For All', time: '5h ago' },
  { id: 3, icon: 'utensils', text: 'You posted Paneer Butter Masala', time: '1d ago' },
]

const chartData = [3, 5, 2, 8, 6, 4, 7]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface Props {
  onNavigate: (screen: string) => void
  onPostDonation: () => void
  onNotifications: () => void
  activeTab: string
}

export function DonorDashboardScreen({ onNavigate, onPostDonation, onNotifications, activeTab }: Props) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'posted': return { label: 'Posted', bg: colors.muted, text: colors.mutedForeground }
      case 'accepted': return { label: 'Accepted', bg: '#fef3c7', text: '#b45309' }
      case 'collected': return { label: 'Collected', bg: '#dcfce7', text: '#15803d' }
      default: return { label: status, bg: colors.muted, text: colors.mutedForeground }
    }
  }

  const getActivityIcon = (icon: string) => {
    if (icon === 'check') return <Check size={16} color="#16a34a" />
    if (icon === 'package') return <Package size={16} color="#d97706" />
    return <Utensils size={16} color={colors.primary} />
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Hello, Hotel Sunshine</Text>
          <Text style={styles.headerSub}>You've saved 42 meals this month!</Text>
        </View>
        <TouchableOpacity onPress={onNotifications} style={styles.bellBtn}>
          <Bell size={24} color={colors.primaryForeground} />
          <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Impact Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Impact This Month</Text>
          <View style={styles.metricsRow}>
            {[{ emoji: '🍽️', value: '42 Meals' }, { emoji: '📦', value: '8 Donations' }, { emoji: '✅', value: '6 Completed' }].map((m) => (
              <View key={m.value} style={styles.metricItem}>
                <Text style={styles.metricEmoji}>{m.emoji}</Text>
                <Text style={styles.metricText}>{m.value}</Text>
              </View>
            ))}
          </View>
          {/* Simple chart */}
          <View style={styles.chartRow}>
            {chartData.map((v, i) => (
              <View key={i} style={styles.chartBarWrapper}>
                <View style={[styles.chartBar, { height: (v / 8) * 48 }]} />
                <Text style={styles.chartLabel}>{days[i]}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA */}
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

        {/* Active Donations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Active Donations</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {activeDonations.map((d) => {
              const badge = getStatusBadge(d.status)
              return (
                <View key={d.id} style={styles.donationCard}>
                  <View style={styles.donationImage}>
                    <Utensils size={28} color={colors.mutedForeground} />
                  </View>
                  <View style={styles.donationCardBody}>
                    <Text style={styles.donationName}>{d.name}</Text>
                    <Text style={styles.donationTime}>Posted {d.time}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.statusText, { color: badge.text }]}>{badge.label}</Text>
                    </View>
                    {d.status === 'accepted' && d.claimedBy && (
                      <Text style={styles.claimedBy}>Claimed by {d.claimedBy}</Text>
                    )}
                  </View>
                </View>
              )
            })}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={[styles.card, { marginHorizontal: 16, marginTop: 0 }]}>
          <Text style={styles.cardTitle}>Recent Activity</Text>
          {recentActivity.map((a) => (
            <View key={a.id} style={styles.activityRow}>
              <View style={styles.activityIcon}>{getActivityIcon(a.icon)}</View>
              <Text style={styles.activityText}>{a.text}</Text>
              <Text style={styles.activityTime}>{a.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={onPostDonation}>
        <Plus size={28} color={colors.accentForeground} />
      </TouchableOpacity>

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} />
    </View>
  )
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
  badge: {
    position: 'absolute', top: 2, right: 2, width: 18, height: 18,
    backgroundColor: colors.accent, borderRadius: 9, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: colors.accentForeground },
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
  seeAll: { fontSize: 13, color: colors.primary, fontWeight: '500' },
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
  claimedBy: { fontSize: 10, color: '#16a34a', marginTop: 4 },
  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  activityIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
  activityText: { flex: 1, fontSize: 13, color: colors.foreground },
  activityTime: { fontSize: 11, color: colors.mutedForeground },
  fab: {
    position: 'absolute', bottom: 80, right: 20, width: 56, height: 56,
    backgroundColor: colors.accent, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6,
  },
})
