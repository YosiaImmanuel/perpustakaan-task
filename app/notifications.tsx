import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Notification {
  id: number;
  message: string;
  type: 'approved' | 'rejected' | 'returned' | 'info';
  is_read: boolean;
  created_at: string;
}

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  // Sample data
  const sampleNotifications: Notification[] = [
    {
      id: 1,
      message: 'Peminjaman buku "Pemrograman Mobile" telah disetujui',
      type: 'approved',
      is_read: false,
      created_at: '2024-01-15T10:30:00',
    },
    {
      id: 2,
      message: 'Peminjaman buku "Analisis Program" ditolak. Stok habis.',
      type: 'rejected',
      is_read: false,
      created_at: '2024-01-14T15:20:00',
    },
    {
      id: 3,
      message: 'Buku "PWD" berhasil dikembalikan',
      type: 'returned',
      is_read: true,
      created_at: '2024-01-13T09:15:00',
    },
    {
      id: 4,
      message: 'Jangan lupa mengembalikan buku sebelum tanggal 20 Januari 2024',
      type: 'info',
      is_read: true,
      created_at: '2024-01-12T14:00:00',
    },
    {
      id: 5,
      message: 'Peminjaman buku "BD" telah disetujui',
      type: 'approved',
      is_read: true,
      created_at: '2024-01-11T11:45:00',
    },
  ];

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setNotifications(sampleNotifications);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotifications();
    setRefreshing(false);
  };

  const markAsRead = async (id: number) => {
    try {
      const updatedNotifications = notifications.map(notif =>
        notif.id === id ? { ...notif, is_read: true } : notif
      );
      setNotifications(updatedNotifications);
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const markAllAsRead = () => {
    Alert.alert(
      'Tandai Semua Dibaca',
      'Tandai semua notifikasi sebagai dibaca?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Ya',
          onPress: async () => {
            try {
              const updatedNotifications = notifications.map(notif => ({
                ...notif,
                is_read: true,
              }));
              setNotifications(updatedNotifications);
            } catch (error) {
              console.error('Error marking all as read:', error);
            }
          },
        },
      ]
    );
  };

  const deleteNotification = (id: number) => {
    Alert.alert(
      'Hapus Notifikasi',
      'Apakah Anda yakin ingin menghapus notifikasi ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedNotifications = notifications.filter(n => n.id !== id);
              setNotifications(updatedNotifications);
              Alert.alert('Berhasil', '✅ Notifikasi berhasil dihapus');
            } catch (error) {
              Alert.alert('Error', '❌ Gagal menghapus notifikasi');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'approved':
        return { name: 'check-circle', color: '#10B981' };
      case 'rejected':
        return { name: 'x-circle', color: '#EF4444' };
      case 'returned':
        return { name: 'check', color: '#3B82F6' };
      default:
        return { name: 'info', color: '#D97706' };
    }
  };

  const filteredNotifications =
    filter === 'all'
      ? notifications
      : filter === 'unread'
      ? notifications.filter(n => !n.is_read)
      : notifications.filter(n => n.is_read);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const filters = [
    { value: 'all', label: 'Semua', count: notifications.length },
    { value: 'unread', label: 'Belum Dibaca', count: unreadCount },
    {
      value: 'read',
      label: 'Sudah Dibaca',
      count: notifications.length - unreadCount,
    },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat notifikasi...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#111827" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Notifikasi</Text>
            <Text style={styles.headerSubtitle}>
              {unreadCount > 0
                ? `${unreadCount} notifikasi belum dibaca`
                : 'Semua notifikasi sudah dibaca'}
            </Text>
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity
              style={styles.markAllButton}
              onPress={markAllAsRead}
            >
              <Feather name="check-circle" size={20} color="#FFF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          <View style={styles.filterScrollContent}>
            {filters.map((filterItem) => (
              <TouchableOpacity
                key={filterItem.value}
                style={[
                  styles.filterButton,
                  filter === filterItem.value && styles.filterButtonActive,
                ]}
                onPress={() => setFilter(filterItem.value as any)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filter === filterItem.value && styles.filterButtonTextActive,
                  ]}
                >
                  {filterItem.label}
                </Text>
                <View
                  style={[
                    styles.filterBadge,
                    filter === filterItem.value && styles.filterBadgeActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterBadgeText,
                      filter === filterItem.value && styles.filterBadgeTextActive,
                    ]}
                  >
                    {filterItem.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.notificationsContainer}>
          {/* Empty State */}
          {filteredNotifications.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="bell" size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateTitle}>
                {filter === 'all'
                  ? 'Tidak ada notifikasi'
                  : filter === 'unread'
                  ? 'Tidak ada notifikasi belum dibaca'
                  : 'Tidak ada notifikasi yang sudah dibaca'}
              </Text>
              <Text style={styles.emptyStateSubtitle}>
                Notifikasi akan muncul di sini ketika ada pembaruan
              </Text>
            </View>
          ) : (
            <>
              {filteredNotifications.map((notif) => {
                const iconConfig = getNotificationIcon(notif.type);
                return (
                  <View
                    key={notif.id}
                    style={[
                      styles.notificationCard,
                      !notif.is_read && styles.notificationCardUnread,
                    ]}
                  >
                    {/* Main Content */}
                    <View style={styles.notificationContent}>
                      {/* Icon */}
                      <View
                        style={[
                          styles.notificationIconContainer,
                          !notif.is_read && styles.notificationIconContainerUnread,
                        ]}
                      >
                        <Feather
                          name={iconConfig.name as any}
                          size={24}
                          color={iconConfig.color}
                        />
                      </View>

                      {/* Text Content */}
                      <View style={styles.notificationTextContainer}>
                        <View style={styles.notificationHeader}>
                          <Text
                            style={[
                              styles.notificationMessage,
                              !notif.is_read && styles.notificationMessageUnread,
                            ]}
                            numberOfLines={3}
                          >
                            {notif.message}
                          </Text>
                          {!notif.is_read && <View style={styles.unreadDot} />}
                        </View>

                        <Text style={styles.notificationDate}>
                          {formatDate(notif.created_at)}
                        </Text>

                        {/* Action Buttons */}
                        <View style={styles.actionButtons}>
                          {!notif.is_read && (
                            <TouchableOpacity
                              style={styles.markReadButton}
                              onPress={() => markAsRead(notif.id)}
                            >
                              <Feather name="check-circle" size={16} color="#FFF" />
                              <Text style={styles.markReadButtonText}>
                                Tandai Dibaca
                              </Text>
                            </TouchableOpacity>
                          )}

                          <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => deleteNotification(notif.id)}
                          >
                            <Feather name="trash-2" size={16} color="#FFF" />
                            <Text style={styles.deleteButtonText}>Hapus</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>

                    {/* Read Status Bar */}
                    {notif.is_read && (
                      <View style={styles.readStatusBar}>
                        <Feather name="check-circle" size={14} color="#10B981" />
                        <Text style={styles.readStatusText}>Sudah dibaca</Text>
                      </View>
                    )}
                  </View>
                );
              })}

              {/* Summary */}
              <View style={styles.summary}>
                <Text style={styles.summaryText}>
                  Menampilkan{' '}
                  <Text style={styles.summaryTextBold}>
                    {filteredNotifications.length}
                  </Text>{' '}
                  dari{' '}
                  <Text style={styles.summaryTextBold}>
                    {notifications.length}
                  </Text>{' '}
                  notifikasi
                </Text>
              </View>
            </>
          )}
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
          <Feather name="user" size={24} color="#9CA3AF" />
          <Text style={styles.navLabel}>Profile</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  header: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingTop: 50,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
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
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  markAllButton: {
    width: 40,
    height: 40,
    backgroundColor: '#D97706',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    paddingLeft: 20,
  },
  filterScrollContent: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    gap: 8,
  },
  filterButtonActive: {
    backgroundColor: '#D97706',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterButtonTextActive: {
    color: '#FFF',
  },
  filterBadge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  filterBadgeActive: {
    backgroundColor: '#FFF',
  },
  filterBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
  },
  filterBadgeTextActive: {
    color: '#D97706',
  },
  scrollView: {
    flex: 1,
  },
  notificationsContainer: {
    padding: 20,
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginTop: 16,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  notificationCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  notificationCardUnread: {
    borderColor: '#FDE68A',
    backgroundColor: '#FFFBEB',
    shadowColor: '#D97706',
    shadowOpacity: 0.1,
  },
  notificationContent: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  notificationIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIconContainerUnread: {
    backgroundColor: '#FEF3C7',
  },
  notificationTextContainer: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  notificationMessage: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  notificationMessageUnread: {
    fontWeight: '600',
    color: '#111827',
  },
  unreadDot: {
    width: 8,
    height: 8,
    backgroundColor: '#D97706',
    borderRadius: 4,
    marginTop: 6,
  },
  notificationDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  markReadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  markReadButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
  },
  readStatusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  readStatusText: {
    fontSize: 12,
    color: '#6B7280',
  },
  summary: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 13,
    color: '#6B7280',
  },
  summaryTextBold: {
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
});