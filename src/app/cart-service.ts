import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartKey = 'cart';
  private cartSubject = new BehaviorSubject<any[]>(this.getCart());
  private http = inject(HttpClient);
  
  cart$ = this.cartSubject.asObservable();

  // Lire le panier
  getCart(): any[] {
    if (typeof window !== 'undefined') {
      return JSON.parse(sessionStorage.getItem(this.cartKey) || '[]');
    }
    return [];
  }

  // Ajouter produit ET synchroniser
  addToCart(product: any) {
    const cart = this.getCart();
    const index = cart.findIndex(p => p.id === product.id);

    if (index > -1) {
      cart[index].quantity++;
    } else {
      cart.push({
        id: product.id,
        name: product.namePr,
        price: product.price,
        image: product.imageUrl,
        category: product.category?.nameCat,
        quantity: 1
      });
    }

    this.updateCart(cart);
    this.syncCartWithBackend().subscribe({
      next: () => console.log('✅ Panier synchronisé'),
      error: (err) => console.error('❌ Erreur sync:', err)
    });
  }

  // Modifier quantité ET synchroniser
  changeQuantity(productId: number, increment: boolean) {
    const cart = this.getCart();
    const index = cart.findIndex(p => p.id === productId);

    if (index > -1) {
      if (increment) cart[index].quantity++;
      else if (cart[index].quantity > 1) cart[index].quantity--;
    }

    this.updateCart(cart);
    this.syncCartWithBackend().subscribe();
  }

  // Supprimer produit ET synchroniser
  remove(productId: number) {
    const cart = this.getCart().filter(p => p.id !== productId);
    this.updateCart(cart);
    this.syncCartWithBackend().subscribe();
  }

  // Sauvegarde + notification
  private updateCart(cart: any[]) {
    sessionStorage.setItem(this.cartKey, JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  // Total
  getTotal(): number {
    return this.getCart().reduce((s, p) => s + p.price * p.quantity, 0);
  }

  // Vider le panier
  clearCart() {
    sessionStorage.removeItem(this.cartKey);
    this.cartSubject.next([]);
    
    // Vider aussi en base de données
    this.http.delete('http://localhost:8080/panier/clear').subscribe({
      next: () => console.log('✅ Panier vidé en BDD'),
      error: (err) => console.error('❌ Erreur vidage:', err)
    });
  }

  // Synchroniser avec le backend
  syncCartWithBackend() {
    const cart = this.getCart();
    const items = cart.map(item => ({
      productId: item.id,
      quantity: item.quantity
    }));

    return this.http.post(
      'http://localhost:8080/panier/sync',
      { items: items }
    );
  }
}