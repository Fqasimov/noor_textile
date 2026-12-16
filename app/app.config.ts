import type { ExpoConfig } from 'expo/config'

/**
 * Noor Textile — customer app: sign in and browse the catalogue.
 *
 * Secrets are never in here. `EXPO_PUBLIC_*` values are inlined into the JS
 * bundle at build time and are readable by anyone who unpacks the app, so only
 * things that are safe to publish belong in them — an API base URL, yes; a key
 * of any kind, never.
 */
/**
 * The Expo project this app belongs to (expo.dev → the project → its ID).
 * Not a secret: it names the project, it grants nothing. Needed for push
 * notifications in a real build and for over-the-air updates.
 */
// Empty until Noor's own Expo project exists (`eas init`), so nothing can
// publish into another project by accident. Set it here or as EAS_PROJECT_ID.
const EAS_PROJECT_ID = process.env.EAS_PROJECT_ID ?? ''

/**
 * Google sign-in on iOS needs the reversed iOS client id as a URL scheme
 * (Google Cloud shows it as "iOS URL scheme"). Without it the plugin is left
 * out and the Google button stays hidden on iPhone; Android does not need it.
 */
const GOOGLE_IOS_URL_SCHEME = process.env.GOOGLE_IOS_URL_SCHEME ?? ''

const config: ExpoConfig = {
  name: 'Noor Textile',
  slug: 'noor-textile',
  scheme: 'noortextile',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  icon: './assets/icon.png',
  assetBundlePatterns: ['**/*'],

  /*
   * Over-the-air updates (EAS Update). A change to the app's own code —
   * text, a screen, a fix — reaches phones without a store review; the app
   * picks it up the next time it starts. A change to native code (a new
   * library with native parts, a permission, the SDK) still needs a store
   * build. `fingerprint` enforces that line: an update only goes to builds
   * whose native side is identical to the one it was made from, so an
   * update can never land on a build it would crash.
   */
  runtimeVersion: { policy: 'fingerprint' },
  updates: {
    enabled: EAS_PROJECT_ID !== '',
    url: EAS_PROJECT_ID ? `https://u.expo.dev/${EAS_PROJECT_ID}` : undefined,
    checkAutomatically: 'ON_LOAD',
    // Start straight away with what is on the phone; a downloaded update is
    // used from the next launch. A customer never waits on a spinner for it.
    fallbackToCacheTimeout: 0,
    // Updates are NOT code-signed: EAS Update's code signing needs a paid
    // EAS plan, and a build that expects signed updates refuses unsigned
    // ones. The protection is the Expo account and EXPO_TOKEN instead — see
    // SECURITY.md → "The mobile app".
  },

  ios: {
    bundleIdentifier: 'az.noortextile.app',
    // Required once Google sign-in is offered on iOS (App Store 4.8).
    usesAppleSignIn: true,
    supportsTablet: false,
    infoPlist: {
      // No encryption beyond standard HTTPS, which is exempt. Declaring this
      // saves a compliance question on every single App Store submission.
      ITSAppUsesNonExemptEncryption: false,
    },
  },

  android: {
    package: 'az.noortextile.app',
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#FFFFFF',
    },
    // The app asks for nothing. It has no camera, no location, no contacts —
    // an empty permission list is the strongest privacy statement available
    // and the easiest Data Safety form to fill in honestly.
    permissions: [],
  },

  web: {
    bundler: 'metro',
    output: 'static',
  },

  plugins: [
    'expo-router',
    'expo-secure-store',
    'expo-apple-authentication',
    // Without options this plugin switches to its Firebase mode, which this
    // app does not use; Android needs no plugin at all, only autolinking.
    ...(GOOGLE_IOS_URL_SCHEME
      ? [['@react-native-google-signin/google-signin', { iosUrlScheme: GOOGLE_IOS_URL_SCHEME }] as [string, any]]
      : []),
    [
      'expo-splash-screen',
      {
        // Plain white, nothing on it: the opening animation lays the gold
        // wordmark onto the same ground, so the hand-over from the system
        // splash to the app is invisible.
        image: './assets/splash-blank.png',
        imageWidth: 64,
        resizeMode: 'contain',
        backgroundColor: '#FFFFFF',
      },
    ],
    [
      'expo-font',
      {
        // Bundled rather than fetched: a customer on a slow connection should
        // not wait on a font CDN, and a shop app should not announce itself to
        // a third party every time it opens.
        fonts: [
          './assets/fonts/BodoniModa-Medium.ttf',
          './assets/fonts/BodoniModa-SemiBold.ttf',
          './assets/fonts/Jost-Regular.ttf',
          './assets/fonts/Jost-Medium.ttf',
          './assets/fonts/Jost-SemiBold.ttf',
          './assets/fonts/Jost-Bold.ttf',
        ],
      },
    ],
  ],

  experiments: {
    typedRoutes: true,
  },

  extra: {
    router: {},
    eas: {
      projectId: EAS_PROJECT_ID || undefined,
    },
  },
}

export default config
