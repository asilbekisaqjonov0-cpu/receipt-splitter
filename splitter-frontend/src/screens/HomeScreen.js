import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';
import ThemedCard from '../components/ThemedCard';
import ThemeToggle from '../components/ThemeToggle';

const HomeScreen = () => {
  const { theme, isDarkMode } = useTheme();

  return (
    <ThemedView style={styles.container}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      {/* Header */}
      <ThemedView style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <ThemedText style={styles.title}>Receipt Splitter</ThemedText>
        <ThemeToggle />
      </ThemedView>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Card */}
        <ThemedCard>
          <ThemedText style={styles.cardTitle}>Xush kelibsiz! 👋</ThemedText>
          <ThemedText secondary style={styles.cardDescription}>
            Chekni skanerlang va do'stlaringiz bilan teng bo'lishni osonlashtiring.
          </ThemedText>
        </ThemedCard>

        {/* Scan Receipt Button */}
        <TouchableOpacity
          style={[styles.scanButton, { backgroundColor: theme.colors.primary }]}
          activeOpacity={0.8}
        >
          <Ionicons name="camera" size={24} color="#FFFFFF" />
          <ThemedText style={styles.scanButtonText}>Chekni Skanerlash</ThemedText>
        </TouchableOpacity>

        {/* Recent Splits */}
        <ThemedText style={styles.sectionTitle}>So'nggi bo'lishmalar</ThemedText>

        <ThemedCard>
          <ThemedView style={[styles.splitItem, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="receipt-outline" size={20} color={theme.colors.primary} />
            <ThemedView style={[styles.splitInfo, { backgroundColor: theme.colors.card }]}>
              <ThemedText style={styles.splitName}>Oqtepa Lavash</ThemedText>
              <ThemedText secondary style={styles.splitDate}>2024-01-15 • 3 kishi</ThemedText>
            </ThemedView>
            <ThemedText style={[styles.splitAmount, { color: theme.colors.primary }]}>
              85,000 so'm
            </ThemedText>
          </ThemedView>
        </ThemedCard>

        <ThemedCard>
          <ThemedView style={[styles.splitItem, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="receipt-outline" size={20} color={theme.colors.primary} />
            <ThemedView style={[styles.splitInfo, { backgroundColor: theme.colors.card }]}>
              <ThemedText style={styles.splitName}>Evos</ThemedText>
              <ThemedText secondary style={styles.splitDate}>2024-01-14 • 4 kishi</ThemedText>
            </ThemedView>
            <ThemedText style={[styles.splitAmount, { color: theme.colors.primary }]}>
              120,000 so'm
            </ThemedText>
          </ThemedView>
        </ThemedCard>

        <ThemedCard>
          <ThemedView style={[styles.splitItem, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="receipt-outline" size={20} color={theme.colors.primary} />
            <ThemedView style={[styles.splitInfo, { backgroundColor: theme.colors.card }]}>
              <ThemedText style={styles.splitName}>Korzinka</ThemedText>
              <ThemedText secondary style={styles.splitDate}>2024-01-13 • 2 kishi</ThemedText>
            </ThemedView>
            <ThemedText style={[styles.splitAmount, { color: theme.colors.primary }]}>
              45,000 so'm
            </ThemedText>
          </ThemedView>
        </ThemedCard>

        {/* Theme Info */}
        <ThemedCard style={styles.themeInfoCard}>
          <Ionicons
            name={isDarkMode ? 'moon' : 'sunny'}
            size={20}
            color={theme.colors.primary}
          />
          <ThemedText secondary style={styles.themeInfoText}>
            {isDarkMode ? 'Dark mode yoqilgan' : 'Light mode yoqilgan'} •
            Yuqoridagi tugma orqali o'zgartiring
          </ThemedText>
        </ThemedCard>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
    gap: 10,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  splitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  splitInfo: {
    flex: 1,
  },
  splitName: {
    fontSize: 15,
    fontWeight: '500',
  },
  splitDate: {
    fontSize: 12,
    marginTop: 2,
  },
  splitAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  themeInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
  },
  themeInfoText: {
    fontSize: 13,
    flex: 1,
  },
});

export default HomeScreen;
