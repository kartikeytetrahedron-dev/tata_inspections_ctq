import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useTraining } from "../contexts/TrainingContext";

export default function EmployeeInfoScreen() {
  const router = useRouter();
  const { setEmployee } = useTraining();

  const [name, setName] = useState("");
  const [empId, setEmpId] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  /* =========================
     VALIDATION
  ========================= */
  const validateForm = () => {
    if (!name.trim()) {
      Alert.alert("Validation Error", "Please enter Employee Name.");
      return false;
    }
    if (!empId.trim()) {
      Alert.alert("Validation Error", "Please enter Employee ID.");
      return false;
    }
    if (!photo) {
      Alert.alert("Validation Error", "Please upload or capture a photo.");
      return false;
    }
    return true;
  };

  /* =========================
     IMAGE PICKERS
  ========================= */
  const pickFromGallery = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Gallery access is needed.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const capturePhoto = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Camera access is needed.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  /* =========================
     SUBMIT
  ========================= */
  const handleSubmit = () => {
    if (!validateForm()) return;

    setEmployee({
      name,
      id: empId,
      photo,
    });

    router.replace("/home");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Employee Information</Text>

      <TextInput
        style={styles.input}
        placeholder="Employee Name"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Employee ID"
        placeholderTextColor="#aaa"
        value={empId}
        onChangeText={setEmpId}
      />

      <View style={styles.photoBox}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} />
        ) : (
          <Text style={{ color: "#aaa" }}>No Photo</Text>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={pickFromGallery}>
        <Text style={styles.btnText}>Choose Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={capturePhoto}>
        <Text style={styles.btnText}>Capture Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.submit}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>Start Training</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#0F2027",
    minHeight: "100%",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    backgroundColor: "#1a374d",
    color: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    borderRadius: 8,
    marginBottom: 15,
  },
  photoBox: {
    width: 160,
    height: 160,
    backgroundColor: "#123",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
    overflow: "hidden",
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  button: {
    width: "100%",
    backgroundColor: "#1E90FF",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  submit: {
    backgroundColor: "#4CAF50",
    width: "100%",
    paddingVertical: 16,
    marginTop: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
