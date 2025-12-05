// src/screens/MahasiswaListScreen.tsx
import { collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebaseConfig";

type Mahasiswa = {
  id: string;
  nim: string;
  nama: string;
  prodi: string;
  angkatan: number;
};

export default function MahasiswaListScreen() {
  const [data, setData] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(true);
  const { storedUser, logout } = useAuth();

  // fungsi buat ambil data mahasiswa dari firestore
  const fetchMahasiswa = async () => {
    setLoading(true);
    try {
      const colRef = collection(db, "mahasiswa");
      const snapshot = await getDocs(colRef);
      const list: Mahasiswa[] = [];
      
      // looping semua dokumen
      snapshot.docs.forEach((doc) => {
        list.push({
          id: doc.id,
          nim: doc.data().nim,
          nama: doc.data().nama,
          prodi: doc.data().prodi,
          angkatan: doc.data().angkatan,
        });
      });
      
      setData(list);
    } catch (error) {
      console.log("error ambil data:", error);
      Alert.alert("Error", "Gagal memuat data");
    }
    setLoading(false);
  };

  useEffect(() => {
    console.log("Load data mahasiswa...");
    fetchMahasiswa();
  }, []);

  // logout handler
  const handleLogout = () => {
    Alert.alert("Logout", "Yakin mau keluar?", [
      { text: "Batal" },
      {
        text: "Ya",
        onPress: () => {
          logout();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Data Mahasiswa</Text>
          {storedUser && (
            <Text style={styles.subtitle}>
              Halo {storedUser.email}
            </Text>
          )}
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Memuat data...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          onRefresh={fetchMahasiswa}
          refreshing={loading}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nama}>{item.nama}</Text>
              <View style={styles.infoRow}>
                <Text style={styles.label}>NIM:</Text>
                <Text style={styles.value}>{item.nim}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Prodi:</Text>
                <Text style={styles.value}>{item.prodi}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Angkatan:</Text>
                <Text style={styles.value}>{item.angkatan}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Tidak ada data mahasiswa</Text>
            </View>
          }
          ListFooterComponent={
            <TouchableOpacity 
              style={styles.logoutButton} 
              onPress={handleLogout}
              activeOpacity={0.7}
            >
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "white",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  listContent: {
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  nama: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    color: "#666",
    width: 80,
  },
  value: {
    fontSize: 14,
    color: "#333",
    flex: 1,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#999",
  },
  logoutButton: {
    backgroundColor: "#e74c3c",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});