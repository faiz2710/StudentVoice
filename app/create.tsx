import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createPost } from "../api/api";

const PRIMARY_COLOR = "#5B52F0";
const PRIMARY_LIGHT = "#EEEDFE";
const BG_COLOR = "#F5F4FB";

const VIBES = ["HAPPY", "SAD", "ANGRY", "PEACEFUL"];
const CATEGORIES = ["#Belajar", "#Curhat", "#Project", "#Life"];

const VIBE_CONFIG: Record<string, { bg: string; activeBg: string; activeText: string; emoji: string }> = {
  HAPPY:    { bg: "#E5E7EB", activeBg: "#FEF3C7", activeText: "#B45309", emoji: "" },
  SAD:      { bg: "#E5E7EB", activeBg: "#EFF6FF", activeText: "#1D4ED8", emoji: "" },
  ANGRY:    { bg: "#E5E7EB", activeBg: "#FEF2F2", activeText: "#B91C1C", emoji: "" },
  PEACEFUL: { bg: "#E5E7EB", activeBg: "#ECFDF5", activeText: "#065F46", emoji: "" },
};

// ─── Tipe error validasi ──────────────────────────────────────────
interface FormErrors {
  caption?: string;
  tagline?: string;
  tag_kategori?: string;
  photo?: string;
}

