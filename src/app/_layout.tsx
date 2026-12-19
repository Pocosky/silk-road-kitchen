import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookingProvider } from '@/context/BookingContext';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <BookingProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.cream },
            headerTintColor: colors.espresso,
            headerTitleStyle: { fontWeight: '700' },
            contentStyle: { backgroundColor: colors.cream },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="dish/[id]" options={{ title: 'Dish Details' }} />
          <Stack.Screen name="preorder" options={{ title: 'Pre-Order & Prep Time' }} />
          <Stack.Screen
            name="booking-confirmed"
            options={{ title: 'Confirmation', headerBackVisible: false }}
          />
          <Stack.Screen name="manage/tables" options={{ title: 'Manage Tables' }} />
          <Stack.Screen name="manage/kitchen" options={{ title: 'Kitchen Queue' }} />
        </Stack>
      </BookingProvider>
    </SafeAreaProvider>
  );
}
