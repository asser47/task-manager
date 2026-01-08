# Task Manager App

A React Native Task Manager application built with Expo that allows users to manage their daily tasks efficiently.

## � Download

**[Download APK for Android](https://expo.dev/artifacts/eas/svmHrqawEo8wPHGu7yhmmD.apk)**

> Simply download and install the APK on your Android device to start using the app!

## �📱 Features

- **Add Tasks**: Create new tasks with descriptions
- **Complete Tasks**: Mark tasks as complete with visual feedback (strikethrough and color change)
- **Delete Tasks**: Remove tasks you no longer need
- **Task Counter**: See how many tasks you've completed
- **Dark/Light Theme**: Toggle between dark and light modes for comfortable viewing
- **Clean UI**: Intuitive and responsive user interface

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform for React Native
- **TypeScript** - Type-safe JavaScript
- **React Hooks** - State management using useState

## 📂 Project Structure

```
├── App.tsx                 # Main app component with task logic
├── components/
│   ├── TaskInput.tsx       # Input field for adding new tasks
│   ├── TaskItem.tsx        # Individual task item with actions
│   └── TaskList.tsx        # Scrollable list of tasks
├── context/
│   └── ThemeContext.tsx    # Theme provider for dark/light mode
├── types/
│   └── Task.ts             # TypeScript type definitions
├── assets/                 # App icons and images
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run the app**
   - **On your phone**: Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - **On Android emulator**: Press `a` in the terminal
   - **On iOS simulator**: Press `i` in the terminal
   - **On web browser**: Press `w` in the terminal

## 📖 Usage

1. **Adding a Task**
   - Type your task description in the input field
   - Press the "Add" button or press Enter/Return on your keyboard

2. **Completing a Task**
   - Tap the checkbox on the left side of any task
   - Completed tasks will show a strikethrough and change background color

3. **Deleting a Task**
   - Tap the red "✕" button on the right side of any task

4. **Switching Theme**
   - Tap the sun/moon icon in the header to toggle between light and dark mode

## 🎨 Customization

### Theme Colors

You can customize the app's colors by editing the `lightColors` and `darkColors` objects in `context/ThemeContext.tsx`:

```typescript
const lightColors: ThemeColors = {
  background: '#f5f5f5',
  surface: '#ffffff',
  text: '#1a1a1a',
  // ... more colors
};
```

## 📦 Third-Party Libraries

| Library | Purpose |
|---------|---------|
| `expo` | Development platform and runtime |
| `react-native` | Core mobile UI framework |
| `typescript` | Static type checking |

## 🏗️ State Management

This app uses React's built-in `useState` hook for local state management:

- **Tasks array**: Stored in the main `AppContent` component
- **Theme state**: Managed through React Context (`ThemeContext`)

This approach keeps the app simple while demonstrating proper state management patterns.

## 📱 Screenshots

The app features:
- A clean header with title and theme toggle
- An input section for adding new tasks
- A scrollable task list with completion checkboxes and delete buttons
- Visual distinction between completed and incomplete tasks
- Dark and light theme support

## 🤝 Contributing

Feel free to submit issues and pull requests for improvements!

## 📄 License

This project is open source and available under the ISC License.
