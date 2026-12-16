import { useEffect } from 'react'
import { Tabs } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated'
import { useLang, t } from '@/lib/i18n'
import { Icon, type IconName } from '@/components/Icon'
import { color, font } from '@/theme/tokens'

const TAB_BAR_HEIGHT = 62

/** A tab's icon: outlined at rest, filled and nudged up a touch when chosen. */
function TabIcon ({ name, focused, tint }: { name: [IconName, IconName]; focused: boolean; tint: string }) {
  const lift = useSharedValue(0)

  useEffect(() => {
    lift.value = focused
      ? withSequence(withTiming(-3, { duration: 110 }), withSpring(0, { damping: 12, stiffness: 260 }))
      : 0
  }, [focused, lift])

  const style = useAnimatedStyle(() => ({ transform: [{ translateY: lift.value }] }))

  return (
    <Animated.View style={style}>
      <Icon name={focused ? name[1] : name[0]} size={22} color={tint} />
    </Animated.View>
  )
}

export default function TabsLayout () {
  const insets = useSafeAreaInsets()

  // Subscribing to the language here re-renders the labels when it changes;
  // t() is a plain function and would not trigger a render on its own.
  useLang()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color.ink,
        tabBarInactiveTintColor: color.silverInk,
        // A fixed height ignores the home indicator, which then covers the labels.
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: color.lineSoft,
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom,
        },
        tabBarItemStyle: { paddingBottom: 4 },
        tabBarLabelStyle: { fontFamily: font.medium, fontSize: 10.5, lineHeight: 15, letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 2 },
        animation: 'fade',
      }}
    >
      <Tabs.Screen
        name="shop"
        options={{
          title: t('cat.title'),
          tabBarIcon: ({ color: c, focused }) => <TabIcon name={['grid', 'grid-fill']} focused={focused} tint={String(c)} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('nav.profile'),
          tabBarIcon: ({ color: c, focused }) => <TabIcon name={['person', 'person-fill']} focused={focused} tint={String(c)} />,
        }}
      />
    </Tabs>
  )
}
