import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Home, Map, ClipboardList, Bell, User } from 'lucide-react-native'
import { colors } from '../theme/colors'

const tabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'map', icon: Map, label: 'Map' },
  { id: 'claims', icon: ClipboardList, label: 'My Claims' },
  { id: 'notifications', icon: Bell, label: 'Alerts' },
  { id: 'profile', icon: User, label: 'Profile' },
]

interface Props {
  activeTab: string
  onNavigate: (screen: string) => void
}

export function BottomTabBar({ activeTab, onNavigate }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        return (
          <TouchableOpacity key={tab.id} style={styles.tab} onPress={() => onNavigate(tab.id)}>
            <tab.icon size={20} color={active ? colors.primary : colors.mutedForeground} />
            <Text style={[styles.label, { color: active ? colors.primary : colors.mutedForeground }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: 64,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  tab: { alignItems: 'center', gap: 2, paddingVertical: 8, paddingHorizontal: 12 },
  label: { fontSize: 10, fontWeight: '500' },
})
