import React from 'react';
import { Transaction, TransactionType } from '../types';
import { CATEGORY_CONFIG } from '../constants';
import { Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  // Sort transactions by date desc first
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  // Re-group sorted
  const sortedGrouped = sortedTransactions.reduce((acc, transaction) => {
    const dateKey = new Date(transaction.date).toLocaleDateString('vi-VN', {
       weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric'
    });
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);

  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500 dark:text-slate-500">
        <p>Chưa có giao dịch nào.</p>
        <p className="text-sm">Hãy thêm giao dịch đầu tiên của bạn!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {Object.entries(sortedGrouped).map(([date, items]) => (
        <div key={date} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden">
          <div className="bg-gray-50 dark:bg-slate-800/50 px-4 py-2 text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider border-b border-gray-100 dark:border-slate-800">
            {date}
          </div>
          <div className="divide-y divide-gray-100 dark:divide-slate-800">
            {(items as Transaction[]).map((t) => {
              const config = CATEGORY_CONFIG[t.category];
              const Icon = config.icon;
              const isExpense = t.type === TransactionType.EXPENSE;

              return (
                <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: config.color }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-slate-100">{t.category}</p>
                      {t.description && <p className="text-xs text-gray-500 dark:text-slate-400 truncate max-w-[150px] sm:max-w-xs">{t.description}</p>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`font-semibold ${isExpense ? 'text-red-500 dark:text-red-400' : 'text-emerald-500 dark:text-emerald-400'}`}>
                      {isExpense ? '-' : '+'}{new Intl.NumberFormat('vi-VN').format(t.amount)} đ
                    </span>
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="text-gray-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                      aria-label="Xóa giao dịch"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};