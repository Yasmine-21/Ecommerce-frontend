import { Component, signal, OnInit, OnDestroy, inject, ChangeDetectorRef  } from '@angular/core';
import { RouterOutlet,RouterLink ,Router,NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CartService } from './cart-service';
import { CategoryComponent } from './category-component/category-component';
import { Subject, takeUntil,filter } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CategoryComponent, FormsModule,RouterLink,CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit, OnDestroy {
  cartItemCount: number = 0;
  showCart = false;
   // ✅ Flag pour afficher / masquer la navbar site
  isAdminRoute = false;

  protected readonly title = signal('Ecommerce');
  
  private destroy$ = new Subject<void>();

  private cartService = inject(CartService);
  private router = inject(Router); 
  private cdr = inject(ChangeDetectorRef);


  ngOnInit(): void {
    
    this.subscribeToCart();
    this.detectAdminRoute();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  subscribeToCart(): void {
  this.cartService.cart$
    .pipe(takeUntil(this.destroy$))
    .subscribe(items => {
      this.cartItemCount = items.reduce(
        (count, item) => count + item.quantity,
        0
      );

      this.cdr.detectChanges(); // ✅ FIX NG0100
    });
}

  
   detectAdminRoute(): void {
  this.router.events
    .pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    )
    .subscribe((event: NavigationEnd) => {
      this.isAdminRoute = event.urlAfterRedirects.startsWith('/admin');

      this.cdr.detectChanges(); // ✅ FIX NG0100
    });
}

}