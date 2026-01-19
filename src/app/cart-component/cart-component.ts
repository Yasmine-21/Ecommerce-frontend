import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CartService } from '../cart-service';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-cart-component',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './cart-component.html',
  styleUrls: ['./cart-component.css'],
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);
  private router = inject(Router);
  private destroy$ = new Subject<void>();
  private authService = inject(AuthService);
  products: any[] = [];
  isOpen = false;

  ngOnInit(): void {
    this.isOpen = true;
    // S'abonner aux changements du panier en temps réel
    this.cartService.cart$
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        this.products = items;
      });
  }

  private loadCart(): void {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        this.products = JSON.parse(savedCart);
      }
    }
  }

  closeCart(): void { 
    this.isOpen = false; 
    // Retourner à la page précédente ou à l'accueil
    this.router.navigate(['/home']);
  }

  continueShopping(): void {
    this.router.navigate(['/home']);
    this.closeCart();
  }

  get subTotal(): number {
    return this.products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  }

  get delivery(): string {
    return 'Gratuite';
  }

  get total(): number {
    return this.subTotal;
  }

  changeQuantity(product: any, increment: boolean): void {
    this.cartService.changeQuantity(product.id, increment);
    // Pas besoin de mettre à jour manuellement, cart$ le fait automatiquement
  }

   removeProduct(id: number): void {
    this.cartService.remove(id);
    // Pas besoin de mettre à jour manuellement, cart$ le fait automatiquement
  }

  saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.products));
  }
 
 goToCheckout(): void {
  if (!this.authService.isLoggedIn()) {
    this.router.navigate(['/login'], {
      queryParams: { from: 'cart' }
    });
  } else {
    this.router.navigate(['/checkout']);
  }
}





  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
 


}