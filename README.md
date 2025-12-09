# 📝 Minimal Notes App

A clean, modern, and offline-first **React Native** application built using **Expo**. This app allows users to manage their personal notes with category tagging, search functionality with history, and a fully persistent dark/light theme.

This project demonstrates **Service-Oriented Architecture** in React Native, separating UI components, storage logic, and global state management using Context API.

---

## 🧭 Table of Contents
- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Author](#author)

---

## 📝 Overview

**Minimal Notes App** is designed to replace physical sticky notes with a digital alternative that feels just as fast. It uses **AsyncStorage** to persist data locally, meaning notes and preferences are saved even when the app is closed.

This project emphasizes:
- **Clean UI/UX:** A minimalist design inspired by modern iOS aesthetics.
- **Global State Management:** Using `useContext` for theming.
- **Data Persistence:** efficient handling of local storage for notes and search history.
- **Modular Code:** Structured using a scalable `src/` hierarchy.

---

### 📸 App Screenshots

<p align="center">
  <img src="assets/LightTheme-NA.jpeg" width="180" style="border-radius:12px; margin-right:10px;" />
  <img src="assets/DarkTheme-NA.jpeg" width="180" style="border-radius:12px; margin-right:10px;" />
  <img src="assets/AddNewNote-NA.jpeg" width="180" style="border-radius:12px; margin-right:10px;" />
  <img src="assets/EditList-NA.jpeg" width="180" style="border-radius:12px; margin-right:10px;" />
  <img src="assets/DeleteNote-NA.jpeg" width="180" style="border-radius:12px;" />
</p>


---

## ✨ Features

- ✅ **Local CRUD:** Create, Read, Update, and Delete notes instantly.
- 🌓 **Dark/Light Mode:** Manual toggle that saves user preference.
- 🏷️ **Categories:** Tag notes as *Personal, Work, Ideas,* or *Lists*.
- 🔍 **Smart Search:** Filter notes by title or content.
- 🕒 **Search History:** Remembers your recent searches (displays only on focus).
- 💾 **Offline Storage:** All data is stored locally using `AsyncStorage`.
- 📱 **Responsive Design:** Optimized for both iOS and Android with SafeArea views.

---

## 📂 Folder Structure

The project follows a **Service-Oriented Architecture** to keep logic separate from UI:

```text
src/
  └── components/
        ├── NoteCard.js           # Reusable UI component
        ├── context/              # Global State (Theme)
        │     └── ThemeContext.js
        ├── storage/              # Database Logic
        │     └── notesStorage.js
        └── screens/              # App Views
              ├── HomeScreen.js
              ├── CreateNote.js

            └── EditNote.js
```
## 💻 Technologies Used

| Technology | Purpose |
|-------------|----------|
| **React Native** | Cross-platform mobile framework |
| **Expo** | Development ecosystem & build tool |
| **AsyncStorage** | Local, persistent data storage |
| **React Context API** | Global theme state management |
| **Ionicons** | Vector icons for UI elements |

---

## ⚙️ Installation

Follow these steps to set up and run the project locally:

```bash
# 1️⃣ Clone the repository (if applicable) or navigate to project
cd NotesApp

# 2️⃣ Install dependencies
npm install

```
**Note:** Ensure you have the necessary libraries installed:

```bash
npx expo install @react-native-async-storage/async-storage @expo/vector-icons
```
## 🚀 Running the Project

Start the development server:

```bash
npm start
# or
npx expo start
```
From there, you can:

- 📱 Scan the QR code using the **Expo Go** app on your phone
- 🍎 Press **i** to run on **iOS Simulator** (Mac only)
- 🤖 Press **a** to run on **Android Emulator**

---

## 👩‍💻 Author

**Alma Muzliukaj**  
💼 Computer Science Student  
🌐 GitHub: [https://github.com/almamuzliukaj](https://github.com/almamuzliukaj)  
📧 Email: **almamuzliukaj@gmail.com**


