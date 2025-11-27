import React, { createContext, useState, useEffect, useContext } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ThemeContext = createContext();

export const themeColors = {
  light: {
    bg: "#F2F2F6",
    card: "#FFFFFF",
    text: "#1C1C1E",
    subText: "#8E8E93",
    inputBg: "#E5E5EA",
    tint: "#007AFF",
    danger: "#FF3B30",
    border: "#C6C6C8",
  },
  dark: {
    bg: "#000000",
    card: "#1C1C1E",
    text: "#FFFFFF",
    subText: "#8E8E93",
    inputBg: "#2C2C2E",
    tint: "#0A84FF",
    danger: "#FF453A",
    border: "#3A3A3C",
  },
};

export const ThemeProvider = ({ children }) => {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === "dark");

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const saved = await AsyncStorage.getItem("theme_pref");
    if (saved) setIsDark(saved === "dark");
  };

  const toggleTheme = async () => {
    const newVal = !isDark;
    setIsDark(newVal);
    await AsyncStorage.setItem("theme_pref", newVal ? "dark" : "light");
  };

  const colors = isDark ? themeColors.dark : themeColors.light;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);