import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { ArrowLeft, MapPin, Camera, X, Plus, Minus } from 'lucide-react-native'
import { colors } from '../theme/colors'

interface Props {
  onBack: () => void
  onSuccess: () => void
}

export function PostDonationScreen({ onBack, onSuccess }: Props) {
  const [foodName, setFoodName] = useState('')
  const [foodType, setFoodType] = useState<'veg' | 'nonveg'>('veg')
  const [quantity, setQuantity] = useState('')
  const [unit, setUnit] = useState<'kg' | 'servings'>('servings')
  const [specialNotes, setSpecialNotes] = useState('')
  const [pickupAddress, setPickupAddress] = useState('')
  const [image, setImage] = useState(false)
  const [servings, setServings] = useState(10)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={24} color={colors.primaryForeground} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Post Donation</Text>
          <Text style={styles.headerSub}>Help someone today</Text>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Food Details */}
        <Text style={styles.sectionLabel}>FOOD DETAILS</Text>

        <TextInput
          style={styles.input}
          value={foodName}
          onChangeText={setFoodName}
          placeholder="e.g. Biryani, Bread Rolls..."
          placeholderTextColor={colors.mutedForeground}
        />

        <View style={styles.toggleRow}>
          <TouchableOpacity style={[styles.toggleBtn, foodType === 'veg' && styles.toggleVeg]} onPress={() => setFoodType('veg')}>
            <Text style={[styles.toggleText, foodType === 'veg' && { color: '#fff' }]}>Vegetarian</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.toggleBtn, foodType === 'nonveg' && styles.toggleNonVeg]} onPress={() => setFoodType('nonveg')}>
            <Text style={[styles.toggleText, foodType === 'nonveg' && { color: '#fff' }]}>Non-Vegetarian</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.qtyRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            value={quantity}
            onChangeText={setQuantity}
            placeholder="Quantity"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="numeric"
          />
          <View style={styles.unitToggle}>
            <TouchableOpacity style={[styles.unitBtn, unit === 'kg' && styles.unitBtnActive]} onPress={() => setUnit('kg')}>
              <Text style={[styles.unitText, unit === 'kg' && { color: '#fff' }]}>kg</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.unitBtn, unit === 'servings' && styles.unitBtnActive]} onPress={() => setUnit('servings')}>
              <Text style={[styles.unitText, unit === 'servings' && { color: '#fff' }]}>servings</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={[styles.input, styles.textarea]}
          value={specialNotes}
          onChangeText={setSpecialNotes}
          placeholder="Special notes (optional)"
          placeholderTextColor={colors.mutedForeground}
          multiline
          numberOfLines={3}
        />

        {/* Pickup Info */}
        <Text style={styles.sectionLabel}>PICKUP INFO</Text>

        <View style={styles.inputWithIcon}>
          <MapPin size={20} color={colors.primary} />
          <TextInput
            style={styles.iconInput}
            value={pickupAddress}
            onChangeText={setPickupAddress}
            placeholder="Pickup Address"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>

        {/* Food Image */}
        <Text style={styles.sectionLabel}>FOOD IMAGE</Text>

        {!image ? (
          <TouchableOpacity style={styles.imagePicker} onPress={() => setImage(true)}>
            <Camera size={36} color={colors.mutedForeground} />
            <Text style={styles.imagePickerText}>Tap to add photo</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.imagePreview}>
            <TouchableOpacity style={styles.removeImage} onPress={() => setImage(false)}>
              <X size={20} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        )}

        {/* Servings */}
        <Text style={styles.sectionLabel}>ESTIMATED SERVINGS</Text>
        <View style={styles.servingsRow}>
          <TouchableOpacity style={styles.servingBtn} onPress={() => setServings(Math.max(1, servings - 1))}>
            <Minus size={24} color={colors.foreground} />
          </TouchableOpacity>
          <View style={styles.servingCount}>
            <Text style={styles.servingNumber}>{servings}</Text>
            <Text style={styles.servingLabel}>people</Text>
          </View>
          <TouchableOpacity style={styles.servingBtn} onPress={() => setServings(servings + 1)}>
            <Plus size={24} color={colors.foreground} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitBtn} onPress={onSuccess}>
          <Text style={styles.submitText}>Post Donation</Text>
        </TouchableOpacity>
        <Text style={styles.footerNote}>This food will be visible to NGOs near you instantly.</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary, paddingTop: 52, paddingBottom: 16,
    paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 16,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.primaryForeground },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  sectionLabel: { fontSize: 11, fontWeight: '600', color: colors.primary, letterSpacing: 1, marginBottom: 12, marginTop: 8 },
  input: {
    height: 48, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 12, paddingHorizontal: 16, fontSize: 14, color: colors.foreground, marginBottom: 12,
  },
  textarea: { height: 80, paddingTop: 12, textAlignVertical: 'top' },
  toggleRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  toggleBtn: {
    flex: 1, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  toggleVeg: { backgroundColor: colors.success, borderColor: colors.success },
  toggleNonVeg: { backgroundColor: colors.destructive, borderColor: colors.destructive },
  toggleText: { fontSize: 14, fontWeight: '500', color: colors.mutedForeground },
  qtyRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  unitToggle: {
    flexDirection: 'row', backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, borderRadius: 12, overflow: 'hidden',
  },
  unitBtn: { width: 64, height: 48, alignItems: 'center', justifyContent: 'center' },
  unitBtnActive: { backgroundColor: colors.primary },
  unitText: { fontSize: 13, fontWeight: '500', color: colors.mutedForeground },
  inputWithIcon: {
    flexDirection: 'row', alignItems: 'center', gap: 10, height: 48,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 12, paddingHorizontal: 16, marginBottom: 12,
  },
  iconInput: { flex: 1, fontSize: 14, color: colors.foreground },
  imagePicker: {
    height: 140, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.border,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.muted, marginBottom: 12,
  },
  imagePickerText: { fontSize: 14, color: colors.mutedForeground },
  imagePreview: {
    height: 140, backgroundColor: '#fef3c7', borderRadius: 12, marginBottom: 12,
    alignItems: 'flex-end', padding: 12,
  },
  removeImage: {
    width: 32, height: 32, backgroundColor: colors.card, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  servingsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24, marginBottom: 12 },
  servingBtn: {
    width: 56, height: 56, borderRadius: 28, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  servingCount: { width: 80, alignItems: 'center' },
  servingNumber: { fontSize: 40, fontWeight: 'bold', color: colors.foreground },
  servingLabel: { fontSize: 12, color: colors.mutedForeground },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border,
    padding: 20,
  },
  submitBtn: {
    height: 52, backgroundColor: colors.accent, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  submitText: { fontSize: 16, fontWeight: 'bold', color: colors.accentForeground },
  footerNote: { textAlign: 'center', fontSize: 12, color: colors.mutedForeground, marginTop: 10 },
})
