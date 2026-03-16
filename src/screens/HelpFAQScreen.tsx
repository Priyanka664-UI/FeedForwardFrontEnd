import React, { useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react-native'
import { colors } from '../theme/colors'

const faqs = [
  { q: 'How do I post a donation?', a: 'Go to the Home tab and tap "Post Donation". Fill in the food details, pickup location, and time.' },
  { q: 'How do I claim a donation?', a: 'Browse available donations on the Home or Map tab. Tap a listing and press "Claim Donation".' },
  { q: 'How do I track my claims?', a: 'Go to the Claims tab from the bottom navigation to see all your active and past claims.' },
  { q: 'What food types are accepted?', a: 'We accept Cooked Food, Raw Produce, Packaged Food, Beverages, and Bakery items.' },
  { q: 'How is my rating calculated?', a: 'Ratings are based on successful donations/claims and feedback from other users.' },
  { q: 'Can I cancel a claim?', a: 'Contact the donor directly using the phone number shown in your claim details.' },
  { q: 'How do I update my profile?', a: 'Tap "Edit Profile" at the top of the Profile tab to update your name, phone, organization, and city.' },
]

interface Props { onBack: () => void }

export function HelpFAQScreen({ onBack }: Props) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Help & FAQ</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {faqs.map((faq, i) => (
          <TouchableOpacity key={i} style={styles.card} onPress={() => setOpen(open === i ? null : i)} activeOpacity={0.8}>
            <View style={styles.row}>
              <Text style={styles.question}>{faq.q}</Text>
              {open === i ? <ChevronUp size={18} color={colors.mutedForeground} /> : <ChevronDown size={18} color={colors.mutedForeground} />}
            </View>
            {open === i && <Text style={styles.answer}>{faq.a}</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  content: { padding: 16, gap: 10 },
  card: {
    backgroundColor: colors.card, borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: colors.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  question: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.foreground, paddingRight: 8 },
  answer: { fontSize: 13, color: colors.mutedForeground, marginTop: 10, lineHeight: 20 },
})
