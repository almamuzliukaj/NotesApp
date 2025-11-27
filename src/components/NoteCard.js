import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "./context/ThemeContext"; 
// Note: Imports might vary depending on relative path, 
// but since this is imported BY HomeScreen, Context is accessible via hook

export default function NoteCard({ item, onPress, onDelete }) {
  // We can also pass colors as props if context structure is tricky, 
  // but let's use the hook assuming the provider wraps App.
  const { colors } = useTheme(); 

  return (
    <TouchableOpacity
      style={[styles.noteCard, { backgroundColor: colors.card }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.tagContainer}>
          <View style={[styles.dot, { backgroundColor: colors.tint }]} />
          <Text style={[styles.categoryLabel, { color: colors.subText }]}>
            {item.category || "General"}
          </Text>
        </View>
        <Text style={[styles.dateText, { color: colors.subText }]}>{item.date}</Text>
      </View>

      <Text style={[styles.noteTitle, { color: colors.text }]} numberOfLines={1}>
        {item.title || "Untitled"}
      </Text>

      <Text style={[styles.noteContent, { color: colors.subText }]} numberOfLines={3}>
        {item.content}
      </Text>

      <View style={styles.cardActions}>
        <TouchableOpacity onPress={onDelete} hitSlop={10}>
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  noteCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  tagContainer: { flexDirection: "row", alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  categoryLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  dateText: { fontSize: 12 },
  noteTitle: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  noteContent: { fontSize: 15, lineHeight: 22 },
  cardActions: { marginTop: 10, alignItems: "flex-end" },
});