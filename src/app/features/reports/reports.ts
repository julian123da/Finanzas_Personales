import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../core/services/finance.service';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe],
  templateUrl: './reports.html',
  styleUrl: './reports.scss'
})
export class Reports implements AfterViewInit {
  @ViewChild('barChart') barRef!: ElementRef<HTMLCanvasElement>;

  constructor(public finance: FinanceService) {}

  ngAfterViewInit(): void {
    const data = this.finance.getByCategory();
    new Chart(this.barRef.nativeElement, {
      type: 'bar',
      data: {
        labels: data.map(d => d.category),
        datasets: [{
          label: 'Gastos (COP)',
          data: data.map(d => d.total),
          backgroundColor: '#4361ee',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  get categoryData() { return this.finance.getByCategory(); }
}

