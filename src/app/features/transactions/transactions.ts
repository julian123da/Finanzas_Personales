import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FinanceService } from '../../core/services/finance.service';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { Transaction, TransactionCategory } from '../../core/models/transaction.model';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyFormatPipe],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss'
})
export class Transactions {
  showForm = signal(false);
  editingId = signal<string | null>(null);
  txForm: FormGroup;
  categories: TransactionCategory[] = ['Salario','Alimentacion','Transporte','Entretenimiento','Salud','Educacion','Hogar','Otros'];

  constructor(private fb: FormBuilder, public finance: FinanceService) {
    this.txForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(3)]],
      amount:      ['', [Validators.required, Validators.min(1)]],
      type:        ['expense', Validators.required],
      category:    ['Otros', Validators.required],
      date:        [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  openNew(): void {
    this.editingId.set(null);
    this.txForm.reset({ type: 'expense', category: 'Otros', date: new Date().toISOString().split('T')[0] });
    this.showForm.set(true);
  }

  openEdit(t: Transaction): void {
    this.editingId.set(t.id);
    this.txForm.setValue({
      description: t.description,
      amount: t.amount,
      type: t.type,
      category: t.category,
      date: t.date
    });
    this.showForm.set(true);
  }

  cancel(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.txForm.reset({ type: 'expense', category: 'Otros', date: new Date().toISOString().split('T')[0] });
  }

  onSubmit(): void {
    if (this.txForm.invalid) return;
    const id = this.editingId();
    if (id) {
      this.finance.updateTransaction(id, this.txForm.value);
    } else {
      this.finance.addTransaction(this.txForm.value);
    }
    this.cancel();
  }

  delete(id: string): void { this.finance.deleteTransaction(id); }
}
