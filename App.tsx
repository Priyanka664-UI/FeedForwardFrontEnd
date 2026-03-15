import React, { useState, useCallback } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

import { SplashScreen } from './src/screens/SplashScreen'
import { OnboardingScreen } from './src/screens/OnboardingScreen'
import { AuthScreen } from './src/screens/AuthScreen'
import { HomeScreen } from './src/screens/HomeScreen'
import { DonorDashboardScreen } from './src/screens/DonorDashboardScreen'
import { PostDonationScreen } from './src/screens/PostDonationScreen'
import { MapViewScreen } from './src/screens/MapViewScreen'
import { MyClaimsScreen } from './src/screens/MyClaimsScreen'
import { NotificationsScreen } from './src/screens/NotificationsScreen'
import { ProfileScreen } from './src/screens/ProfileScreen'
import { ClaimConfirmationScreen } from './src/screens/ClaimConfirmationScreen'
import { UserProfile } from './src/services/api'

type Screen =
  | 'splash' | 'onboarding' | 'auth' | 'home' | 'donor-home'
  | 'post-donation' | 'map' | 'claims' | 'notifications' | 'profile' | 'claim-confirmation'

type UserRole = 'donor' | 'ngo' | 'volunteer'

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup')
  const [activeTab, setActiveTab] = useState('home')
  const [userRole, setUserRole] = useState<UserRole>('ngo')
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)

  const handleNavigate = useCallback((tab: string) => {
    setActiveTab(tab)
    switch (tab) {
      case 'home': setScreen(userRole === 'donor' ? 'donor-home' : 'home'); break
      case 'map': setScreen('map'); break
      case 'claims':
      case 'mydonations': setScreen('claims'); break
      case 'notifications': setScreen('notifications'); break
      case 'profile': setScreen('profile'); break
    }
  }, [userRole])

  const handleAuthSuccess = useCallback((user: UserProfile) => {
    setCurrentUser(user)
    const role = user.role.toLowerCase() as UserRole
    setUserRole(role)
    setScreen(role === 'donor' ? 'donor-home' : 'home')
    setActiveTab('home')
  }, [])

  const handleLogout = useCallback(() => {
    setCurrentUser(null)
    setScreen('onboarding')
    setActiveTab('home')
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />

      {screen === 'splash' && (
        <SplashScreen onComplete={() => setScreen('onboarding')} />
      )}

      {screen === 'onboarding' && (
        <OnboardingScreen
          onComplete={() => { setAuthMode('signup'); setScreen('auth') }}
          onLogin={() => { setAuthMode('login'); setScreen('auth') }}
        />
      )}

      {screen === 'auth' && (
        <AuthScreen
          initialMode={authMode}
          onBack={() => setScreen('onboarding')}
          onSuccess={handleAuthSuccess}
        />
      )}

      {screen === 'home' && (
        <HomeScreen
          onNavigate={handleNavigate}
          onPostDonation={() => setScreen('post-donation')}
          onNotifications={() => handleNavigate('notifications')}
          activeTab={activeTab}
          userRole={userRole}
        />
      )}

      {screen === 'donor-home' && (
        <DonorDashboardScreen
          onNavigate={handleNavigate}
          onPostDonation={() => setScreen('post-donation')}
          onNotifications={() => handleNavigate('notifications')}
          activeTab={activeTab}
        />
      )}

      {screen === 'post-donation' && (
        <PostDonationScreen
          onBack={() => setScreen(userRole === 'donor' ? 'donor-home' : 'home')}
          onSuccess={() => { setScreen(userRole === 'donor' ? 'donor-home' : 'home'); setActiveTab('home') }}
        />
      )}

      {screen === 'map' && (
        <MapViewScreen
          onNavigate={handleNavigate}
          onClaimDonation={() => setScreen('claim-confirmation')}
          activeTab={activeTab}
        />
      )}

      {screen === 'claims' && (
        <MyClaimsScreen onNavigate={handleNavigate} activeTab={activeTab} />
      )}

      {screen === 'notifications' && (
        <NotificationsScreen onNavigate={handleNavigate} activeTab={activeTab} />
      )}

      {screen === 'profile' && (
        <ProfileScreen onNavigate={handleNavigate} onLogout={handleLogout} activeTab={activeTab} user={currentUser} />
      )}

      {screen === 'claim-confirmation' && (
        <ClaimConfirmationScreen
          onBack={() => { setScreen('map'); setActiveTab('map') }}
          onGetDirections={() => {}}
          onContactDonor={() => {}}
          onViewClaims={() => { setScreen('claims'); setActiveTab('claims') }}
        />
      )}
    </SafeAreaProvider>
  )
}
