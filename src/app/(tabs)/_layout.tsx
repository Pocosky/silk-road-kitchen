import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { useBookings } from '@/context/BookingContext';
import { colors } from '@/theme/colors';

function TabGlyph({ glyph, focused }: { glyph: string; focused: boolean }) {
  return (
    <View style={[styles.glyphBox, focused && styles.glyphBoxActive]}>
      <Text style={[styles.glyph, focused && styles.glyphActive]}>{glyph}</Text>
    </View>
  );
}

export default function TabsLayout() {
  const { cartCount } = useBookings();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.cream },
        headerTintColor: colors.espresso,
        headerTitleStyle: { fontWeight: '800' },
        tabBarActiveTintColor: colors.terracotta,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Silk Road Kitchen',
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabGlyph glyph="H" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: 'Menu',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.terracotta, color: colors.cream },
          tabBarIcon: ({ focused }) => <TabGlyph glyph="M" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          title: 'Book Table',
          tabBarLabel: 'Book',
          tabBarIcon: ({ focused }) => <TabGlyph glyph="B" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'My Bookings',
          tabBarLabel: 'Bookings',
          tabBarIcon: ({ focused }) => <TabGlyph glyph="R" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  glyphBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphBoxActive: {
    backgroundColor: colors.terracotta,
    borderColor: colors.terracotta,
  },
  glyph: { fontSize: 11, fontWeight: '800', color: colors.textMuted },
  glyphActive: { color: colors.cream },
});
