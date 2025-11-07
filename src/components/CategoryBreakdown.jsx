import React from 'react';
import { PieChart } from 'lucide-react';

export function CategoryBreakdown({ expenses }) {
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const totalAmount = Object.values(categoryTotals).reduce((sum, amount) => sum + amount, 0);

  const categoryData = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalAmount > 0 ? (amount / totalAmount) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);

  if (categoryData.length === 0) {
    return null;
  }

  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-indigo-500',
    'bg-pink-500',
    'bg-gray-500',
    'bg-orange-500'
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <PieChart className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Category Breakdown</h2>
      </div>
      
      <div className="space-y-3">
        {categoryData.map((item, index) => (
          <div key={item.category} className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}></div>
              <span className="text-sm sm:text-base text-gray-700 truncate">{item.category}</span>
            </div>
            
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">{item.percentage.toFixed(1)}%</span>
              <span className="font-semibold text-gray-900 min-w-0">
                ${item.amount.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}