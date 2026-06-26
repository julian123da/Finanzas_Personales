import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss'
})
export class StatCard {
  @Input() title: string = '';
  @Input() amount: number = 0;
  @Input() icon: string = '';
  @Input() type: 'income' | 'expense' | 'balance' = 'balance';
}
