import React from 'react';
import { DollarSign, TrendingUp, Calendar } from 'lucide-react';

export function ExpenseSummary({ expenses }) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(categoryTotals).reduce(
    (max, [category, amount]) => amount > max.amount ? { category, amount } : max,
    { category: 'None', amount: 0 }
  );

  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthlyExpenses = expenses.filter(expense => 
    expense.date.startsWith(thisMonth)
  ).reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Expenses</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">
              ${totalExpenses.toFixed(2)}
            </p>
          </div>
          <div className="p-3 bg-blue-100 rounded-full">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">This Month</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">
              ${monthlyExpenses.toFixed(2)}
            </p>
          </div>
          <div className="p-3 bg-green-100 rounded-full">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Top Category</p>
            <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              {topCategory.category}
            </p>
            <p className="text-sm text-gray-500">
              ${topCategory.amount.toFixed(2)}
            </p>
          </div>
          <div className="p-3 bg-purple-100 rounded-full">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>
    </div>
  );
}