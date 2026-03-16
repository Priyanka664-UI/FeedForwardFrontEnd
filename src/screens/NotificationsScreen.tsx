import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native'
import { Trash2 } from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'
import { getNotifications, markAllNotificationsRead, deleteNotification, Notification, UserProfile } from '../services/api'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'donations', label: 'Donations' },
  { id: 'pickups', label: 'Pickups' },
  { id: 'alerts', label: 'Alerts' },
  { id: 'system', label: 'System' },
]

interface Props {
  onNavigate: (screen: string) => void
  activeTab: string
  user: UserProfile | null
  role?: 'donor' | 'ngo' | 'volunteer'
}

export function NotificationsScreen({ onNavigate, activeTab, user, role = 'ngo' }: Props) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.userId) loadNotifications()
  }, [user])

  const loadNotifications = async () => {
    try {
      const data = await getNotifications(user!.userId)
      setNotifications(data)
    } catch {
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  const getIconStyle = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'success': return { bg: colors.success, icon: '✓' }
      case 'warning': return { bg: colors.accent, icon: '⏰' }
      case 'danger': return { bg: colors.destructive, icon: '!' }
      case 'info': return { bg: '#3B82F6', icon: 'i' }
      default: return { bg: colors.muted, icon: '•' }
    }
  }

  const handleMarkAllRead = async () => {
    if (!user?.userId) return
    await markAllNotificationsRead(user.userId)
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })))
  }

  const handleDelete = async (id: number) => {
    await deleteNotification(id)
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const formatTime = (dateStr: string) => {
    if (!dateStr) return ''
    const diff = Date.now() - new Date(dateStr).getTime()
    const h = Math.floor(diff / 3600000)
    if (h < 1) return 'just now'
    if (h < 24) return `${h}h ago`
    return `${Math.floor(h / 24)}d ago`
  }

  const isToday = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    return d.getDate() === now.getDate() && d.getMonth() === now.getMonth()
  }

  const grouped = notifications.reduce((acc, n) => {
    const key = isToday(n.createdAt) ? 'Today' : 'Earlier'
    if (!acc[key]) acc[key] = []
    acc[key].push(n)
    return acc
  }, {} as Record<string, Notification[]>)

  const hasUnread = notifications.some(n => n.unread)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        {hasUnread && (
          <TouchableOpacity onPress={handleMarkAllRead}>
            <Text style={styles.markRead}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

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
        <ScrollView style={styles.list} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
          {notifications.length > 0 ? (
            Object.entries(grouped).map(([date, items]) => (
              <View key={date}>
                <View style={styles.dateLabel}>
                  <Text style={styles.dateLabelText}>{date.toUpperCase()}</Text>
                </View>
                {items.map((n) => {
                  const icon = getIconStyle(n.type)
                  return (
                    <View key={n.id} style={[styles.notifRow, n.unread && styles.notifUnread]}>
                      <View style={[styles.iconCircle, { backgroundColor: icon.bg }]}>
                        <Text style={styles.iconText}>{icon.icon}</Text>
                      </View>
                      <View style={styles.notifContent}>
                        <Text style={styles.notifTitle}>{n.title}</Text>
                        <Text style={styles.notifDesc} numberOfLines={2}>{n.description}</Text>
                      </View>
                      <View style={styles.notifRight}>
                        <Text style={styles.notifTime}>{formatTime(n.createdAt)}</Text>
                        {n.unread && <View style={styles.unreadDot} />}
                      </View>
                      <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(n.id)}>
                        <Trash2 size={16} color={colors.destructive} />
                      </TouchableOpacity>
                    </View>
                  )
                })}
              </View>
            ))
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🎉</Text>
              <Text style={styles.emptyTitle}>You're all caught up!</Text>
              <Text style={styles.emptySub}>No new notifications</Text>
            </View>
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
    paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: colors.foreground },
  markRead: { fontSize: 14, color: colors.accent },
  filterScroll: { maxHeight: 52, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  filterContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterChip: { height: 32, paddingHorizontal: 16, borderRadius: 16, backgroundColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
  filterChipActive: { backgroundColor: colors.primary },
  filterText: { fontSize: 13, color: colors.mutedForeground },
  filterTextActive: { color: colors.primaryForeground },
  list: { flex: 1 },
  dateLabel: { paddingHorizontal: 20, paddingVertical: 8, backgroundColor: 'rgba(243,244,246,0.8)' },
  dateLabelText: { fontSize: 11, fontWeight: '600', color: colors.mutedForeground, letterSpacing: 0.5 },
  notifRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.card,
  },
  notifUnread: { backgroundColor: 'rgba(34,197,94,0.05)' },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  iconText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  notifContent: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  notifDesc: { fontSize: 13, color: colors.mutedForeground, marginTop: 2, lineHeight: 18 },
  notifRight: { alignItems: 'flex-end', gap: 6, flexShrink: 0 },
  notifTime: { fontSize: 11, color: colors.mutedForeground },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#3B82F6' },
  deleteBtn: { padding: 4 },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  emptySub: { fontSize: 14, color: colors.mutedForeground },
})
