import { Component, OnInit, inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { CartService } from '../cart-service';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-confirmation-component',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './confirmation-component.html',
  styleUrls: ['./confirmation-component.css'],
})
export class ConfirmationComponent implements OnInit, OnDestroy {
  orderNumber = ''; 
  total = 0;
  phone = ''; 
  name = ''; 
  
  private router = inject(Router);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private logoutTimer: any;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const state = history.state;
      if (state) { 
        this.orderNumber = state['orderNumber'] || 'CMD-0000'; 
        this.total = state['total'] || 0; 
        this.phone = state['phone'] || ''; 
        this.name = state['name'] || '';
      }

      
      this.cartService.clearCart();

      this.logoutTimer = setTimeout(() => {
        this.authService.logout({ autoLogoutClient: false, redirectHome: true });
      }, 10000); 
    }
  }

  ngOnDestroy(): void {
    
    if (this.logoutTimer) {
      clearTimeout(this.logoutTimer);
    }
  }

  goToHome(): void {
    
    if (this.logoutTimer) {
      clearTimeout(this.logoutTimer);
    }
    this.authService.logout({ autoLogoutClient: false, redirectHome: true });
  }
}