# React Task 2: Paginated Search List with Debounce

A modern, high-performance user directory built with React and Vite. This project demonstrates advanced React patterns including custom hooks, optimized effect cycles, and premium UI design.

## 🚀 Features

- **Debounced Search**: Optimized API calls with a 400ms debounce buffer to prevent unnecessary network overhead.
- **Client-Side/Simulated Pagination**: Seamless navigation through user records with "Next" and "Previous" controls.
- **Dynamic Content Loading**: Visual loading spinners and clear "No results found" messaging for better UX.
- **Smart State Management**:
  - Automatic page reset to #1 upon search query change.
  - Proper dependency management in `useEffect` and `useCallback`.
- **Premium UI/UX**:
  - Dark mode first design with glassmorphism effects.
  - Smooth micro-animations and transitions.
  - Responsive layout for all screen sizes.

## 🛠️ Built With

- **React 18**: Core UI library.
- **Vite**: Ultra-fast build tool and dev server.
- **Vanilla CSS**: Custom styling for maximum control and performance.

## 📦 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/faham2001/React-test.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `/src/hooks/useDebounce.js`: Custom debounce logic.
- `/src/api/mockUsers.js`: Simulated backend service.
- `/src/PaginatedSearchList.jsx`: Core application component.
- `/src/PaginatedSearchList.css`: Advanced styling tokens and layouts.

---

Created by [faham2001](https://github.com/faham2001) as part of a technical React evaluation.
