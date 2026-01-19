import { Component, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../auth-service';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-checkout-component',
  standalone: true,
  imports: [DecimalPipe, FormsModule],
  templateUrl: './checkout-component.html',
  styleUrls: ['./checkout-component.css'],
})
export class CheckoutComponent implements OnInit {

  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private cartService = inject(CartService);

  cart: any[] = [];
  total = 0;

  order = {
    nameU: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: ''
  };

  ngOnInit(): void {
    // ✅ CORRECTION : Vérifier la connexion UNE SEULE FOIS
    // Ne pas rediriger si l'utilisateur est déjà sur /checkout après login
    
    if (!this.authService.isLoggedIn()) {
      // Si non connecté, rediriger vers login avec indication de provenance
      this.router.navigate(['/login'], { queryParams: { from: 'checkout' } });
      return;
    }

    // 🛒 Charger panier DEPUIS LE SERVICE
    this.cart = this.cartService.getCart();
    
    // Vérifier que le panier n'est pas vide
    if (this.cart.length === 0) {
      alert('Votre panier est vide');
      this.router.navigate(['/cart']);
      return;
    }

    this.total = this.cart.reduce(
      (sum, p) => sum + p.price * p.quantity, 0
    );

    // 👤 Charger user depuis session
    const userStr = sessionStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        this.order.nameU = user.name || '';
        this.order.email = user.email || '';
      } catch (e) {
        console.error('Erreur parsing user', e);
      }
    }
  }

  submitOrder() {
    // 🔒 Sécurité : relire panier
    this.cart = this.cartService.getCart();

    if (this.cart.length === 0) {
      alert('Votre panier est vide');
      return;
    }

    const token = sessionStorage.getItem('token');

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    const orderData = {
      items: this.cart.map(p => ({
        product: { id: p.id },
        quantity: p.quantity
      })),
      name: this.order.nameU,
      phone: this.order.phone,
      address: this.order.address,
      city: this.order.city,
      postalCode: this.order.postalCode
    };

    this.http.post('http://localhost:8080/orders', orderData, { headers })
      .subscribe({
        next: (res: any) => {
          // ✅ Navigation vers confirmation avec les données
          this.router.navigate(['/confirmation'], {
            state: {
              orderNumber: res.orderId,
              total: this.total,
              phone: this.order.phone,
              name: this.order.nameU
            }
          });
        },
        error: (err) => {
          console.error('Erreur commande:', err);
          alert('Erreur lors de la commande. Veuillez réessayer.');
        }
      });
  }

  cancel() {
    this.router.navigate(['/cart']);
  }
}