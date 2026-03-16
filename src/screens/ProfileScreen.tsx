import React from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import {
  ChevronRight, LogOut, Edit2, Download, User, Settings,
  Shield, Bell, UtensilsCrossed, Package, HelpCircle,
  MessageCircle, AlertCircle, FileText,
} from 'lucide-react-native'
import { BottomTabBar } from '../components/BottomTabBar'
import { colors } from '../theme/colors'
import { UserProfile } from '../services/api'

const menuSections = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'My Profile', screen: 'my-profile' },
      { icon: Settings, label: 'Organization Details', screen: 'my-profile' },
      { icon: Shield, label: 'Change Password', screen: 'change-password' },
      { icon: Bell, label: 'Notification Preferences', screen: 'notifications', hasToggle: true },
    ],
  },
  {
    title: 'Activity',
    items: [
      { icon: UtensilsCrossed, label: 'Donation History', screen: 'donation-history' },
      { icon: Download, label: 'Impact Report', screen: 'impact-report', hasDownload: true },
      { icon: Package, label: 'Saved Donations', screen: 'donation-history' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: HelpCircle, label: 'Help & FAQ', screen: 'help-faq' },
      { icon: MessageCircle, label: 'Contact Support', screen: 'contact-support' },
      { icon: AlertCircle, label: 'Report an Issue', screen: 'report-issue' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { icon: Shield, label: 'Privacy Policy', screen: 'privacy-policy' },
      { icon: FileText, label: 'Terms of Service', screen: 'terms-of-service' },
    ],
  },
]

interface Props {
  onNavigate: (screen: string) => void
  onLogout: () => void
  activeTab: string
  user: UserProfile | null
  role?: 'donor' | 'ngo' | 'volunteer'
}

export function ProfileScreen({ onNavigate, onLogout, activeTab, user, role = 'ngo' }: Props) {
  const initials = user?.fullName
    ? user.fullName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  const roleLabel = user?.role === 'DONOR' ? 'Food Donor'
    : user?.role === 'NGO' ? 'NGO Partner'
    : user?.role === 'VOLUNTEER' ? 'Volunteer'
    : 'User'
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.editBtn}>
            <Edit2 size={12} color={colors.primaryForeground} />
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <Text style={styles.name}>{user?.fullName ?? ''}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{roleLabel}</Text>
            </View>
            {user?.city ? <Text style={styles.location}>📍 {user.city}</Text> : null}
          </View>
        </View>

        {/* Impact Summary */}
        <View style={styles.impactCard}>
          {[
            { emoji: '🍽️', value: String(user?.mealsSaved ?? 0), label: 'Meals Saved' },
            { emoji: '📦', value: String(user?.totalClaims ?? user?.totalDonations ?? 0), label: user?.role === 'DONOR' ? 'Donations' : 'Claims Made' },
            { emoji: '⭐', value: user?.rating ? user.rating.toFixed(1) : '0.0', label: 'Rating' },
          ].map((item, i) => (
            <React.Fragment key={item.label}>
              {i > 0 && <View style={styles.divider} />}
              <View style={styles.impactItem}>
                <Text style={styles.impactEmoji}>{item.emoji}</Text>
                <Text style={styles.impactValue}>{item.value}</Text>
                <Text style={styles.impactLabel}>{item.label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        {/* Menu Sections */}
        {menuSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title.toUpperCase()}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.menuItem, index < section.items.length - 1 && styles.menuItemBorder]}
                  onPress={() => item.screen && onNavigate(item.screen)}
                >
                  <item.icon size={20} color={colors.mutedForeground} />
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.hasDownload && <Download size={16} color={colors.mutedForeground} />}
                  {item.hasToggle && (
                    <View style={styles.toggle}>
                      <View style={styles.toggleThumb} />
                    </View>
                  )}
                  {!item.hasDownload && !item.hasToggle && (
                    <ChevronRight size={18} color={colors.mutedForeground} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <View style={styles.logoutWrapper}>
          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
            <LogOut size={20} color={colors.destructive} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>FeedForward v1.0.0</Text>
      </ScrollView>

      <BottomTabBar activeTab={activeTab} onNavigate={onNavigate} role={role} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 32,
    paddingHorizontal: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  editBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-end',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 16,
    paddingHorizontal: 12, paddingVertical: 4,
  },
  editText: { fontSize: 12, color: colors.primaryForeground },
  avatarWrapper: { alignItems: 'center', marginTop: 8 },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 2,
    borderColor: colors.primaryForeground, alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  avatarText: { fontSize: 24, fontWeight: 'bold', color: colors.primaryForeground },
  name: { fontSize: 20, fontWeight: 'bold', color: colors.primaryForeground },
  roleBadge: {
    marginTop: 8, paddingHorizontal: 12, paddingVertical: 3,
    backgroundColor: colors.accent, borderRadius: 12,
  },
  roleText: { fontSize: 12, fontWeight: '500', color: colors.accentForeground },
  location: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 8 },
  impactCard: {
    backgroundColor: colors.card, marginHorizontal: 16, marginTop: -20,
    borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-around',
    borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 4,
  },
  impactItem: { alignItems: 'center' },
  impactEmoji: { fontSize: 22, marginBottom: 4 },
  impactValue: { fontSize: 18, fontWeight: 'bold', color: colors.foreground },
  impactLabel: { fontSize: 10, color: colors.mutedForeground, marginTop: 2 },
  divider: { width: 1, backgroundColor: colors.border },
  section: { marginTop: 16, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 11, fontWeight: '600', color: colors.mutedForeground, letterSpacing: 0.5, marginBottom: 8, paddingHorizontal: 4 },
  menuCard: {
    backgroundColor: colors.card, borderRadius: 12,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 14,
  },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuLabel: { flex: 1, fontSize: 14, color: colors.foreground },
  toggle: {
    width: 40, height: 24, backgroundColor: colors.primary,
    borderRadius: 12, padding: 2, justifyContent: 'center', alignItems: 'flex-end',
  },
  toggleThumb: { width: 20, height: 20, backgroundColor: '#fff', borderRadius: 10 },
  logoutWrapper: { paddingHorizontal: 16, marginTop: 16 },
  logoutBtn: {
    height: 48, borderWidth: 1, borderColor: colors.destructive, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  logoutText: { fontSize: 14, fontWeight: '600', color: colors.destructive },
  version: { textAlign: 'center', fontSize: 11, color: colors.mutedForeground, marginTop: 16, marginBottom: 8 },
})
