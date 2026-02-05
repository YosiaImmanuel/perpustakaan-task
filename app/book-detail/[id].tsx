import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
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

interface Session {
  id: number;
  name: string;
  email: string;
}

export default function BookDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Sample data - HARUS SAMA dengan data di BooksScreen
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

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      // Simulate loading
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Set session
      setSession({ id: 1, name: 'Yosia Immanuel', email: 'yosia@gmail.com' });

      // Convert id to number and find book
      const bookId = typeof id === 'string' ? parseInt(id) : Number(id);
      console.log('Looking for book with ID:', bookId);
      
      const bookData = sampleBooks.find(b => b.id === bookId);
      
      if (bookData) {
        console.log('Book found:', bookData);
        setBook(bookData);
        // Simulate checking wishlist
        setIsWishlisted(Math.random() > 0.5);
      } else {
        console.log('Book not found');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = () => {
    if (!session) return;

    if (isWishlisted) {
      setIsWishlisted(false);
      showToast('💔 Dihapus dari Wishlist');
    } else {
      setIsWishlisted(true);
      showToast('💝 Ditambahkan ke Wishlist!');
    }
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };

  const handleBorrow = () => {
    if (!book || book.stock === 0) return;

    // Navigate to borrow confirmation page
    router.push(`/borrow-confirm/${book.id}` as any);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Pemrograman': { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' },
      'Umum': { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' },
      'Novel': { bg: '#FCE7F3', text: '#9F1239', border: '#FBCFE8' },
    };
    return colors[category as keyof typeof colors] || { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' };
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat data buku...</Text>
      </View>
    );
  }

  if (!book) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorEmoji}>📚</Text>
        <Text style={styles.errorTitle}>Buku tidak ditemukan</Text>
        <Text style={styles.errorSubtitle}>ID: {id}</Text>
        <TouchableOpacity
          style={styles.errorButton}
          onPress={() => router.back()}
        >
          <Text style={styles.errorButtonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const categoryColor = getCategoryColor(book.category);

  return (
    <View style={styles.container}>
      {/* Toast Modal */}
      <Modal
        visible={toast !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setToast(null)}
      >
        <View style={styles.toastOverlay}>
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Buku</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Book Cover Section */}
        <View style={styles.coverSection}>
          {/* Wishlist Button */}
          {session && (
            <TouchableOpacity
              style={styles.wishlistButton}
              onPress={toggleWishlist}
            >
              <Feather
                name="heart"
                size={24}
                color={isWishlisted ? '#EC4899' : '#9CA3AF'}
                fill={isWishlisted ? '#EC4899' : 'transparent'}
              />
            </TouchableOpacity>
          )}

          {/* Book Icon with Glow Effect */}
          <View style={styles.bookIconWrapper}>
            <View style={styles.glowEffect} />
            <Feather name="book-open" size={120} color="#D97706" />
          </View>

          <Text style={styles.coverLabel}>Buku Perpustakaan</Text>

          {/* Stock Badge */}
          {book.stock > 0 ? (
            <View style={styles.stockBadgeAvailable}>
              <Feather name="check-circle" size={20} color="#FFF" />
              <Text style={styles.stockBadgeText}>Tersedia ({book.stock})</Text>
            </View>
          ) : (
            <View style={styles.stockBadgeUnavailable}>
              <Feather name="x-circle" size={20} color="#FFF" />
              <Text style={styles.stockBadgeText}>Stok Habis</Text>
            </View>
          )}
        </View>

        {/* Book Details Section */}
        <View style={styles.detailsSection}>
          {/* Category Badge */}
          <View
            style={[
              styles.categoryBadge,
              {
                backgroundColor: categoryColor.bg,
                borderColor: categoryColor.border,
              },
            ]}
          >
            <Feather name="tag" size={14} color={categoryColor.text} />
            <Text style={[styles.categoryBadgeText, { color: categoryColor.text }]}>
              {book.category}
            </Text>
          </View>

          {/* Title */}
          <Text style={styles.bookTitle}>{book.title}</Text>

          {/* Info Cards */}
          <View style={styles.infoCardsContainer}>
            {/* Author */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <Feather name="user" size={20} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Penulis</Text>
                <Text style={styles.infoValue}>{book.author || '-'}</Text>
              </View>
            </View>

            {/* Publisher */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <Feather name="briefcase" size={20} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Penerbit</Text>
                <Text style={styles.infoValue}>{book.publisher || '-'}</Text>
              </View>
            </View>

            {/* Year */}
            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <Feather name="calendar" size={20} color="#D97706" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Tahun Terbit</Text>
                <Text style={styles.infoValue}>{book.year || '-'}</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.backButtonBottom}
              onPress={() => router.back()}
            >
              <Feather name="arrow-left" size={20} color="#111827" />
              <Text style={styles.backButtonText}>Kembali</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.borrowButton,
                book.stock === 0 && styles.borrowButtonDisabled,
              ]}
              onPress={handleBorrow}
              disabled={book.stock === 0}
              activeOpacity={0.8}
            >
              <Feather name="book-open" size={20} color="#FFF" />
              <Text style={styles.borrowButtonText}>
                {book.stock > 0 ? 'Pinjam Buku' : 'Tidak Tersedia'}
              </Text>
            </TouchableOpacity>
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
          <Feather name="book" size={24} color="#D97706" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Books</Text>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 40,
  },
  errorEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  errorButton: {
    backgroundColor: '#D97706',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  errorButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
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
  coverSection: {
    backgroundColor: '#FEF3C7',
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'relative',
  },
  wishlistButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FFF',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 10,
  },
  bookIconWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  glowEffect: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 200,
    height: 200,
    backgroundColor: '#F59E0B',
    borderRadius: 100,
    opacity: 0.2,
    transform: [{ translateX: -100 }, { translateY: -100 }],
    zIndex: -1,
  },
  coverLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  stockBadgeAvailable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#10B981',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#059669',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  stockBadgeUnavailable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EF4444',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#DC2626',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  stockBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  detailsSection: {
    padding: 24,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  categoryBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  bookTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
    lineHeight: 36,
  },
  infoCardsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  backButtonBottom: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E5E7EB',
    paddingVertical: 16,
    borderRadius: 12,
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  borrowButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#D97706',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  borrowButtonDisabled: {
    backgroundColor: '#9CA3AF',
    shadowOpacity: 0,
  },
  borrowButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
  toastOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 60,
  },
  toastContainer: {
    backgroundColor: '#D97706',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  toastText: {
    color: '#FFF',
    fontSize: 15,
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