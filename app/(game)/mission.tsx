import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function MissionScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CTQ Mission: {categoryId || "General"}</Text>
      <Text style={styles.desc}>Inspect parameters and log results for Category {categoryId || "General"}</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.replace("/home")}>
        <Text style={styles.btnText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0E1726", padding: 24, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, color: "#fff", fontWeight: "bold", marginBottom: 12 },
  desc: { fontSize: 16, color: "#94A3B8", textAlign: "center", marginBottom: 24 },
  btn: { backgroundColor: "#2563EB", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
});
