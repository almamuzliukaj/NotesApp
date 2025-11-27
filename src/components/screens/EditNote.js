import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView
} from "react-native";
import { useTheme } from "../context/ThemeContext";

const CATEGORIES = ["Personal", "Work", "Ideas", "Lists"];

export default function EditNote({ note, onSave, onCancel }) {
  const { colors } = useTheme();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [category, setCategory] = useState(note.category || "Personal");

  const handleSave = () => {
    const updatedNote = {
      ...note,
      title,
      content,
      category,
      date: new Date().toLocaleDateString(undefined, {
        month: "short", day: "numeric", year: "numeric",
      }),
    };
    onSave(updatedNote);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onCancel}>
          <Text style={{ color: colors.tint, fontSize: 17 }}>Cancel</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Edit Note</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={{ color: colors.tint, fontWeight: "bold", fontSize: 17 }}>Save</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1, padding: 20 }}>
          <Text style={[styles.label, { color: colors.subText }]}>CATEGORY</Text>
          <View style={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, { backgroundColor: category === cat ? colors.tint : colors.inputBg }]}
                onPress={() => setCategory(cat)}
              >
                <Text style={{ color: category === cat ? "white" : colors.text, fontSize: 12 }}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={[styles.inputTitle, { color: colors.text }]}
            placeholder="Title"
            placeholderTextColor={colors.subText}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.inputContent, { color: colors.text }]}
            placeholder="Start typing..."
            placeholderTextColor={colors.subText}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, borderBottomWidth: 0.5 },
  title: { fontSize: 17, fontWeight: "600" },
  label: { fontSize: 12, fontWeight: "600", marginBottom: 10, marginTop: 10 },
  categoryRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 20 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginRight: 8, marginBottom: 8 },
  inputTitle: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  inputContent: { fontSize: 17, lineHeight: 24, minHeight: 200 },
});