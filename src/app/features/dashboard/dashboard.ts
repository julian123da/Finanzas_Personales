import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../core/services/finance.service';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { CurrencyFormatPipe } from '../../shared/pipes/currency-format.pipe';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatCard, CurrencyFormatPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit, AfterViewInit {
  @ViewChild('expenseChart') chartRef!: ElementRef<HTMLCanvasElement>;
  chart: Chart | null = null;

  constructor(public finance: FinanceService) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.buildChart();
  }

  buildChart(): void {
    const data = this.finance.getByCategory();
    this.chart = new Chart(this.chartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: data.map(d => d.category),
        datasets: [{
          data: data.map(d => d.total),
          backgroundColor: ['#4361ee','#f72585','#7209b7','#3a0ca3','#4cc9f0','#f77f00'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  get recentTransactions() {
    return this.finance.transactions().slice(0, 5);
  }
}

