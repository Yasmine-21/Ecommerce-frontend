import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product-service';
import { CartService } from '../cart-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-component.html',
  styleUrls: ['./product-component.css'],
})
export class ProductComponent implements OnInit {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
 private cartService = inject(CartService);
  products: any[] = [];
  categoryId!: number;

  ngOnInit(): void {
    // IMPORTANT : écouter les changements de l'URL
    this.route.paramMap.subscribe(params => {
      this.categoryId = Number(params.get('id'));

      if (this.categoryId) {
        this.loadProducts();
      }
    });
  }

  loadProducts(): void {
    this.productService.getByCategoryId(this.categoryId)
      .subscribe({
        next: (res) => { this.products = res.map((p: any) => ({ ...p, imageUrl: p.imageUrl ? 'http://localhost:8080' + p.imageUrl : null })); },
        error: (err) => console.error('Erreur chargement produits', err)
      });
  }

 addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}