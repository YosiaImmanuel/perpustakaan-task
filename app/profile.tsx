import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  // Data dummy statis
  const userData = {
    name: 'Yosia Immanuel',
    email: 'yosia@gmail.com',
    address: 'Jl. Pekapuran, Depok',
    role: 'user',
    created_at: '6 Desember 2025',
  };

  const stats = {
    totalBorrows: 3,
    activeBorrows: 1,
    wishlistCount: 1,
  };

  const handleLogout = () => {
    // Langsung arahkan ke halaman login
    router.replace('/');
  };

  const getInitials = () => {
    return userData.name?.charAt(0).toUpperCase() || 'U';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Profile Saya</Text>
          <Text style={styles.headerSubtitle}>Kelola informasi akun Anda</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials()}</Text>
            </View>
          </View>

          {/* Name & Email */}
          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.profileEmail}>{userData.email}</Text>

          {/* Role Badge */}
          <View style={styles.roleBadge}>
            <Feather name="shield" size={16} color="#92400E" />
            <Text style={styles.roleBadgeText}>
              {userData.role === 'admin' ? 'Administrator' : 'User'}
            </Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Feather name="clipboard" size={20} color="#D97706" />
              </View>
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>Total Peminjaman</Text>
                <Text style={styles.statValue}>{stats.totalBorrows}</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: '#D1FAE5' }]}>
                <Feather name="book-open" size={20} color="#059669" />
              </View>
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>Sedang Dipinjam</Text>
                <Text style={styles.statValue}>{stats.activeBorrows}</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: '#FCE7F3' }]}>
                <Feather name="heart" size={20} color="#EC4899" />
              </View>
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>Wishlist</Text>
                <Text style={styles.statValue}>{stats.wishlistCount}</Text>
              </View>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Feather name="log-out" size={20} color="#FFF" />
            <Text style={styles.logoutButtonText}>Keluar</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Text style={styles.infoTitle}>Informasi Profile</Text>
          </View>

          {/* Name Field */}
          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <Feather name="user" size={16} color="#D97706" />
              <Text style={styles.fieldLabelText}>Nama Lengkap</Text>
            </View>
            <View style={styles.fieldValue}>
              <Text style={styles.fieldValueText}>{userData.name}</Text>
            </View>
          </View>

          {/* Email Field */}
          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <Feather name="mail" size={16} color="#D97706" />
              <Text style={styles.fieldLabelText}>Email</Text>
            </View>
            <View style={styles.fieldValue}>
              <Text style={styles.fieldValueText}>{userData.email}</Text>
            </View>
          </View>

          {/* Address Field */}
          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <Feather name="map-pin" size={16} color="#D97706" />
              <Text style={styles.fieldLabelText}>Alamat</Text>
            </View>
            <View style={styles.fieldValue}>
              <Text style={styles.fieldValueText}>{userData.address}</Text>
            </View>
          </View>
        </View>

        {/* Additional Info Card */}
        <View style={styles.additionalInfoCard}>
          <View style={styles.additionalInfoHeader}>
            <Feather name="shield" size={20} color="#D97706" />
            <Text style={styles.additionalInfoTitle}>Informasi Akun</Text>
          </View>
          <View style={styles.additionalInfoContent}>
            <View style={styles.additionalInfoItem}>
              <Text style={styles.additionalInfoLabel}>Status Akun:</Text>
              <Text style={styles.additionalInfoValueActive}>Aktif</Text>
            </View>
            <View style={styles.additionalInfoItem}>
              <Text style={styles.additionalInfoLabel}>Bergabung sejak:</Text>
              <Text style={styles.additionalInfoValue}>{userData.created_at}</Text>
            </View>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/home')}
        >
          <Feather name="home" size={24} color="#9CA3AF" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/books')}
        >
          <Feather name="book" size={24} color="#9CA3AF" />
          <Text style={styles.navLabel}>Books</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/peminjaman')}
        >
          <Feather name="clipboard" size={24} color="#9CA3AF" />
          <Text style={styles.navLabel}>Borrow</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/profile')}
        >
          <Feather name="user" size={24} color="#D97706" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
    gap: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#D97706',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFF',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FDE68A',
    marginBottom: 20,
  },
  roleBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#92400E',
  },
  statsContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  logoutButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#EF4444',
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  infoHeader: {
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  fieldLabelText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  fieldValue: {
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  fieldValueText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  additionalInfoCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#FDE68A',
  },
  additionalInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  additionalInfoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  additionalInfoContent: {
    gap: 8,
  },
  additionalInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  additionalInfoLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
  },
  additionalInfoValueActive: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  additionalInfoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 10,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  navLabelActive: {
    color: '#D97706',
    fontWeight: '600',
  },
});