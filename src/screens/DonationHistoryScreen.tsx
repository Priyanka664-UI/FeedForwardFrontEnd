import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'
import { ArrowLeft, Package, UtensilsCrossed } from 'lucide-react-native'
import { colors } from '../theme/colors'
import { UserProfile, getMyDonations, getMyClaims, Donation, Claim } from '../services/api'

interface Props {
  onBack: () => void
  user: UserProfile | null
}

export function DonationHistoryScreen({ onBack, user }: Props) {
  const isDonor = user?.role === 'DONOR'
  const [items, setItems] = useState<(Donation | Claim)[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const fetch = isDonor
      ? getMyDonations(user.userId)
      : getMyClaims(user.userId)
    fetch.then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [user])

  const renderDonation = ({ item }: { item: Donation }) => (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <UtensilsCrossed size={20} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.foodName}</Text>
        <Text style={styles.sub}>{item.quantity} {item.unit} · {item.servings} servings</Text>
        <Text style={styles.sub}>{new Date(item.createdAt).toLocaleDateString()}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: item.status === 'CLAIMED' ? '#dcfce7' : '#fef9c3' }]}>
        <Text style={[styles.badgeText, { color: item.status === 'CLAIMED' ? '#16a34a' : '#ca8a04' }]}>{item.status}</Text>
      </View>
    </View>
  )

  const renderClaim = ({ item }: { item: Claim }) => (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Package size={20} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.foodName}</Text>
        <Text style={styles.sub}>From {item.donorOrganization}</Text>
        <Text style={styles.sub}>{new Date(item.claimedAt).toLocaleDateString()}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: item.status === 'COMPLETED' ? '#dcfce7' : '#fef9c3' }]}>
        <Text style={[styles.badgeText, { color: item.status === 'COMPLETED' ? '#16a34a' : '#ca8a04' }]}>{item.status}</Text>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>{isDonor ? 'Donation History' : 'Claim History'}</Text>
      </View>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : (
        <FlatList
          data={items as any[]}
          keyExtractor={i => String(i.id)}
          renderItem={isDonor ? renderDonation as any : renderClaim as any}
          contentContainerStyle={{ padding: 16, gap: 10 }}
          ListEmptyComponent={<Text style={styles.empty}>No history found</Text>}
        />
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
  card: {
    backgroundColor: colors.card, borderRadius: 12, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center',
  },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  sub: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  empty: { textAlign: 'center', color: colors.mutedForeground, marginTop: 40 },
})
