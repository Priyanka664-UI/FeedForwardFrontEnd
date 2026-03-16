import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { colors } from '../theme/colors'

interface Props { onBack: () => void }

export function TermsOfServiceScreen({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Terms of Service</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.updated}>Last updated: January 2025</Text>

        {[
          {
            heading: '1. Acceptance of Terms',
            body: 'By using FeedForward, you agree to these Terms of Service. If you do not agree, please do not use the app.',
          },
          {
            heading: '2. Eligibility',
            body: 'You must be at least 18 years old to use FeedForward. Organizations registering as NGOs must be legally registered entities.',
          },
          {
            heading: '3. User Responsibilities',
            body: 'Donors are responsible for ensuring food is safe for consumption and accurately described. NGOs and volunteers must honor confirmed claims and handle food responsibly.',
          },
          {
            heading: '4. Food Safety',
            body: 'FeedForward does not guarantee the quality or safety of donated food. Donors must comply with local food safety regulations. We are not liable for any illness or harm resulting from donated food.',
          },
          {
            heading: '5. Prohibited Conduct',
            body: 'You may not post false or misleading donation listings, use the platform for commercial resale of donated food, harass other users, or attempt to circumvent the platform\'s security.',
          },
          {
            heading: '6. Account Termination',
            body: 'We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or misuse the platform.',
          },
          {
            heading: '7. Limitation of Liability',
            body: 'FeedForward is provided "as is". We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform.',
          },
          {
            heading: '8. Changes to Terms',
            body: 'We may update these terms at any time. Continued use of the app after changes constitutes acceptance of the new terms.',
          },
          {
            heading: '9. Contact',
            body: 'For questions about these terms, contact us via the "Contact Support" option in the Profile tab.',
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
