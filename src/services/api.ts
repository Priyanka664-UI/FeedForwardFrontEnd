// Android Emulator
//const BASE_URL = 'http://10.40.52.47:8081/api'

// Physical Device — replace with your machine's local IP (e.g. 192.168.1.x)
const BASE_URL = 'http://10.40.52.47:8081/api'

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
  return res.json()
}

export async function loginUser(email: string, password: string): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function googleLogin(email: string, fullName: string): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, fullName }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateUserProfile(
  userId: number,
  updates: Partial<Pick<UserProfile, 'fullName' | 'phone' | 'organization' | 'city'>>
): Promise<UserProfile> {
  const res = await fetch(`${BASE_URL}/users/${userId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
