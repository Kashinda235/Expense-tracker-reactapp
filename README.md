# Expense Tracker

A modern, responsive expense tracking application built with React and Vite. Track your daily expenses, categorize them, and visualize your spending patterns with an interactive pie chart.

## Features

- **Add Expenses**: Easily add new expenses with title, amount, and category
- **Categorization**: Organize expenses into predefined categories (Food, Transport, Shopping, Bills, Other)
- **Expense List**: View all expenses in a clean, scrollable list
- **Filtering**: Filter expenses by category or view all
- **Total Calculation**: Automatically calculate total expenses for filtered items
- **Visual Analytics**: Interactive pie chart showing spending breakdown by category
- **Delete Functionality**: Remove expenses with a single click
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Enhanced user experience with Framer Motion animations

## Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Typography**: Geist Font

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd expense-tracker
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## Usage

1. **Adding an Expense**:

   - Enter a title for your expense
   - Input the amount spent
   - Select a category from the dropdown
   - Click "Add Expense"

2. **Viewing Expenses**:

   - All expenses are displayed in the list on the right
   - Use the filter dropdown to view expenses by category

3. **Managing Expenses**:

   - Click the trash icon to delete an expense
   - The total amount updates automatically

4. **Analyzing Spending**:
   - View the pie chart at the bottom for a visual breakdown of your spending by category

## Project Structure

```
src/
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
├── index.css            # Global styles
├── App.css              # App-specific styles
├── components/
│   └── ui/              # Reusable UI components (shadcn/ui)
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── select.tsx
└── lib/
    └── utils.ts         # Utility functions
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
