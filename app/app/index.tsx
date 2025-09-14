// app/index.tsx
import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import uuid from "react-native-uuid";
import { loadData, saveData } from "../libs/storage";

interface Category {
  id: string;
  name: string;
}

export default function HomeScreen() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    (async () => {
      const data = await loadData();
      setCategories(data.categories || []);
    })();
  }, []);

  const addCategory = async () => {
    if (!input.trim()) return;

    const newCategory: Category = {
      id: uuid.v4().toString(),
      name: input.trim(),
    };

    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    setInput("");

    const data = await loadData();
    data.categories = updatedCategories;
    await saveData(data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Categories</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.categoryCard}>
            <Text style={styles.categoryText}>{item.name}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="New category..."
        />
        <TouchableOpacity onPress={addCategory} style={styles.addButton}>
          <Text style={{ color: "#fff" }}>Add</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  categoryCard: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    marginBottom: 8,
  },
  categoryText: { fontSize: 18 },
  inputRow: { flexDirection: "row", marginTop: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    borderRadius: 6,
    justifyContent: "center",
  },
});
