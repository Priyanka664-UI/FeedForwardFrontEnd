import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import { Home, Map, ClipboardList, Bell, User, PlusCircle } from 'lucide-react-native'
import { colors } from '../theme/colors'

const { width } = Dimensions.get('window')

const ngoVolunteerTabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'map', icon: Map, label: 'Map' },
  { id: 'claims', icon: ClipboardList, label: 'Claims' },
  { id: 'notifications', icon: Bell, label: 'Alerts' },
  { id: 'profile', icon: User, label: 'Profile' },
]

const donorTabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'post-donation', icon: PlusCircle, label: 'Donate' },
  { id: 'map', icon: Map, label: 'Map' },
  { id: 'notifications', icon: Bell, label: 'Alerts' },
  { id: 'profile', icon: User, label: 'Profile' },
]

interface Props {
  activeTab: string
  onNavigate: (screen: string) => void
  role?: 'donor' | 'ngo' | 'volunteer'
}

export function BottomTabBar({ activeTab, onNavigate, role = 'ngo' }: Props) {
  const tabs = role === 'donor' ? donorTabs : ngoVolunteerTabs

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          const active = activeTab === tab.id
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabBtn}
              onPress={() => onNavigate(tab.id)}
              activeOpacity={0.8}
            >
              {active ? (
                <View style={styles.activeCircle}>
                  <tab.icon size={22} color={colors.primaryForeground} />
                </View>
              ) : (
                <View style={styles.inactiveTab}>
                  <tab.icon size={20} color={colors.mutedForeground} />
                  <Text style={styles.label}>{tab.label}</Text>
                </View>
              )}
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const BAR_HEIGHT = 64
const CIRCLE_SIZE = 54

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  bar: {
    width: width - 32,
    height: BAR_HEIGHT,
    backgroundColor: colors.card,
    borderRadius: BAR_HEIGHT / 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: BAR_HEIGHT + CIRCLE_SIZE / 2,
    marginTop: -(CIRCLE_SIZE / 2),
  },
  activeCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
    borderWidth: 3,
    borderColor: colors.card,
  },
  inactiveTab: {
    alignItems: 'center',
    gap: 3,
    marginTop: CIRCLE_SIZE / 2,
  },
  label: {
    fontSize: 9,
    fontWeight: '600',
    color: colors.mutedForeground,
  },
})
