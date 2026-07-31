import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { CTQ_TRAINING_CATALOG } from "../constants/ctqMissions";

export default function HomeScreen() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 16 }}>
        CTQ Categories
      </Text>

      {CTQ_TRAINING_CATALOG.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          style={{ padding: 16, backgroundColor: "#fff", marginBottom: 12 }}
          onPress={() =>
            router.push({
              pathname: "/(game)/mission",
              params: { categoryId: cat.id },
            })
          }
        >
          <Text>{cat.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
