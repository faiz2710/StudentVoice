import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
const PRIMARY_COLOR = "#4F46E5";
const BG_COLOR = "#F8F9FA";

const TRENDING_DATA = [
  {
    id: "1",
    category: "TEKNOLOGI",
    title: "Masa Depan Gaming: Integrasi AI di Dunia Terbuka",
    time: "2 jam yang lalu",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "2",
    category: "GAYA HIDUP",
    title: "Menemukan Ketenangan di Tengah Hiruk Pikuk Kota",
    time: "4 jam yang lalu",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop",
  },
];

const LATEST_NEWS_DATA = [
  {
    id: "1",
    category: "EKONOMI",
    categoryColor: "#4F46E5",
    source: "Portal Bisnis",
    title: "Pertumbuhan Startup di Asia Tenggara Mencapai Rekor Baru Tahun Ini",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    category: "GAYA HIDUP",
    categoryColor: "#4F46E5",
    source: "Urban Life",
    title: "Tren Fashion Retro Kembali Mendominasi Runway Paris Fashion Week",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "3",
    category: "SAINS",
    categoryColor: "#4F46E5",
    source: "Info Sains",
    title:
      "Terobosan Baru dalam Teknologi Baterai Berbasis Air untuk Penyimpanan Energi",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "4",
    category: "KESEHATAN",
    categoryColor: "#4F46E5",
    source: "Health Plus",
    title: "Pola Makan Plant-Based Terbukti Kurangi Risiko Penyakit Kronis",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format&fit=crop",
  },
];

export default function ExploreScreen() {
  const renderHeader = () => (
    <View style={styles.topHeader}>
      <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Ionicons name="menu-outline" size={28} color={PRIMARY_COLOR} />
      </TouchableOpacity>
      <Text style={styles.headerLogoText}>VibePulse</Text>
      <TouchableOpacity>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
          }}
          style={styles.headerAvatar}
        />
      </TouchableOpacity>
    </View>
  );

  const renderTrendingItem = ({
    item,
  }: {
    item: (typeof TRENDING_DATA)[0];
  }) => (
    <TouchableOpacity activeOpacity={0.9} style={styles.trendingCard}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.trendingImage}
        imageStyle={{ borderRadius: 24 }}
      >
        <View style={styles.trendingOverlay}>
          <View style={styles.trendingCategoryBadge}>
            <Text style={styles.trendingCategoryText}>{item.category}</Text>
          </View>
          <Text style={styles.trendingTitle} numberOfLines={3}>
            {item.title}
          </Text>
          <View style={styles.trendingTimeRow}>
            <Ionicons name="time-outline" size={14} color="#E5E7EB" />
            <Text style={styles.trendingTimeText}>{item.time}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {renderHeader()}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Jelajahi Berita</Text>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari topik, berita, atau tren..."
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionHeaderLeft}>
            <Ionicons name="trending-up" size={20} color="#1A1A1A" />
            <Text style={styles.sectionTitle}>Trending</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={TRENDING_DATA}
          keyExtractor={(item) => item.id}
          renderItem={renderTrendingItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingListContent}
          snapToInterval={296}
          decelerationRate="fast"
        />

        <View
          style={[
            styles.sectionHeader,
            { marginTop: 32, paddingHorizontal: 24 },
          ]}
        >
          <Text style={styles.sectionTitle}>Berita Terbaru</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="filter" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.latestNewsContainer}>
          {LATEST_NEWS_DATA.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.newsItem}
              activeOpacity={0.7}
            >
              <View style={styles.newsContent}>
                <View style={styles.newsMetaRow}>
                  <Text
                    style={[styles.newsCategory, { color: item.categoryColor }]}
                  >
                    {item.category}
                  </Text>
                  <View style={styles.metaDot} />
                  <Text style={styles.newsSource}>{item.source}</Text>
                </View>
                <Text style={styles.newsTitle} numberOfLines={3}>
                  {item.title}
                </Text>
              </View>
              <Image source={{ uri: item.image }} style={styles.newsImage} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.loadMoreBtn}>
          <Text style={styles.loadMoreText}>Muat Berita Lainnya</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    zIndex: 10,
  },
  headerLogoText: {
    fontSize: 22,
    fontWeight: "800",
    color: PRIMARY_COLOR,
    letterSpacing: -0.5,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E5E7EB",
  },

  scrollContent: {
    paddingTop: 10,
    paddingBottom: 130,
    backgroundColor: BG_COLOR,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A1A1A",
    paddingHorizontal: 24,
    marginBottom: 16,
    letterSpacing: -0.5,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 24,
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 26,
    marginBottom: 32,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#1A1A1A",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  seeAllText: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    fontWeight: "600",
  },
  filterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },

  trendingListContent: {
    paddingHorizontal: 24,
    gap: 16,
  },
  trendingCard: {
    width: 280,
    height: 360,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  trendingImage: {
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  trendingOverlay: {
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    height: "100%",
    justifyContent: "flex-end",
  },
  trendingCategoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FEEBC8",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  trendingCategoryText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#C05621",
    letterSpacing: 0.5,
  },
  trendingTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    lineHeight: 28,
    marginBottom: 12,
  },
  trendingTimeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  trendingTimeText: {
    fontSize: 12,
    color: "#E5E7EB",
  },

  latestNewsContainer: {
    paddingHorizontal: 24,
    gap: 24,
    marginBottom: 32,
  },
  newsItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },
  newsContent: {
    flex: 1,
  },
  newsMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  newsCategory: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 8,
  },
  newsSource: {
    fontSize: 12,
    color: "#6B7280",
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    lineHeight: 22,
  },
  newsImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E5E7EB",
  },

  loadMoreBtn: {
    marginHorizontal: 24,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  loadMoreText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A1A1A",
  },
});