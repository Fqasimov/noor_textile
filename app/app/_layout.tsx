import { useEffect, useState } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen'
import { useFonts } from 'expo-font'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { AuthProvider } from '@/lib/auth'
import { CatalogueProvider } from '@/lib/catalogue'
import { loadLang } from '@/lib/i18n'
import { useAuth } from '@/lib/auth'
import { color } from '@/theme/tokens'
import { leaveApp } from '@/lib/nav'

// Held until the app can actually show something, rather than auto-hiding into
// a blank screen while fonts and the saved language are still loading.
SplashScreen.preventAutoHideAsync().catch(() => {})

export default function RootLayout () {
  const [langReady, setLangReady] = useState(false)

  const [fontsLoaded, fontError] = useFonts({
    'BodoniModa-Medium': require('../assets/fonts/BodoniModa-Medium.ttf'),
    'BodoniModa-SemiBold': require('../assets/fonts/BodoniModa-SemiBold.ttf'),
    'Jost-Regular': require('../assets/fonts/Jost-Regular.ttf'),
    'Jost-Medium': require('../assets/fonts/Jost-Medium.ttf'),
    'Jost-SemiBold': require('../assets/fonts/Jost-SemiBold.ttf'),
    'Jost-Bold': require('../assets/fonts/Jost-Bold.ttf'),
  })

  useEffect(() => {
    loadLang().finally(() => setLangReady(true))
  }, [])

  // A font that fails to load must not hold the app hostage — the system face
  // is a worse result than the brand face, and far better than a splash screen
  // that never goes away.
  const ready = (fontsLoaded || Boolean(fontError)) && langReady

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {})
  }, [ready])

  if (!ready) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <CatalogueProvider>
            <AuthGate />
            <StatusBar style="dark" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: color.paper },
                animation: 'slide_from_right',
              }}
            >
              <Stack.Screen name="index" options={{ animation: 'none' }} />
              <Stack.Screen name="auth/index" options={{ animation: 'fade' }} />
              <Stack.Screen name="auth/verify" />
              <Stack.Screen name="auth/forgot" />
              <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
              <Stack.Screen name="category/[id]" />
              <Stack.Screen name="search" options={{ animation: 'fade' }} />
              <Stack.Screen
                name="product/[id]"
                options={{ presentation: 'transparentModal', animation: 'fade', contentStyle: { backgroundColor: 'transparent' } }}
              />
              <Stack.Screen name="profile/details" />
            </Stack>
          </CatalogueProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

/**
 * The shop is for signed-in customers. Anyone else — signed out, or whose
 * session ran out mid-use — is sent to the front door, from wherever they
 * are. The opening animation and the auth screens are the only places open
 * without an account.
 */
function AuthGate () {
  const auth = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (!auth.ready) return
    const first = segments[0] as string | undefined
    const open = first === undefined || first === 'index' || first === 'auth'
    if (!auth.signedIn && !open) leaveApp(router)
  }, [auth.ready, auth.signedIn, segments, router])

  return null
}
