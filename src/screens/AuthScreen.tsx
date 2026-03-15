import React, { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, ActivityIndicator } from 'react-native'
import { ArrowLeft, Eye, EyeOff, MapPin } from 'lucide-react-native'
import * as WebBrowser from 'expo-web-browser'
import * as AuthSession from 'expo-auth-session/providers/google'
import { colors } from '../theme/colors'
import { registerUser, loginUser, googleLogin, UserProfile } from '../services/api'

WebBrowser.maybeCompleteAuthSession()

// ─── Replace these with your Google Cloud OAuth Client IDs ───────────────────
const ANDROID_CLIENT_ID = '375997759626-kncqal2tehskisua200t6fov5huk6bbj.apps.googleusercontent.com'
const IOS_CLIENT_ID = '375997759626-f0vno3u9835aojc9ruh41t2ubsjv7kn5.apps.googleusercontent.com' // using web client ID until iOS client is created
const WEB_CLIENT_ID = '375997759626-f0vno3u9835aojc9ruh41t2ubsjv7kn5.apps.googleusercontent.com'
// ─────────────────────────────────────────────────────────────────────────────

type Role = 'donor' | 'ngo' | 'volunteer'

interface Props {
  initialMode?: 'login' | 'signup'
  onBack: () => void
  onSuccess: (user: UserProfile) => void
}

