import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-register-component',
  standalone: true, 
  imports: [RouterLink, FormsModule],
  templateUrl: './register-component.html',
  styleUrls: ['./register-component.css'],
})
export class RegisterComponent {

  user = {
    nameU: '',
    email: '',
    password: '',
  };

  isLoading = false; 

  private http = inject(HttpClient);
  private router = inject(Router);

  onRegister() {
    
    if (!this.user.nameU || !this.user.email || !this.user.password) {
      alert(' Veuillez remplir tous les champs');
      return;
    }

    if (this.user.password.length < 6) {
      alert(' Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    this.isLoading = true; // 

    this.http.post('http://localhost:8080/auth/register', this.user)
      .subscribe({
        next: (res: any) => {
          this.isLoading = false;
          
          
          alert(res.message || 'Inscription réussie !');

          
          this.router.navigate(['/login'], { 
            queryParams: { 
              registered: 'true',
              email: this.user.email 
            } 
          });
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Erreur inscription:', err);
          
          
          const errorMessage = err.error?.message || err.message || 'Erreur lors de l\'inscription';
          alert(errorMessage);
        }
      });
  }
}