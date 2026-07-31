import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function ParameterSelectionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Inspection CTQ Parameter Selection</Text>
        <Text style={styles.subtitle}>Select parameters to inspect for Station 0</Text>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.cardTitle}>⚡ Start Inspection</Text>
          <Text style={styles.cardDesc}>Proceed to CTQ inspection catalog</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E1726",
  },
  content: {
    padding: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#8899A6",
    marginBottom: 24,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 12,
    width: "100%",
    borderWidth: 1,
    borderColor: "#334155",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#38BDF8",
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: "#94A3B8",
  },
});
