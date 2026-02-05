import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Stats {
  totalBooks: number;
  myBorrows: number;
  myWishlist: number;
  pendingBorrows: number;
}

interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: number;
  stock: number;
}

interface Borrow {
  id: string;
  book: string;
  borrow_date: string;
  status: 'pending' | 'approved' | 'returned' | 'rejected';
}

interface Session {
  name: string;
  email: string;
}

export default function HomeScreen() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  
  // Dummy data buku
  const dummyBooks: Book[] = [
    {
      id: '1',
      title: 'Pemrograman Mobile',
      author: 'Pak Hajid',
      publisher: 'Yosia',
      year: 2025,
      category: 1,
      stock: 5,
    },
    {
      id: '2',
      title: 'Pemrograman Mobile',
      author: 'Pak Hajid',
      publisher: 'Yosia',
      year: 2025,
      category: 1,
      stock: 5,
    },
    {
      id: '3',
      title: 'Pemrograman Mobile',
      author: 'Pak Hajid',
      publisher: 'Yosia',
      year: 2025,
      category: 1,
      stock: 5,
    },
    {
      id: '4',
      title: 'Pemrograman Mobile',
      author: 'Pak Hajid',
      publisher: 'Yosia',
      year: 2025,
      category: 1,
      stock: 5,
    },
  ];

  const [stats, setStats] = useState<Stats>({
    totalBooks: 4,
    myBorrows: 3,
    myWishlist: 1,
    pendingBorrows: 1,
  });
  const [recentBorrows, setRecentBorrows] = useState<Borrow[]>([
    {
      id: '1',
      book: 'Pemrograman Mobile',
      borrow_date: '2024-12-01',
      status: 'approved',
    },
    {
      id: '2',
      book: 'Analisis Program',
      borrow_date: '2024-11-25',
      status: 'pending',
    },
    {
      id: '3',
      book: 'PWD',
      borrow_date: '2024-11-20',
      status: 'returned',
    },
  ]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Simulasi fetch data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSession({
        name: 'Yosia',
        email: 'yosia@gmail.com',
      });
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { color: '#FEF3C7', textColor: '#92400E', text: 'Menunggu' },
      approved: { color: '#D1FAE5', textColor: '#065F46', text: 'Disetujui' },
      returned: { color: '#DBEAFE', textColor: '#1E40AF', text: 'Dikembalikan' },
      rejected: { color: '#FEE2E2', textColor: '#991B1B', text: 'Ditolak' },
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.headerIconContainer}>
              <Feather name="grid" size={24} color="#FFF" />
            </View>
            <View>
              <Text style={styles.headerTitle}>
                Selamat Datang, {session?.name || 'User'}!
              </Text>
              <Text style={styles.headerSubtitle}>Dashboard perpustakaan Anda</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            {/* Total Books */}
            <TouchableOpacity 
              style={styles.statCard}
              activeOpacity={0.7}
              onPress={() => router.push('/books')}
            >
              <View style={styles.statHeader}>
                <View style={[styles.statIcon, styles.statIconGreen]}>
                  <Feather name="book-open" size={24} color="#FFF" />
                </View>
                <View style={styles.statBadge}>
                  <Feather name="trending-up" size={12} color="#10B981" />
                  <Text style={styles.statBadgeText}>Available</Text>
                </View>
              </View>
              <Text style={styles.statNumber}>{stats.totalBooks}</Text>
              <Text style={styles.statLabel}>Total Buku Tersedia</Text>
            </TouchableOpacity>

            {/* My Borrows */}
            <TouchableOpacity 
              style={styles.statCard}
              activeOpacity={0.7}
              onPress={() => router.push('/peminjaman')}
            >
              <View style={styles.statHeader}>
                <View style={[styles.statIcon, styles.statIconAmber]}>
                  <Feather name="clipboard" size={24} color="#FFF" />
                </View>
                <View style={styles.statBadge}>
                  <Feather name="trending-up" size={12} color="#D97706" />
                  <Text style={[styles.statBadgeText, { color: '#D97706' }]}>All Time</Text>
                </View>
              </View>
              <Text style={styles.statNumber}>{stats.myBorrows}</Text>
              <Text style={styles.statLabel}>Peminjaman Saya</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            {/* Pending */}
            <TouchableOpacity 
              style={styles.statCard}
              activeOpacity={0.7}
              onPress={() => router.push('/peminjaman')}
            >
              <View style={styles.statHeader}>
                <View style={[styles.statIcon, styles.statIconYellow]}>
                  <Feather name="clock" size={24} color="#FFF" />
                </View>
                {stats.pendingBorrows > 0 && (
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingBadgeText}>Pending</Text>
                  </View>
                )}
              </View>
              <Text style={styles.statNumber}>{stats.pendingBorrows}</Text>
              <Text style={styles.statLabel}>Menunggu Persetujuan</Text>
            </TouchableOpacity>

            {/* Wishlist */}
            <TouchableOpacity 
              style={styles.statCard}
              activeOpacity={0.7}
              onPress={() => router.push('/wishlist')}
            >
              <View style={styles.statHeader}>
                <View style={[styles.statIcon, styles.statIconPink]}>
                  <Feather name="heart" size={24} color="#FFF" />
                </View>
                <View style={styles.statBadge}>
                  <Feather name="trending-up" size={12} color="#EC4899" />
                  <Text style={[styles.statBadgeText, { color: '#EC4899' }]}>Saved</Text>
                </View>
              </View>
              <Text style={styles.statNumber}>{stats.myWishlist}</Text>
              <Text style={styles.statLabel}>Buku di Wishlist</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={[styles.quickActionCard, styles.quickActionGreen]}
              activeOpacity={0.7}
              onPress={() => router.push('/books')}
            >
              <Feather name="book-open" size={28} color="#10B981" />
              <View style={styles.quickActionText}>
                <Text style={styles.quickActionTitle}>Jelajahi Buku</Text>
                <Text style={styles.quickActionSubtitle}>Cari buku favorit</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, styles.quickActionAmber]}
              activeOpacity={0.7}
              onPress={() => router.push('/peminjaman')}
            >
              <Feather name="clipboard" size={28} color="#D97706" />
              <View style={styles.quickActionText}>
                <Text style={styles.quickActionTitle}>Peminjaman</Text>
                <Text style={styles.quickActionSubtitle}>Lihat riwayat</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, styles.quickActionPink]}
              activeOpacity={0.7}
              onPress={() => router.push('/wishlist')}
            >
              <Feather name="heart" size={28} color="#EC4899" />
              <View style={styles.quickActionText}>
                <Text style={styles.quickActionTitle}>Wishlist</Text>
                <Text style={styles.quickActionSubtitle}>{stats.myWishlist} buku tersimpan</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, styles.quickActionBlue]}
              activeOpacity={0.7}
              onPress={() => router.push('/notifications')}
            >
              <Feather name="bell" size={28} color="#3B82F6" />
              <View style={styles.quickActionText}>
                <Text style={styles.quickActionTitle}>Notifikasi</Text>
                <Text style={styles.quickActionSubtitle}>Lihat notifikasi</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Borrows */}
        <View style={styles.recentBorrowsContainer}>
          <View style={styles.recentBorrowsHeader}>
            <View style={styles.recentBorrowsHeaderLeft}>
              <View style={styles.recentBorrowsIcon}>
                <Feather name="clipboard" size={20} color="#D97706" />
              </View>
              <View>
                <Text style={styles.sectionTitle}>Peminjaman</Text>
                <Text style={styles.sectionSubtitle}>3 peminjaman terakhir</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => router.push('/peminjaman')}>
              <Text style={styles.viewAllText}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          {recentBorrows.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="clipboard" size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateTitle}>Belum ada peminjaman</Text>
              <Text style={styles.emptyStateSubtitle}>
                Mulai pinjam buku untuk melihat riwayat di sini
              </Text>
              <TouchableOpacity
                style={styles.emptyStateButton}
                onPress={() => router.push('/books')}
              >
                <Text style={styles.emptyStateButtonText}>Jelajahi Buku</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.borrowsList}>
              {recentBorrows.map((borrow) => {
                const statusConfig = getStatusConfig(borrow.status);
                return (
                  <TouchableOpacity
                    key={borrow.id}
                    style={styles.borrowCard}
                    activeOpacity={0.7}
                    onPress={() => router.push('/peminjaman')}
                  >
                    <View style={styles.borrowCardContent}>
                      <View style={styles.borrowIconContainer}>
                        <Feather name="book-open" size={24} color="#D97706" />
                      </View>
                      <View style={styles.borrowInfo}>
                        <Text style={styles.borrowBookTitle}>{borrow.book}</Text>
                        <Text style={styles.borrowDate}>{formatDate(borrow.borrow_date)}</Text>
                      </View>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: statusConfig.color },
                      ]}
                    >
                      <Text style={[styles.statusBadgeText, { color: statusConfig.textColor }]}>
                        {statusConfig.text}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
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
          <Feather name="home" size={24} color="#D97706" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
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
    paddingBottom: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  headerIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#D97706',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 20,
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
  statsContainer: {
    padding: 20,
    gap: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  statIconGreen: {
    backgroundColor: '#10B981',
  },
  statIconAmber: {
    backgroundColor: '#D97706',
  },
  statIconYellow: {
    backgroundColor: '#F59E0B',
  },
  statIconPink: {
    backgroundColor: '#EC4899',
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#10B981',
  },
  pendingBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#92400E',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  quickActionsGrid: {
    gap: 12,
    marginTop: 16,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  quickActionGreen: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  quickActionAmber: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  quickActionPink: {
    backgroundColor: '#FDF2F8',
    borderColor: '#FBCFE8',
  },
  quickActionBlue: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  quickActionText: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  recentBorrowsContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recentBorrowsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  recentBorrowsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  recentBorrowsIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 12,
  },
  emptyStateSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
    textAlign: 'center',
  },
  emptyStateButton: {
    marginTop: 16,
    backgroundColor: '#D97706',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  emptyStateButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  borrowsList: {
    gap: 12,
  },
  borrowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  borrowCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  borrowIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  borrowInfo: {
    flex: 1,
  },
  borrowBookTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  borrowDate: {
    fontSize: 13,
    color: '#6B7280',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '600',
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