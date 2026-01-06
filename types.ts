export enum TransactionType {
  EXPENSE = 'EXPENSE',
  INCOME = 'INCOME'
}

export enum Category {
  FOOD = 'Ăn uống',
  TRANSPORT = 'Di chuyển',
  SHOPPING = 'Mua sắm',
  BILLS = 'Hóa đơn',
  ENTERTAINMENT = 'Giải trí',
  HEALTH = 'Sức khỏe',
  EDUCATION = 'Giáo dục',
  SALARY = 'Lương',
  INVESTMENT = 'Đầu tư',
  OTHER = 'Khác'
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: Category;
  description: string;
  date: string; // ISO string
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}