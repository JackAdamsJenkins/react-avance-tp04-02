import React from "react";
import { Text, View } from "react-native";
import { createMMKV } from "react-native-mmkv";

export const storage = createMMKV();

export default function NewProfile() {
  // ⚡ Lecture Synchrone et Instantanée
  // Pas d'await, pas de bridge, pas d'attente.
  // Le JS lit directement dans la mémoire native.
  const username = storage.getString("user.name");

  return (
    <View>
      <Text>Bienvenue, {username || "Invité"}</Text>
    </View>
  );
}
