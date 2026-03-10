import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function OldProfile() {
  const [username, setUsername] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    // 🐢 Passage obligé par une Promesse (Asynchrone)
    // Le thread JS doit "attendre" la réponse du thread Natif via le Bridge
    const loadData = async () => {
      try {
        const name = await AsyncStorage.getItem("user.name");
        setUsername(name);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (isLoading) return <Text style={styles.text}>Chargement...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🐢 AsyncStorage (Bridge)</Text>
      <Text style={styles.text}>Bienvenue, {username || "Invité"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
  },
});
