import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type FormBuilder, type FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import type { BrandService } from "../../../core/services/brand.service"
import type { Brand } from "../../../core/models/brand.model"

@Component({
  selector: "app-admin-brands",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="admin-header">
        <h1>Administrar Marcas</h1>
        <button class="btn btn-primary" (click)="openForm()">+ Nueva Marca</button>
      </div>

      @if (showForm) {
        <div class="modal-overlay" (click)="closeForm()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <h2>{{ editingId ? 'Editar' : 'Nueva' }} Marca</h2>
            
            <form [formGroup]="brandForm" (ngSubmit)="submitForm()">
              <div class="form-group">
                <label class="form-label">Nombre *</label>
                <input type="text" class="form-control" formControlName="name">
              </div>

              <div class="form-group">
                <label class="form-label">País *</label>
                <input type="text" class="form-control" formControlName="country">
              </div>

              <div class="form-group">
                <label class="form-label">Descripción *</label>
                <textarea class="form-control" formControlName="description" rows="3"></textarea>
              </div>

              <div class="form-group">
                <label class="form-label">Logo URL</label>
                <input type="text" class="form-control" formControlName="logo">
              </div>

              <div class="form-group">
                <label class="form-label">Sitio Web</label>
                <input type="url" class="form-control" formControlName="website">
              </div>

              <div class="form-group">
                <label class="form-label">
                  <input type="checkbox" formControlName="isActive">
                  Activa
                </label>
              </div>

              <div class="form-actions">
                <button type="button" class="btn btn-outline" (click)="closeForm()">Cancelar</button>
                <button type="submit" class="btn btn-primary" [disabled]="brandForm.invalid || submitting">
                  {{ submitting ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }

      @if (loading) {
        <div class="spinner"></div>
      } @else if (brands.length > 0) {
        <div class="table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>País</th>
                <th>Sitio Web</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (brand of brands; track brand._id) {
                <tr>
                  <td>{{ brand.name }}</td>
                  <td>{{ brand.country }}</td>
                  <td>
                    @if (brand.website) {
                      <a [href]="brand.website" target="_blank">{{ brand.website }}</a>
                    } @else {
                      -
                    }
                  </td>
                  <td>
                    <span class="badge" [class.badge-success]="brand.isActive" [class.badge-error]="!brand.isActive">
                      {{ brand.isActive ? 'Activa' : 'Inactiva' }}
                    </span>
                  </td>
                  <td>
                    <div class="action-buttons">
                      <button class="btn-icon" (click)="editBrand(brand)">✏️</button>
                      <button class="btn-icon" (click)="deleteBrand(brand._id)">🗑️</button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styles: [
    `
    .admin-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 2rem 0;
    }

    .admin-header h1 {
      color: var(--secondary-color);
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-content h2 {
      margin-bottom: 1.5rem;
      color: var(--secondary-color);
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
    }

    .table-container {
      overflow-x: auto;
      background: white;
      border-radius: 0.75rem;
      box-shadow: var(--shadow);
    }

    .admin-table {
      width: 100%;
      border-collapse: collapse;
    }

    .admin-table th,
    .admin-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }

    .admin-table th {
      background: var(--secondary-color);
      color: white;
      font-weight: 600;
    }

    .admin-table tbody tr:hover {
      background: var(--accent-color);
    }

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 0.25rem;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .badge-success {
      background: var(--success);
      color: white;
    }

    .badge-error {
      background: var(--error);
      color: white;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .btn-icon {
      background: none;
      border: none;
      font-size: 1.25rem;
      cursor: pointer;
      padding: 0.25rem;
      transition: transform 0.2s ease;
    }

    .btn-icon:hover {
      transform: scale(1.2);
    }
  `,
  ],
})
export class AdminBrandsComponent implements OnInit {
  brands: Brand[] = []
  loading = true
  showForm = false
  submitting = false
  editingId: string | null = null
  brandForm: FormGroup

  constructor(
    private brandService: BrandService,
    private fb: FormBuilder,
  ) {
    this.brandForm = this.fb.group({
      name: ["", Validators.required],
      description: ["", Validators.required],
      logo: [""],
      country: ["", Validators.required],
      website: [""],
      isActive: [true],
    })
  }

  ngOnInit(): void {
    this.loadBrands()
  }

  loadBrands(): void {
    this.brandService.getAll().subscribe({
      next: (response) => {
        this.brands = response.data.brands || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  openForm(): void {
    this.showForm = true
    this.editingId = null
    this.brandForm.reset({ isActive: true })
  }

  closeForm(): void {
    this.showForm = false
    this.editingId = null
  }

  editBrand(brand: Brand): void {
    this.editingId = brand._id
    this.showForm = true
    this.brandForm.patchValue(brand)
  }

  submitForm(): void {
    if (this.brandForm.valid) {
      this.submitting = true
      const request = this.editingId
        ? this.brandService.update(this.editingId, this.brandForm.value)
        : this.brandService.create(this.brandForm.value)

      request.subscribe({
        next: () => {
          this.loadBrands()
          this.closeForm()
          this.submitting = false
          alert(this.editingId ? "Marca actualizada" : "Marca creada")
        },
        error: () => {
          this.submitting = false
        },
      })
    }
  }

  deleteBrand(id: string): void {
    if (confirm("¿Estás seguro de eliminar esta marca?")) {
      this.brandService.delete(id).subscribe({
        next: () => {
          this.loadBrands()
          alert("Marca eliminada")
        },
      })
    }
  }
}
