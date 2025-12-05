// app/(tabs)/index.tsx
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AuthProvider, useAuth } from "../../src/context/AuthContext";
import LoginScreen from "../../src/screens/LoginScreen";
import MahasiswaListScreen from "../../src/screens/MahasiswaListScreen";

function Root() {
  const { user, loading, storedUser } = useAuth();

  console.log("RENDERING");
  console.log("Loading:", loading);
  console.log("User:", user?.email || "null");
  console.log("StoredUser:", storedUser?.email || "null");

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Cek Firebase user ATAU stored user
  // Jika salah satu ada, berarti masih login
  if (user || storedUser) {
    console.log("User terautentikasi, pindah ke MahasiswaListScreen");
    return <MahasiswaListScreen />;
  }

  if (!user && !storedUser) {
    console.log("User gaada, pindah ke LoginScreen");
    return <LoginScreen />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa"
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#6c757d"
  }
});