# React & Redux Toolkit Frontend System

A modern, scalable frontend application built with **React** and **Redux Toolkit**. This project focuses on efficient state management, modular component architecture, and seamless data handling.

---

## 🏗 Project Architecture

This application is built as a Single Page Application (SPA) with the following core principles:

### 1. State Management (Redux Toolkit)

Instead of relying on complex prop-drilling, this project uses **Redux Toolkit (RTK)** as the single source of truth.

- **Centralized Store:** All application data is stored in a global state.
- **Slices:** Logic is divided into modular slices for better maintainability.
- **Async Logic:** Uses `createAsyncThunk` to manage the lifecycle of API requests (loading, success, and error states).

### 2. Custom API Handling

The project includes a dedicated layer for interacting with external services.

- **Manual Validations:** Custom logic is implemented to validate user input on the client side before any data is sent to an API.
- **Standardized Requests:** Uses a consistent pattern for fetching and posting data to ensure reliability.
- **Error Boundaries:** Built-in checks to handle failed responses gracefully without crashing the UI.

---

## 📂 Project Structure

All files are located at the root level for a streamlined development experience:

```text
.
├── public/             # Static assets (index.html, icons)
├── src/                # React Source Code
│   ├── app/            # Redux Store configuration
│   ├── features/       # Redux Slices and specific logic
│   ├── components/     # Reusable UI components
│   └── App.js          # Root Component
├── package.json        # Dependencies and Scripts
└── README.md           # Project Documentation
```
