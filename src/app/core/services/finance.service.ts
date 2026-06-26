import { Injectable, signal, computed } from '@angular/core';
import { Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private _transactions = signal<Transaction[]>([
    { id: '1', description: 'Salario mensual', amount: 3500000, type: 'income', category: 'Salario', date: '2026-06-01' },
    { id: '2', description: 'Mercado semanal', amount: 150000, type: 'expense', category: 'Alimentacion', date: '2026-06-03' },
    { id: '3', description: 'Transporte Uber', amount: 45000, type: 'expense', category: 'Transporte', date: '2026-06-05' },
    { id: '4', description: 'Netflix + Spotify', amount: 60000, type: 'expense', category: 'Entretenimiento', date: '2026-06-07' },
    { id: '5', description: 'Freelance diseno', amount: 800000, type: 'income', category: 'Salario', date: '2026-06-10' },
    { id: '6', description: 'Cita medica', amount: 80000, type: 'expense', category: 'Salud', date: '2026-06-12' },
    { id: '7', description: 'Curso Angular', amount: 120000, type: 'expense', category: 'Educacion', date: '2026-06-15' },
    { id: '8', description: 'Arriendo', amount: 700000, type: 'expense', category: 'Hogar', date: '2026-06-01' },
  ]);

  transactions = this._transactions.asReadonly();

  totalIncome = computed(() =>
    this._transactions().filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0)
  );

  totalExpenses = computed(() =>
    this._transactions().filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0)
  );

  balance = computed(() => this.totalIncome() - this.totalExpenses());

  addTransaction(t: Omit<Transaction, 'id'>): void {
    const newT: Transaction = { ...t, id: Date.now().toString() };
    this._transactions.update(list => [newT, ...list]);
  }

  updateTransaction(id: string, changes: Omit<Transaction, 'id'>): void {
    this._transactions.update(list =>
      list.map(t => t.id === id ? { ...changes, id } : t)
    );
  }

  deleteTransaction(id: string): void {
    this._transactions.update(list => list.filter(t => t.id !== id));
  }

  getByCategory(): { category: string; total: number }[] {
    const map = new Map<string, number>();
    this._transactions()
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
      });
    return Array.from(map.entries()).map(([category, total]) => ({ category, total }));
  }
}
