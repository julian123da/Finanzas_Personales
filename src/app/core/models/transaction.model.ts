export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'Salario'
  | 'Alimentacion'
  | 'Transporte'
  | 'Entretenimiento'
  | 'Salud'
  | 'Educacion'
  | 'Hogar'
  | 'Otros';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}
