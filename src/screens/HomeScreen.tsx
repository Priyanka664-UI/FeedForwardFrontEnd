import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { Bell, Search, SlidersHorizontal, MapPin, Plus } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg 🥗' },
  { id: 'nonveg', label: 'Non-Veg 🍗' },
  { id: 'expiring', label: 'Expiring Soon ⏰' },
  { id: 'nearby', label: '< 2 km' },
]

const urgentDonations = [
  { id: 1, name: 'Paneer Curry', donor: 'Taj Hotel', distance: '1.2 km', quantity: '15 servings', isVeg: true, expiresIn: '45m' },
  { id: 2, name: 'Biryani Mix', donor: 'Royal Kitchen', distance: '0.8 km', quantity: '20 servings', isVeg: false, expiresIn: '1h 15m' },
]

const donations = [
  { id: 1, name: 'Mixed Vegetable Rice', donor: 'Green Leaf Restaurant', distance: '0.5 km', quantity: '25 servings', isVeg: true, expiresIn: '4h 30m' },
  { id: 2, name: 'Chicken Curry', donor: 'Spice Garden', distance: '1.8 km', quantity: '12 servings', isVeg: false, expiresIn: '3h 20m' },
  { id: 3, name: 'Dal Makhani', donor: 'Hotel Paradise', distance: '2.1 km', quantity: '30 servings', isVeg: true, expiresIn: '5h 15m' },
  { id: 4, name: 'Fresh Salad Bowl', donor: 'Healthy Bites Cafe', distance: '0.9 km', quantity: '8 servings', isVeg: true, expiresIn: '2h 45m' },
]

interface Props {
  onNavigate: (screen: string) => void
  onPostDonation: () => void
  onNotifications: () => void
  activeTab: string
  userRole?: 'donor' | 'ngo' | 'volunteer'
}

export function HomeScreen({ onNavigate, onPostDonation, onNotifications, activeTab, userRole = 'ngo' }: Props) {
  const [activeFilter, setActiveFilter] = useState('all')

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning, 🌿</Text>
          <Text style={styles.orgName}>Hope Foundation</Text>
        </View>
        <TouchableOpacity onPress={onNotifications} style={styles.bellBtn}>
          <Bell size={24} color={colors.primaryForeground} />
          <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Search size={20} color={colors.mutedForeground} />
        <TextInput style={styles.searchInput} placeholder="Search food donations..." placeholderTextColor={colors.mutedForeground} />
        <SlidersHorizontal size={20} color={colors.mutedForeground} />
      </View>

      {/* Location */}
      <View style={styles.locationBar}>
        <View style={styles.locationLeft}>
          <MapPin size={16} color={colors.primary} />
          <Text style={styles.locationText}>Donations near <Text style={{ fontWeight: '600' }}>Pune, MH</Text></Text>
        </View>
        <TouchableOpacity><Text style={styles.changeText}>Change</Text></TouchableOpacity>
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {filters.map((f) => (
          <TouchableOpacity key={f.id} style={[styles.filterChip, activeFilter === f.id && styles.filterChipActive]} onPress={() => setActiveFilter(f.id)}>
            <Text style={[styles.filterText, activeFilter === f.id && styles.filterTextActive]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Urgent */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Expiring Soon</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {urgentDonations.map((item) => (
              <View key={item.id} style={styles.urgentCard}>
                <View style={styles.urgentImage} />
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardDonor}>{item.donor}</Text>
                <View style={styles.urgentBottom}>
                  <Text style={styles.expiryRed}>⏱ {item.expiresIn}</Text>
                  <TouchableOpacity style={styles.claimSmallBtn}><Text style={styles.claimSmallText}>Claim</Text></TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Available */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Donations</Text>
          {donations.map((item) => (
            <View key={item.id} style={styles.donationCard}>
              <View style={styles.donationImage} />
              <View style={styles.donationInfo}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardDonor}>{item.donor} · 📍 {item.distance}</Text>
                <View style={styles.badgeRow}>
                  <View style={styles.qtyBadge}><Text style={styles.qtyText}>{item.quantity}</Text></View>
                  <View style={[styles.vegBadge, { backgroundColor: item.isVeg ? '#dcfce7' : '#fee2e2' }]}>
                    <View style={[styles.vegDot, { backgroundColor: item.isVeg ? colors.success : colors.destructive }]} />
                    <Text style={[styles.vegText, { color: item.isVeg ? colors.success : colors.destructive }]}>{item.isVeg ? 'Veg' : 'Non-Veg'}</Text>
                  </View>
                </View>
                <View style={styles.donationBottom}>
                  <Text style={styles.expiryGreen}>⏱ Expires in {item.expiresIn}</Text>
                  <TouchableOpacity style={styles.claimBtn}><Text style={styles.claimText}>Claim</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {userRole === 'donor' && (
        <TouchableOpacity style={styles.fab} onPress={onPostDonation}>
          <Plus size={28} color={colors.accentForeground} />
        </TouchableOpacity>
      )}

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} />
    </View>
  )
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
  badge: {
    position: 'absolute', top: 2, right: 2, width: 18, height: 18,
    backgroundColor: colors.accent, borderRadius: 9, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: colors.accentForeground },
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
  changeText: { fontSize: 13, color: colors.accent },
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
    position: 'absolute', bottom: 80, right: 20, width: 56, height: 56,
    backgroundColor: colors.accent, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 6,
  },
})
