import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { getPosts, Post } from "../../api/api";

const PRIMARY_COLOR = "#4F46E5";
const BG_COLOR = "#F4F6F9";
const BASE_URL = "http://172.16.0.96:8000";

// Mapping tagline → warna badge mood
const MOOD_STYLE: Record<string, { color: string; bg: string }> = {
  HAPPY: { color: "#C05621", bg: "#FEEBC8" },
  SAD: { color: "#1D4ED8", bg: "#EFF6FF" },
  ANGRY: { color: "#B91C1C", bg: "#FEF2F2" },
  PEACEFUL: { color: "#065F46", bg: "#ECFDF5" },
  PRODUCTIVE: { color: "#4F46E5", bg: "#EEEDFF" },
};

const getMoodStyle = (tagline: string) =>
  MOOD_STYLE[tagline?.toUpperCase()] ?? { color: "#4B5563", bg: "#F3F4F6" };

export default function HomeScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ─── Fetch posts dari API ─────────────────────────────────────
  const fetchPosts = useCallback(async () => {
    try {
      setError(null);
      const res = await getPosts(1);
      setPosts(res.data);
    } catch (err: any) {
      setError(err.message || "Gagal memuat post.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  // ─── Header ───────────────────────────────────────────────────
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

  // ─── Render tiap post card ────────────────────────────────────
  const renderPost = ({ item }: { item: Post }) => {
    const mood = getMoodStyle(item.tagline);
    const imageUrl = item.photo?.startsWith("photos/")
      ? `${BASE_URL}/storage/${item.photo}`
      : `${BASE_URL}/storage/photos/${item.photo}`;
    return (
      <TouchableOpacity onPress={() => router.push(`/edit/${item.id}` as any)} activeOpacity={0.8}>
      <View style={styles.postCard}>
        {/* Post Header */}
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={18} color={PRIMARY_COLOR} />
            </View>
            <View>
              <Text style={styles.userName}>Pengguna</Text>
              {item.tag_location ? (
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color="#666" />
                  <Text style={styles.locationText}>{item.tag_location}</Text>
                </View>
              ) : null}
            </View>
          </View>
          <View style={[styles.moodBadge, { backgroundColor: mood.bg }]}>
            <Text style={[styles.moodText, { color: mood.color }]}>
              {item.tagline?.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Foto */}
        <Image
          source={{ uri: imageUrl }}
          style={styles.postImage}
          resizeMode="cover"
        />

        {/* Caption */}
        <Text style={styles.postText}>{item.caption}</Text>

        {/* Tag Kategori */}
        {item.tag_kategori ? (
          <Text style={styles.postTags}>
            {item.tag_kategori
              .split(",")
              .map((t) => t.trim())
              .join("  ")}
          </Text>
        ) : null}

        <View style={styles.divider} />

        {/* Actions */}
        <View style={styles.actionRow}>
          <View style={styles.actionLeft}>
            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="heart-outline" size={22} color="#9CA3AF" />
              <Text style={styles.actionText}>{item.likes_count}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="chatbubble-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="repeat-outline" size={22} color="#9CA3AF" />
              <Text style={styles.actionText}>{item.repost_count}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.actionBtnRight}>
            <Ionicons name="share-social-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>
      </TouchableOpacity>
    );
  };

  // ─── Loading state ────────────────────────────────────────────
  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        {renderHeader()}
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={PRIMARY_COLOR} />
          <Text style={styles.stateText}>Memuat post...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ─── Error state ──────────────────────────────────────────────
  if (error) {
    return (
      <SafeAreaView style={styles.safe}>
        {renderHeader()}
        <View style={styles.centered}>
          <Ionicons name="cloud-offline-outline" size={52} color="#D1D5DB" />
          <Text style={styles.stateTitle}>Gagal memuat</Text>
          <Text style={styles.stateText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchPosts}>
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ─── Main ─────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {renderHeader()}

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPost}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={PRIMARY_COLOR}
          />
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Ionicons name="images-outline" size={52} color="#D1D5DB" />
            <Text style={styles.stateTitle}>Belum ada post</Text>
            <Text style={styles.stateText}>Jadilah yang pertama posting!</Text>
          </View>
        }
      />

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => router.push("/create")}
      >
        <Ionicons name="pencil" size={24} color="#FFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // Header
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

  // List
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 130,
    backgroundColor: BG_COLOR,
    flexGrow: 1,
  },

  // Post Card
  postCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEEDFF",
    alignItems: "center",
    justifyContent: "center",
  },
  userName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: "#666",
  },
  moodBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  moodText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  postImage: {
    width: "100%",
    height: 280,
    borderRadius: 24,
    marginBottom: 16,
    backgroundColor: "#E5E7EB",
  },
  postText: {
    fontSize: 15,
    color: "#1A1A1A",
    lineHeight: 22,
    marginBottom: 8,
  },
  postTags: {
    fontSize: 14,
    fontWeight: "600",
    color: PRIMARY_COLOR,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginBottom: 16,
  },

  // Actions
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  actionBtnRight: {
    padding: 4,
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 110,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: PRIMARY_COLOR,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 20,
  },

  // Bottom Navigation (tetap ada)
  bottomNavContainer: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 30 : 20,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 20,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    width: "85%",
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
  },
  navItem: {
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  navItemActive: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEEDFF",
    alignItems: "center",
    justifyContent: "center",
  },

  // States
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    marginTop: 12,
  },
  stateText: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 4,
    textAlign: "center",
    paddingHorizontal: 32,
  },
  retryBtn: {
    marginTop: 16,
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  retryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
