import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native'
import { ArrowLeft, CheckCircle } from 'lucide-react-native'
import { colors } from '../theme/colors'
import { submitSupportTicket, UserProfile } from '../services/api'

interface Props {
  onBack: () => void
  user: UserProfile | null
}

const subjects = ['General Inquiry', 'Account Issue', 'Donation Problem', 'Technical Bug', 'Other']

export function ContactSupportScreen({ onBack, user }: Props) {
  const [subject, setSubject] = useState(subjects[0])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async () => {
    if (!message.trim()) return Alert.alert('Error', 'Please enter a message')
    if (!user) return
    setLoading(true)
    try {
      await submitSupportTicket({ userId: user.userId, subject, message, type: 'CONTACT' })
      setSent(true)
      setTimeout(() => onBack(), 2500)
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to submit')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <View style={styles.successContainer}>
        <CheckCircle size={64} color={colors.primary} />
        <Text style={styles.successTitle}>Message Sent!</Text>
        <Text style={styles.successSub}>We've received your message and will get back to you soon.</Text>
        <Text style={styles.successRedirect}>Redirecting to profile...</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Contact Support</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Subject</Text>
        <View style={styles.chips}>
          {subjects.map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, subject === s && styles.chipActive]}
              onPress={() => setSubject(s)}
            >
              <Text style={[styles.chipText, subject === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Message</Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={6}
          value={message}
          onChangeText={setMessage}
          placeholder="Describe your issue or question..."
          placeholderTextColor={colors.mutedForeground}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Send Message</Text>}
        </TouchableOpacity>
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
  content: { padding: 16 },
  label: { fontSize: 13, fontWeight: '600', color: colors.foreground, marginTop: 16, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12, color: colors.foreground },
  chipTextActive: { color: colors.primaryForeground, fontWeight: '600' },
  textarea: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 10,
    padding: 14, fontSize: 14, color: colors.foreground,
    backgroundColor: colors.card, minHeight: 120,
  },
  btn: {
    marginTop: 24, height: 50, backgroundColor: colors.primary,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  btnText: { color: colors.primaryForeground, fontWeight: '700', fontSize: 15 },
  successContainer: {
    flex: 1, backgroundColor: colors.background,
    alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16,
  },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: colors.foreground },
  successSub: { fontSize: 14, color: colors.mutedForeground, textAlign: 'center', lineHeight: 22 },
  successRedirect: { fontSize: 12, color: colors.mutedForeground, marginTop: 8 },
})
