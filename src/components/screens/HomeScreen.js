import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  Modal,
  Keyboard, // Import Keyboard
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "../context/ThemeContext";
import * as Storage from "../storage/notesStorage";
import NoteCard from "../NoteCard";
import CreateNote from "./CreateNote";
import EditNote from "./EditNote";

const CATEGORIES = ["All", "Personal", "Work", "Ideas", "Lists"];

export default function HomeScreen() {
  const { isDark, colors, toggleTheme } = useTheme();

  // Data State
  const [notes, setNotes] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);

  // UI State
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false); // <--- NEW STATE
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Navigation/Modal State
  const [modalVisible, setModalVisible] = useState(false);
  const [activeScreen, setActiveScreen] = useState("create");
  const [selectedNote, setSelectedNote] = useState(null);

  // Load Data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedNotes = await Storage.getNotes();
    const loadedHistory = await Storage.getSearchHistory();
    setNotes(loadedNotes);
    setSearchHistory(loadedHistory);
  };

  // --- CRUD Actions ---
  const handleCreate = async (newNote) => {
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    await Storage.saveNotes(updatedNotes);
    setModalVisible(false);
  };

  const handleUpdate = async (updatedNote) => {
    const updatedNotes = notes.map((n) =>
      n.id === updatedNote.id ? updatedNote : n
    );
    setNotes(updatedNotes);
    await Storage.saveNotes(updatedNotes);
    setModalVisible(false);
    setSelectedNote(null);
  };

  const handleDelete = (id) => {
    Alert.alert("Delete Note", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const filtered = notes.filter((n) => n.id !== id);
          setNotes(filtered);
          await Storage.saveNotes(filtered);
        },
      },
    ]);
  };

  // --- Search Logic ---
  const handleSearchSubmit = async () => {
    if (search.trim()) {
      const updatedHistory = await Storage.addSearchToHistory(search);
      setSearchHistory(updatedHistory);
      setIsSearchFocused(false); // Hide history after submit
      Keyboard.dismiss();
    }
  };

  const handleClearHistory = async () => {
    await Storage.clearSearchHistory();
    setSearchHistory([]);
  };

  const cancelSearch = () => {
    setSearch("");
    setIsSearchFocused(false); // Stop focusing
    Keyboard.dismiss();
  };

  // --- Filtering ---
  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || n.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={styles.headerContainer}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Notes
          </Text>
          <Text style={[styles.headerCount, { color: colors.subText }]}>
            {notes.length} notes
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: colors.inputBg }]}
          onPress={toggleTheme}
        >
          <Ionicons
            name={isDark ? "sunny" : "moon"}
            size={24}
            color={isDark ? "#FFD700" : colors.tint}
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View
        style={[styles.searchContainer, { backgroundColor: colors.inputBg }]}
      >
        <Ionicons
          name="search"
          size={20}
          color={colors.subText}
          style={{ marginRight: 10 }}
        />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search..."
          placeholderTextColor={colors.subText}
          value={search}
          onChangeText={setSearch}
          onFocus={() => setIsSearchFocused(true)} // <--- SHOW HISTORY WHEN TAPPED
          onSubmitEditing={handleSearchSubmit}
        />
        
        {/* Show X button if searching OR if focused (to allow canceling focus) */}
        {(search.length > 0 || isSearchFocused) && (
          <TouchableOpacity onPress={cancelSearch}>
            <Ionicons name="close-circle" size={20} color={colors.subText} />
          </TouchableOpacity>
        )}
      </View>

      {/* SEARCH HISTORY SECTION
         Visible ONLY if:
         1. The search bar is focused (isSearchFocused === true)
         2. The user hasn't typed anything yet (search.length === 0)
         3. There is history to show (searchHistory.length > 0)
      */}
      {isSearchFocused && search.length === 0 && searchHistory.length > 0 && (
        <View style={styles.historyContainer}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 5,
            }}
          >
            <Text style={[styles.historyTitle, { color: colors.subText }]}>
              Recent Searches
            </Text>
            <TouchableOpacity onPress={handleClearHistory}>
              <Text style={{ color: colors.danger, fontSize: 12 }}>Clear</Text>
            </TouchableOpacity>
          </View>
          {/* Using keyboardShouldPersistTaps="always" so clicking history doesn't just blur input */}
          <FlatList
            horizontal
            data={searchHistory}
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.historyChip,
                  { backgroundColor: colors.inputBg },
                ]}
                onPress={() => {
                   setSearch(item);
                   // Optionally submit immediately:
                   // Storage.addSearchToHistory(item);
                }}
              >
                <Ionicons
                  name="time-outline"
                  size={12}
                  color={colors.subText}
                  style={{ marginRight: 4 }}
                />
                <Text style={{ color: colors.text, fontSize: 12 }}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Category Filter - Hide this when searching to remove clutter? (Optional, kept it visible) */}
      <View style={{ height: 50 }}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                {
                  backgroundColor:
                    selectedCategory === item ? colors.tint : colors.inputBg,
                },
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text
                style={{
                  color: selectedCategory === item ? "#FFF" : colors.text,
                  fontWeight: "600",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        />
      </View>

      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            item={item}
            onPress={() => {
              setSelectedNote(item);
              setActiveScreen("edit");
              setModalVisible(true);
            }}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="document-text-outline"
              size={64}
              color={colors.border}
            />
            <Text style={{ color: colors.subText, marginTop: 10 }}>
              No notes found
            </Text>
          </View>
        }
      />

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.tint }]}
        onPress={() => {
          setActiveScreen("create");
          setModalVisible(true);
        }}
      >
        <Ionicons name="add" size={32} color="#FFF" />
      </TouchableOpacity>

      {/* Modal Container */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        {activeScreen === "create" && (
          <CreateNote
            onSave={handleCreate}
            onCancel={() => setModalVisible(false)}
          />
        )}
        {activeScreen === "edit" && selectedNote && (
          <EditNote
            note={selectedNote}
            onSave={handleUpdate}
            onCancel={() => setModalVisible(false)}
          />
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { fontSize: 34, fontWeight: "bold" },
  headerCount: { fontSize: 14, fontWeight: "600" },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 10,
    borderRadius: 10,
  },
  searchInput: { flex: 1, fontSize: 16 },
  historyContainer: { paddingHorizontal: 20, marginBottom: 15, height: 50 },
  historyTitle: { fontSize: 12, fontWeight: "600" },
  historyChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    height: 36,
    justifyContent: "center",
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
});