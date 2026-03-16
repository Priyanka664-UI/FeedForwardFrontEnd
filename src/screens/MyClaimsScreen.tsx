import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native'
import { Clock, Phone, Navigation, CheckCircle } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'
import { getMyClaims, updateClaimStatus, Claim, UserProfile } from '../services/api'

const steps = ['Posted', 'Accepted', 'Picked Up', 'Delivered']

interface Props {
  onNavigate: (screen: string) => void
  activeTab: string
  user: UserProfile | null
  role?: 'donor' | 'ngo' | 'volunteer'
}

export function MyClaimsScreen({ onNavigate, activeTab, user, role = 'ngo' }: Props) {
  const [tab, setTab] = useState<'active' | 'completed' | 'cancelled'>('active')
  const [claims, setClaims] = useState<Claim[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.userId) loadClaims()
  }, [user])

  const loadClaims = async () => {
    try {
      const data = await getMyClaims(user!.userId)
      setClaims(data)
    } catch {
      setClaims([])
    } finally {
      setLoading(false)
    }
  }

  const handleMarkCollected = async (claimId: number) => {
    try {
      const updated = await updateClaimStatus(claimId, 'COLLECTED')
      setClaims(prev => prev.map(c => c.id === claimId ? updated : c))
    } catch {}
  }

  const getStatusBadge = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ACCEPTED': return { label: 'Accepted', bg: '#fef3c7', text: '#b45309' }
      case 'PICKUP_SCHEDULED': return { label: 'Pickup Scheduled', bg: '#dbeafe', text: '#1d4ed8' }
      case 'COLLECTED': return { label: 'Collected', bg: '#dcfce7', text: '#15803d' }
      case 'CANCELLED': return { label: 'Cancelled', bg: '#fee2e2', text: colors.destructive }
      default: return { label: status, bg: colors.muted, text: colors.mutedForeground }
    }
  }

  const getStep = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ACCEPTED': return 2
      case 'PICKUP_SCHEDULED': return 3
      case 'COLLECTED': return 4
      default: return 1
    }
  }

  const activeClaims = claims.filter(c => !['COLLECTED', 'CANCELLED'].includes(c.status?.toUpperCase()))
  const completedClaims = claims.filter(c => c.status?.toUpperCase() === 'COLLECTED')
  const cancelledClaims = claims.filter(c => c.status?.toUpperCase() === 'CANCELLED')

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Claims</Text>
        <Text style={styles.headerSub}>Track your active pickups</Text>
      </View>

      <View style={styles.tabs}>
        {(['active', 'completed', 'cancelled'] as const).map((t) => (
          <TouchableOpacity key={t} style={styles.tabBtn} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
            {tab === t && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
          {tab === 'active' && (
            activeClaims.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyEmoji}>🍽️</Text>
                <Text style={styles.emptyTitle}>No active claims</Text>
                <Text style={styles.emptySub}>Claim a donation to get started</Text>
              </View>
            ) : activeClaims.map((claim) => {
              const badge = getStatusBadge(claim.status)
              const step = getStep(claim.status)
              return (
                <View key={claim.id} style={styles.card}>
                  <View style={styles.cardTop}>
                    <Text style={styles.foodName}>{claim.foodName}</Text>
                    <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.badgeText, { color: badge.text }]}>{badge.label}</Text>
                    </View>
                  </View>

                  <View style={styles.metaRow}>
                    <Text style={styles.metaText}>🏢 {claim.donorOrganization || claim.donorName}</Text>
                  </View>

                  <View style={styles.timeRow}>
                    <Clock size={16} color={colors.primary} />
                    <Text style={styles.timeText}>{claim.pickupTime}</Text>
                  </View>

                  <View style={styles.stepper}>
                    {steps.map((s, i) => (
                      <View key={s} style={styles.stepWrapper}>
                        <View style={styles.stepCol}>
                          <View style={[styles.stepCircle, i < step && styles.stepCircleActive]}>
                            {i < step
                              ? <CheckCircle size={14} color="#fff" />
                              : <Text style={styles.stepNum}>{i + 1}</Text>
                            }
                          </View>
                          <Text style={styles.stepLabel}>{s}</Text>
                        </View>
                        {i < steps.length - 1 && (
                          <View style={[styles.stepLine, i < step - 1 && styles.stepLineActive]} />
                        )}
                      </View>
                    ))}
                  </View>

                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.dirBtn}>
                      <Navigation size={16} color={colors.primary} />
                      <Text style={styles.dirBtnText}>Get Directions</Text>
                    </TouchableOpacity>
                    {claim.status?.toUpperCase() === 'PICKUP_SCHEDULED' ? (
                      <TouchableOpacity style={styles.collectBtn} onPress={() => handleMarkCollected(claim.id)}>
                        <Text style={styles.collectBtnText}>Mark as Collected</Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity style={styles.contactBtn}>
                        <Phone size={16} color={colors.accent} />
                        <Text style={styles.contactBtnText}>Contact</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )
            })
          )}

          {tab === 'completed' && (
            completedClaims.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyEmoji}>✅</Text>
                <Text style={styles.emptyTitle}>No completed claims yet</Text>
              </View>
            ) : completedClaims.map((claim) => (
              <View key={claim.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <View>
                    <Text style={styles.foodName}>{claim.foodName}</Text>
                    <Text style={styles.metaText}>{claim.donorOrganization || claim.donorName} · {formatDate(claim.claimedAt)}</Text>
                    <View style={[styles.badge, { backgroundColor: '#dbeafe', marginTop: 8 }]}>
                      <Text style={[styles.badgeText, { color: colors.secondary }]}>{claim.servings} servings</Text>
                    </View>
                  </View>
                  <View style={[styles.badge, { backgroundColor: '#dcfce7' }]}>
                    <CheckCircle size={12} color="#15803d" />
                    <Text style={[styles.badgeText, { color: '#15803d' }]}>Delivered</Text>
                  </View>
                </View>
              </View>
            ))
          )}

          {tab === 'cancelled' && (
            cancelledClaims.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyEmoji}>📦</Text>
                <Text style={styles.emptyTitle}>No cancelled claims</Text>
                <Text style={styles.emptySub}>Great job keeping your commitments!</Text>
              </View>
            ) : cancelledClaims.map((claim) => (
              <View key={claim.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.foodName}>{claim.foodName}</Text>
                  <View style={[styles.badge, { backgroundColor: '#fee2e2' }]}>
                    <Text style={[styles.badgeText, { color: colors.destructive }]}>Cancelled</Text>
                  </View>
                </View>
                <Text style={styles.metaText}>{claim.donorOrganization || claim.donorName} · {formatDate(claim.claimedAt)}</Text>
              </View>
            ))
          )}
        </ScrollView>
      )}

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} role={role} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.card, paddingTop: 52, paddingBottom: 16,
    paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: colors.foreground },
  headerSub: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },
  tabs: { flexDirection: 'row', backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', position: 'relative' },
  tabText: { fontSize: 14, fontWeight: '500', color: colors.mutedForeground, textTransform: 'capitalize' },
  tabTextActive: { color: colors.primary },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: colors.primary },
  content: { flex: 1 },
  card: {
    backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  foodName: { fontSize: 15, fontWeight: '600', color: colors.foreground },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  badgeText: { fontSize: 11, fontWeight: '500' },
  metaRow: { flexDirection: 'row', gap: 16, marginBottom: 8 },
  metaText: { fontSize: 13, color: colors.mutedForeground },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  timeText: { fontSize: 13, color: colors.foreground },
  stepper: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  stepWrapper: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  stepCol: { alignItems: 'center', flex: 1 },
  stepCircle: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: colors.muted,
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  stepCircleActive: { backgroundColor: colors.primary },
  stepNum: { fontSize: 11, color: colors.mutedForeground, fontWeight: '500' },
  stepLabel: { fontSize: 9, color: colors.mutedForeground, textAlign: 'center' },
  stepLine: { flex: 1, height: 2, backgroundColor: colors.muted, marginBottom: 16 },
  stepLineActive: { backgroundColor: colors.primary },
  actionRow: { flexDirection: 'row', gap: 12 },
  dirBtn: {
    flex: 1, height: 40, borderWidth: 1, borderColor: colors.primary, borderRadius: 10,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  dirBtnText: { fontSize: 13, color: colors.primary, fontWeight: '500' },
  collectBtn: { flex: 1, height: 40, backgroundColor: colors.primary, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  collectBtnText: { fontSize: 13, color: colors.primaryForeground, fontWeight: '500' },
  contactBtn: {
    height: 40, paddingHorizontal: 16, borderWidth: 1, borderColor: colors.accent,
    borderRadius: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  contactBtnText: { fontSize: 13, color: colors.accent, fontWeight: '500' },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  emptySub: { fontSize: 14, color: colors.mutedForeground, textAlign: 'center' },
})
