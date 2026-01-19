import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { ProductService } from '../product-service';
import { AuthService } from '../auth-service';
import { OrderService } from '../order-service';

@Component({
  selector: 'app-admin-layout',
   standalone:true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout implements OnInit {
  private router = inject(Router);
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  private orderService = inject(OrderService);

  products: any[] = [];
  
  // ✅ S'abonner aux stats du OrderService
  orderStats$ = this.orderService.stats$;

  ngOnInit(): void {
    this.loadProducts();
    // ✅ Charger les commandes pour initialiser les stats
    this.orderService.getAll().subscribe();
  }

  loadProducts() {
    this.productService.getAll().subscribe(data => {
      this.products = data;
    });
  }

  logout(): void {
    this.authService.logout({ redirectHome: true });
  }

  getTotalProducts(): number {
    return this.products.length;
  }
}