import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/products'; 
   // Récupérer tous les produits 

     // Récupérer les produits d'une catégorie par son ID 
    getByCategoryId(id: number): Observable<any[]> { 
    return this.http.get<any[]>(`${this.baseUrl}/category/${id}`); 
    }
  
    getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  add(product: any) {
    return this.http.post(this.baseUrl, product);
  }

  update(id: number, product: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, product);
  }
   
  uploadImage(id: number, formData: FormData) {
     return this.http.post(`${this.baseUrl}/${id}/upload-image`, formData); 
    }
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`); 
  }
}