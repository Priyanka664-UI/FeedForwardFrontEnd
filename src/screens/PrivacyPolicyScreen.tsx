import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { colors } from '../theme/colors'

interface Props { onBack: () => void }

export function PrivacyPolicyScreen({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Policy</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.updated}>Last updated: January 2025</Text>

        {[
          {
            heading: '1. Information We Collect',
            body: 'We collect information you provide during registration including your name, email, phone number, organization, and city. We also collect activity data such as donations posted, claims made, and app usage patterns.',
          },
          {
            heading: '2. How We Use Your Information',
            body: 'Your information is used to operate the FeedForward platform, match donors with NGOs and volunteers, send notifications about donations and claims, and improve our services.',
          },
          {
            heading: '3. Data Sharing',
            body: 'We do not sell your personal data. Donor contact details are shared with claimants only after a claim is confirmed. We may share anonymized aggregate data for research purposes.',
          },
          {
            heading: '4. Data Security',
            body: 'We use industry-standard encryption (BCrypt for passwords, JWT for sessions) to protect your data. All API communication is secured over HTTPS.',
          },
          {
            heading: '5. Your Rights',
            body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting our support team through the app.',
          },
          {
            heading: '6. Location Data',
            body: 'Location access is used solely to display nearby donations on the map. We do not store or share your real-time location.',
          },
          {
            heading: '7. Contact Us',
            body: 'For privacy-related concerns, use the "Contact Support" option in the Profile tab or email us at privacy@feedforward.app.',
          },
        ].map(section => (
          <View key={section.heading} style={styles.section}>
            <Text style={styles.heading}>{section.heading}</Text>
            <Text style={styles.body}>{section.body}</Text>
          </View>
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
  content: { padding: 20, paddingBottom: 40 },
  updated: { fontSize: 12, color: colors.mutedForeground, marginBottom: 16 },
  section: { marginBottom: 20 },
  heading: { fontSize: 14, fontWeight: '700', color: colors.foreground, marginBottom: 6 },
  body: { fontSize: 13, color: colors.mutedForeground, lineHeight: 21 },
})
