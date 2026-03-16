import React, { useState, useCallback, useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import AsyncStorage from '@react-native-async-storage/async-storage'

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
import { ChangePasswordScreen } from './src/screens/ChangePasswordScreen'
import { DonationHistoryScreen } from './src/screens/DonationHistoryScreen'
import { ImpactReportScreen } from './src/screens/ImpactReportScreen'
import { HelpFAQScreen } from './src/screens/HelpFAQScreen'
import { ContactSupportScreen } from './src/screens/ContactSupportScreen'
import { ReportIssueScreen } from './src/screens/ReportIssueScreen'
import { PrivacyPolicyScreen } from './src/screens/PrivacyPolicyScreen'
import { TermsOfServiceScreen } from './src/screens/TermsOfServiceScreen'
import { UserProfile, getToken, clearToken } from './src/services/api'

const USER_KEY = 'current_user'

type Screen =
  | 'splash' | 'onboarding' | 'auth' | 'home' | 'donor-home'
  | 'post-donation' | 'map' | 'claims' | 'notifications' | 'profile' | 'claim-confirmation'
  | 'change-password' | 'donation-history' | 'impact-report'
  | 'help-faq' | 'contact-support' | 'report-issue'
  | 'privacy-policy' | 'terms-of-service'

type UserRole = 'donor' | 'ngo' | 'volunteer'

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup')
  const [activeTab, setActiveTab] = useState('home')
  const [userRole, setUserRole] = useState<UserRole>('ngo')
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)

  // Auto-login: check stored token + user on app start
  useEffect(() => {
    checkStoredSession()
  }, [])

  const checkStoredSession = async () => {
    try {
      const [token, userJson] = await Promise.all([
        getToken(),
        AsyncStorage.getItem(USER_KEY),
      ])
      if (token && userJson) {
        const user: UserProfile = JSON.parse(userJson)
        setCurrentUser(user)
        const role = user.role.toLowerCase() as UserRole
        setUserRole(role)
        setScreen(role === 'donor' ? 'donor-home' : 'home')
        setActiveTab('home')
        return
      }
    } catch {}
    // No valid session — go to onboarding after splash
  }

  const handleNavigate = useCallback((tab: string) => {
    setActiveTab(tab)
    switch (tab) {
      case 'home': setScreen(userRole === 'donor' ? 'donor-home' : 'home'); break
      case 'map': setScreen('map'); break
      case 'post-donation': setScreen('post-donation'); break
      case 'claims':
      case 'mydonations': setScreen('claims'); break
      case 'notifications': setScreen('notifications'); break
      case 'profile': setScreen('profile'); break
      case 'change-password': setScreen('change-password'); break
      case 'donation-history': setScreen('donation-history'); break
      case 'impact-report': setScreen('impact-report'); break
      case 'help-faq': setScreen('help-faq'); break
      case 'contact-support': setScreen('contact-support'); break
      case 'report-issue': setScreen('report-issue'); break
      case 'privacy-policy': setScreen('privacy-policy'); break
      case 'terms-of-service': setScreen('terms-of-service'); break
    }
  }, [userRole])

  const handleAuthSuccess = useCallback(async (user: UserProfile) => {
    setCurrentUser(user)
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user))
    const role = user.role.toLowerCase() as UserRole
    setUserRole(role)
    setScreen(role === 'donor' ? 'donor-home' : 'home')
    setActiveTab('home')
  }, [])

  const handleLogout = useCallback(async () => {
    await clearToken()
    await AsyncStorage.removeItem(USER_KEY)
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
          user={currentUser}
        />
      )}

      {screen === 'donor-home' && (
        <DonorDashboardScreen
          onNavigate={handleNavigate}
          onPostDonation={() => setScreen('post-donation')}
          onNotifications={() => handleNavigate('notifications')}
          activeTab={activeTab}
          user={currentUser}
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
          role={userRole}
        />
      )}

      {screen === 'claims' && (
        <MyClaimsScreen onNavigate={handleNavigate} activeTab={activeTab} user={currentUser} role={userRole} />
      )}

      {screen === 'notifications' && (
        <NotificationsScreen onNavigate={handleNavigate} activeTab={activeTab} user={currentUser} role={userRole} />
      )}

      {screen === 'profile' && (
        <ProfileScreen onNavigate={handleNavigate} onLogout={handleLogout} activeTab={activeTab} user={currentUser} role={userRole} />
      )}
      )}

      {screen === 'claim-confirmation' && (
        <ClaimConfirmationScreen
          onBack={() => { setScreen('map'); setActiveTab('map') }}
          onGetDirections={() => {}}
          onContactDonor={() => {}}
          onViewClaims={() => { setScreen('claims'); setActiveTab('claims') }}
        />
      )}

      {screen === 'change-password' && (
        <ChangePasswordScreen onBack={() => setScreen('profile')} user={currentUser} />
      )}

      {screen === 'donation-history' && (
        <DonationHistoryScreen onBack={() => setScreen('profile')} user={currentUser} />
      )}

      {screen === 'impact-report' && (
        <ImpactReportScreen onBack={() => setScreen('profile')} user={currentUser} />
      )}

      {screen === 'help-faq' && (
        <HelpFAQScreen onBack={() => setScreen('profile')} />
      )}

      {screen === 'contact-support' && (
        <ContactSupportScreen onBack={() => setScreen('profile')} user={currentUser} />
      )}

      {screen === 'report-issue' && (
        <ReportIssueScreen onBack={() => setScreen('profile')} user={currentUser} />
      )}

      {screen === 'privacy-policy' && (
        <PrivacyPolicyScreen onBack={() => setScreen('profile')} />
      )}

      {screen === 'terms-of-service' && (
        <TermsOfServiceScreen onBack={() => setScreen('profile')} />
      )}
    </SafeAreaProvider>
  )
}
