import React from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseSummary } from './components/ExpenseSummary';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { Wallet } from 'lucide-react';

function App() {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);

  const addExpense = (expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-full">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Expense Tracker
            </h1>
          </div>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Keep track of your daily expenses and manage your budget effectively with category-based organization.
          </p>
        </div>

        {/* Summary Cards */}
        <ExpenseSummary expenses={expenses} />

        {/* Add Expense Form */}
        <ExpenseForm onAddExpense={addExpense} />

        {/* Category Breakdown */}
        <CategoryBreakdown expenses={expenses} />

        {/* Expense List */}
        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
      </div>
    </div>
  );
}

export default App;