import { Category, TransactionType } from './types';
import { 
  Utensils, Car, ShoppingBag, Receipt, Film, 
  HeartPulse, GraduationCap, Banknote, TrendingUp, HelpCircle 
} from 'lucide-react';

export const CATEGORY_CONFIG: Record<Category, { color: string; icon: any; type: TransactionType }> = {
  [Category.FOOD]: { color: '#ef4444', icon: Utensils, type: TransactionType.EXPENSE },
  [Category.TRANSPORT]: { color: '#f97316', icon: Car, type: TransactionType.EXPENSE },
  [Category.SHOPPING]: { color: '#eab308', icon: ShoppingBag, type: TransactionType.EXPENSE },
  [Category.BILLS]: { color: '#ef4444', icon: Receipt, type: TransactionType.EXPENSE }, // Keep red for bills/food as they are main expenses
  [Category.ENTERTAINMENT]: { color: '#8b5cf6', icon: Film, type: TransactionType.EXPENSE },
  [Category.HEALTH]: { color: '#ec4899', icon: HeartPulse, type: TransactionType.EXPENSE },
  [Category.EDUCATION]: { color: '#3b82f6', icon: GraduationCap, type: TransactionType.EXPENSE },
  [Category.SALARY]: { color: '#10b981', icon: Banknote, type: TransactionType.INCOME },
  [Category.INVESTMENT]: { color: '#06b6d4', icon: TrendingUp, type: TransactionType.INCOME },
  [Category.OTHER]: { color: '#64748b', icon: HelpCircle, type: TransactionType.EXPENSE }, // Default to expense for safety
};

export const INITIAL_SUGGESTIONS = [
  "Phân tích tình hình tài chính tháng này của tôi",
  "Tôi đang chi tiêu nhiều nhất vào khoản nào?",
  "Làm sao để tiết kiệm tiền ăn uống?",
  "Dự báo chi tiêu tháng tới dựa trên dữ liệu hiện tại"
];