import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import { CATEGORY_CONFIG } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, YAxis } from 'recharts';
import { Wallet, TrendingDown, TrendingUp } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  isDarkMode?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, isDarkMode = false }) => {
  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else expense += t.amount;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const categoryData = useMemo(() => {
    const data: Record<string, number> = {};
    transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        data[t.category] = (data[t.category] || 0) + t.amount;
      });
    
    return Object.entries(data)
      .map(([name, value]) => ({ 
        name, 
        value,
        color: CATEGORY_CONFIG[name as any]?.color || '#cbd5e1'
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Chart styling based on theme
  const tooltipStyle = isDarkMode 
    ? { backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }
    : { backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' };
    
  const tooltipItemStyle = isDarkMode ? { color: '#f8fafc' } : { color: '#0f172a' };
  const axisColor = isDarkMode ? '#94a3b8' : '#64748b';
  const cursorFill = isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  return (
    <div className="space-y-6 pb-20">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 dark:from-indigo-600 dark:to-indigo-800 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-white/20 dark:bg-white/10 rounded-lg">
              <Wallet size={20} className="text-white" />
            </div>
            <span className="text-indigo-100 font-medium text-sm">Số dư hiện tại</span>
          </div>
          <h3 className="text-3xl font-bold">{new Intl.NumberFormat('vi-VN').format(summary.balance)} đ</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 md:col-span-2">
           <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-2 mb-2 text-emerald-600 dark:text-emerald-500">
              <div className="p-1.5 bg-emerald-100 dark:bg-emerald-500/10 rounded-md">
                <TrendingUp size={16} />
              </div>
              <span className="font-medium text-xs uppercase tracking-wide text-gray-500 dark:text-slate-400">Thu nhập</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-slate-100">+{new Intl.NumberFormat('vi-VN').format(summary.income)} đ</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-2 mb-2 text-red-500">
              <div className="p-1.5 bg-red-100 dark:bg-red-500/10 rounded-md">
                <TrendingDown size={16} />
              </div>
              <span className="font-medium text-xs uppercase tracking-wide text-gray-500 dark:text-slate-400">Chi tiêu</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-slate-100">-{new Intl.NumberFormat('vi-VN').format(summary.expense)} đ</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      {transactions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expenses by Category */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h3 className="text-lg font-bold text-gray-800 dark:text-slate-100 mb-6">Phân bổ chi tiêu</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={tooltipStyle}
                    itemStyle={tooltipItemStyle}
                    formatter={(value: number) => new Intl.NumberFormat('vi-VN').format(value) + ' đ'} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {categoryData.slice(0, 5).map((item) => (
                <div key={item.name} className="flex items-center text-xs text-gray-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-800 px-2 py-1 rounded-md">
                  <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: item.color }}></span>
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Trend (Simplified as daily for now) */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h3 className="text-lg font-bold text-gray-800 dark:text-slate-100 mb-6">Chi tiêu theo danh mục</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData.slice(0, 6)} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={80} tick={{fontSize: 12, fill: axisColor}} />
                  <Tooltip 
                    cursor={{fill: cursorFill}}
                    contentStyle={tooltipStyle}
                    itemStyle={tooltipItemStyle}
                    formatter={(value: number) => new Intl.NumberFormat('vi-VN').format(value) + ' đ'} 
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {categoryData.slice(0, 6).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-slate-800">
          <p className="text-gray-400 dark:text-slate-500 font-medium">Chưa có đủ dữ liệu để hiển thị biểu đồ</p>
        </div>
      )}
    </div>
  );
};