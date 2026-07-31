import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { loginUser } from "../services/auth";
import { auth } from "../firebase/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

// inside handleLogin:
const handleLogin = async () => {
  try {
    const user = await loginUser(email, password);
    Alert.alert("✅ Success", `Welcome ${user.email}!`, [
      { text: "Continue", onPress: () => router.replace("/home") },
    ]);
  } catch (error: any) {
    Alert.alert("❌ Login Failed", error.message);
  }
};

// optional: auto-redirect if already logged in
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (user) router.replace("/home");
  });
  return unsubscribe;
}, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>🔐 Welcome Back</Text>
        <Text style={styles.subtitle}>Log in to continue your SOP training</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#aaa"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

<TouchableOpacity onPress={() => router.push("/signup")}>
  <Text style={styles.linkText}>Don’t have an account? Sign Up</Text>
</TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F2027",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  box: {
    backgroundColor: "#132743",
    padding: 30,
    borderRadius: 12,
    width: "90%",
    alignItems: "center",
  },
  title: {
    color: "#63b3ed",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 10,
  },
  subtitle: {
    color: "#d0e7ff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  input: {
    width: "100%",
    backgroundColor: "#1a374d",
    color: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 14,
    borderRadius: 8,
    width: "100%",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
  linkText: {
    color: "#63b3ed",
    fontWeight: "600",
    marginTop: 15,
  },
});
