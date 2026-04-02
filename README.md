# Finance Dashboard UI

A premium, interactive, and responsive Finance Dashboard built with React, Tailwind CSS, and Recharts.

## 🚀 Features

- **Real-time Overview**: Summary cards for Total Balance, Income, and Expenses.
- **Dynamic Charts**: 
  - **Balance Trend**: Area chart showing financial progress over time.
  - **Spending Breakdown**: Pie chart categorized by expense types.
- **Transaction Management**:
    - Search by description or category.
    - Filter by category.
    - Sort by date or amount.
    - Export transactions as CSV.
- **Role-Based UI**:
    - **Admin**: Can add and delete transactions.
    - **Viewer**: Read-only access to dashboard and insights.
- **Insights Engine**: Intelligent financial suggestions based on spending patterns.
- **Dark Mode**: Seamless toggle between light and dark themes.
- **Data Persistence**: Uses `localStorage` via Zustand middleware to save your data.
- **Premium Design**: Modern aesthetic using glassmorphism, smooth animations (Framer Motion), and a curated Slate/Emerald color palette.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 📦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🧠 State Management & Role-Based UI

### State Management
The project uses **Zustand** for global state. This choice was made for its simplicity, performance, and built-in support for persistence. The `useFinanceStore` manages:
- Transaction list
- Dark mode preference
- User role
- Search and filter configurations

### Role-Based UI
Role-based logic is handled entirely on the frontend:
- The `role` state determines the visibility of action buttons (e.g., "Add Transaction" or "Delete" icon).
- Components like `TransactionsList` conditionally render controls based on the current role.
- Role switching is available in the `TopBar` for demonstration purposes.

## 📄 License

MIT