export default function CreatePostScreen() {
  const router = useRouter();

  // Form state
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [selectedVibe, setSelectedVibe] = useState("HAPPY");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [photo, setPhoto] = useState<{ uri: string; name: string; type: string } | null>(null);

  // UI state
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  // ─── Pilih foto dari galeri ─────────────────────────────────────
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Izin Diperlukan", "Izinkan akses galeri untuk memilih foto.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      const asset = result.assets[0];
      const fileName = asset.uri.split("/").pop() || "photo.jpg";
      const fileType = fileName.endsWith(".png") ? "image/png" : "image/jpeg";
      setPhoto({ uri: asset.uri, name: fileName, type: fileType });
      // Clear error foto kalau sudah dipilih
      setErrors((prev) => ({ ...prev, photo: undefined }));
    }
  };

  // ─── Toggle kategori ────────────────────────────────────────────
  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
    setErrors((prev) => ({ ...prev, tag_kategori: undefined }));
  };

  // ─── Validasi form di FE ────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!caption.trim()) {
      newErrors.caption = "Caption tidak boleh kosong.";
    } else if (caption.trim().length < 3) {
      newErrors.caption = "Caption minimal 3 karakter.";
    }

    if (!selectedVibe) {
      newErrors.tagline = "Pilih vibe kamu dulu.";
    }

    if (selectedCategories.length === 0) {
      newErrors.tag_kategori = "Pilih minimal 1 kategori.";
    }

    if (!photo) {
      newErrors.photo = "Foto wajib dipilih.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ─── Submit POST ────────────────────────────────────────────────
  const handlePost = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      await createPost({
        photo: photo!,
        caption: caption.trim(),
        tagline: selectedVibe,
        tag_kategori: selectedCategories.join(", "),
        tag_location: location.trim(),
      });

      Alert.alert("Berhasil!", "Post kamu sudah dipublish.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (err: any) {
      if (err.errors) {
        // Error validasi dari Laravel
        const beErrors: FormErrors = {};
        if (err.errors.caption) beErrors.caption = err.errors.caption[0];
        if (err.errors.tagline) beErrors.tagline = err.errors.tagline[0];
        if (err.errors.tag_kategori) beErrors.tag_kategori = err.errors.tag_kategori[0];
        if (err.errors.photo) beErrors.photo = err.errors.photo[0];
        setErrors(beErrors);
      } else {
        Alert.alert("Gagal", err.message || "Terjadi kesalahan. Coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Post</Text>
          <TouchableOpacity
            style={[styles.postBtn, loading && { opacity: 0.6 }]}
            activeOpacity={0.85}
            onPress={handlePost}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.postBtnText}>Post</Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* User Info */}
          <View style={styles.userInfoRow}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
              }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.userName}>Alana Vibe</Text>
              <View style={styles.privacyBadge}>
                <Ionicons name="earth-outline" size={11} color={PRIMARY_COLOR} />
                <Text style={styles.privacyText}>Public</Text>
              </View>
            </View>
          </View>

          {/* Input Card */}
          <View style={styles.inputCard}>
            <TextInput
              style={styles.textInput}
              placeholder="Apa yang Anda pikirkan?"
              placeholderTextColor="#B0AEC8"
              multiline
              value={caption}
              onChangeText={(t) => {
                setCaption(t);
                setErrors((prev) => ({ ...prev, caption: undefined }));
              }}
              textAlignVertical="top"
            />
            {errors.caption && (
              <Text style={styles.errorText}>⚠ {errors.caption}</Text>
            )}

            <View style={styles.divider} />

            {/* Preview foto kalau sudah dipilih */}
            {photo ? (
              <TouchableOpacity onPress={pickImage} activeOpacity={0.85}>
                <Image source={{ uri: photo.uri }} style={styles.photoPreview} />
                <Text style={styles.changePhotoText}>Ganti Foto</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.mediaBox} onPress={pickImage} activeOpacity={0.7}>
                <View style={styles.mediaIconCircle}>
                  <Ionicons name="image-outline" size={22} color={PRIMARY_COLOR} />
                </View>
                <View>
                  <Text style={styles.mediaMainText}>Tambah Foto</Text>
                  <Text style={styles.mediaSubText}>Pilih dari galeri</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color="#C4C2D4"
                  style={{ marginLeft: "auto" }}
                />
              </TouchableOpacity>
            )}
            {errors.photo && (
              <Text style={[styles.errorText, { marginTop: 8 }]}>⚠ {errors.photo}</Text>
            )}
          </View>

          {/* Vibe Check */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconWrap, { backgroundColor: "#FEF3C7" }]}>
                <Ionicons name="happy-outline" size={14} color="#B45309" />
              </View>
              <Text style={styles.sectionTitle}>Vibe Check</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.vibeList}
            >
              {VIBES.map((vibe) => {
                const isActive = selectedVibe === vibe;
                const cfg = VIBE_CONFIG[vibe];
                return (
                  <TouchableOpacity
                    key={vibe}
                    style={[
                      styles.vibePill,
                      { backgroundColor: isActive ? cfg.activeBg : cfg.bg },
                      isActive && styles.vibePillActiveBorder,
                    ]}
                    onPress={() => setSelectedVibe(vibe)}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.vibeEmoji}>{cfg.emoji}</Text>
                    <Text style={[styles.vibeText, { color: isActive ? cfg.activeText : "#9CA3AF" }]}>
                      {vibe}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Kategori */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconWrap, { backgroundColor: PRIMARY_LIGHT }]}>
                <Ionicons name="pricetag-outline" size={14} color={PRIMARY_COLOR} />
              </View>
              <Text style={styles.sectionTitle}>Kategori</Text>
            </View>
            <View style={styles.categoriesWrap}>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategories.includes(cat);
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryPill,
                      isActive ? styles.categoryPillActive : styles.categoryPillInactive,
                    ]}
                    onPress={() => toggleCategory(cat)}
                    activeOpacity={0.75}
                  >
                    {isActive && (
                      <Ionicons name="checkmark" size={12} color={PRIMARY_COLOR} style={{ marginRight: 4 }} />
                    )}
                    <Text
                      style={[
                        styles.categoryText,
                        isActive ? styles.categoryTextActive : styles.categoryTextInactive,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {errors.tag_kategori && (
              <Text style={[styles.errorText, { marginTop: 8 }]}>⚠ {errors.tag_kategori}</Text>
            )}
          </View>

          {/* Lokasi */}
          <View style={styles.locationContainer}>
            <View style={styles.locationIconWrap}>
              <Ionicons name="location-outline" size={16} color={PRIMARY_COLOR} />
            </View>
            <TextInput
              style={styles.locationInput}
              placeholder="Tambahkan lokasi (opsional)"
              placeholderTextColor="#B0AEC8"
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG_COLOR },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EBEBF5",
    backgroundColor: BG_COLOR,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#ECECF5",
    alignItems: "center", justifyContent: "center",
  },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#1A1A2E", letterSpacing: -0.3 },
  postBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 22, paddingVertical: 9,
    borderRadius: 22, minWidth: 64, alignItems: "center",
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  postBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },

  scrollContent: { paddingTop: 20, paddingHorizontal: 20, paddingBottom: 130 },

  userInfoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 16 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: "#E5E7EB", borderWidth: 2, borderColor: "#FFFFFF" },
  userName: { fontSize: 15, fontWeight: "700", color: "#1A1A2E", marginBottom: 4 },
  privacyBadge: {
    flexDirection: "row", alignItems: "center", gap: 4,
    backgroundColor: PRIMARY_LIGHT,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, alignSelf: "flex-start",
  },
  privacyText: { fontSize: 11, color: PRIMARY_COLOR, fontWeight: "600" },

  inputCard: {
    backgroundColor: "#FFFFFF", borderRadius: 24, padding: 20,
    marginBottom: 16, borderWidth: 1, borderColor: "#EBEBF5",
  },
  textInput: { fontSize: 16, color: "#1A1A2E", minHeight: 80, lineHeight: 24, paddingBottom: 16 },
  divider: { height: 1, backgroundColor: "#F0EFF8", marginBottom: 16 },
  photoPreview: { width: "100%", height: 180, borderRadius: 16, marginBottom: 8 },
  changePhotoText: { fontSize: 13, color: PRIMARY_COLOR, fontWeight: "600", textAlign: "center" },
  mediaBox: {
    flexDirection: "row", alignItems: "center", gap: 12,
    backgroundColor: "#F8F7FE", borderRadius: 16, padding: 14,
  },
  mediaIconCircle: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: PRIMARY_LIGHT, alignItems: "center", justifyContent: "center",
  },
  mediaMainText: { fontSize: 14, fontWeight: "600", color: "#1A1A2E", marginBottom: 2 },
  mediaSubText: { fontSize: 12, color: "#9CA3AF" },

  errorText: { fontSize: 12, color: "#DC2626", marginTop: 4, fontWeight: "500" },

  section: { marginBottom: 16 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  sectionIconWrap: { width: 24, height: 24, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  sectionTitle: { fontSize: 13, fontWeight: "700", color: "#4B4B6A" },

  vibeList: { gap: 8, paddingRight: 4 },
  vibePill: {
    flexDirection: "row", alignItems: "center", gap: 6,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
    borderWidth: 1.5, borderColor: "transparent",
  },
  vibePillActiveBorder: { borderColor: "rgba(91,82,240,0.15)" },
  vibeEmoji: { fontSize: 14 },
  vibeText: { fontSize: 12, fontWeight: "700", letterSpacing: 0.3 },

  categoriesWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryPill: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 14, paddingVertical: 9,
    borderRadius: 20, borderWidth: 1.5,
  },
  categoryPillActive: { backgroundColor: PRIMARY_LIGHT, borderColor: "rgba(91,82,240,0.25)" },
  categoryPillInactive: { backgroundColor: "#FFFFFF", borderColor: "#E5E4F0" },
  categoryText: { fontSize: 13, fontWeight: "600" },
  categoryTextActive: { color: PRIMARY_COLOR },
  categoryTextInactive: { color: "#9CA3AF" },

  locationContainer: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFFFFF", borderRadius: 18,
    borderWidth: 1, borderColor: "#EBEBF5",
    paddingHorizontal: 16, paddingVertical: 14, gap: 12, marginTop: 4,
  },
  locationIconWrap: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: PRIMARY_LIGHT, alignItems: "center", justifyContent: "center",
  },
  locationInput: { flex: 1, fontSize: 14, color: "#1A1A2E" },
});