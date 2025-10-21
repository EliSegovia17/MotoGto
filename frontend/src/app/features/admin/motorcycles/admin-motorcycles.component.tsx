import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type FormBuilder, type FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import type { MotorcycleService } from "../../../core/services/motorcycle.service"
import type { BrandService } from "../../../core/services/brand.service"
import type { CategoryService } from "../../../core/services/category.service"
import type { Motorcycle } from "../../../core/models/motorcycle.model"
import type { Brand } from "../../../core/models/brand.model"
import type { Category } from "../../../core/models/category.model"

@Component({
  selector: "app-admin-motorcycles",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="admin-header">
        <h1>Administrar Motocicletas</h1>
        <button class="btn btn-primary" (click)="openForm()">+ Nueva Motocicleta</button>
      </div>

       Form Modal 
      @if (showForm) {
        <div class="modal-overlay" (click)="closeForm()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <h2>{{ editingId ? 'Editar' : 'Nueva' }} Motocicleta</h2>
            
            <form [formGroup]="motorcycleForm" (ngSubmit)="submitForm()">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Nombre *</label>
                  <input type="text" class="form-control" formControlName="name">
                </div>

                <div class="form-group">
                  <label class="form-label">Modelo *</label>
                  <input type="text" class="form-control" formControlName="model">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Marca *</label>
                  <select class="form-control" formControlName="brand">
                    <option value="">Seleccionar marca</option>
                    @for (brand of brands; track brand._id) {
                      <option [value]="brand._id">{{ brand.name }}</option>
                    }
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label">Categoría *</label>
                  <select class="form-control" formControlName="category">
                    <option value="">Seleccionar categoría</option>
                    @for (category of categories; track category._id) {
                      <option [value]="category._id">{{ category.name }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Año *</label>
                  <input type="number" class="form-control" formControlName="year">
                </div>

                <div class="form-group">
                  <label class="form-label">Precio *</label>
                  <input type="number" class="form-control" formControlName="price">
                </div>

                <div class="form-group">
                  <label class="form-label">Stock *</label>
                  <input type="number" class="form-control" formControlName="stock">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Descripción *</label>
                <textarea class="form-control" formControlName="description" rows="3"></textarea>
              </div>

              <div formGroupName="specifications">
                <h3>Especificaciones</h3>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Motor *</label>
                    <input type="text" class="form-control" formControlName="engine">
                  </div>

                  <div class="form-group">
                    <label class="form-label">Potencia *</label>
                    <input type="text" class="form-control" formControlName="power">
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Peso *</label>
                    <input type="text" class="form-control" formControlName="weight">
                  </div>

                  <div class="form-group">
                    <label class="form-label">Capacidad de Combustible *</label>
                    <input type="text" class="form-control" formControlName="fuelCapacity">
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">
                  <input type="checkbox" formControlName="isAvailable">
                  Disponible para venta
                </label>
              </div>

              <div class="form-actions">
                <button type="button" class="btn btn-outline" (click)="closeForm()">Cancelar</button>
                <button type="submit" class="btn btn-primary" [disabled]="motorcycleForm.invalid || submitting">
                  {{ submitting ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }

       Table 
      @if (loading) {
        <div class="spinner"></div>
      } @else if (motorcycles.length > 0) {
        <div class="table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Año</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (motorcycle of motorcycles; track motorcycle._id) {
                <tr>
                  <td>{{ motorcycle.name }}</td>
                  <td>{{ motorcycle.brand.name }}</td>
                  <td>{{ motorcycle.model }}</td>
                  <td>{{ motorcycle.year }}</td>
                  <td>\${{ motorcycle.price.toLocaleString() }}</td>
                  <td>{{ motorcycle.stock }}</td>
                  <td>
                    <span class="badge" [class.badge-success]="motorcycle.isAvailable" [class.badge-error]="!motorcycle.isAvailable">
                      {{ motorcycle.isAvailable ? 'Disponible' : 'No disponible' }}
                    </span>
                  </td>
                  <td>
                    <div class="action-buttons">
                      <button class="btn-icon" (click)="editMotorcycle(motorcycle)" title="Editar">✏️</button>
                      <button class="btn-icon" (click)="deleteMotorcycle(motorcycle._id)" title="Eliminar">🗑️</button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else {
        <p class="text-center">No hay motocicletas registradas</p>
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
      max-width: 800px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-content h2 {
      margin-bottom: 1.5rem;
      color: var(--secondary-color);
    }

    .modal-content h3 {
      margin: 1.5rem 0 1rem;
      color: var(--secondary-color);
      font-size: 1.125rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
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
export class AdminMotorcyclesComponent implements OnInit {
  motorcycles: Motorcycle[] = []
  brands: Brand[] = []
  categories: Category[] = []
  loading = true
  showForm = false
  submitting = false
  editingId: string | null = null
  motorcycleForm: FormGroup

  constructor(
    private motorcycleService: MotorcycleService,
    private brandService: BrandService,
    private categoryService: CategoryService,
    private fb: FormBuilder,
  ) {
    this.motorcycleForm = this.fb.group({
      name: ["", Validators.required],
      brand: ["", Validators.required],
      category: ["", Validators.required],
      model: ["", Validators.required],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
      price: [0, [Validators.required, Validators.min(0)]],
      description: ["", Validators.required],
      specifications: this.fb.group({
        engine: ["", Validators.required],
        power: ["", Validators.required],
        weight: ["", Validators.required],
        fuelCapacity: ["", Validators.required],
      }),
      images: [[]],
      stock: [0, [Validators.required, Validators.min(0)]],
      isAvailable: [true],
    })
  }

  ngOnInit(): void {
    this.loadMotorcycles()
    this.loadBrands()
    this.loadCategories()
  }

  loadMotorcycles(): void {
    this.motorcycleService.getAll().subscribe({
      next: (response) => {
        this.motorcycles = response.data.motorcycles || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  loadBrands(): void {
    this.brandService.getAll().subscribe({
      next: (response) => {
        this.brands = response.data.brands || []
      },
    })
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data.categories || []
      },
    })
  }

  openForm(): void {
    this.showForm = true
    this.editingId = null
    this.motorcycleForm.reset({
      year: new Date().getFullYear(),
      price: 0,
      stock: 0,
      isAvailable: true,
      images: [],
    })
  }

  closeForm(): void {
    this.showForm = false
    this.editingId = null
  }

  editMotorcycle(motorcycle: Motorcycle): void {
    this.editingId = motorcycle._id
    this.showForm = true
    this.motorcycleForm.patchValue({
      name: motorcycle.name,
      brand: motorcycle.brand._id,
      category: motorcycle.category._id,
      model: motorcycle.model,
      year: motorcycle.year,
      price: motorcycle.price,
      description: motorcycle.description,
      specifications: motorcycle.specifications,
      images: motorcycle.images,
      stock: motorcycle.stock,
      isAvailable: motorcycle.isAvailable,
    })
  }

  submitForm(): void {
    if (this.motorcycleForm.valid) {
      this.submitting = true
      const data = this.motorcycleForm.value

      const request = this.editingId
        ? this.motorcycleService.update(this.editingId, data)
        : this.motorcycleService.create(data)

      request.subscribe({
        next: () => {
          this.loadMotorcycles()
          this.closeForm()
          this.submitting = false
          alert(this.editingId ? "Motocicleta actualizada" : "Motocicleta creada")
        },
        error: () => {
          this.submitting = false
        },
      })
    }
  }

  deleteMotorcycle(id: string): void {
    if (confirm("¿Estás seguro de eliminar esta motocicleta?")) {
      this.motorcycleService.delete(id).subscribe({
        next: () => {
          this.loadMotorcycles()
          alert("Motocicleta eliminada")
        },
      })
    }
  }
}
