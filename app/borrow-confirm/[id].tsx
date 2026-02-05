import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

interface Book {
  id: number;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  stock: number;
}

interface User {
  id: number;
  name: string;
  email: string;
  address: string;
}

export default function BorrowConfirmationScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [book, setBook] = useState<Book | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(0));
  const [fadeAnim] = useState(new Animated.Value(0));

  // Sample data
  const sampleBooks: Book[] = [
    { 
      id: 1, 
      title: 'Pemrograman Mobile', 
      author: 'Pak Hajid', 
      publisher: 'Yosia', 
      year: 2025, 
      category: 'Pemrograman', 
      stock: 5 
    },
    { 
      id: 2, 
      title: 'Analisis Program', 
      author: 'Pak Ageng', 
      publisher: 'Yosia', 
      year: 2025, 
      category: 'Pemrograman', 
      stock: 5 
    },
    { 
      id: 3, 
      title: 'PWD', 
      author: 'Pak Joy', 
      publisher: 'Yosia', 
      year: 2025, 
      category: 'Pemrograman', 
      stock: 5 
    },
    { 
      id: 4, 
      title: 'BD', 
      author: 'Pak Tama', 
      publisher: 'Yosia', 
      year: 2025, 
      category: 'Pemrograman', 
      stock: 5 
    },
  ];

  const sampleUser: User = {
    id: 1,
    name: 'Yosia Immanuel',
    email: 'yosia@gmail.com',
    address: 'Jl. Pekapuran, Depok'
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  useEffect(() => {
    if (showSuccessModal) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      fadeAnim.setValue(0);
    }
  }, [showSuccessModal]);

  const fetchData = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Set user
      setUser(sampleUser);

      // Get book
      const bookId = typeof id === 'string' ? parseInt(id) : Number(id);
      const bookData = sampleBooks.find(b => b.id === bookId);
      
      if (bookData) {
        setBook(bookData);
      } else {
        router.back();
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting || !book) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success - show modal
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Error submitting:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStayHere = () => {
    setShowSuccessModal(false);
  };

  const handleGoToHistory = () => {
    setShowSuccessModal(false);
    router.push('/peminjaman');
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading || !user || !book) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat data...</Text>
      </View>
    );
  }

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
        <Text style={styles.headerTitle}>Konfirmasi Peminjaman</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Page Title Section */}
        <View style={styles.titleSection}>
          <View style={styles.iconContainer}>
            <Feather name="book-open" size={32} color="#FFF" />
          </View>
          <Text style={styles.pageTitle}>Pengajuan Peminjaman Buku</Text>
          <Text style={styles.pageSubtitle}>
            Periksa data di bawah ini sebelum mengajukan peminjaman
          </Text>
        </View>

        {/* User Data Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Feather name="user" size={20} color="#D97706" />
            </View>
            <Text style={styles.sectionTitle}>Data Peminjam</Text>
          </View>

          <View style={styles.cardContainer}>
            {/* Name */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="user" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Nama Lengkap</Text>
                <Text style={styles.infoValue}>{user.name}</Text>
              </View>
            </View>

            {/* Email */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="mail" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{user.email}</Text>
              </View>
            </View>

            {/* Address */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="map-pin" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Alamat</Text>
                <Text style={styles.infoValue}>{user.address}</Text>
              </View>
            </View>

            {/* Date */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="calendar" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Tanggal Pengajuan</Text>
                <Text style={styles.infoValue}>{formatDate()}</Text>
              </View>
            </View>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Feather name="info" size={18} color="#2563EB" />
            <View style={styles.infoBoxTextContainer}>
              <Text style={styles.infoBoxTitle}>Informasi Penting:</Text>
              <Text style={styles.infoBoxText}>
                Pastikan data Anda sudah benar. Pengajuan akan diproses oleh admin dalam 1-2 hari kerja.
              </Text>
            </View>
          </View>
        </View>

        {/* Book Data Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Feather name="book" size={20} color="#D97706" />
            </View>
            <Text style={styles.sectionTitle}>Data Buku</Text>
          </View>

          {/* Book Preview */}
          <View style={styles.bookPreviewCard}>
            <View style={styles.bookPreviewIconContainer}>
              <Feather name="book-open" size={48} color="#D97706" />
            </View>
            <View style={styles.bookPreviewTextContainer}>
              <Text style={styles.bookPreviewTitle}>{book.title}</Text>
              <Text style={styles.bookPreviewSubtitle}>Buku yang akan dipinjam</Text>
            </View>
          </View>

          <View style={styles.cardContainer}>
            {/* Author */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="user" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Penulis</Text>
                <Text style={styles.infoValue}>{book.author}</Text>
              </View>
            </View>

            {/* Publisher */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="briefcase" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Penerbit</Text>
                <Text style={styles.infoValue}>{book.publisher}</Text>
              </View>
            </View>

            {/* Year */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconBox}>
                <Feather name="calendar" size={18} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Tahun Terbit</Text>
                <Text style={styles.infoValue}>{book.year}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={[
              styles.submitButton,
              isSubmitting && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <ActivityIndicator size="small" color="#FFF" />
                <Text style={styles.submitButtonText}>Memproses...</Text>
              </>
            ) : (
              <>
                <Feather name="check-circle" size={20} color="#FFF" />
                <Text style={styles.submitButtonText}>Ajukan Peminjaman</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
            disabled={isSubmitting}
          >
            <Feather name="arrow-left" size={20} color="#111827" />
            <Text style={styles.cancelButtonText}>Kembali</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="none"
        statusBarTranslucent
      >
        <Animated.View 
          style={[
            styles.modalOverlay,
            { opacity: fadeAnim }
          ]}
        >
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            {/* Success Icon with Animation */}
            <View style={styles.successIconContainer}>
              <View style={styles.successIconCircle}>
                <Feather name="clock" size={48} color="#D97706" />
              </View>
              <View style={styles.successIconGlow} />
            </View>

            {/* Title */}
            <Text style={styles.modalTitle}>Menunggu Konfirmasi</Text>

            {/* Message */}
            <Text style={styles.modalMessage}>
              Pengajuan peminjaman buku <Text style={styles.modalBookTitle}>"{book?.title}"</Text> telah berhasil dikirim!
            </Text>

            {/* Info Card */}
            <View style={styles.modalInfoCard}>
              <View style={styles.modalInfoRow}>
                <Feather name="check-circle" size={16} color="#059669" />
                <Text style={styles.modalInfoText}>Admin akan memproses dalam 1-2 hari kerja</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Feather name="bell" size={16} color="#059669" />
                <Text style={styles.modalInfoText}>Anda akan mendapat notifikasi email</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Feather name="list" size={16} color="#059669" />
                <Text style={styles.modalInfoText}>Cek status di halaman Riwayat Peminjaman</Text>
              </View>
            </View>

            {/* Buttons */}
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={styles.primaryModalButton}
                onPress={handleGoToHistory}
                activeOpacity={0.8}
              >
                <Feather name="list" size={20} color="#FFF" />
                <Text style={styles.primaryModalButtonText}>Lihat Riwayat</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryModalButton}
                onPress={handleStayHere}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryModalButtonText}>Tetap di Sini</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  titleSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  iconContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#D97706',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  cardContainer: {
    gap: 12,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  infoIconBox: {
    width: 36,
    height: 36,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 20,
  },
  infoBox: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#93C5FD',
    marginTop: 16,
  },
  infoBoxTextContainer: {
    flex: 1,
  },
  infoBoxTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 4,
  },
  infoBoxText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1E3A8A',
    lineHeight: 18,
  },
  bookPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    backgroundColor: '#FEF3C7',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FDE68A',
    marginBottom: 16,
  },
  bookPreviewIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bookPreviewTextContainer: {
    flex: 1,
  },
  bookPreviewTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
  },
  bookPreviewSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  actionSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 12,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#D97706',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#9CA3AF',
    shadowOpacity: 0,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#E5E7EB',
    paddingVertical: 16,
    borderRadius: 12,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 10,
  },
  successIconContainer: {
    position: 'relative',
    marginBottom: 24,
  },
  successIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FDE68A',
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  successIconGlow: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#D97706',
    opacity: 0.15,
    transform: [{ scale: 1.3 }],
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  modalBookTitle: {
    fontWeight: '700',
    color: '#D97706',
  },
  modalInfoCard: {
    width: '100%',
    backgroundColor: '#F0FDF4',
    borderRadius: 16,
    padding: 20,
    gap: 14,
    marginBottom: 28,
    borderWidth: 2,
    borderColor: '#BBF7D0',
  },
  modalInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalInfoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#166534',
    lineHeight: 20,
  },
  modalButtonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryModalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#D97706',
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryModalButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  secondaryModalButton: {
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  secondaryModalButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
  },
});