import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { Transaction } from './types';
import { LayoutDashboard, List, Plus, Sun, Moon } from 'lucide-react';

const STORAGE_KEY = 'quan_ly_chi_tieu_data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions'>('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Load data from local storage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setTransactions(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse saved transactions", e);
      }
    }
    
    // Check system preference or saved theme could go here
    // For now defaulting to true as initialized
  }, []);

  // Save data to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Handle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: crypto.randomUUID()
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    if (confirm('Bạn có chắc muốn xóa giao dịch này?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-24 md:pb-0 transition-colors duration-300">
      
      {/* Top Navigation / Header */}
      <header className="bg-white dark:bg-slate-900 sticky top-0 z-10 border-b border-gray-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-200 dark:shadow-indigo-900/20">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M10.464 8.746c.227-.18.497-.311.786-.394v2.795a2.252 2.252 0 01-.786-.393c-.394-.313-.546-.681-.546-1.004 0-.315.102-.71.546-1.003zm3.192 1.716c.399.315.548.686.548 1.003 0 .316-.102.732-.548 1.003-.229.152-.494.31-.786.392v-2.796c.29.08.556.23.786.398z" />
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v.816a3.836 3.836 0 00-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v2.978a2.536 2.536 0 01-.921-.462.75.75 0 00-1.002 1.056c.42.398 1.03.738 1.923.882V18a.75.75 0 001.5 0v-.816a3.836 3.836 0 001.72-.756c.712-.566 1.112-1.35 1.112-2.178 0-.829-.4-1.612-1.113-2.178a4.473 4.473 0 00-1.72-.756V8.37a2.534 2.534 0 01.921.462.75.75 0 001.002-1.056A5.556 5.556 0 0012.75 6.816V6zM11.25 8.37v2.802c-.29-.082-.568-.237-.82-.437-.318-.253-.43-.507-.43-.755 0-.25.112-.504.43-.756a2.483 2.483 0 01.82-.454z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
            SmartMoney
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setShowAddForm(true)}
            className="bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white p-2.5 rounded-full shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50 transition-all md:hidden"
          >
            <Plus size={24} />
          </button>
          <button 
            onClick={() => setShowAddForm(true)}
            className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50 transition-all transform hover:-translate-y-0.5"
          >
            <Plus size={20} />
            <span>Thêm Giao Dịch</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-4 md:p-6">
        {activeTab === 'dashboard' && <Dashboard transactions={transactions} isDarkMode={isDarkMode} />}
        {activeTab === 'transactions' && <TransactionList transactions={transactions} onDelete={deleteTransaction} />}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 px-6 py-3 flex justify-around md:hidden z-20 pb-safe transition-colors duration-300">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-slate-500'}`}
        >
          <LayoutDashboard size={24} strokeWidth={activeTab === 'dashboard' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Tổng quan</span>
        </button>
        <button 
          onClick={() => setActiveTab('transactions')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'transactions' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-slate-500'}`}
        >
          <List size={24} strokeWidth={activeTab === 'transactions' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Giao dịch</span>
        </button>
      </nav>

      {/* Desktop Tabs */}
      <div className="hidden md:flex justify-center space-x-1 mb-6 mt-4">
        {[
          { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
          { id: 'transactions', label: 'Lịch sử giao dịch', icon: List },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                isActive 
                  ? 'bg-indigo-600 dark:bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50' 
                  : 'bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Add Transaction Modal */}
      {showAddForm && (
        <TransactionForm 
          onSave={addTransaction} 
          onClose={() => setShowAddForm(false)} 
        />
      )}
    </div>
  );
}