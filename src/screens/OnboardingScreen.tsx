import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { ChevronRight } from 'lucide-react-native'
import { colors } from '../theme/colors'

const slides = [
  { icons: '🍱🍛🥘', headline: 'Surplus Food?', subtext: 'Restaurants and hotels can list leftover food for donation in seconds.' },
  { icons: '🤝📦🏢', headline: 'NGOs Find Food Fast', subtext: 'Browse nearby donations, claim them, and schedule pickups — all in one place.' },
  { icons: '❤️🍽️👨‍👩‍👧', headline: 'Together We End Hunger', subtext: 'Every donation saved is a meal served. Join thousands making a difference.' },
]

interface Props {
  onComplete: () => void
  onLogin: () => void
}

export function OnboardingScreen({ onComplete, onLogin }: Props) {
  const [current, setCurrent] = useState(0)

  const handleNext = () => {
    if (current < slides.length - 1) setCurrent(current + 1)
    else onComplete()
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipBtn} onPress={onComplete}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.slideContent}>
        <Text style={styles.icons}>{slides[current].icons}</Text>
        <Text style={styles.headline}>{slides[current].headline}</Text>
        <Text style={styles.subtext}>{slides[current].subtext}</Text>
      </View>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === current ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>

        {current === slides.length - 1 ? (
          <View style={styles.finalButtons}>
            <TouchableOpacity style={styles.getStartedBtn} onPress={onComplete}>
              <Text style={styles.getStartedText}>Get Started</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onLogin}>
              <Text style={styles.loginText}>Already have an account? <Text style={{ color: colors.accent, fontWeight: '600' }}>Log in</Text></Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.navRow}>
            <TouchableOpacity onPress={onComplete}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
              <Text style={styles.nextText}>Next</Text>
              <ChevronRight size={16} color={colors.primaryForeground} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  skipBtn: { position: 'absolute', top: 52, right: 20, zIndex: 10 },
  skipText: { color: colors.mutedForeground, fontSize: 14 },
  slideContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  icons: { fontSize: 64, marginBottom: 32 },
  headline: { fontSize: 26, fontWeight: 'bold', color: colors.foreground, textAlign: 'center', marginBottom: 16 },
  subtext: { fontSize: 15, color: colors.mutedForeground, textAlign: 'center', lineHeight: 22 },
  bottom: { paddingBottom: 48, paddingHorizontal: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 32 },
  dot: { height: 8, borderRadius: 4 },
  dotActive: { width: 24, backgroundColor: colors.primary },
  dotInactive: { width: 8, backgroundColor: colors.border },
  finalButtons: { gap: 16 },
  getStartedBtn: {
    height: 52, backgroundColor: colors.accent, borderRadius: 26,
    alignItems: 'center', justifyContent: 'center',
  },
  getStartedText: { color: colors.accentForeground, fontSize: 16, fontWeight: '600' },
  loginText: { textAlign: 'center', fontSize: 14, color: colors.mutedForeground },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nextBtn: {
    height: 48, paddingHorizontal: 32, backgroundColor: colors.primary,
    borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  nextText: { color: colors.primaryForeground, fontSize: 14, fontWeight: '600' },
})
