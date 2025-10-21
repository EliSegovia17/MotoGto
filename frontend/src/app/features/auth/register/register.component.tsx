import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type FormBuilder, type FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Crear Cuenta</h2>
        <p class="auth-subtitle">Únete a la comunidad MotoGto</p>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label class="form-label">Nombre Completo</label>
            <input 
              type="text" 
              class="form-control" 
              formControlName="name"
              placeholder="Juan Pérez">
            @if (registerForm.get('name')?.invalid && registerForm.get('name')?.touched) {
              <div class="form-error">El nombre debe tener al menos 3 caracteres</div>
            }
          </div>

          <div class="form-group">
            <label class="form-label">Email</label>
            <input 
              type="email" 
              class="form-control" 
              formControlName="email"
              placeholder="tu@email.com">
            @if (registerForm.get('email')?.invalid && registerForm.get('email')?.touched) {
              <div class="form-error">Email inválido</div>
            }
          </div>

          <div class="form-group">
            <label class="form-label">Contraseña</label>
            <input 
              type="password" 
              class="form-control" 
              formControlName="password"
              placeholder="••••••••">
            @if (registerForm.get('password')?.invalid && registerForm.get('password')?.touched) {
              <div class="form-error">La contraseña debe tener al menos 6 caracteres</div>
            }
          </div>

          <div class="form-group">
            <label class="form-label">Teléfono (opcional)</label>
            <input 
              type="tel" 
              class="form-control" 
              formControlName="phone"
              placeholder="+52 123 456 7890">
          </div>

          <div class="form-group">
            <label class="form-label">Dirección (opcional)</label>
            <textarea 
              class="form-control" 
              formControlName="address"
              rows="2"
              placeholder="Calle, Ciudad, Estado"></textarea>
          </div>

          <button 
            type="submit" 
            class="btn btn-primary btn-block"
            [disabled]="registerForm.invalid || loading">
            {{ loading ? 'Creando cuenta...' : 'Registrarse' }}
          </button>
        </form>

        <p class="auth-footer">
          ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  `,
  styles: [
    `
    .auth-container {
      min-height: calc(100vh - 64px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      background: linear-gradient(135deg, var(--accent-color) 0%, white 100%);
    }

    .auth-card {
      background: white;
      padding: 3rem;
      border-radius: 1rem;
      box-shadow: var(--shadow-lg);
      width: 100%;
      max-width: 450px;
    }

    .auth-card h2 {
      text-align: center;
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .auth-subtitle {
      text-align: center;
      color: #666;
      margin-bottom: 2rem;
    }

    .btn-block {
      width: 100%;
      margin-top: 1rem;
    }

    .auth-footer {
      text-align: center;
      margin-top: 1.5rem;
      color: #666;
    }

    .auth-footer a {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 600;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }
  `,
  ],
})
export class RegisterComponent {
  registerForm: FormGroup
  loading = false

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      phone: [""],
      address: [""],
    })
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading = true
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          this.router.navigate(["/"])
        },
        error: () => {
          this.loading = false
        },
      })
    }
  }
}
