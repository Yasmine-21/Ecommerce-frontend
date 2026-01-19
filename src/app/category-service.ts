import { Injectable , inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/categories';

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

 add(category: any): Observable<any> {
    return this.http.post(this.baseUrl, category);
  }

  update(id: number, category: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, category);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`); 
  }

  
  
}