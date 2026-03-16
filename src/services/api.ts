import AsyncStorage from '@react-native-async-storage/async-storage'

const BASE_URL = 'http://10.40.52.47:8081/api'
const TOKEN_KEY = 'jwt_token'

export async function saveToken(token: string): Promise<void> {
  await AsyncStorage.setItem(TOKEN_KEY, token)
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY)
}

export async function clearToken(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY)
}

async function authHeaders(): Promise<Record<string, string>> {
  const token = await getToken()
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export interface UserProfile {
  userId: number
  fullName: string
  email: string
  phone: string
  role: string
  organization: string
  city: string
  mealsSaved: number
  totalDonations: number
  totalClaims: number
  rating: number
  token: string
}

export interface Donation {
  id: number
  donorId: number
  donorName: string
  donorOrganization: string
  foodName: string
  foodType: string
  quantity: number
  unit: string
  servings: number
  specialNotes: string
  pickupAddress: string
  latitude: number
  longitude: number
  pickupDate: string
  pickupTime: string
  expiryTime: string
  imageUrl: string
  status: string
  createdAt: string
}

export interface Claim {
  id: number
  referenceNumber: string
  foodName: string
  donorName: string
  donorOrganization: string
  pickupAddress: string
  pickupTime: string
  donorPhone: string
  status: string
  servings: number
  claimedAt: string
}

export interface Notification {
  id: number
  title: string
  description: string
  type: string
  unread: boolean
  createdAt: string
}

export async function registerUser(data: {
  fullName: string; email: string; phone: string; password: string
  role: string; organization: string; city: string
}): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  const user: UserProfile = await res.json()
  if (user.token) await saveToken(user.token)
  return user
}

export async function loginUser(email: string, password: string): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error(await res.text())
  const user: UserProfile = await res.json()
  if (user.token) await saveToken(user.token)
  return user
}

export async function googleLogin(email: string, fullName: string): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, fullName }),
  })
  if (!res.ok) throw new Error(await res.text())
  const user: UserProfile = await res.json()
  if (user.token) await saveToken(user.token)
  return user
}

export async function updateUserProfile(
  userId: number,
  updates: Partial<Pick<UserProfile, 'fullName' | 'phone' | 'organization' | 'city'>>
): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/users/${userId}`, {
    method: 'PATCH',
    headers: await authHeaders(),
    body: JSON.stringify(updates),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getAvailableDonations(foodType?: string): Promise<Donation[]> {
  const url = foodType ? `${BASE_URL}/donations?foodType=${foodType}` : `${BASE_URL}/donations`
  const res = await fetch(url, { headers: await authHeaders() })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getMyDonations(donorId: number): Promise<Donation[]> {
  const res = await fetch(`${BASE_URL}/donations/my?donorId=${donorId}`, { headers: await authHeaders() })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function createDonation(donorId: number, data: Partial<Donation>): Promise<Donation> {
  const res = await fetch(`${BASE_URL}/donations?donorId=${donorId}`, {
    method: 'POST',
    headers: await authHeaders(),
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateDonationStatus(donationId: number, status: string): Promise<Donation> {
  const res = await fetch(`${BASE_URL}/donations/${donationId}/status`, {
    method: 'PATCH',
    headers: await authHeaders(),
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getMyClaims(claimerId: number): Promise<Claim[]> {
  const res = await fetch(`${BASE_URL}/claims/my?claimerId=${claimerId}`, { headers: await authHeaders() })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function claimDonation(donationId: number, claimerId: number): Promise<Claim> {
  const res = await fetch(`${BASE_URL}/claims`, {
    method: 'POST',
    headers: await authHeaders(),
    body: JSON.stringify({ donationId, claimerId }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateClaimStatus(claimId: number, status: string): Promise<Claim> {
  const res = await fetch(`${BASE_URL}/claims/${claimId}/status`, {
    method: 'PATCH',
    headers: await authHeaders(),
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getNotifications(userId: number): Promise<Notification[]> {
  const res = await fetch(`${BASE_URL}/notifications?userId=${userId}`, { headers: await authHeaders() })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function markAllNotificationsRead(userId: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/mark-all-read?userId=${userId}`, {
    method: 'PATCH',
    headers: await authHeaders(),
  })
  if (!res.ok) throw new Error(await res.text())
}

export async function changePassword(userId: number, currentPassword: string, newPassword: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/users/${userId}/change-password`, {
    method: 'PATCH',
    headers: await authHeaders(),
    body: JSON.stringify({ currentPassword, newPassword }),
  })
  if (!res.ok) throw new Error(await res.text())
}

export async function submitSupportTicket(data: { userId: number; subject: string; message: string; type: 'CONTACT' | 'REPORT' }): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/support`, {
    method: 'POST',
    headers: await authHeaders(),
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
}

export async function deleteNotification(notificationId: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/${notificationId}`, {
    method: 'DELETE',
    headers: await authHeaders(),
  })
  if (!res.ok) throw new Error(await res.text())
}
