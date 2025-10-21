import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type FormBuilder, type FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import type { AuthService } from "../../core/services/auth.service"

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="profile-container">
        <h1>Mi Perfil</h1>

        @if (authService.currentUser(); as user) {
          <div class="profile-info card">
            <h2>Información Personal</h2>
            
            <form [formGroup]="profileForm" (ngSubmit)="updateProfile()">
              <div class="form-group">
                <label class="form-label">Nombre Completo</label>
                <input type="text" class="form-control" formControlName="name">
              </div>

              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" [value]="user.email" disabled>
                <small>El email no se puede modificar</small>
              </div>

              <div class="form-group">
                <label class="form-label">Teléfono</label>
                <input type="tel" class="form-control" formControlName="phone">
              </div>

              <div class="form-group">
                <label class="form-label">Dirección</label>
                <textarea class="form-control" formControlName="address" rows="3"></textarea>
              </div>

              <div class="form-group">
                <label class="form-label">Rol</label>
                <input type="text" class="form-control" [value]="user.role" disabled>
              </div>

              <button type="submit" class="btn btn-primary" [disabled]="profileForm.invalid || updating">
                {{ updating ? 'Actualizando...' : 'Actualizar Perfil' }}
              </button>
            </form>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
    .profile-container {
      max-width: 800px;
      margin: 3rem auto;
    }

    .profile-container h1 {
      color: var(--secondary-color);
      margin-bottom: 2rem;
      text-align: center;
    }

    .profile-info {
      padding: 2rem;
    }

    .profile-info h2 {
      color: var(--secondary-color);
      margin-bottom: 1.5rem;
    }

    small {
      color: #666;
      font-size: 0.875rem;
    }
  `,
  ],
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup
  updating = false

  constructor(
    public authService: AuthService,
    private fb: FormBuilder,
  ) {
    this.profileForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      phone: [""],
      address: [""],
    })
  }

  ngOnInit(): void {
    const user = this.authService.currentUser()
    if (user) {
      this.profileForm.patchValue({
        name: user.name,
        phone: user.phone || "",
        address: user.address || "",
      })
    }
  }

  updateProfile(): void {
    if (this.profileForm.valid) {
      this.updating = true
      this.authService.updateProfile(this.profileForm.value).subscribe({
        next: () => {
          alert("Perfil actualizado exitosamente")
          this.updating = false
        },
        error: () => {
          this.updating = false
        },
      })
    }
  }
}
