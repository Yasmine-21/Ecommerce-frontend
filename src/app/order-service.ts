import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface OrderStats {
  totalOrders: number;
  totalRevenue: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:8080/orders';

  // ✅ BehaviorSubject pour les statistiques
  private statsSubject = new BehaviorSubject<OrderStats>({
    totalOrders: 0,
    totalRevenue: 0
  });

  // ✅ Observable public pour s'abonner aux stats
  stats$ = this.statsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Récupérer toutes les commandes (admin) et mettre à jour les stats
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      tap(orders => {
        // ✅ Calculer et mettre à jour les stats automatiquement
        const totalRevenue = orders.reduce((sum, order) => sum + (order.totale || 0), 0);
        this.statsSubject.next({
          totalOrders: orders.length,
          totalRevenue: totalRevenue
        });
      })
    );
  }

  // Récupérer une commande par ID
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Récupérer les commandes d'un utilisateur spécifique
  getByUserId(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`);
  }

  // Créer une nouvelle commande
  create(order: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, order).pipe(
      tap(() => {
        // ✅ Recharger les stats après création
        this.refreshStats();
      })
    );
  }

  // Mettre à jour une commande
  update(id: number, order: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, order).pipe(
      tap(() => {
        // ✅ Recharger les stats après modification
        this.refreshStats();
      })
    );
  }

  // Supprimer une commande
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        // ✅ Recharger les stats après suppression
        this.refreshStats();
      })
    );
  }

  // ✅ Méthode pour rafraîchir les stats
  private refreshStats() {
    this.getAll().subscribe();
  }

  // ✅ Récupérer les stats actuelles (synchrone)
  getCurrentStats(): OrderStats {
    return this.statsSubject.value;
  }
}