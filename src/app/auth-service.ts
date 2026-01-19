import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post('http://localhost:8080/auth/login', { email, password });
  }

  setSession(res: any) {
    if (!this.isBrowser()) return;

    // ✅ Stocker exactement comme le backend renvoie
    const role = res.nameR || 'Client'; // "Admin", "Client", "SuperAdmin"
    
    sessionStorage.setItem('token', res.token);
    sessionStorage.setItem('role', role); // ✅ Stocke "Admin"
    sessionStorage.setItem('username', res.nameU);
    sessionStorage.setItem('user', JSON.stringify({
      id: res.id,
      email: res.email,
      name: res.nameU
    }));
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser()) return false;
    return !!sessionStorage.getItem('token');
  }

  isAdmin(): boolean {
    if (!this.isBrowser()) return false;
    const role = sessionStorage.getItem('role');
    
    // ✅ Vérifier "Admin" OU "SuperAdmin" (exactement comme dans la DB)
    return role === 'Admin';
  }

  logout(options?: { redirectHome?: boolean; autoLogoutClient?: boolean }) {
    const { redirectHome = true, autoLogoutClient = false } = options || {};

    if (this.isBrowser()) {
      localStorage.clear();
      sessionStorage.clear();
    }

    if (autoLogoutClient) {
      this.router.navigate(['/login'], { queryParams: { message: 'order-success' } });
    } else if (redirectHome) {
      this.router.navigate(['/home']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}