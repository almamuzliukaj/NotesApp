import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTES_KEY = "notes_v2";
const HISTORY_KEY = "search_history_v1";

// --- NOTES OPERATIONS ---
export const getNotes = async () => {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading notes:", error);
    return [];
  }
};

export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving notes:", error);
  }
};

// --- SEARCH HISTORY OPERATIONS ---
export const getSearchHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const addSearchToHistory = async (query) => {
  if (!query || !query.trim()) return;
  
  try {
    let history = await getSearchHistory();
    // Remove duplicates (case insensitive) and add to top
    history = history.filter(item => item.toLowerCase() !== query.toLowerCase());
    history.unshift(query);
    
    // Limit to 10 items
    const limited = history.slice(0, 10);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(limited));
    return limited;
  } catch (error) {
    console.error(error);
  }
};

export const clearSearchHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
    return [];
  } catch (error) {
    console.error(error);
  }
};