export function AuthScreen({ initialMode = 'signup', onBack, onSuccess }: Props) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode)
  const [role, setRole] = useState<Role>('donor')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '', organization: '', city: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const [request, response, promptAsync] = AuthSession.useAuthRequest({
    androidClientId: ANDROID_CLIENT_ID,
    iosClientId: IOS_CLIENT_ID,
    webClientId: WEB_CLIENT_ID,
  })

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response
      if (authentication?.accessToken) {
        handleGoogleToken(authentication.accessToken)
      }
    }
  }, [response])

  const handleGoogleToken = async (accessToken: string) => {
    setLoading(true)
    try {
      const info = await fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      }).then(r => r.json())
      const user = await googleLogin(info.email, info.name)
      onSuccess(user)
    } catch (e: any) {
      Alert.alert('Google Sign-In Failed', e.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {}
    if (mode === 'signup') {
      if (!form.fullName) newErrors.fullName = 'Name is required'
      if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm password'
      if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
      if (role === 'ngo' && !form.organization) newErrors.organization = 'Organization name is required'
    }
    if (!form.email) newErrors.email = 'Email is required'
    if (!form.password) newErrors.password = 'Password is required'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setLoading(true)
    try {
      let user: UserProfile
      if (mode === 'signup') {
        user = await registerUser({
          fullName: form.fullName, email: form.email, phone: form.phone,
          password: form.password, role: role.toUpperCase(),
          organization: form.organization, city: form.city,
        })
      } else {
        user = await loginUser(form.email, form.password)
      }
      onSuccess(user)
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const roles = [
    { id: 'donor' as Role, icon: '🍴', label: 'Donor' },
    { id: 'ngo' as Role, icon: '🤝', label: 'NGO' },
    { id: 'volunteer' as Role, icon: '🚴', label: 'Volunteer' },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={24} color={colors.primaryForeground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{mode === 'signup' ? 'Create Account' : 'Welcome Back 👋'}</Text>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {mode === 'signup' && (
          <View style={styles.roleRow}>
            {roles.map((r) => (
              <TouchableOpacity
                key={r.id}
                style={[styles.roleBtn, role === r.id && styles.roleBtnActive]}
                onPress={() => setRole(r.id)}
              >
                <Text style={[styles.roleBtnText, role === r.id && styles.roleBtnTextActive]}>
                  {r.icon} {r.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {mode === 'signup' && <InputField label="Full Name" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} placeholder="Enter your full name" error={errors.fullName} />}
        <InputField label="Email Address" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="Enter your email" keyboardType="email-address" error={errors.email} />
        {mode === 'signup' && <InputField label="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="Enter phone number" keyboardType="phone-pad" />}

        <InputField
          label="Password" value={form.password} onChange={(v) => setForm({ ...form, password: v })}
          placeholder="Enter password" secureTextEntry={!showPassword} error={errors.password}
          suffix={<TouchableOpacity onPress={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={20} color={colors.mutedForeground} /> : <Eye size={20} color={colors.mutedForeground} />}</TouchableOpacity>}
        />

        {mode === 'signup' && (
          <InputField
            label="Confirm Password" value={form.confirmPassword} onChange={(v) => setForm({ ...form, confirmPassword: v })}
            placeholder="Confirm your password" secureTextEntry={!showConfirm} error={errors.confirmPassword}
            suffix={<TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>{showConfirm ? <EyeOff size={20} color={colors.mutedForeground} /> : <Eye size={20} color={colors.mutedForeground} />}</TouchableOpacity>}
          />
        )}

        {mode === 'signup' && role === 'ngo' && <InputField label="Organization Name" value={form.organization} onChange={(v) => setForm({ ...form, organization: v })} placeholder="Enter organization name" error={errors.organization} />}
        {mode === 'signup' && (
          <InputField
            label="City / Location" value={form.city} onChange={(v) => setForm({ ...form, city: v })}
            placeholder="Enter your city"
            prefix={<MapPin size={20} color={colors.mutedForeground} />}
          />
        )}

        {mode === 'login' && (
          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color={colors.primaryForeground} /> : <Text style={styles.submitText}>{mode === 'signup' ? 'Create Account' : 'Login'}</Text>}
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity style={styles.googleBtn} onPress={() => promptAsync({ useProxy: true })} disabled={!request || loading}>
          <Text style={styles.googleText}>🔵 Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')} style={styles.switchBtn}>
          <Text style={styles.switchText}>
            {mode === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
            <Text style={{ color: colors.accent, fontWeight: '600' }}>{mode === 'signup' ? 'Log in' : 'Sign up'}</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

interface InputFieldProps {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  secureTextEntry?: boolean
  keyboardType?: any
  error?: string
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}

function InputField({ label, value, onChange, placeholder, secureTextEntry, keyboardType, error, prefix, suffix }: InputFieldProps) {
  return (
    <View style={inputStyles.wrapper}>
      <Text style={inputStyles.label}>{label}</Text>
      <View style={[inputStyles.row, error ? inputStyles.rowError : null]}>
        {prefix && <View style={inputStyles.prefix}>{prefix}</View>}
        <TextInput
          style={inputStyles.input}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {suffix && <View style={inputStyles.suffix}>{suffix}</View>}
      </View>
      {error && <Text style={inputStyles.error}>{error}</Text>}
    </View>
  )
}

const inputStyles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', color: colors.foreground, marginBottom: 6 },
  row: {
    flexDirection: 'row', alignItems: 'center', height: 48,
    paddingHorizontal: 16, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, borderRadius: 10,
  },
  rowError: { borderColor: colors.destructive },
  input: { flex: 1, fontSize: 14, color: colors.foreground },
  prefix: { marginRight: 10 },
  suffix: { marginLeft: 10 },
  error: { fontSize: 12, color: colors.destructive, marginTop: 4 },
})

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 24,
    paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 16,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: colors.primaryForeground },
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  roleRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  roleBtn: {
    flex: 1, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  roleBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  roleBtnText: { fontSize: 13, fontWeight: '500', color: colors.mutedForeground },
  roleBtnTextActive: { color: colors.primaryForeground },
  forgotBtn: { alignItems: 'flex-end', marginBottom: 8 },
  forgotText: { fontSize: 14, color: colors.accent },
  submitBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: 26,
    alignItems: 'center', justifyContent: 'center', marginTop: 8,
  },
  submitText: { color: colors.primaryForeground, fontSize: 16, fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { fontSize: 14, color: colors.mutedForeground },
  googleBtn: {
    height: 52, backgroundColor: colors.card, borderRadius: 26, borderWidth: 1,
    borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  googleText: { fontSize: 14, fontWeight: '500', color: colors.foreground },
  switchBtn: { alignItems: 'center', marginVertical: 24 },
  switchText: { fontSize: 14, color: colors.mutedForeground },
})
