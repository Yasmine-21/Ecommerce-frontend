import { Component, inject } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent {

  login = {
    email: '',
    password: ''
  };

  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    const msg = this.route.snapshot.queryParamMap.get('message');
    if (msg === 'order-success') {
      alert('Commande confirmée avec succès. Veuillez vous reconnecter.');
    }
  }

 onLogin(): void {
  this.authService.login(this.login.email, this.login.password)
    .subscribe({
      next: (res) => {
        // Stocker token et user
        this.authService.setSession(res);

        // Si admin, redirection vers dashboard
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
          return;
        }

        // Récupérer la provenance
        const from = this.route.snapshot.queryParamMap.get('from');

        // Redirection correcte
        if (from) {
          this.router.navigate([from]); // par ex: '/cart'
        } else {
          this.router.navigate(['/home']);
        }
      },
      error: () => {
        alert('Email ou mot de passe incorrect');
      }
    });
}

}