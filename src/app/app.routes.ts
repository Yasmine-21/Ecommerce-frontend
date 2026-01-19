import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ProductComponent } from './product-component/product-component';
import { CartComponent  } from './cart-component/cart-component';
import { RegisterComponent } from './register-component/register-component';
import { LoginComponent } from './login-component/login-component';
import { CheckoutComponent } from './checkout-component/checkout-component';
import { ConfirmationComponent } from './confirmation-component/confirmation-component';

import { AdminLayout } from './admin-layout/admin-layout';
import { AdminProducts } from './admin-products/admin-products';
import { AdminCategories } from './admin-categories/admin-categories';
import { AdminOrders } from './admin-orders/admin-orders';

  
export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  
  { path: 'products/category/:id', component: ProductComponent },
  
  { path: 'cart', component: CartComponent  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'confirmation', component: ConfirmationComponent },
 
  
  { 
    path: 'admin',
    component: AdminLayout,
    children: [
  
      { path: 'products', component: AdminProducts },
      { path: 'categories', component: AdminCategories },
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'orders', component: AdminOrders }
    ]
  }

  
    
];
