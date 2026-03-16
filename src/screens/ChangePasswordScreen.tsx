import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native'
import { colors } from '../theme/colors'
import { changePassword, UserProfile } from '../services/api'

interface Props {
  onBack: () => void
  user: UserProfile | null
}

export function ChangePasswordScreen({ onBack, user }: Props) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNext, setShowNext] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!current || !next || !confirm) return Alert.alert('Error', 'All fields are required')
    if (next !== confirm) return Alert.alert('Error', 'New passwords do not match')
    if (next.length < 6) return Alert.alert('Error', 'Password must be at least 6 characters')
    if (!user) return
    setLoading(true)
    try {
      await changePassword(user.userId, current, next)
      Alert.alert('Success', 'Password changed successfully', [{ text: 'OK', onPress: onBack }])
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to change password')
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
        <Text style={styles.title}>Change Password</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Current Password</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            secureTextEntry={!showCurrent}
            value={current}
            onChangeText={setCurrent}
            placeholder="Enter current password"
            placeholderTextColor={colors.mutedForeground}
          />
          <TouchableOpacity onPress={() => setShowCurrent(v => !v)}>
            {showCurrent ? <EyeOff size={18} color={colors.mutedForeground} /> : <Eye size={18} color={colors.mutedForeground} />}
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>New Password</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            secureTextEntry={!showNext}
            value={next}
            onChangeText={setNext}
            placeholder="Enter new password"
            placeholderTextColor={colors.mutedForeground}
          />
          <TouchableOpacity onPress={() => setShowNext(v => !v)}>
            {showNext ? <EyeOff size={18} color={colors.mutedForeground} /> : <Eye size={18} color={colors.mutedForeground} />}
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Confirm New Password</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            secureTextEntry={!showNext}
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Confirm new password"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Update Password</Text>}
        </TouchableOpacity>
      </View>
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
  form: { padding: 20, gap: 8 },
  label: { fontSize: 13, fontWeight: '600', color: colors.foreground, marginTop: 12 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: colors.border, borderRadius: 10,
    paddingHorizontal: 14, backgroundColor: colors.card,
  },
  input: { flex: 1, height: 48, fontSize: 14, color: colors.foreground },
  btn: {
    marginTop: 24, height: 50, backgroundColor: colors.primary,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  btnText: { color: colors.primaryForeground, fontWeight: '700', fontSize: 15 },
})
