import React, { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native'
import { Bell, Search, SlidersHorizontal, MapPin, Plus } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'
import { getAvailableDonations, Donation, UserProfile } from '../services/api'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg 🥗' },
  { id: 'nonveg', label: 'Non-Veg 🍗' },
  { id: 'expiring', label: 'Expiring Soon ⏰' },
  { id: 'nearby', label: '< 2 km' },
]

interface Props {
  onNavigate: (screen: string) => void
  onPostDonation: () => void
  onNotifications: () => void
  activeTab: string
  userRole?: 'donor' | 'ngo' | 'volunteer'
  user: UserProfile | null
}

export function HomeScreen({ onNavigate, onPostDonation, onNotifications, activeTab, userRole = 'ngo', user }: Props) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDonations()
  }, [activeFilter])

  const loadDonations = async () => {
    setLoading(true)
    try {
      const foodType = activeFilter === 'veg' ? 'VEG' : activeFilter === 'nonveg' ? 'NONVEG' : undefined
      const data = await getAvailableDonations(foodType)
      setDonations(data)
    } catch {
      setDonations([])
    } finally {
      setLoading(false)
    }
  }

  const urgentDonations = donations.filter(d => d.expiryTime && isExpiringSoon(d.expiryTime))
  const regularDonations = donations.filter(d => !d.expiryTime || !isExpiringSoon(d.expiryTime))

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning, 🌿</Text>
          <Text style={styles.orgName}>{user?.organization || user?.fullName || ''}</Text>
        </View>
        <TouchableOpacity onPress={onNotifications} style={styles.bellBtn}>
          <Bell size={24} color={colors.primaryForeground} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Search size={20} color={colors.mutedForeground} />
        <TextInput style={styles.searchInput} placeholder="Search food donations..." placeholderTextColor={colors.mutedForeground} />
        <SlidersHorizontal size={20} color={colors.mutedForeground} />
      </View>

      {user?.city ? (
        <View style={styles.locationBar}>
          <View style={styles.locationLeft}>
            <MapPin size={16} color={colors.primary} />
            <Text style={styles.locationText}>Donations near <Text style={{ fontWeight: '600' }}>{user.city}</Text></Text>
          </View>
        </View>
      ) : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {filters.map((f) => (
          <TouchableOpacity key={f.id} style={[styles.filterChip, activeFilter === f.id && styles.filterChipActive]} onPress={() => setActiveFilter(f.id)}>
            <Text style={[styles.filterText, activeFilter === f.id && styles.filterTextActive]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
          {urgentDonations.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚠️ Expiring Soon</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {urgentDonations.map((item) => (
                  <View key={item.id} style={styles.urgentCard}>
                    <View style={styles.urgentImage} />
                    <Text style={styles.cardName}>{item.foodName}</Text>
                    <Text style={styles.cardDonor}>{item.donorOrganization || item.donorName}</Text>
                    <View style={styles.urgentBottom}>
                      <Text style={styles.expiryRed}>⏱ {item.expiryTime}</Text>
                      <TouchableOpacity style={styles.claimSmallBtn}><Text style={styles.claimSmallText}>Claim</Text></TouchableOpacity>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Donations</Text>
            {regularDonations.length === 0 ? (
              <Text style={{ color: colors.mutedForeground, textAlign: 'center', marginTop: 20 }}>No donations available</Text>
            ) : (
              regularDonations.map((item) => (
                <View key={item.id} style={styles.donationCard}>
                  <View style={styles.donationImage} />
                  <View style={styles.donationInfo}>
                    <Text style={styles.cardName}>{item.foodName}</Text>
                    <Text style={styles.cardDonor}>{item.donorOrganization || item.donorName} · 📍 {item.pickupAddress}</Text>
                    <View style={styles.badgeRow}>
                      <View style={styles.qtyBadge}><Text style={styles.qtyText}>{item.servings} servings</Text></View>
                      <View style={[styles.vegBadge, { backgroundColor: item.foodType === 'VEG' ? '#dcfce7' : '#fee2e2' }]}>
                        <View style={[styles.vegDot, { backgroundColor: item.foodType === 'VEG' ? colors.success : colors.destructive }]} />
                        <Text style={[styles.vegText, { color: item.foodType === 'VEG' ? colors.success : colors.destructive }]}>{item.foodType === 'VEG' ? 'Veg' : 'Non-Veg'}</Text>
                      </View>
                    </View>
                    <View style={styles.donationBottom}>
                      <Text style={styles.expiryGreen}>⏱ Expires {item.expiryTime}</Text>
                      <TouchableOpacity style={styles.claimBtn}><Text style={styles.claimText}>Claim</Text></TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      )}

      {userRole === 'donor' && (
        <TouchableOpacity style={styles.fab} onPress={onPostDonation}>
          <Plus size={28} color={colors.accentForeground} />
        </TouchableOpacity>
      )}

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} role={userRole} />
    </View>
  )
}

function isExpiringSoon(expiryTime: string): boolean {
  try {
    const [h, m] = expiryTime.split(':').map(Number)
    const now = new Date()
    const expiry = new Date()
    expiry.setHours(h, m, 0, 0)
    return expiry.getTime() - now.getTime() < 2 * 60 * 60 * 1000
  } catch {
    return false
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 16,
    paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  greeting: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  orgName: { fontSize: 18, fontWeight: 'bold', color: colors.primaryForeground },
  bellBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginHorizontal: 16, marginTop: 12, height: 44,
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.foreground },
  locationBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 10, backgroundColor: colors.card,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  locationLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locationText: { fontSize: 13, color: colors.foreground },
  filterScroll: { maxHeight: 52 },
  filterContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterChip: {
    height: 36, paddingHorizontal: 16, borderRadius: 18,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { fontSize: 13, color: colors.mutedForeground },
  filterTextActive: { color: colors.primaryForeground },
  content: { flex: 1 },
  section: { paddingHorizontal: 16, paddingTop: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.foreground, marginBottom: 12 },
  urgentCard: {
    width: 180, backgroundColor: colors.card, borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  urgentImage: { width: '100%', height: 72, backgroundColor: '#fef3c7', borderRadius: 8, marginBottom: 10 },
  cardName: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  cardDonor: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  urgentBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  expiryRed: { fontSize: 12, color: colors.destructive, fontWeight: '500' },
  expiryGreen: { fontSize: 12, color: colors.accent, fontWeight: '500' },
  claimSmallBtn: { height: 28, paddingHorizontal: 12, backgroundColor: colors.primary, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  claimSmallText: { fontSize: 12, color: colors.primaryForeground, fontWeight: '500' },
  donationCard: {
    flexDirection: 'row', gap: 14, backgroundColor: colors.card, borderRadius: 12,
    padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  donationImage: { width: 76, height: 76, backgroundColor: '#d1fae5', borderRadius: 10 },
  donationInfo: { flex: 1 },
  badgeRow: { flexDirection: 'row', gap: 8, marginVertical: 6 },
  qtyBadge: { paddingHorizontal: 8, height: 24, backgroundColor: '#dbeafe', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 11, color: colors.secondary, fontWeight: '500' },
  vegBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, height: 24, borderRadius: 12 },
  vegDot: { width: 8, height: 8, borderRadius: 4 },
  vegText: { fontSize: 11, fontWeight: '500' },
  donationBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  claimBtn: { height: 32, paddingHorizontal: 16, backgroundColor: colors.primary, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  claimText: { fontSize: 13, color: colors.primaryForeground, fontWeight: '500' },
  fab: {
    position: 'absolute', bottom: 100, right: 20, width: 56, height: 56,
    backgroundColor: colors.accent, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6,
  },
})
