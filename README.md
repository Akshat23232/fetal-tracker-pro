# Daily Fetal Movement Tracker (DFM – Kick Counter)

A mobile-focused application that helps expectant mothers track daily fetal movements (kick counts) in a simple, reliable, and offline-first manner.

This project was developed as part of a **React Native Developer Internship assignment**, with emphasis on local data persistence, clean component structure, and real-world user flows.

---

## 📱 Features

### 🏠 Home Screen
- Displays all previously saved fetal movement sessions
- Each record shows:
  - Date of session
  - Time taken to record 10 fetal movements
- Data persists across app restarts using local storage
- Static article section as per assignment scope

---

### ⏱️ Counter Screen
- Timer starts from `00:00`
- Automatically stops after 10 fetal movements
- User can:
  - Save the session
  - Navigate back without saving
- Saved sessions appear instantly on the Home Screen

---

### ℹ️ Information Sheet
- Accessible via the **info (i) icon**
- Opens as a bottom sheet/modal
- Provides step-by-step instructions for tracking fetal movements
- Content strictly follows the provided Figma design

---

## 💾 Local Data Handling
- No backend used
- All data stored locally
- Proper serialization and parsing
- Sessions sorted by most recent date/time

---

## 🛠️ Tech Stack
- React Native
- TypeScript
- Local Storage
- Modern component-based architecture

---

## ▶️ Running the Project
### Prerequisites
Make sure you have the following installed:
- Node.js (v18 or later recommended)
- npm or yarn

---

### Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/Akshat23232/fetal-tracker-pro.git
Navigate into the project directory:

bash
Copy code
cd fetal-tracker-pro
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm run dev
Open the app in your browser:

arduino
Copy code
http://localhost:5173
