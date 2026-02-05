import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Borrow {
  id: number;
  book: string;
  borrow_date: string;
  return_date: string | null;
  status: 'pending' | 'approved' | 'returned' | 'rejected';
}

export default function PeminjamanScreen() {
  const router = useRouter();
  const [borrows, setBorrows] = useState<Borrow[]>([]);
  const [filteredBorrows, setFilteredBorrows] = useState<Borrow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [returningId, setReturningId] = useState<number | null>(null);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedBorrow, setSelectedBorrow] = useState<Borrow | null>(null);

  // Sample data
  const sampleBorrows: Borrow[] = [
    { 
      id: 1, 
      book: 'Pemrograman Mobile', 
      borrow_date: '2024-11-20T14:30:00', 
      return_date: '2024-12-20T14:30:00', 
      status: 'approved' 
    },
    { 
      id: 2, 
      book: 'Analisis Program', 
      borrow_date: '2024-11-25T09:00:00', 
      return_date: '2024-12-25T09:00:00', 
      status: 'pending' 
    },
    { 
      id: 3, 
      book: 'PWD', 
      borrow_date: '2024-11-20T14:30:00', 
      return_date: '2024-12-20T14:30:00', 
      status: 'returned' 
    },
  ];

  const filters = [
    { value: 'all', label: 'Semua' },
    { value: 'pending', label: 'Menunggu' },
    { value: 'approved', label: 'Disetujui' },
    { value: 'returned', label: 'Dikembalikan' },
    { value: 'rejected', label: 'Ditolak' },
  ];

  useEffect(() => {
    fetchBorrows();
  }, []);

  useEffect(() => {
    filterBorrows();
  }, [filter, borrows]);

  const fetchBorrows = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBorrows(sampleBorrows);
      setFilteredBorrows(sampleBorrows);
    } catch (error) {
      console.error('Error fetching borrows:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBorrows();
    setRefreshing(false);
  };

  const filterBorrows = () => {
    if (filter === 'all') {
      setFilteredBorrows(borrows);
    } else {
      setFilteredBorrows(borrows.filter(borrow => borrow.status === filter));
    }
  };

  const handleReturnClick = (borrow: Borrow) => {
    setSelectedBorrow(borrow);
    setShowReturnModal(true);
  };

  const handleConfirmReturn = async () => {
    if (!selectedBorrow) return;

    setShowReturnModal(false);
    setReturningId(selectedBorrow.id);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const updatedBorrows = borrows.map(borrow =>
        borrow.id === selectedBorrow.id
          ? { ...borrow, status: 'returned' as const }
          : borrow
      );
      setBorrows(updatedBorrows);
    } catch (error) {
      console.error('Error returning book:', error);
    } finally {
      setReturningId(null);
      setSelectedBorrow(null);
    }
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: {
        bg: '#FEF3C7',
        text: '#92400E',
        icon: 'clock',
        label: 'Menunggu',
      },
      approved: {
        bg: '#D1FAE5',
        text: '#065F46',
        icon: 'check-circle',
        label: 'Disetujui',
      },
      returned: {
        bg: '#DBEAFE',
        text: '#1E40AF',
        icon: 'book-open',
        label: 'Dikembalikan',
      },
      rejected: {
        bg: '#FEE2E2',
        text: '#991B1B',
        icon: 'x-circle',
        label: 'Ditolak',
      },
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }) + ' pukul ' + date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue = (returnDate: string | null, status: string) => {
    if (!returnDate || status !== 'approved') return false;
    return new Date(returnDate) < new Date();
  };

  const statusCounts = {
    all: borrows.length,
    pending: borrows.filter(b => b.status === 'pending').length,
    approved: borrows.filter(b => b.status === 'approved').length,
    returned: borrows.filter(b => b.status === 'returned').length,
    rejected: borrows.filter(b => b.status === 'rejected').length,
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat riwayat...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Return Confirmation Modal */}
      <Modal
        visible={showReturnModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowReturnModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Book Icon */}
            <View style={styles.modalIconContainer}>
              <View style={styles.modalIconBackground}>
                <Feather name="book-open" size={40} color="#D97706" />
              </View>
            </View>

            {/* Book Title */}
            <Text style={styles.modalBookTitle}>{selectedBorrow?.book}</Text>

            {/* Dates Info */}
            <View style={styles.modalDatesContainer}>
              <View style={styles.modalDateRow}>
                <Feather name="calendar" size={16} color="#6B7280" />
                <Text style={styles.modalDateLabel}>Dipinjam:</Text>
                <Text style={styles.modalDateValue}>
                  {selectedBorrow && formatDateShort(selectedBorrow.borrow_date)}
                </Text>
              </View>
              <View style={styles.modalDateRow}>
                <Feather name="clock" size={16} color="#6B7280" />
                <Text style={styles.modalDateLabel}>Batas:</Text>
                <Text style={styles.modalDateValue}>
                  {selectedBorrow && selectedBorrow.return_date && formatDateShort(selectedBorrow.return_date)}
                </Text>
              </View>
            </View>

            {/* Return Button */}
            <TouchableOpacity
              style={styles.modalReturnButton}
              onPress={handleConfirmReturn}
            >
              <Feather name="book" size={18} color="#FFF" />
              <Text style={styles.modalReturnButtonText}>Dikembalikan</Text>
            </TouchableOpacity>

            {/* Cancel Button */}
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setShowReturnModal(false)}
            >
              <Text style={styles.modalCancelButtonText}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#111827" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Riwayat Peminjaman</Text>
            <Text style={styles.headerSubtitle}>Semua aktivitas peminjaman Anda</Text>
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
        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterScrollContent}>
              {filters.map((filterItem) => (
                <TouchableOpacity
                  key={filterItem.value}
                  style={[
                    styles.filterButton,
                    filter === filterItem.value && styles.filterButtonActive,
                  ]}
                  onPress={() => setFilter(filterItem.value)}
                >
                  <Text
                    style={[
                      styles.filterButtonText,
                      filter === filterItem.value && styles.filterButtonTextActive,
                    ]}
                  >
                    {filterItem.label}
                  </Text>
                  {statusCounts[filterItem.value as keyof typeof statusCounts] > 0 && (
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
                        {statusCounts[filterItem.value as keyof typeof statusCounts]}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Borrows List */}
        <View style={styles.borrowsContainer}>
          {filteredBorrows.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="clipboard" size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateTitle}>
                {filter === 'all'
                  ? 'Belum ada riwayat peminjaman'
                  : `Tidak ada peminjaman dengan status "${filters.find(f => f.value === filter)?.label}"`}
              </Text>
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
            filteredBorrows.map((borrow) => {
              const statusConfig = getStatusConfig(borrow.status);
              const overdue = isOverdue(borrow.return_date, borrow.status);

              return (
                <View key={borrow.id} style={styles.borrowCard}>
                  {/* Book Icon */}
                  <View style={styles.borrowIconContainer}>
                    <Feather name="book-open" size={32} color="#D97706" />
                  </View>

                  {/* Borrow Info */}
                  <View style={styles.borrowInfo}>
                    <Text style={styles.borrowBookTitle} numberOfLines={2}>
                      {borrow.book}
                    </Text>

                    {/* Dates */}
                    <View style={styles.borrowDates}>
                      <View style={styles.dateItem}>
                        <Feather name="calendar" size={14} color="#6B7280" />
                        <Text style={styles.dateLabel}>Dipinjam:</Text>
                        <Text style={styles.dateValue} numberOfLines={1}>
                          {formatDate(borrow.borrow_date)}
                        </Text>
                      </View>

                      {borrow.return_date && (
                        <View style={styles.dateItem}>
                          <Feather name="clock" size={14} color="#6B7280" />
                          <Text style={styles.dateLabel}>Batas:</Text>
                          <Text style={styles.dateValue} numberOfLines={1}>
                            {formatDate(borrow.return_date)}
                          </Text>
                        </View>
                      )}
                    </View>

                    {/* Status & Actions */}
                    <View style={styles.borrowActions}>
                      {/* Status Badge */}
                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: statusConfig.bg },
                        ]}
                      >
                        <Feather name={statusConfig.icon as any} size={14} color={statusConfig.text} />
                        <Text style={[styles.statusBadgeText, { color: statusConfig.text }]}>
                          {statusConfig.label}
                        </Text>
                      </View>

                      {/* Overdue Warning */}
                      {overdue && (
                        <View style={styles.overdueWarning}>
                          <Feather name="alert-circle" size={12} color="#DC2626" />
                          <Text style={styles.overdueWarningText}>Terlambat!</Text>
                        </View>
                      )}
                    </View>

                    {/* Return Button */}
                    {borrow.status === 'approved' && (
                      <TouchableOpacity
                        style={[
                          styles.returnButton,
                          returningId === borrow.id && styles.returnButtonDisabled,
                        ]}
                        onPress={() => handleReturnClick(borrow)}
                        disabled={returningId === borrow.id}
                      >
                        {returningId === borrow.id ? (
                          <>
                            <ActivityIndicator size="small" color="#FFF" />
                            <Text style={styles.returnButtonText}>Memproses...</Text>
                          </>
                        ) : (
                          <>
                            <Feather name="rotate-cw" size={16} color="#FFF" />
                            <Text style={styles.returnButtonText}>Kembalikan Buku</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })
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
          <Feather name="clipboard" size={24} color="#D97706" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Borrow</Text>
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  modalIconContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalIconBackground: {
    width: 80,
    height: 80,
    backgroundColor: '#FEF3C7',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBookTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalDatesContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  modalDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalDateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    minWidth: 70,
  },
  modalDateValue: {
    fontSize: 14,
    color: '#111827',
    flex: 1,
  },
  modalReturnButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  modalReturnButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalCancelButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  modalCancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  // Header Styles
  header: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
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
  filterContainer: {
    paddingLeft: 20,
    paddingVertical: 16,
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
  borrowsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginTop: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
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
  borrowCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  borrowIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  borrowInfo: {
    gap: 8,
  },
  borrowBookTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 24,
  },
  borrowDates: {
    gap: 6,
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  dateValue: {
    fontSize: 13,
    color: '#374151',
    flex: 1,
  },
  borrowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  overdueWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  overdueWarningText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
  },
  returnButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  returnButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  returnButtonText: {
    color: '#FFF',
    fontSize: 14,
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