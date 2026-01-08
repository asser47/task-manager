# Task Manager App - Copilot Instructions

## Project Overview
This is a React Native Task Manager app built with Expo. It allows users to add, complete, and delete tasks with a clean UI and dark/light theme support.

## Tech Stack
- React Native with Expo
- TypeScript
- Local state management with React hooks (useState)

## Project Structure
```
├── App.tsx              # Main app component with theme provider
├── components/
│   ├── TaskInput.tsx    # Component for adding new tasks
│   ├── TaskItem.tsx     # Individual task item component
│   └── TaskList.tsx     # List of all tasks
├── context/
│   └── ThemeContext.tsx # Theme context for dark/light mode
├── types/
│   └── Task.ts          # Task type definitions
└── README.md            # Project documentation
```

## Development Commands
- `npx expo start` - Start the development server
- `npx expo start --android` - Start on Android
- `npx expo start --ios` - Start on iOS
- `npx expo start --web` - Start on web

## Features
- Add tasks with descriptions
- Mark tasks as complete/incomplete
- Delete tasks
- Visual feedback for interactions
- Dark/Light theme toggle
