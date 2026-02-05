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
  FlatList,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface WishlistBook {
  book_id: number;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: number;
  stock: number;
}

export default function WishlistScreen() {
  const router = useRouter();
  const [books, setBooks] = useState<WishlistBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const categoryNames: { [key: number]: string } = {
    1: 'Pemrograman',
    2: 'Umum',
    3: 'Novel',
  };

  // Sample data
  const sampleBooks: WishlistBook[] = [
    {
      book_id: 1,
      title: 'Pemrograman Mobile',
      author: 'Pak Hajid',
      publisher: 'Yosia',
      year: 2025,
      category: 1,
      stock: 5
    }
  ];

  useEffect(() => {
    loadWishlist();
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const loadWishlist = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBooks(sampleBooks);
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWishlist();
    setRefreshing(false);
  };

  const removeFromWishlist = (bookId: number) => {
    const updatedBooks = books.filter(b => b.book_id !== bookId);
    setBooks(updatedBooks);
    setToast('💔 Dihapus dari Wishlist');
  };

  const handleBorrowBook = (bookId: number) => {
    router.push(`/book-detail/${bookId}`);
  };

  const getCategoryColor = (category: number) => {
    const colors = {
      1: { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' },
      2: { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' },
      3: { bg: '#FCE7F3', text: '#9F1239', border: '#FBCFE8' },
    };
    return colors[category as keyof typeof colors] || { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' };
  };

  const renderBookCard = ({ item }: { item: WishlistBook }) => {
    const categoryColor = getCategoryColor(item.category);

    return (
      <TouchableOpacity
        style={styles.bookCard}
        activeOpacity={0.7}
        onPress={() => router.push(`/book-detail/${item.book_id}`)}
      >
        {/* Book Cover Section */}
        <View style={styles.bookCover}>
          {/* Wishlist Button */}
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={() => removeFromWishlist(item.book_id)}
          >
            <Feather name="heart" size={20} color="#EC4899" fill="#EC4899" />
          </TouchableOpacity>

          {/* Book Icon */}
          <View style={styles.bookIconContainer}>
            <Feather name="book-open" size={80} color="#D97706" />
          </View>

          {/* Stock Badge */}
          {item.stock > 0 ? (
            <View style={styles.stockBadgeAvailable}>
              <View style={styles.stockBadgeDot} />
              <Text style={styles.stockBadgeText}>Tersedia ({item.stock})</Text>
            </View>
          ) : (
            <View style={styles.stockBadgeUnavailable}>
              <View style={styles.stockBadgeDotGray} />
              <Text style={styles.stockBadgeText}>Stok Habis</Text>
            </View>
          )}
        </View>

        {/* Book Info Section */}
        <View style={styles.bookInfo}>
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
            <Text style={[styles.categoryBadgeText, { color: categoryColor.text }]}>
              {categoryNames[item.category] || 'Lainnya'}
            </Text>
          </View>

          {/* Title */}
          <Text style={styles.bookTitle} numberOfLines={2}>
            {item.title}
          </Text>

          {/* Author */}
          <Text style={styles.bookAuthor} numberOfLines={1}>
            oleh {item.author}
          </Text>

          {/* Publisher & Year */}
          <Text style={styles.bookMeta} numberOfLines={1}>
            {item.publisher} • {item.year}
          </Text>

          {/* Borrow Button */}
          <TouchableOpacity
            style={[
              styles.borrowButton,
              item.stock === 0 && styles.borrowButtonDisabled,
            ]}
            onPress={() => handleBorrowBook(item.book_id)}
            disabled={item.stock === 0}
          >
            <Feather name="book-open" size={18} color="#FFF" />
            <Text style={styles.borrowButtonText}>
              {item.stock > 0 ? 'Pinjam Buku' : 'Tidak Tersedia'}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Memuat wishlist...</Text>
      </View>
    );
  }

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
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#111827" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Wishlist Anda</Text>
            <Text style={styles.headerSubtitle}>Koleksi buku yang Anda simpan</Text>
          </View>
        </View>

        {/* Counter */}
        {books.length > 0 && (
          <View style={styles.counterContainer}>
            <Text style={styles.counterText}>
              Menampilkan <Text style={styles.counterTextBold}>{books.length}</Text> buku
            </Text>
          </View>
        )}
      </View>

      {/* Books List */}
      {books.length === 0 ? (
        <View style={styles.emptyState}>
          <Feather name="heart" size={80} color="#D1D5DB" />
          <Text style={styles.emptyStateTitle}>Wishlist Anda masih kosong</Text>
          <Text style={styles.emptyStateSubtitle}>
            Mulai tambahkan buku favorit ke wishlist Anda
          </Text>
          <TouchableOpacity
            style={styles.emptyStateButton}
            onPress={() => router.push('/books')}
          >
            <Text style={styles.emptyStateButtonText}>Jelajahi Buku</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={books}
          renderItem={renderBookCard}
          keyExtractor={(item) => item.book_id.toString()}
          numColumns={2}
          contentContainerStyle={styles.booksGrid}
          columnWrapperStyle={styles.booksRow}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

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
          onPress={() => router.push('/wishlist')}
        >
          <Feather name="heart" size={24} color="#D97706" />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Wishlist</Text>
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
    marginBottom: 12,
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
  counterContainer: {
    paddingTop: 8,
  },
  counterText: {
    fontSize: 14,
    color: '#374151',
  },
  counterTextBold: {
    fontWeight: '700',
    color: '#111827',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginTop: 16,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  emptyStateButton: {
    marginTop: 24,
    backgroundColor: '#D97706',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  emptyStateButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  booksGrid: {
    padding: 16,
    paddingBottom: 100,
  },
  booksRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  bookCard: {
    flex: 1,
    maxWidth: '48%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  bookCover: {
    height: 180,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    backgroundColor: '#FFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 10,
  },
  bookIconContainer: {
    transform: [{ scale: 1 }],
  },
  stockBadgeAvailable: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#059669',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  stockBadgeUnavailable: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DC2626',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  stockBadgeDot: {
    width: 6,
    height: 6,
    backgroundColor: '#FFF',
    borderRadius: 3,
  },
  stockBadgeDotGray: {
    width: 6,
    height: 6,
    backgroundColor: '#FFF',
    borderRadius: 3,
  },
  stockBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFF',
  },
  bookInfo: {
    padding: 12,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
    lineHeight: 18,
  },
  bookAuthor: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  bookMeta: {
    fontSize: 10,
    color: '#9CA3AF',
    marginBottom: 12,
  },
  borrowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#D97706',
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  borrowButtonDisabled: {
    backgroundColor: '#9CA3AF',
    shadowOpacity: 0,
  },
  borrowButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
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