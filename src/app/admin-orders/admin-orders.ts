import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../order-service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-orders.html',
  styleUrls: ['./admin-orders.css'],
})
export class AdminOrders implements OnInit {
  private orderService = inject(OrderService);

  orders: any[] = [];
  
  // Statistiques locales pour affichage dans ce composant
  stats = {
    total: 0,
    totalRevenue: 0,
    averageOrder: 0
  };

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    // ✅ Le service met automatiquement à jour les stats globales
    this.orderService.getAll().subscribe({
      next: data => {
        this.orders = data;
        this.calculateStats();
      },
      error: err => console.error('Erreur loadOrders', err)
    });
  }

  calculateStats() {
    this.stats.total = this.orders.length;
    this.stats.totalRevenue = this.orders.reduce((sum, order) => sum + (order.totale || 0), 0);
    this.stats.averageOrder = this.stats.total > 0 ? this.stats.totalRevenue / this.stats.total : 0;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  getItemsCount(order: any): number {
    if (!order.orderItems) return 0;
    return order.orderItems.reduce((sum: number, item: any) => sum + item.quantity, 0);
  }
}