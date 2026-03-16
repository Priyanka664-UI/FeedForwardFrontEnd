import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native'
import { MapPin, List, X, Navigation } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'

const markers = [
  { id: 1, type: 'available', food: 'Paneer Rice', donor: 'Green Kitchen', distance: '0.5 km', quantity: '15 servings', expiry: '3h', top: '25%', left: '20%' },
  { id: 2, type: 'expiring', food: 'Biryani Mix', donor: 'Taj Hotel', distance: '1.2 km', quantity: '25 servings', expiry: '45m', top: '40%', left: '55%' },
  { id: 3, type: 'claimed', food: 'Dal Makhani', donor: 'Spice Garden', distance: '0.8 km', quantity: '10 servings', expiry: '2h', top: '60%', left: '35%' },
  { id: 4, type: 'available', food: 'Mixed Salad', donor: 'Fresh Bites', distance: '1.5 km', quantity: '8 servings', expiry: '4h', top: '30%', left: '70%' },
  { id: 5, type: 'expiring', food: 'Roti & Sabzi', donor: 'Hotel Sunrise', distance: '0.9 km', quantity: '20 servings', expiry: '1h 15m', top: '70%', left: '65%' },
]

interface Props {
  onNavigate: (screen: string) => void
  onClaimDonation?: () => void
  activeTab: string
  role?: 'donor' | 'ngo' | 'volunteer'
}

export function MapViewScreen({ onNavigate, onClaimDonation, activeTab, role = 'ngo' }: Props) {
  const [selected, setSelected] = useState<typeof markers[0] | null>(null)

  const getMarkerColor = (type: string) => {
    if (type === 'available') return colors.primary
    if (type === 'expiring') return colors.accent
    return '#9CA3AF'
  }

  const getMarkerEmoji = (type: string) => {
    if (type === 'available') return '🍽️'
    if (type === 'expiring') return '⏰'
    return '✓'
  }

  const available = markers.filter((m) => m.type !== 'claimed').length

  return (
    <View style={styles.container}>
      {/* Mock Map */}
      <View style={styles.map}>
        <View style={styles.mapBg} />

        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <MapPin size={18} color={colors.primary} />
            <Text style={styles.topBarText}>Donations near you</Text>
          </View>
          <TouchableOpacity style={styles.listViewBtn}>
            <List size={16} color={colors.primary} />
            <Text style={styles.listViewText}>List View</Text>
          </TouchableOpacity>
        </View>

        {/* Markers */}
        {markers.map((m) => (
          <TouchableOpacity
            key={m.id}
            style={[styles.marker, { top: m.top as any, left: m.left as any }]}
            onPress={() => setSelected(m)}
          >
            <View style={[styles.markerCircle, { backgroundColor: getMarkerColor(m.type) }]}>
              <Text style={styles.markerEmoji}>{getMarkerEmoji(m.type)}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* My location */}
        <View style={styles.myLocation}>
          <View style={styles.myLocationDot} />
        </View>

        {/* Pill */}
        <View style={styles.pill}>
          <Text style={styles.pillText}>{available} donations within 5 km</Text>
        </View>
      </View>

      {/* Bottom Sheet Modal */}
      <Modal visible={!!selected} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setSelected(null)}>
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
              <X size={20} color={colors.mutedForeground} />
            </TouchableOpacity>

            {selected && (
              <>
                <View style={styles.sheetContent}>
                  <View style={styles.sheetImage} />
                  <View style={styles.sheetInfo}>
                    <Text style={styles.sheetFood}>{selected.food}</Text>
                    <Text style={styles.sheetDonor}>by {selected.donor}</Text>
                  </View>
                </View>

                <View style={styles.sheetMeta}>
                  <View style={styles.qtyBadge}><Text style={styles.qtyText}>{selected.quantity}</Text></View>
                  <Text style={styles.distanceText}>📍 {selected.distance}</Text>
                  <Text style={[styles.expiryText, { color: selected.type === 'expiring' ? colors.destructive : colors.accent }]}>
                    Expires in {selected.expiry}
                  </Text>
                </View>

                {selected.type !== 'claimed' ? (
                  <>
                    <TouchableOpacity
                      style={styles.claimBtn}
                      onPress={() => { setSelected(null); onClaimDonation?.() }}
                    >
                      <Text style={styles.claimBtnText}>Claim This Donation</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.detailsBtn}>
                      <Text style={styles.detailsBtnText}>View Details</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <View style={styles.claimedBox}>
                    <Text style={styles.claimedText}>Already Claimed</Text>
                  </View>
                )}
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} role={role} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  map: { flex: 1, position: 'relative' },
  mapBg: { ...StyleSheet.absoluteFillObject, backgroundColor: '#ecfdf5' },
  topBar: {
    position: 'absolute', top: 52, left: 16, right: 16,
    backgroundColor: colors.card, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 4,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  topBarText: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  listViewBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1, borderColor: colors.primary, borderRadius: 16,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  listViewText: { fontSize: 12, color: colors.primary, fontWeight: '500' },
  marker: { position: 'absolute', transform: [{ translateX: -20 }, { translateY: -20 }] },
  markerCircle: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
  markerEmoji: { fontSize: 18 },
  myLocation: { position: 'absolute', top: '50%', left: '50%', transform: [{ translateX: -8 }, { translateY: -8 }] },
  myLocationDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#3B82F6', borderWidth: 2, borderColor: '#fff' },
  pill: {
    position: 'absolute', bottom: 80, alignSelf: 'center',
    backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
  },
  pillText: { fontSize: 13, fontWeight: '500', color: colors.primaryForeground },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.2)' },
  sheet: {
    backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 20, paddingBottom: 80, paddingTop: 8,
  },
  sheetHandle: { width: 40, height: 4, backgroundColor: colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  closeBtn: { position: 'absolute', top: 16, right: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  sheetContent: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  sheetImage: { width: 72, height: 72, backgroundColor: '#d1fae5', borderRadius: 12 },
  sheetInfo: { flex: 1 },
  sheetFood: { fontSize: 18, fontWeight: 'bold', color: colors.foreground },
  sheetDonor: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },
  sheetMeta: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  qtyBadge: { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#dbeafe', borderRadius: 12 },
  qtyText: { fontSize: 12, color: colors.secondary, fontWeight: '500' },
  distanceText: { fontSize: 12, color: colors.mutedForeground },
  expiryText: { fontSize: 12, fontWeight: '500' },
  claimBtn: { height: 48, backgroundColor: colors.primary, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  claimBtnText: { fontSize: 14, fontWeight: 'bold', color: colors.primaryForeground },
  detailsBtn: { height: 40, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  detailsBtnText: { fontSize: 14, color: colors.primary, fontWeight: '500' },
  claimedBox: { height: 48, backgroundColor: colors.muted, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  claimedText: { fontSize: 14, fontWeight: 'bold', color: colors.mutedForeground },
})
