import React from "react";
// Important: path updated to point to the nested components folder
import { ThemeProvider } from "./src/components/context/ThemeContext";
import HomeScreen from "./src/components/screens/HomeScreen";

export default function App() {
  return (
    <ThemeProvider>
      <HomeScreen />
    </ThemeProvider>
  );
}