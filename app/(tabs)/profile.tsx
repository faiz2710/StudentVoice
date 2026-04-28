import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
const PRIMARY_COLOR = "#5B5CE2";
const BG_COLOR = "#F5F6FA";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.topHeader}>
        <Ionicons name="menu-outline" size={26} color={PRIMARY_COLOR} />
        <Text style={styles.headerLogoText}>VibePulse</Text>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop" }}
          style={styles.headerAvatar}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* PROFILE */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop" }}
            style={styles.profileImage}
          />

          <Text style={styles.name}>Elena Vibe</Text>
          <Text style={styles.username}>@elenaVibe</Text>

          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit Profil</Text>
          </TouchableOpacity>

          <Text style={styles.bio}>
            Digital Creator & Visual Storyteller. Exploring the intersection of fashion, tech, and editorial design.
          </Text>

          {/* STATS */}
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>128</Text>
              <Text style={styles.statLabel}>POSTINGAN</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>14.2k</Text>
              <Text style={styles.statLabel}>FOLLOWERS</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>842</Text>
              <Text style={styles.statLabel}>MENGIKUTI</Text>
            </View>
          </View>
        </View>

        {/* TAB */}
        <View style={styles.tabs}>
          <Text style={styles.activeTab}>Postingan</Text>
          <Text style={styles.tab}>Media</Text>
          <Text style={styles.tab}>Suka</Text>
        </View>

        {/* GRID CUSTOM */}
        <View style={styles.grid}>
          {/* BIG IMAGE */}
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
            }}
            style={styles.bigCard}
          />

          {/* SMALL ROW */}
          <View style={styles.row}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
              }}
              style={styles.smallCard}
            />
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
              }}
              style={styles.smallCard}
            />
          </View>

          {/* SMALL ROW */}
          <View style={styles.row}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
              }}
              style={styles.smallCard}
            />
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
              }}
              style={styles.smallCard}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },

  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 20,

  },

  headerLogoText: {
    fontSize: 22,
    fontWeight: "800",
    color: PRIMARY_COLOR,
    letterSpacing: -0.5,
  },

  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  profileSection: {
    alignItems: "flex-start",
    marginTop: 10,
    marginLeft: 30,

  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
      
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },

  username: {
    fontSize: 12,
    color: "#888",
  },

  editBtn: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 20,
  },

  editText: {
    fontSize: 12,
  },

bio: {
  fontSize: 12,
  color: "#666",
  marginTop: 10,
  textAlign: "left",
  lineHeight: 18,
  maxWidth: 280,
},

  stats: {
    flexDirection: "row",
    marginTop: 15,
    width: "100%",
    justifyContent: "space-around",
  },

  statItem: {
    alignItems: "center",
  },

  statNumber: {
    fontWeight: "700",
  },

  statLabel: {
    fontSize: 10,
    color: "#888",
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  activeTab: {
    paddingBottom: 10,
    color: PRIMARY_COLOR,
    fontWeight: "700",
    borderBottomWidth: 2,
    borderBottomColor: PRIMARY_COLOR,
  },

  tab: {
    paddingBottom: 10,
    color: "#999",
  },

  grid: {
    padding: 16,
  },

  bigCard: {
    width: "100%",
    height: 220,
    borderRadius: 20,
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  smallCard: {
    width: "48%",
    height: 140,
    borderRadius: 16,
  },
});