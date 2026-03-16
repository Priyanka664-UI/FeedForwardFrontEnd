import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { colors } from '../theme/colors'
import { submitSupportTicket, UserProfile } from '../services/api'

interface Props {
  onBack: () => void
  user: UserProfile | null
}

const issueTypes = ['App Crash', 'Wrong Information', 'Inappropriate Content', 'Payment Issue', 'Other']

export function ReportIssueScreen({ onBack, user }: Props) {
  const [issueType, setIssueType] = useState(issueTypes[0])
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!description.trim()) return Alert.alert('Error', 'Please describe the issue')
    if (!user) return
    setLoading(true)
    try {
      await submitSupportTicket({ userId: user.userId, subject: issueType, message: description, type: 'REPORT' })
      Alert.alert('Reported', 'Thank you for reporting. We\'ll investigate shortly.', [{ text: 'OK', onPress: onBack }])
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to submit report')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={22} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.title}>Report an Issue</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Issue Type</Text>
        <View style={styles.chips}>
          {issueTypes.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.chip, issueType === t && styles.chipActive]}
              onPress={() => setIssueType(t)}
            >
              <Text style={[styles.chipText, issueType === t && styles.chipTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={6}
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the issue in detail..."
          placeholderTextColor={colors.mutedForeground}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Submit Report</Text>}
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
  chipActive: { backgroundColor: colors.destructive, borderColor: colors.destructive },
  chipText: { fontSize: 12, color: colors.foreground },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  textarea: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 10,
    padding: 14, fontSize: 14, color: colors.foreground,
    backgroundColor: colors.card, minHeight: 120,
  },
  btn: {
    marginTop: 24, height: 50, backgroundColor: colors.destructive,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
})
